https://www.man7.org/linux/man-pages/man2/open.2.html

# `open`、`openat`、`creat` - 打开并可能创建文件

## LIBRARY

标准 C 库（`libc`，`-lc`）

## SYNOPSIS

```c
#include <fcntl.h>

int open(const char *path, int flags, ...
           /* mode_t mode */ );

int creat(const char *path, mode_t mode);

int openat(int dirfd, const char *path, int flags, ...
           /* mode_t mode */ );

/* 在 openat2(2) 中单独记录： */
int openat2(int dirfd, const char *path,
           const struct open_how *how, size_t size);
```

`glibc` 的特性测试宏要求（参见 `feature_test_macros(7)`）：

`openat()`：
- 自 glibc 2.10 起：`_POSIX_C_SOURCE >= 200809L`
- 在 glibc 2.10 之前：`_ATFILE_SOURCE`

## DESCRIPTION

`open()` 系统调用打开由 `path` 指定的文件。如果指定的文件不存在，它可以选择性地（如果在 `flags` 中指定了 `O_CREAT`）由 `open()` 创建。

`open()` 的返回值是一个文件描述符，一个小的非负整数，它是进程打开文件描述符表中某个条目的索引。文件描述符用于后续系统调用（`read(2)`、`write(2)`、`lseek(2)`、`fcntl(2)` 等）以引用打开的文件。成功调用返回的文件描述符将是当前未被进程打开的最小编号的文件描述符。

默认情况下，新文件描述符被设置为在 `execve(2)` 期间保持打开（即 `fcntl(2)` 中描述的 `FD_CLOEXEC` 文件描述符标志初始为禁用）；下面描述的 `O_CLOEXEC` 标志可用于更改此默认值。文件偏移量被设置为文件的开头（参见 `lseek(2)`）。

对 `open()` 的调用会创建一个新的*打开文件描述*，即系统级打开文件表中的一个条目。打开文件描述记录文件偏移量和文件状态标志（见下文）。文件描述符是对打开文件描述的引用；如果 `path` 随后被删除或修改为引用不同的文件，此引用不受影响。有关打开文件描述的更多详细信息，请参见 NOTES。

`flags` 参数必须包含以下*访问模式*之一：`O_RDONLY`、`O_WRONLY` 或 `O_RDWR`。它们分别请求以只读、只写或读写方式打开文件。

此外，零个或多个文件创建标志和文件状态标志可以在 `flags` 中按位或。*文件创建标志*是 `O_CLOEXEC`、`O_CREAT`、`O_DIRECTORY`、`O_EXCL`、`O_NOCTTY`、`O_NOFOLLOW`、`O_TMPFILE` 和 `O_TRUNC`。*文件状态标志*是下面列出的所有其余标志。这两组标志之间的区别在于，文件创建标志影响打开操作本身的语义，而文件状态标志影响后续 I/O 操作的语义。文件状态标志可以被检索并且（在某些情况下）被修改；有关详细信息，请参见 `fcntl(2)`。

文件创建标志和文件状态标志的完整列表如下：

- `O_APPEND`  
    文件以追加模式打开。在每次 `write(2)` 之前，文件偏移量被定位到文件末尾，如同使用 `lseek(2)` 一样。文件偏移量的修改和写操作作为一个原子步骤执行。

    `O_APPEND` 在 NFS 文件系统上，如果多个进程同时向文件追加数据，可能会导致文件损坏。这是因为 NFS 不支持向文件追加，因此客户端内核必须模拟它，而这在没有竞争条件的情况下是无法做到的。

- `O_ASYNC`  
    启用信号驱动的 I/O：当此文件描述符上可以进行输入或输出时，生成一个信号（默认是 `SIGIO`，但可以通过 `fcntl(2)` 更改）。此功能仅适用于终端、伪终端、套接字，以及（自 Linux 2.6 起）管道和 FIFO。有关更多详细信息，请参见 `fcntl(2)`。另请参见下面的 BUGS。

- `O_CLOEXEC`（自 Linux 2.6.23 起）  
    为新文件描述符启用 close-on-exec 标志。指定此标志允许程序避免额外的 `fcntl(2)` `F_SETFD` 操作来设置 `FD_CLOEXEC` 标志。

    请注意，在某些多线程程序中，使用此标志是必不可少的，因为使用单独的 `fcntl(2)` `F_SETFD` 操作来设置 `FD_CLOEXEC` 标志不足以避免以下竞争条件：一个线程打开文件描述符并尝试使用 `fcntl(2)` 设置其 close-on-exec 标志，与此同时另一个线程执行 `fork(2)` 加 `execve(2)`。取决于执行顺序，这种竞争可能导致 `open()` 返回的文件描述符无意中泄漏给由 `fork(2)` 创建的子进程所执行的程序。（这种竞争原则上对于任何创建文件描述符且应设置其 close-on-exec 标志的系统调用都是可能的，各种其他 Linux 系统调用提供了 `O_CLOEXEC` 标志的等效机制来处理此问题。）

