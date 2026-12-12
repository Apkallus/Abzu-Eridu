https://man7.org/linux/man-pages/man3/open.3p.html

# `open`, `openat` — 打开文件

## 概要

```c
#include <sys/stat.h>
#include <fcntl.h>

int open(const char *path, int oflag, ...);
int openat(int fd, const char *path, int oflag, ...);
```

## 描述

`open()` 函数应在文件与文件描述符之间建立连接。它应创建一个引用文件的打开文件描述，以及一个引用该打开文件描述的文件描述符。文件描述符由其他 I/O 函数用于引用该文件。`path` 参数指向命名该文件的路径名。

`open()` 函数应返回命名文件的文件描述符，按“第 2.14 节 文件描述符分配”所述进行分配。打开文件描述是新的，因此文件描述符不应与系统中任何其他进程共享它。与新文件描述符关联的 `FD_CLOEXEC` 文件描述符标志应被清除，除非 `oflag` 中设置了 `O_CLOEXEC` 标志。

用于标记文件内当前位置的文件偏移量应设置为文件开头。

打开文件描述的文件状态标志和文件访问模式应根据 `oflag` 的值设置。

`oflag` 的值由以下列表中标志的按位包含 OR 构造，这些标志定义在 `<fcntl.h>` 中。应用程序应在 `oflag` 的值中恰好指定以下前五个值（文件访问模式）之一：

- `O_EXEC`  
    仅打开以执行（非目录文件）。如果将此标志应用于目录，结果未指定。

- `O_RDONLY`  
    仅打开以读取。

- `O_RDWR`  
    打开以读取和写入。如果将此标志应用于 FIFO，结果未定义。

- `O_SEARCH`  
    仅打开目录以搜索。如果将此标志应用于非目录文件，结果未指定。

- `O_WRONLY`  
    仅打开以写入。

可使用以下任意组合：

- `O_APPEND`  
    如果设置，每次写入前文件偏移量应设置为文件末尾。

- `O_CLOEXEC`  
    如果设置，应设置新文件描述符的 `FD_CLOEXEC` 标志。

- `O_CREAT`  
    如果文件存在，此标志无效，除非下文 `O_EXCL` 中另有说明。否则，如果未设置 `O_DIRECTORY`，文件应创建为常规文件；文件的用户 ID 应设置为进程的有效用户 ID；文件的组 ID 应设置为文件父目录的组 ID 或进程的有效组 ID；文件模式（参见 `<sys/stat.h>`）的访问权限位应设置为 `oflag` 参数后参数的值（取 `mode_t` 类型），并按如下方式修改：对文件模式位与进程文件模式创建掩码的补码中的对应位执行按位 AND。因此，文件模式中对应文件模式创建掩码位已设置的所有位都会被清除。当设置文件权限位之外的位时，效果未指定。`oflag` 参数后的参数不影响文件是以读取、写入还是两者方式打开。实现应提供一种方式将文件的组 ID 初始化为父目录的组 ID。实现可以但不必提供一种实现定义的方式将文件的组 ID 初始化为调用进程的有效组 ID。

- `O_DIRECTORY`  
    如果 `path` 解析为非目录文件，则失败并将 `errno` 设置为 `[ENOTDIR]`。

- `O_DSYNC`  
    文件描述符上的写 I/O 操作应按同步 I/O 数据完整性完成定义完成。

- `O_EXCL`  
    如果设置了 `O_CREAT` 和 `O_EXCL`，且文件存在，`open()` 应失败。对文件存在性的检查和文件不存在时的创建，相对于在同一目录中使用 `O_EXCL` 和 `O_CREAT` 命名相同文件名的其他线程执行 `open()` 应是原子的。如果设置了 `O_EXCL` 和 `O_CREAT`，且 `path` 命名符号链接，`open()` 应失败并将 `errno` 设置为 `[EEXIST]`，无论符号链接内容如何。如果设置了 `O_EXCL` 但未设置 `O_CREAT`，结果未定义。