- `O_CREAT`  
    如果 `path` 不存在，则将其创建为常规文件。

    新文件的所有者（用户 ID）被设置为进程的有效用户 ID。

    新文件的组所有权（组 ID）被设置为进程的有效组 ID（System V 语义）或父目录的组 ID（BSD 语义）。在 Linux 上，行为取决于父目录上是否设置了 set-group-ID 模式位：如果设置了该位，则应用 BSD 语义；否则应用 System V 语义。对于某些文件系统，行为还取决于 `mount(8)` 中描述的 `bsdgroups` 和 `sysvgroups` 挂载选项。

    `mode` 参数指定创建新文件时要应用的文件模式位。如果在 `flags` 中既未指定 `O_CREAT` 也未指定 `O_TMPFILE`，则忽略 `mode`（因此可以指定为 0，或直接省略）。如果在 `flags` 中指定了 `O_CREAT` 或 `O_TMPFILE`，则*必须*提供 `mode` 参数；如果未提供，则会将堆栈中的一些任意字节作为文件模式应用。

    有效模式按通常方式由进程的 `umask` 修改：在没有默认 ACL 的情况下，创建文件的模式为 `(mode & ~umask)`。

    请注意，`mode` 仅适用于对新创建文件的未来访问；创建只读文件的 `open()` 调用很可能返回一个读/写文件描述符。

    为 `mode` 提供了以下符号常量：

    - `S_IRWXU` 00700 用户（文件所有者）具有读、写和执行权限
    - `S_IRUSR` 00400 用户具有读权限
    - `S_IWUSR` 00200 用户具有写权限
    - `S_IXUSR` 00100 用户具有执行权限
    - `S_IRWXG` 00070 组具有读、写和执行权限
    - `S_IRGRP` 00040 组具有读权限
    - `S_IWGRP` 00020 组具有写权限
    - `S_IXGRP` 00010 组具有执行权限
    - `S_IRWXO` 00007 其他人具有读、写和执行权限
    - `S_IROTH` 00004 其他人具有读权限
    - `S_IWOTH` 00002 其他人具有写权限
    - `S_IXOTH` 00001 其他人具有执行权限

    根据 POSIX，在 `mode` 中设置其他位时的效果未指定。在 Linux 上，`mode` 中还会遵循以下位：

    - `S_ISUID` 0004000 set-user-ID 位
    - `S_ISGID` 0002000 set-group-ID 位（参见 `inode(7)`）。
    - `S_ISVTX` 0001000 sticky 位（参见 `inode(7)`）。

- `O_DIRECT`（自 Linux 2.4.10 起）  
    尝试最小化对此文件进行 I/O 的缓存效应。一般来说，这会降低性能，但在特殊情况下很有用，例如当应用程序进行自己的缓存时。文件 I/O 直接在用户空间缓冲区之间进行。`O_DIRECT` 标志本身会努力同步传输数据，但不提供 `O_SYNC` 标志关于数据和必要元数据被传输的保证。要保证同步 I/O，必须在 `O_DIRECT` 之外同时使用 `O_SYNC`。有关进一步讨论，请参见下面的 NOTES。

    块设备的语义类似（但已弃用）的接口在 `raw(8)` 中描述。

- `O_DIRECTORY`  
    如果 `path` 不是目录，则使 `open()` 失败。此标志在 Linux 2.1.126 中添加，以避免在 FIFO 或磁带设备上调用 `opendir(3)` 时出现拒绝服务问题。

- `O_DSYNC`  
    文件上的写操作将按照同步 I/O *数据*完整性完成的要求完成。

    到 `write(2)`（及类似操作）返回时，输出数据已传输到底层硬件，连同检索该数据所需的任何文件元数据（即，如同每次 `write(2)` 后都调用了 `fdatasync(2)`）。参见 VERSIONS。

- `O_EXCL`  
    确保此调用创建文件：如果此标志与 `O_CREAT` 一起指定，并且 `path` 已存在，则 `open()` 失败并返回错误 `EEXIST`。

    当指定这两个标志时，不跟随符号链接：如果 `path` 是符号链接，则无论符号链接指向何处，`open()` 都会失败。

    一般来说，如果 `O_EXCL` 在没有 `O_CREAT` 的情况下使用，其行为是未定义的。有一个例外：在 Linux 2.6 及更高版本上，如果 `path` 引用块设备，则 `O_EXCL` 可以在没有 `O_CREAT` 的情况下使用。如果块设备正在被系统使用（例如已挂载），则 `open()` 失败并返回错误 `EBUSY`。

    在 NFS 上，只有在内核 2.6 或更高版本上使用 NFSv3 或更高版本时才支持 `O_EXCL`。在不提供 `O_EXCL` 支持的 NFS 环境中，依赖它执行锁定任务的程序将存在竞争条件。希望使用锁文件执行原子文件锁定并且需要避免依赖 NFS 对 `O_EXCL` 的支持的可移植程序，可以在同一文件系统上创建一个唯一文件（例如，包含主机名和 PID），并使用 `link(2)` 创建到锁文件的链接。如果 `link(2)` 返回 0，则锁定成功。否则，对唯一文件使用 `stat(2)` 检查其链接计数是否已增加到 2，在这种情况下锁定也成功。

- `O_LARGEFILE`  
    （LFS）允许打开大小无法用 `off_t` 表示（但可以用 `off64_t` 表示）的文件。必须定义 `_LARGEFILE64_SOURCE` 宏（在包含*任何*头文件之前）才能获得此定义。将 `_FILE_OFFSET_BITS` 特性测试宏设置为 64（而不是使用 `O_LARGEFILE`）是在 32 位系统上访问大文件的首选方法（参见 `feature_test_macros(7)`）。

- `O_NOATIME`（自 Linux 2.6.8 起）  
    当文件被 `read(2)` 时，不更新文件的最后访问时间（inode 中的 `st_atime`）。

    只有在以下条件之一为真时才能使用此标志：

    - 进程的有效 UID 与文件的所有者 UID 匹配。
    - 调用进程在其用户命名空间中具有 `CAP_FOWNER` 能力，并且文件的所有者 UID 在该命名空间中有映射。

    此标志旨在供索引或备份程序使用，在这些程序中使用它可以显著减少磁盘活动量。此标志可能并非在所有文件系统上都有效。一个例子是 NFS，其中服务器维护访问时间。

- `O_NOCTTY`  
    如果 `path` 引用终端设备——参见 `tty(4)`——即使进程没有控制终端，它也不会成为进程的控制终端。

- `O_NOFOLLOW`  
    如果 `path` 的尾部组件（即基本名称）是符号链接，则打开失败，并返回错误 `ELOOP`。路径名中较早组件中的符号链接仍将被跟随。（请注意，在这种情况下可能发生的 `ELOOP` 错误与由于在解析路径名的路径前缀中的组件时发现太多符号链接而导致打开失败的情况无法区分。）

    此标志是 FreeBSD 扩展，在 Linux 2.1.126 中添加，随后在 POSIX.1-2008 中标准化。

    另请参见下面的 `O_PATH`。

- `O_NONBLOCK` 或 `O_NDELAY`  
    在可能的情况下，文件以非阻塞模式打开。`open()` 以及对返回的文件描述符的任何后续 I/O 操作都不会导致调用进程等待。

    请注意，此标志的设置对 `poll(2)`、`select(2)`、`epoll(7)` 及类似操作没有影响，因为这些接口仅告知调用者文件描述符是否“就绪”，意味着在 `O_NONBLOCK` 标志*清除*的情况下对该文件描述符执行的 I/O 操作不会阻塞。

    请注意，此标志对常规文件和块设备没有影响；也就是说，当需要设备活动时，I/O 操作将（短暂地）阻塞，无论是否设置了 `O_NONBLOCK`。由于 `O_NONBLOCK` 语义最终可能会被实现，应用程序在为常规文件和块设备指定此标志时不应依赖阻塞行为。

    有关 FIFO（命名管道）的处理，另请参见 `fifo(7)`。有关 `O_NONBLOCK` 与强制文件锁和文件租约结合使用的效果的讨论，请参见 `fcntl(2)`。

- `O_PATH`（自 Linux 2.6.39 起）  
    获得一个可用于两个目的的文件描述符：指示文件系统树中的位置，以及执行纯粹在文件描述符级别起作用的操作。文件本身不被打开，其他文件操作（例如 `read(2)`、`write(2)`、`fchmod(2)`、`fchown(2)`、`fgetxattr(2)`、`ioctl(2)`、`mmap(2)`）失败并返回错误 `EBADF`。

    以下操作*可以*对结果文件描述符执行：

    - `close(2)`。
    - `fchdir(2)`，如果文件描述符引用目录（自 Linux 3.5 起）。
    - `fstat(2)`（自 Linux 3.6 起）。
    - `fstatfs(2)`（自 Linux 3.12 起）。
    - 复制文件描述符（`dup(2)`、`fcntl(2)` `F_DUPFD` 等）。
    - 获取和设置文件描述符标志（`fcntl(2)` `F_GETFD` 和 `F_SETFD`）。
    - 使用 `fcntl(2)` `F_GETFL` 操作检索打开文件状态标志：返回的标志将包括 `O_PATH` 位。
    - 将文件描述符作为 `openat()` 和其他 "*at()" 系统调用的 `dirfd` 参数传递。这包括使用 `AT_EMPTY_PATH` 的 `linkat(2)`（或通过 procfs 使用 `AT_SYMLINK_FOLLOW`），即使文件不是目录。
    - 通过 UNIX 域套接字将文件描述符传递给另一个进程（参见 `unix(7)` 中的 `SCM_RIGHTS`）。

    当在 `flags` 中指定 `O_PATH` 时，除 `O_CLOEXEC`、`O_DIRECTORY` 和 `O_NOFOLLOW` 之外的标志位被忽略。

    使用 `O_PATH` 标志打开文件或目录不需要对对象本身具有权限（但需要对路径前缀中的目录具有执行权限）。取决于后续操作，可能会执行适当文件权限的检查（例如，`fchdir(2)` 需要对其文件描述符参数引用的目录具有执行权限）。相反，通过使用 `O_RDONLY` 标志打开文件系统对象来获得对它的引用需要调用者对该对象具有读权限，即使后续操作（例如 `fchdir(2)`、`fstat(2)`）不需要对该对象具有读权限。

    如果 `path` 是符号链接并且还指定了 `O_NOFOLLOW` 标志，则调用返回一个引用该符号链接的文件描述符。此文件描述符可以在调用 `fchownat(2)`、`fstatat(2)`、`linkat(2)` 和 `readlinkat(2)` 时作为 `dirfd` 参数使用，并带有空路径名，以使调用对符号链接进行操作。

    如果 `path` 引用尚未触发的自动挂载点，因此没有其他文件系统挂载在其上，则调用返回一个引用自动挂载目录的文件描述符，而不触发挂载。然后可以使用 `fstatfs(2)` 确定它实际上是否是一个未触发的自动挂载点（`.f_type == AUTOFS_SUPER_MAGIC`）。

    `O_PATH` 对常规文件的一个用途是提供 POSIX.1 的 `O_EXEC` 功能的等效物。这允许我们打开一个我们有执行权限但没有读权限的文件，然后执行该文件，步骤大致如下：

    ```c
    char buf[PATH_MAX];
    fd = open("some_prog", O_PATH);
    snprintf(buf, PATH_MAX, "/proc/self/fd/%d", fd);
    execl(buf, "some_prog", (char *) NULL);
    ```

    `O_PATH` 文件描述符也可以作为 `fexecve(3)` 的参数传递。