- `O_NOCTTY`  
    如果设置且 `path` 标识终端设备，`open()` 不应使该终端设备成为进程的控制终端。如果 `path` 不标识终端设备，应忽略 `O_NOCTTY`。

- `O_NOFOLLOW`  
    如果 `path` 命名符号链接，则失败并将 `errno` 设置为 `[ELOOP]`。

- `O_NONBLOCK`  
    使用 `O_RDONLY` 或 `O_WRONLY` 打开 FIFO 时：

    - 如果设置了 `O_NONBLOCK`，仅读取的 `open()` 应立即返回而不延迟。仅写入的 `open()` 如果当前没有进程打开文件以读取，应返回错误。

    - 如果清除了 `O_NONBLOCK`，仅读取的 `open()` 应阻塞调用线程，直到有线程打开文件以写入。仅写入的 `open()` 应阻塞调用线程，直到有线程打开文件以读取。

    打开支持非阻塞打开的特殊块或字符特殊文件时：

    - 如果设置了 `O_NONBLOCK`，`open()` 函数应返回而不阻塞等待设备就绪或可用。设备的后续行为取决于设备。

    - 如果清除了 `O_NONBLOCK`，`open()` 函数应阻塞调用线程，直到设备就绪或可用后再返回。

    否则，`O_NONBLOCK` 标志不应导致错误，但文件状态标志是否包含 `O_NONBLOCK` 标志未指定。

- `O_RSYNC`  
    文件描述符上的读 I/O 操作应按 `O_DSYNC` 和 `O_SYNC` 标志指定的完整性级别完成。如果 `oflag` 中同时设置了 `O_DSYNC` 和 `O_RSYNC`，文件描述符上的所有 I/O 操作应按同步 I/O 数据完整性完成定义完成。如果标志中同时设置了 `O_SYNC` 和 `O_RSYNC`，文件描述符上的所有 I/O 操作应按同步 I/O 文件完整性完成定义完成。

- `O_SYNC`  
    文件描述符上的写 I/O 操作应按同步 I/O 文件完整性完成定义完成。

    即使不支持同步输入和输出选项，也应支持常规文件的 `O_SYNC` 标志。

- `O_TRUNC`  
    如果文件存在且是常规文件，并且文件成功以 `O_RDWR` 或 `O_WRONLY` 打开，其长度应截断为 0，模式与所有者不变。对 FIFO 特殊文件或终端设备文件无效。对其他文件类型的效果是实现定义的。使用 `O_TRUNC` 而不使用 `O_RDWR` 或 `O_WRONLY` 的结果未定义。

- `O_TTY_INIT`  
    如果 `path` 标识非伪终端的终端设备，该设备尚未在任何进程中打开，且 `oflag` 中设置了 `O_TTY_INIT` 或 `O_TTY_INIT` 的值为零，`open()` 应将任何非标准 `termios` 结构终端参数设置为提供符合行为的状态；参见 POSIX.1‐2017 的 Base Definitions 卷“第 11.2 节 可设置的参数”。如果设备已在任何进程中打开，`O_TTY_INIT` 是否有任何效果未指定。如果 `path` 标识尚未在任何进程中打开的伪终端从端，`open()` 应将任何非标准 `termios` 结构终端参数设置为提供符合行为的状态，无论是否设置了 `O_TTY_INIT`。如果 `path` 不标识终端设备，应忽略 `O_TTY_INIT`。

如果设置了 `O_CREAT` 和 `O_DIRECTORY` 且请求的访问模式既不是 `O_WRONLY` 也不是 `O_RDWR`，结果未指定。

如果设置了 `O_CREAT` 且文件之前不存在，成功完成后，`open()` 应将文件的最后数据访问时间戳、最后数据修改时间戳和最后文件状态变更时间戳，以及父目录的最后数据修改时间戳和最后文件状态变更时间戳标记为更新。

如果设置了 `O_TRUNC` 且文件之前确实存在，成功完成后，`open()` 应将文件的最后数据修改时间戳和最后文件状态变更时间戳标记为更新。