- `O_SYNC`  
    文件上的写操作将按照同步 I/O *文件*完整性完成的要求完成（与 `O_DSYNC` 提供的同步 I/O *数据*完整性完成相反）。

    到 `write(2)`（或类似操作）返回时，输出数据和关联的文件元数据已传输到底层硬件（即，如同每次 `write(2)` 后都调用了 `fsync(2)`）。参见 VERSIONS。

- `O_TMPFILE`（自 Linux 3.11 起）  
    创建一个未命名的临时常规文件。`path` 参数指定一个目录；将在该目录的文件系统中创建一个未命名的 inode。写入结果文件的任何内容将在最后一个文件描述符关闭时丢失，除非给文件指定了名称。

    `O_TMPFILE` 必须与 `O_RDWR` 或 `O_WRONLY` 之一一起指定，并且可选地与 `O_EXCL` 一起指定。如果未指定 `O_EXCL`，则可以使用 `linkat(2)` 将临时文件链接到文件系统中，使其永久化，使用如下代码：

    ```c
    char path[PATH_MAX];
    fd = open("/path/to/dir", O_TMPFILE | O_RDWR,
                            S_IRUSR | S_IWUSR);

    /* 对 'fd' 进行文件 I/O...  */

    linkat(fd, "", AT_FDCWD, "/path/for/file", AT_EMPTY_PATH);

    /* 如果调用者没有 CAP_DAC_READ_SEARCH 能力（使用 linkat(2) 的
       AT_EMPTY_PATH 所需），并且挂载了 proc(5) 文件系统，则上面的
       linkat(2) 调用可以替换为：

    snprintf(path, PATH_MAX,  "/proc/self/fd/%d", fd);
    linkat(AT_FDCWD, path, AT_FDCWD, "/path/for/file",
                            AT_SYMLINK_FOLLOW);
    */
    ```

    在这种情况下，`open()` 的 `mode` 参数确定文件权限模式，如同 `O_CREAT` 一样。

    将 `O_EXCL` 与 `O_TMPFILE` 一起指定会阻止临时文件以上述方式链接到文件系统中。（请注意，在这种情况下 `O_EXCL` 的含义与否则情况下的 `O_EXCL` 含义不同。）

    `O_TMPFILE` 有两个主要用例：

    - 改进的 `tmpfile(3)` 功能：无竞争地创建临时文件，这些文件 (1) 在关闭时自动删除；(2) 永远无法通过任何路径名到达；(3) 不受符号链接攻击的影响；(4) 不需要调用者设计唯一名称。
    - 创建一个最初不可见的文件，然后向其填充数据并调整其具有适当的文件系统属性（`fchown(2)`、`fchmod(2)`、`fsetxattr(2)` 等），然后以完整形成状态原子地链接到文件系统中（使用如上所述的 `linkat(2)`）。

    `O_TMPFILE` 需要底层文件系统的支持；只有一部分 Linux 文件系统提供该支持。在最初的实现中，ext2、ext3、ext4、UDF、Minix 和 tmpfs 文件系统提供了支持。随后又添加了对其他文件系统的支持，如下所示：XFS（Linux 3.15）；Btrfs（Linux 3.16）；F2FS（Linux 3.16）；以及 ubifs（Linux 4.9）。

- `O_TRUNC`  
    如果文件已存在并且是常规文件，并且访问模式允许写入（即 `O_RDWR` 或 `O_WRONLY`），则将其截断为长度 0。如果文件是 FIFO 或终端设备文件，则忽略 `O_TRUNC` 标志。否则，`O_TRUNC` 的效果未指定。

- `creat()`  
    调用 `creat()` 等价于调用 `open()`，其 `flags` 等于 `O_CREAT|O_WRONLY|O_TRUNC`。

- `openat()`  
    `openat()` 系统调用的操作方式与 `open()` 完全相同，只是存在此处描述的差异。

    `dirfd` 参数与 `path` 参数结合使用，如下所示：

    - 如果 `path` 中给定的路径名是绝对路径，则忽略 `dirfd`。
    - 如果 `path` 中给定的路径名是相对路径，并且 `dirfd` 是特殊值 `AT_FDCWD`，则 `path` 相对于调用进程的当前工作目录解释（如同 `open()`）。
    - 如果 `path` 中给定的路径名是相对路径，则它相对于文件描述符 `dirfd` 引用的目录解释（而不是像 `open()` 对相对路径名那样相对于调用进程的当前工作目录）。在这种情况下，`dirfd` 必须是为读取（`O_RDONLY`）或使用 `O_PATH` 标志打开的目录。

    如果 `path` 中给定的路径名是相对路径，并且 `dirfd` 不是有效的文件描述符，则会产生错误（`EBADF`）。（在 `dirfd` 中指定无效的文件描述符编号可以用作确保 `path` 是绝对路径的手段。）

- `openat2(2)`  
    `openat2(2)` 系统调用是 `openat()` 的扩展，提供了 `openat()` 功能的超集。它在 `openat2(2)` 中单独记录。

## RETURN VALUE

成功时，`open()`、`openat()` 和 `creat()` 返回新的文件描述符（非负整数）。出错时，返回 -1，并设置 `errno` 以指示错误。

## ERRORS

`open()`、`openat()` 和 `creat()` 可能因以下错误而失败：

- `EACCES`  
    不允许对文件请求的访问，或者 `path` 路径前缀中的某个目录拒绝搜索权限，或者文件尚不存在且不允许对父目录进行写访问。（另请参见 `path_resolution(7)`。）

- `EACCES`  
    在指定 `O_CREAT` 的情况下，`protected_fifos` 或 `protected_regular` sysctl 已启用，文件已存在且是 FIFO 或常规文件，文件的所有者既不是当前用户也不是包含目录的所有者，并且包含目录既是全局或组可写又是 sticky 的。有关详细信息，请参见 `proc_sys_fs(5)` 中 `/proc/sys/fs/protected_fifos` 和 `/proc/sys/fs/protected_regular` 的描述。

- `EBADF`（`openat()`）`path` 是相对路径，但 `dirfd` 既不是 `AT_FDCWD` 也不是有效的文件描述符。

- `EBUSY`  
    在 `flags` 中指定了 `O_EXCL`，并且 `path` 引用系统正在使用的块设备（例如，已挂载）。

- `EDQUOT`  
    在指定 `O_CREAT` 的情况下，文件不存在，并且用户在文件系统上的磁盘块或 inode 配额已耗尽。

- `EEXIST`  
    `path` 已存在，并且使用了 `O_CREAT` 和 `O_EXCL`。

- `EFAULT`  
    `path` 指向你可访问地址空间之外。

- `EFBIG`  
    参见 `EOVERFLOW`。

- `EINTR`  
    在阻塞等待完成慢速设备（例如 FIFO；参见 `fifo(7)`）的打开时，调用被信号处理程序中断；参见 `signal(7)`。

- `EINVAL`  
    文件系统不支持 `O_DIRECT` 标志。有关更多信息，请参见 NOTES。

- `EINVAL`  
    `flags` 中的值无效。

- `EINVAL`  
    在 `flags` 中指定了 `O_TMPFILE`，但既未指定 `O_WRONLY` 也未指定 `O_RDWR`。

- `EINVAL`  
    在 `flags` 中同时指定了 `O_CREAT` 和 `O_DIRECTORY`，并且 Linux 内核版本为 6.4 或更高。（较早的内核在这方面不一致，POSIX 未规定该行为。）

- `EINVAL`  
    在 `flags` 中指定了 `O_CREAT`，并且新文件 `path` 的最后一个组件（“基本名称”）无效（例如，它包含底层文件系统不允许的字符）。

- `EINVAL`  
    `path` 的最后一个组件（“基本名称”）无效（例如，它包含底层文件系统不允许的字符）。

- `EISDIR`  
    `path` 引用目录，而请求的访问涉及写入（即设置了 `O_WRONLY` 或 `O_RDWR`）。

- `EISDIR`  
    `path` 引用现有目录，在 `flags` 中指定了 `O_TMPFILE` 和 `O_WRONLY` 或 `O_RDWR` 之一，但此内核版本不提供 `O_TMPFILE` 功能。

- `ELOOP`  
    在解析 `path` 时遇到太多符号链接。

- `ELOOP`  
    `path` 是符号链接，并且 `flags` 指定了 `O_NOFOLLOW` 但未指定 `O_PATH`。

- `EMFILE`  
    已达到每进程打开文件描述符数量的限制（参见 `getrlimit(2)` 中 `RLIMIT_NOFILE` 的描述）。

- `ENAMETOOLONG`  
    `path` 太长。

- `ENFILE`  
    已达到系统范围内打开文件总数的限制。

- `ENODEV`  
    `path` 引用设备特殊文件，并且不存在对应的设备。（这是 Linux 内核 bug；在这种情况下必须返回 `ENXIO`。）

- `ENOENT`  
    未设置 `O_CREAT`，并且指定的文件不存在。

- `ENOENT`  
    `path` 中的目录组件不存在或是悬空符号链接。

- `ENOENT`  
    `path` 引用不存在的目录，在 `flags` 中指定了 `O_TMPFILE` 和 `O_WRONLY` 或 `O_RDWR` 之一，但此内核版本不提供 `O_TMPFILE` 功能。

- `ENOMEM`  
    指定的文件是 FIFO，但由于已达到每用户管道内存分配的硬限制并且调用者没有特权，无法为 FIFO 缓冲区分配内存；参见 `pipe(7)`。

- `ENOMEM`  
    可用内核内存不足。

- `ENOSPC`  
    要创建 `path`，但包含 `path` 的设备没有空间容纳新文件。

- `ENOTDIR`  
    `path` 中用作目录的组件实际上不是目录，或者指定了 `O_DIRECTORY` 且 `path` 不是目录。

- `ENOTDIR`  
    （`openat()`）`path` 是相对路径名，并且 `dirfd` 是引用目录以外文件的文件描述符。

- `ENXIO`  
    设置了 `O_NONBLOCK` | `O_WRONLY`，指定的文件是 FIFO，并且没有进程打开该 FIFO 进行读取。

- `ENXIO`  
    文件是设备特殊文件，并且不存在对应的设备。

- `ENXIO`  
    文件是 UNIX 域套接字。

- `EOPNOTSUPP`  
    包含 `path` 的文件系统不支持 `O_TMPFILE`。

- `EOVERFLOW`  
    `path` 引用一个太大而无法打开的常规文件。这里的常见情况是，在 32 位平台上未使用 `-D_FILE_OFFSET_BITS=64` 编译的应用程序尝试打开大小超过 `(1<<31)-1` 字节的文件；另请参见上面的 `O_LARGEFILE`。这是 POSIX.1 规定的错误；在 Linux 2.6.24 之前，Linux 对此情况给出错误 `EFBIG`。