如果同时设置了 `O_SYNC` 和 `O_DSYNC` 标志，效果如同只设置了 `O_SYNC` 标志。

如果 `path` 引用 STREAMS 文件，`oflag` 可由 `O_NONBLOCK` 与 `O_RDONLY`、`O_WRONLY` 或 `O_RDWR` 之一进行 OR 构造。其他标志值不适用于 STREAMS 设备，对其无效。`O_NONBLOCK` 的值影响 STREAMS 驱动程序的操作以及应用于与 STREAMS 文件关联的文件描述符的某些函数。对于 STREAMS 驱动程序，`O_NONBLOCK` 的实现取决于设备。

应用程序应确保自系统启动以来或自上次打开设备的进程关闭设备以来，首次打开终端设备时指定 `O_TTY_INIT` 标志。应用程序打开伪终端时无需指定 `O_TTY_INIT` 标志。如果 `path` 命名伪终端设备的主端，则 `open()` 是否锁定从端使其无法打开未指定。符合标准的应用程序应在打开从端之前调用 `unlockpt()`。

可在 `off_t` 类型对象中正确表示的最大值应建立为打开文件描述中的偏移最大值。

`openat()` 函数应等价于 `open()` 函数，除非 `path` 指定相对路径。在这种情况下，要打开的文件相对于与文件描述符 `fd` 关联的目录确定，而不是当前工作目录。如果与文件描述符关联的打开文件描述的访问模式不是 `O_SEARCH`，函数应使用文件描述符底层目录的当前权限检查是否允许目录搜索。如果访问模式是 `O_SEARCH`，函数不应执行检查。

`oflag` 参数和可选的第四参数完全对应于 `open()` 的参数。

如果 `openat()` 在 `fd` 参数中传入特殊值 `AT_FDCWD`，应使用当前工作目录，行为应与调用 `open()` 相同。

## 返回值

成功完成后，这些函数应打开文件并返回表示文件描述符的非负整数。否则，这些函数应返回 -1 并设置 `errno` 以指示错误。如果返回 -1，不应创建或修改任何文件。

## 错误

这些函数应在以下情况下失败：

- `EACCES`  
    路径前缀某组件的搜索权限被拒绝，或文件存在且 `oflag` 指定的权限被拒绝，或文件不存在且要创建文件的父目录写权限被拒绝，或指定了 `O_TRUNC` 且写权限被拒绝。

- `EEXIST`  
    设置了 `O_CREAT` 和 `O_EXCL`，且命名文件存在。

- `EINTR`  
    `open()` 期间捕获到信号。

- `EINVAL`  
    实现不支持此文件的同步 I/O。

- `EIO`  
    `path` 参数命名 STREAMS 文件，且 `open()` 期间发生挂断或错误。

- `EISDIR`  
    命名文件是目录，且 `oflag` 包含 `O_WRONLY` 或 `O_RDWR`，或包含不带 `O_DIRECTORY` 的 `O_CREAT`。

- `ELOOP`  
    解析 `path` 参数期间遇到符号链接循环，或指定了 `O_NOFOLLOW` 且 `path` 参数命名符号链接。

- `EMFILE`  
    当前已打开进程可用的所有文件描述符。

- `ENAMETOOLONG`  
    路径名某组件的长度超过 `{NAME_MAX}`。

- `ENFILE`  
    系统中当前打开的文件数已达到允许的最大值。

- `ENOENT`  
    未设置 `O_CREAT` 且 `path` 某组件不命名现有文件，或设置了 `O_CREAT` 且 `path` 的路径前缀某组件不命名现有文件，或 `path` 指向空字符串。

- `ENOENT` 或 `ENOTDIR`  
    设置了 `O_CREAT`，且 `path` 参数包含至少一个非斜杠字符并以一个或多个尾部斜杠字符结尾。如果去掉尾部斜杠字符的 `path` 会命名现有文件，则不应发生 `[ENOENT]` 错误。