- `EPERM`  
    指定了 `O_NOATIME` 标志，但调用者的有效用户 ID 与文件所有者不匹配，并且调用者没有特权。

- `EPERM`  
    操作被文件封印阻止；参见 `fcntl(2)`。

- `EROFS`  
    `path` 引用只读文件系统上的文件，并且请求了写访问。

- `ETXTBSY`  
    `path` 引用当前正在执行的可执行映像，并且请求了写访问。

- `ETXTBSY`  
    `path` 引用当前正在用作交换文件的文件，并且指定了 `O_TRUNC` 标志。

- `ETXTBSY`  
    `path` 引用当前正在被内核读取的文件（例如，用于模块/固件加载），并且请求了写访问。

- `EWOULDBLOCK`  
    指定了 `O_NONBLOCK` 标志，并且文件上持有不兼容的租约（参见 `fcntl(2)`）。

## VERSIONS

`O_RDONLY | O_TRUNC` 的（未定义）效果因实现而异。在许多系统上，文件实际上会被截断。

### Synchronized I/O

POSIX.1-2008 的“同步 I/O”选项规定了同步 I/O 的不同变体，并规定了用于控制行为的 `open()` 标志 `O_SYNC`、`O_DSYNC` 和 `O_RSYNC`。无论实现是否支持此选项，它都必须至少支持对常规文件使用 `O_SYNC`。

Linux 实现了 `O_SYNC` 和 `O_DSYNC`，但没有实现 `O_RSYNC`。glibc 有些不太正确地定义 `O_RSYNC` 与 `O_SYNC` 具有相同的值。（`O_RSYNC` 在 HP PA-RISC 上的 Linux 头文件 `<asm/fcntl.h>` 中定义，但未使用。）

`O_SYNC` 提供同步 I/O *文件*完整性完成，意味着写操作将把数据和所有关联元数据刷新到底层硬件。`O_DSYNC` 提供同步 I/O *数据*完整性完成，意味着写操作将把数据刷新到底层硬件，但只会刷新后续读操作成功完成所需的元数据更新。对于不需要文件完整性完成保证的应用程序，数据完整性完成可以减少所需的磁盘操作数量。

要理解两种完成类型之间的区别，请考虑两个文件元数据：文件最后修改时间戳（`st_mtime`）和文件长度。所有写操作都会更新最后文件修改时间戳，但只有向文件末尾添加数据的写操作才会更改文件长度。确保读操作成功完成不需要最后修改时间戳，但需要文件长度。因此，`O_DSYNC` 只保证刷新对文件长度元数据的更新（而 `O_SYNC` 还会始终刷新最后修改时间戳元数据）。

在 Linux 2.6.33 之前，Linux 仅为 `open()` 实现了 `O_SYNC` 标志。然而，当指定该标志时，大多数文件系统实际上提供了同步 I/O *数据*完整性完成的等效物（即 `O_SYNC` 实际上被实现为 `O_DSYNC` 的等效物）。

自 Linux 2.6.33 起，提供了正确的 `O_SYNC` 支持。然而，为了确保向后二进制兼容性，`O_DSYNC` 被定义为与历史 `O_SYNC` 具有相同的值，而 `O_SYNC` 被定义为包含 `O_DSYNC` 标志值的新的（两位）标志值。这确保针对新头文件编译的应用程序在 Linux 2.6.33 之前至少获得 `O_DSYNC` 语义。

### C library/kernel differences

自 glibc 2.26 起，`open()` 的 glibc 包装函数使用 `openat()` 系统调用，而不是内核的 `open()` 系统调用。对于某些架构，在 glibc 2.26 之前也是如此。

### POSIX

POSIX.1-2024 规定了 `O_CLOFORK`，但 Linux 不支持它。

## STANDARDS

`open()`
`creat()`
`openat()`
  POSIX.1-2024。

`openat2(2)`
  Linux。

`O_DIRECT`
`O_NOATIME`
`O_PATH`
`O_TMPFILE`
  Linux。

## HISTORY

`open()`
`creat()`
  SVr4、4.3BSD、POSIX.1-2001。

`openat()`
  POSIX.1-2008。Linux 2.6.16，glibc 2.4。

`O_CLOEXEC`
`O_DIRECTORY`
`O_NOFOLLOW`
  POSIX.1-2008。

## NOTES

在 Linux 下，`O_NONBLOCK` 标志有时用于想要打开但不一定有读写意图的情况。例如，这可以用于打开设备以获得与 `ioctl(2)` 一起使用的文件描述符。

请注意，`open()` 可以打开设备特殊文件，但 `creat()` 不能创建它们；请改用 `mknod(2)`。

如果文件是新创建的，其 `st_atime`、`st_ctime`、`st_mtime` 字段（分别表示最后访问时间、最后状态更改时间和最后修改时间；参见 `stat(2)`）被设置为当前时间，父目录的 `st_ctime` 和 `st_mtime` 字段也是如此。否则，如果文件因 `O_TRUNC` 标志而被修改，其 `st_ctime` 和 `st_mtime` 字段被设置为当前时间。

`/proc/`pid`/fd` 目录中的文件显示 PID 为 `pid` 的进程的打开文件描述符。`/proc/`pid`/fdinfo` 目录中的文件显示有关这些文件描述符的更多信息。有关这两个目录的更多详细信息，请参见 `proc(5)`。

Linux 头文件 `<asm/fcntl.h>` 没有定义 `O_ASYNC`；相反，定义了（源自 BSD 的）同义词 `FASYNC`。

### Open file descriptions

术语“打开文件描述”是 POSIX 用来指代系统级打开文件表中条目的术语。在其他上下文中，此对象也被称为“打开文件对象”、“文件句柄”、“打开文件表条目”，或者——用内核开发者的说法——`struct file`。

当文件描述符被复制（使用 `dup(2)` 或类似方法）时，副本引用与原始文件描述符相同的打开文件描述，因此两个文件描述符共享文件偏移量和文件状态标志。这种共享也可以发生在进程之间：通过 `fork(2)` 创建的子进程继承其父进程文件描述符的副本，这些副本引用相同的打开文件描述。

每次 `open()` 打开文件都会创建一个新的打开文件描述；因此，一个文件 inode 可能对应多个打开文件描述。

在 Linux 上，可以使用 `kcmp(2)` `KCMP_FILE` 操作来测试两个文件描述符（在同一进程或两个不同进程中）是否引用相同的打开文件描述。

### NFS

NFS 底层协议存在许多不恰当之处，影响包括 `O_SYNC` 和 `O_NDELAY` 在内的其他方面。

在启用了 UID 映射的 NFS 文件系统上，`open()` 可能返回文件描述符，但例如 `read(2)` 请求会以 `EACCES` 被拒绝。这是因为客户端通过检查权限来执行 `open()`，但 UID 映射是由服务器在读写请求时执行的。

### FIFOs

打开 FIFO 的读端或写端会阻塞，直到另一端也被（由另一个进程或线程）打开。有关更多详细信息，请参见 `fifo(7)`。

### File access mode

与可以在 `flags` 中指定的其他值不同，*访问模式*值 `O_RDONLY`、`O_WRONLY` 和 `O_RDWR` 不指定单独的位。相反，它们定义 `flags` 的低两位，并分别定义为 0、1 和 2。换句话说，`O_RDONLY | O_WRONLY` 的组合是逻辑错误，并且肯定与 `O_RDWR` 含义不同。

Linux 在 `flags` 中保留特殊的非标准访问模式 3（二进制 11）来表示：检查文件的读和写权限，并返回一个不能用于读或写的文件描述符。此非标准访问模式被某些 Linux 驱动程序用于返回仅用于设备特定 `ioctl(2)` 操作的文件描述符。

### Rationale for openat() and other directory file descriptor APIs

`openat()` 以及其他接受目录文件描述符参数的系统调用和库函数（即 `execveat(2)`、`faccessat(2)`、`fanotify_mark(2)`、`fchmodat(2)`、`fchownat(2)`、`fspick(2)`、`fstatat(2)`、`futimesat(2)`、`linkat(2)`、`mkdirat(2)`、`mknodat(2)`、`mount_setattr(2)`、`move_mount(2)`、`name_to_handle_at(2)`、`open_tree(2)`、`openat2(2)`、`readlinkat(2)`、`renameat(2)`、`renameat2(2)`、`statx(2)`、`symlinkat(2)`、`unlinkat(2)`、`utimensat(2)`、`mkfifoat(3)` 和 `scandirat(3)`）解决了它们之前的旧接口的两个问题。这里以 `openat()` 调用为例进行解释，但其他接口的理由类似。

首先，`openat()` 允许应用程序避免使用 `open()` 打开当前工作目录以外目录中的文件时可能发生的竞争条件。这些竞争条件源于以下事实：提供给 `open()` 的目录前缀的某个组件可能与 `open()` 调用并行地被更改。例如，假设我们希望如果文件 `dir1/dir2/xxx` 存在，则创建文件 `dir1/dir2/xxx.dep`。问题在于，在存在性检查和文件创建步骤之间，`dir1` 或 `dir2`（可能是符号链接）可能被修改为指向不同的位置。通过为目标目录打开文件描述符，然后将该文件描述符指定为（例如）`fstatat(2)` 和 `openat()` 的 `dirfd` 参数，可以避免此类竞争。使用 `dirfd` 文件描述符还有其他好处：

- 文件描述符是对目录的稳定引用，即使目录被重命名；
- 打开的文件描述符阻止底层文件系统被卸载，就像进程在文件系统上有当前工作目录时一样。

其次，`openat()` 允许通过应用程序维护的文件描述符实现每线程“当前工作目录”。（此功能也可以通过基于 `/proc/self/fd/`dirfd 的技巧获得，但效率较低。）

这些 API 的 `dirfd` 参数可以通过使用 `open()` 或 `openat()` 打开目录（使用 `O_RDONLY` 或 `O_PATH` 标志）来获得。或者，可以通过将 `dirfd(3)` 应用于使用 `opendir(3)` 创建的目录流来获得这样的文件描述符。

当这些 API 的 `dirfd` 参数为 `AT_FDCWD` 或指定的路径名是绝对路径时，它们以与相应的传统 API 相同的方式处理其路径名参数。然而，在这种情况下，其中一些 API 有一个 `flags` 参数，提供对相应传统 API 不可用的功能的访问。

### O_DIRECT

`O_DIRECT` 标志可能对用户空间缓冲区的长度和地址以及 I/O 的文件偏移量施加对齐限制。在 Linux 中，对齐限制因文件系统和内核版本而异，也可能完全不存在。对未对齐的 `O_DIRECT` I/O 的处理也各不相同；它们可以以 `EINVAL` 失败或回退到缓冲 I/O。