- `ENOSR`  
    `path` 参数命名基于 STREAMS 的文件，且系统无法分配 STREAM。

- `ENOSPC`  
    将包含新文件的目录或文件系统无法扩展，文件不存在，且指定了 `O_CREAT`。

- `ENOTDIR`  
    路径前缀某组件命名现有文件，该文件既不是目录也不是指向目录的符号链接；或未指定 `O_CREAT` 和 `O_EXCL`，`path` 参数包含至少一个非斜杠字符并以一个或多个尾部斜杠字符结尾，且最后路径名组件命名现有文件，该文件既不是目录也不是指向目录的符号链接；或指定了 `O_DIRECTORY` 且 `path` 参数解析为非目录文件。

- `ENXIO`  
    设置了 `O_NONBLOCK`，命名文件是 FIFO，设置了 `O_WRONLY`，且没有进程打开文件以读取。

- `ENXIO`  
    命名文件是字符特殊文件或块特殊文件，且与此特殊文件关联的设备不存在。

- `EOVERFLOW`  
    命名文件是常规文件，且文件大小无法在 `off_t` 类型对象中正确表示。

- `EROFS`  
    命名文件驻留在只读文件系统上，且 `oflag` 参数中设置了 `O_WRONLY`、`O_RDWR`、`O_CREAT`（如果文件不存在）或 `O_TRUNC`。

`openat()` 函数应在以下情况下失败：

- `EACCES`  
    与 `fd` 关联的打开文件描述的访问模式不是 `O_SEARCH`，且 `fd` 底层目录的权限不允许目录搜索。

- `EBADF`  
    `path` 参数未指定绝对路径，且 `fd` 参数既不是 `AT_FDCWD` 也不是为读取或搜索打开的有效文件描述符。

- `ENOTDIR`  
    `path` 参数不是绝对路径，且 `fd` 是与非目录文件关联的文件描述符。

这些函数可能在以下情况下失败：

- `EAGAIN`  
    `path` 参数命名已锁定的伪终端设备的从端。

- `EINVAL`  
    `oflag` 参数的值无效。

- `ELOOP`  
    解析 `path` 参数期间遇到的符号链接超过 `{SYMLOOP_MAX}` 个。

- `ENAMETOOLONG`  
    路径名长度超过 `{PATH_MAX}`，或符号链接的路径名解析产生长度超过 `{PATH_MAX}` 的中间结果。

- `ENOMEM`  
    `path` 参数命名 STREAMS 文件，且系统无法分配资源。

- `EOPNOTSUPP`  
    `path` 参数命名套接字。

- `ETXTBSY`  
    文件是正在执行的纯过程（共享文本）文件，且 `oflag` 为 `O_WRONLY` 或 `O_RDWR`。

*以下各节为参考性内容。*

## 示例

### 由所有者打开文件以写入

以下示例打开文件 `/tmp/file`，如果文件不存在则创建它，如果存在则将其长度截断为 0。在前一种情况下，如果调用创建新文件，文件模式中的访问权限位设置为允许所有者读写，并允许组成员和其他用户只读。

如果对 `open()` 的调用成功，文件以写入方式打开。

```c
#include <fcntl.h>
...
int fd;
mode_t mode = S_IRUSR | S_IWUSR | S_IRGRP | S_IROTH;
char *pathname = "/tmp/file";
...
fd = open(pathname, O_WRONLY | O_CREAT | O_TRUNC, mode);
...
```

### 使用存在性检查打开文件

以下示例使用 `open()` 函数尝试创建 `LOCKFILE` 文件并以写入方式打开它。由于 `open()` 函数指定了 `O_EXCL` 标志，如果文件已存在，调用失败。在这种情况下，程序假定其他人正在更新密码文件并退出。

```c
#include <fcntl.h>
#include <stdio.h>
#include <stdlib.h>

#define LOCKFILE "/etc/ptmp"
...
int pfd; /* 整数，用于 open() 调用返回的文件描述符。 */
...
if ((pfd = open(LOCKFILE, O_WRONLY | O_CREAT | O_EXCL,
    S_IRUSR | S_IWUSR | S_IRGRP | S_IROTH)) == -1)
{
    fprintf(stderr, "Cannot open /etc/ptmp. Try again later.\n");
    exit(1);
}
...
```

### 打开文件以写入

以下示例打开文件以写入，如果文件不存在则创建它。如果文件确实存在，系统将文件截断为零字节。

```c
#include <fcntl.h>
#include <stdio.h>
#include <stdlib.h>

#define LOCKFILE "/etc/ptmp"
...
int pfd;
char pathname[PATH_MAX+1];
...
if ((pfd = open(pathname, O_WRONLY | O_CREAT | O_TRUNC,
    S_IRUSR | S_IWUSR | S_IRGRP | S_IROTH)) == -1)
{
    perror("Cannot open output file\n"); exit(1);
}
...
```

## 应用用法

POSIX.1‐2008 不要求在首次打开时自动将终端参数设置为任何状态，也不要求在最后一次关闭后重置它们。不符合标准的应用程序可能将终端设备留在某种状态，使下一个使用该设备的进程发现它处于不符合标准的状态，却无法确定这一点。为确保设备设置为符合标准的初始状态，执行终端（非伪终端）首次打开的应用程序应使用 `O_TTY_INIT` 标志，将与终端关联的参数设置为符合标准的状态。

除 POSIX.1‐2017 本卷规定外，`oflag` 中允许的标志不是互斥的，可同时使用任意数量。并非所有标志组合都有意义。例如，使用 `O_SEARCH | O_CREAT` 会成功打开预先存在的目录以搜索，但如果该名称没有现有文件，则是否会创建常规文件未指定。同样，如果成功返回非目录文件描述符，该描述符是否具有如同 `O_EXEC` 的执行权限未指定（注意 `O_EXEC` 和 `O_SEARCH` 是否具有相同值未指定）。

## 原理

一些实现允许以 `O_RDWR` 打开 FIFO。由于 FIFO 可以其他方式实现，且两个文件描述符可用于相同效果，此可能性留作未定义。

关于新创建文件的组，参见 “getgroups(3p)”。

使用 `open()` 创建常规文件优于使用 `creat()`，因为后者是冗余的，仅为历史原因而包含。

在 FIFO 和目录上使用 `O_TRUNC` 标志（管道不能被 `open()`）必须允许而不产生意外副作用（例如，对 FIFO 的 `creat()` 不得移除数据）。由于终端特殊文件的缓冲区中可能存储有预输入数据，`O_TRUNC` 不应影响其内容，特别是当通常打开常规文件的程序改为打开当前控制终端时。其他文件类型，特别是实现定义的类型，留作实现定义。

POSIX.1‐2008 允许对明确列出的条件之外的条件返回 `[EACCES]`。

添加 `O_NOCTTY` 标志是为了允许应用程序避免因打开终端文件而无意中获取控制终端。POSIX.1‐2017 本卷未规定如何获取控制终端，但允许实现在未设置 `O_NOCTTY` 标志且满足 POSIX.1‐2017 Base Definitions 卷“第 11 章 通用终端接口”中规定的其他条件时，在 `open()` 上提供此功能。

在历史实现中，`O_RDONLY` 的值为零。因此，无法检测 `O_RDONLY` 与另一选项的同时存在。未来实现应将 `O_RDONLY` 和 `O_WRONLY` 编码为位标志，使得：

```c
O_RDONLY | O_WRONLY == O_RDWR
```

`O_EXEC` 和 `O_SEARCH` 被指定为五种文件访问模式中的两种。由于 `O_EXEC` 不适用于目录，`O_SEARCH` 仅适用于目录，它们的值无需不同。由于 `O_RDONLY` 历史上值为零，实现无法区分 `O_SEARCH` 和 `O_SEARCH | O_RDONLY`，`O_EXEC` 类似。