自 Linux 6.1 起，可以使用 `statx(2)` 使用 `STATX_DIOALIGN` 标志查询文件的 `O_DIRECT` 支持和对齐限制。对 `STATX_DIOALIGN` 的支持因文件系统而异；参见 `statx(2)`。

某些文件系统提供自己的接口来查询 `O_DIRECT` 对齐限制，例如 `xfsctl(3)` 中的 `XFS_IOC_DIOINFO` 操作。在可用时，应改用 `STATX_DIOALIGN`。

如果上述都不可用，则只能从文件系统、单个文件、底层存储设备和内核版本的已知特征来推断直接 I/O 支持和对齐限制。在 Linux 2.4 中，大多数基于块设备的文件系统要求文件偏移量以及所有 I/O 段的长度和内存地址是文件系统块大小（通常为 4096 字节）的倍数。在 Linux 2.6.0 中，这放宽为块设备的逻辑块大小（通常为 512 字节）。块设备的逻辑块大小可以使用 `ioctl(2)` `BLKSSZGET` 操作确定，或从 shell 使用以下命令确定：

```sh
blockdev --getss
```

如果内存缓冲区是私有映射（即任何使用 `mmap(2)` `MAP_PRIVATE` 标志创建的映射；这包括在堆上分配的内存和静态分配的缓冲区），则 `O_DIRECT` I/O 绝不应与 `fork(2)` 系统调用并发运行。任何此类 I/O，无论是通过异步 I/O 接口提交还是从进程中的另一个线程提交，都应在调用 `fork(2)` 之前完成。未能这样做可能导致数据损坏以及父进程和子进程中的未定义行为。当 `O_DIRECT` I/O 的内存缓冲区是使用 `shmat(2)` 或带有 `MAP_SHARED` 标志的 `mmap(2)` 创建时，此限制不适用。当内存缓冲区已通过 `madvise(2)` 建议为 `MADV_DONTFORK`，确保在 `fork(2)` 之后子进程无法使用它时，此限制也不适用。

`O_DIRECT` 标志在 SGI IRIX 中引入，其对齐限制类似于 Linux 2.4 的限制。IRIX 还有一个 `fcntl(2)` 调用用于查询适当的对齐和大小。FreeBSD 4.x 引入了同名标志，但没有对齐限制。

Linux 2.4.10 中添加了 `O_DIRECT` 支持。较旧的 Linux 内核只是忽略此标志。某些文件系统可能不实现该标志，在这种情况下，如果使用它，`open()` 会失败并返回错误 `EINVAL`。

应用程序应避免将 `O_DIRECT` 和对同一文件的常规 I/O 混合使用，尤其是对同一文件中重叠的字节区域。即使文件系统正确处理这种情况下的一致性问题，整体 I/O 吞吐量也可能比单独使用任一模式更慢。同样，应用程序应避免将对文件的 `mmap(2)` 与对同一文件的直接 I/O 混合使用。

`O_DIRECT` 在 NFS 上的行为将与本地文件系统不同。较旧的内核或以某些方式配置的内核可能不支持此组合。NFS 协议不支持将该标志传递给服务器，因此 `O_DIRECT` I/O 将仅在客户端绕过页缓存；服务器仍可能缓存 I/O。客户端要求服务器使 I/O 同步，以保持 `O_DIRECT` 的同步语义。在某些情况下，某些服务器性能会很差，尤其是在 I/O 大小较小时。某些服务器还可能被配置为向客户端谎称 I/O 已到达稳定存储；这将在服务器电源故障时以一定的数据完整性风险为代价来避免性能损失。Linux NFS 客户端不对 `O_DIRECT` I/O 施加对齐限制。

总之，`O_DIRECT` 是一个可能强大的工具，应谨慎使用。建议应用程序将 `O_DIRECT` 的使用视为一种性能选项，默认情况下禁用它。

## BUGS

目前，无法在调用 `open()` 时通过指定 `O_ASYNC` 来启用信号驱动的 I/O；请使用 `fcntl(2)` 来启用此标志。

在尝试确定内核是否支持 `O_TMPFILE` 功能时，必须检查两个不同的错误码：`EISDIR` 和 `ENOENT`。

## SEE ALSO

`chmod(2)`、`chown(2)`、`close(2)`、`dup(2)`、`fcntl(2)`、`link(2)`、`lseek(2)`、`mknod(2)`、`mmap(2)`、`mount(2)`、`open_by_handle_at(2)`、`openat2(2)`、`read(2)`、`socket(2)`、`stat(2)`、`umask(2)`、`unlink(2)`、`write(2)`、`fopen(3)`、`acl(5)`、`fifo(7)`、`inode(7)`、`path_resolution(7)`、`symlink(7)`

## COLOPHON

此页面是 *man-pages*（Linux 内核和 C 库用户空间接口文档）项目的一部分。有关该项目的信息，请访问 ⟨[https://www.kernel.org/doc/man-pages/](https://www.kernel.org/doc/man-pages/)⟩。如果你对此手册页有错误报告，请参见 ⟨[https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING](https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING)⟩。此页面取自 2026-09-09 从 ⟨[https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/](https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/)⟩ 获取的 tarball man-pages-6.19.tar.gz。如果你发现此 HTML 版本页面中的任何渲染问题，或者你认为有更好或更最新的页面来源，或者你对此 COLOPHON 中的信息（*不*属于原始手册页的一部分）有更正或改进，请发送邮件至 man-pages@man7.org。

Linux man-pages 6.19            2026-02-08                        *open*(2)