通常，如果 `path` 命名符号链接，`open()` 函数跟随符号链接。但是，当以 `O_CREAT` 和 `O_EXCL` 调用 `open()` 函数时，如果 `path` 命名现有符号链接，即使符号链接指向不存在的文件，也要求以 `[EEXIST]` 失败。此行为是必需的，以便特权应用程序可以在已知位置创建新文件，而不会因符号链接导致文件在不同位置创建。

例如，特权应用程序必须在用户可写目录（如用户主目录）中创建具有可预测名称的文件，如果用户创建具有该名称且指向系统目录中不存在文件的符号链接，则可能被破坏。如果用户可以影响文件内容，用户可以通过创建系统随后解释的新系统配置或假脱机文件来破坏系统。对指向不存在文件的符号链接的测试必须与新文件创建原子进行。

此外，如果设置了 `O_DIRECTORY` 标志，`open()` 函数拒绝打开非目录。这避免了竞态条件，即特权应用程序运行时用户可能通过替换指向敏感文件（例如设备或 FIFO）的硬链接来破坏系统，此时即使以读取方式打开文件也可能产生不良副作用。

此外，如果设置了 `O_NOFOLLOW` 标志，`open()` 函数不跟随符号链接。这避免了竞态条件，即特权应用程序运行时用户可能通过替换指向敏感文件（例如设备）的符号链接来破坏系统，此时即使以读取方式打开文件也可能产生不良副作用。

POSIX.1‐1990 标准要求新创建文件的组 ID 设置为其父目录的组 ID 或创建进程的有效组 ID。FIPS 151‐2 要求实现提供一种方式将组 ID 设置为包含目录的组 ID，但不禁止实现同时支持将组 ID 设置为创建进程有效组 ID 的方式。符合标准的应用程序不应假定将使用哪个组 ID。如果重要，应用程序可以在文件创建后使用 `chown()` 设置组 ID，或确定实现在什么条件下会设置所需的组 ID。

`openat()` 函数的目的是能够在当前工作目录之外的目录中打开文件而不暴露于竞态条件。文件路径的任何部分都可能在与 `open()` 调用并行时被更改，导致未指定行为。通过为目标目录打开文件描述符并使用 `openat()` 函数，可以保证打开的文件位于所需目录的相对位置。一些实现也将 `openat()` 函数用于其他目的。在某些情况下，如果 `oflag` 参数设置了 `O_XATTR` 位，返回的文件描述符提供对扩展属性的访问。此功能在此未标准化。

## 未来方向

无。

## 参见

- “chmod(3p)”
- “close(3p)”
- “creat(3p)”
- “dirfd(3p)”
- “dup(3p)”
- “exec(1p)”
- “fcntl(3p)”
- “fdopendir(3p)”
- “link(3p)”
- “lseek(3p)”
- “mkdtemp(3p)”
- “mknod(3p)”
- “read(3p)”
- “symlink(3p)”
- “umask(3p)”
- “unlockpt(3p)”
- “write(3p)”

POSIX.1‐2017 的 Base Definitions 卷：“第 11 章 通用终端接口”、“fcntl.h(0p)”、“sys_stat.h(0p)”、“sys_types.h(0p)”

## 版权

本文部分内容经许可以电子形式重印和复制自 IEEE Std 1003.1-2017《信息技术标准——可移植操作系统接口（POSIX）》，The Open Group Base Specifications Issue 7，2018 年版，版权所有 (C) 2018 Institute of Electrical and Electronics Engineers, Inc 和 The Open Group。如果本版本与原始 IEEE 和 The Open Group 标准之间存在任何差异，以原始 IEEE 和 The Open Group 标准为准。原始标准可在线获取：[http://www.opengroup.org/unix/online.html](http://www.opengroup.org/unix/online.html)。

本页面中出现的任何排版或格式错误很可能是在将源文件转换为 man 页面格式期间引入的。要报告此类错误，参见：[https://www.kernel.org/doc/man-pages/reporting_bugs.html](https://www.kernel.org/doc/man-pages/reporting_bugs.html)。

*IEEE/The Open Group 2017* `OPEN(3P)`