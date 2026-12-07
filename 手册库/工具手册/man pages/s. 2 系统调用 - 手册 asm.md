# 系统调用

> 所有库均为：标准 C 库（`libc`，`-lc`）

## execve - 创建新进程

### 概要

```c
#include <unistd.h>

int execve(const char *path, char *const _Nullable argv[],
           char *const _Nullable envp[]);
```

### 描述

`execve()` 执行 `path` 所引用的程序。这会导致调用进程当前正在运行的程序被新程序替换，并使用新初始化的栈、堆以及（已初始化和未初始化的）数据段。

`path` 必须是二进制可执行文件，或以如下形式的一行开头的“解释器脚本”：

```sh
#!interpreter [optional-arg]
```

`argv` 是指向字符串的指针数组，作为新程序的命令行参数传递。按照惯例，其中第一个字符串（即 `argv[0]`）应包含与被执行文件相关联的文件名。`argv` 数组必须由空指针终止。（因此，在新程序中，`argv[argc]` 将是空指针。）

`envp` 是指向字符串的指针数组，按惯例形式为 `key=value`，作为新程序的环境传递。`envp` 数组必须由空指针终止。

新程序的 `main` 函数在定义为以下形式时，可访问参数向量和环境：

```c
int main(int argc, char *argv[], char *envp[])
```

如果 `path` 引用的程序文件上设置了设置用户/组 ID 位，则调用进程的有效用户/组 ID 会改为该程序文件所有者的用户/组 ID。

如果以下任一条件为真，则不执行上述有效 ID 转换（即忽略设置用户 ID 和设置组 ID 位）：

- 调用线程设置了 `no_new_privs` 属性（参见 [`prctl(2)`]）；

- 底层文件系统以 `nosuid` 挂载（[`mount(2)`] 的 `MS_NOSUID` 标志）；或

- 调用进程正在被 ptrace。

如果上述任一条件为真，程序文件的能力（参见 [`capabilities(7)`]）也会被忽略。

进程的有效用户/组 ID 会复制到保存的设置用户/组 ID。此复制发生在因设置用户 ID 和设置组 ID 模式位而发生的任何有效 ID 更改之后。

进程的实际 UID 和实际 GID，以及其补充组 ID，不会因调用 `execve()` 而改变。

如果可执行文件是包含共享库桩的 a.out 动态链接二进制可执行文件，则在执行开始时调用 Linux 动态链接器 [`ld.so(8)`]，以将所需的共享对象载入内存并将可执行文件与它们链接。

如果可执行文件是动态链接的 ELF 可执行文件，则使用 `PT_INTERP` 段中命名的解释器来加载所需的共享对象。对于与 glibc 链接的二进制文件，该解释器通常是 `/lib/ld-linux.so.2`（参见 [`ld-linux.so(8)`]）。

## rename、renameat、renameat2 - 更改文件的名称或位置

https://man7.org/linux/man-pages/man2/rename.2.html

### 概要

```c
#include <stdio.h>

int rename(const char *oldpath, const char *newpath);

#include <fcntl.h>           /* AT_* 常量的定义 */
#include <stdio.h>

int renameat(int olddirfd, const char *oldpath,
             int newdirfd, const char *newpath);
int renameat2(int olddirfd, const char *oldpath,
              int newdirfd, const char *newpath, unsigned int flags);
```

`rename()` 重命名文件，必要时在目录之间移动它。

> 仅检查目录权限，而非文件权限

## unlink、unlinkat - 删除一个名称，可能还会删除该名称所引用的文件

https://man7.org/linux/man-pages/man2/unlink.2.html

### 概要

```c
#include <unistd.h>

int unlink(const char *path);

#include <fcntl.h>           /* AT_* 常量的定义 */
#include <unistd.h>

int unlinkat(int dirfd, const char *path, int flags);
```

> 仅检查目录权限，而非文件权限

## exit - 终止调用线程

- https://man7.org/linux/man-pages/man2/exit.2.html
- https://syscall.sh/x64/exit/

### 概要

```c
#include <sys/syscall.h>  /* SYS_* 常量的定义 */
#include <unistd.h>

[[noreturn]] long syscall(SYS_exit, int status);
```

```asm
/**
exit(
    int status : rdi = 0
    syscall : rax = 60
)
 */
 
mov rdi, 0
mov rax, 60
syscall
```

### 描述

`exit()` 终止调用线程。

与 “_exit(3)” 相比，`exit()` 系统调用仅终止调用线程；仅当这是线程组中的最后一个线程时，才会执行诸如重新设置子进程的父进程或将 `SIGCHLD` 发送给父进程等操作。

### 返回值

`exit()` 不会返回。

https://man7.org/linux/man-pages/man2/_exit.2.html

## `_exit`、`_Exit`——终止调用进程

### 概要

```c
#include <unistd.h>

[[noreturn]] void _exit(int status);

#include <stdlib.h>

[[noreturn]] void _Exit(int status);
```

### 描述

`_exit()` 会“立即”终止调用进程。属于该进程的所有打开的文件描述符都会被关闭。该进程的子进程由 `init(1)`（或通过 `prctl(2)` 的 `PR_SET_CHILD_SUBREAPER` 操作定义的最近“subreaper”进程）继承。该进程的父进程会收到 `SIGCHLD` 信号。

值 `status & 0xFF` 作为进程的退出状态返回给父进程，父进程可使用 `wait(2)` 系列调用之一收集该状态。

函数 `_Exit()` 等价于 `_exit()`。

## write - 向文件描述符写入

### SYNOPSIS

```c
#include <unistd.h>

ssize_t write(size_t count;
              int fd, const void buf[count], size_t count);
```

```asm
/** 
write (
    int fd : rdi = 1 # stdout
    void *buf : rsi = *(rsp + 16) # 即 argv[1]
    size_t count : rdx = 64 
    syscall : rax = 1
) -> 写入字节数 : rax
 */

mov rdi, 1  
mov rsi, [rsp + 16]
mov rdx, 64
mov rax, 1
syscall
```

### DESCRIPTION

`write()` 从缓冲区 `buf` 开始，向文件描述符 `fd` 所引用的文件写入最多 `count` 字节。

写入的字节数可能少于 `count`，例如，底层物理介质空间不足，或遇到 `RLIMIT_FSIZE` 资源限制（参见 `setrlimit(2)`），或者调用在写入少于 `count` 字节后被执行信号处理程序中断。（另见 `pipe(7)`。）
> 短写

对于可定位文件（即可以对其应用 `lseek(2)` 的文件，例如普通文件），写入发生在文件偏移处，并且文件偏移按实际写入的字节数递增。如果文件是以 `O_APPEND` 方式 `open(2)` 打开的，则写入前会先将文件偏移设置为文件末尾。文件偏移的调整与写操作作为一个原子步骤执行。

### RETURN VALUE

成功时，返回写入的字节数。出错时，返回 -1，并设置 `errno` 以指示错误。

注意，成功的 `write()` 可能传输少于 `count` 字节。这种部分写入可能因各种原因发生；例如，磁盘设备上没有足够空间写入所有请求的字节，或者对套接字、管道或类似对象的阻塞 `write()` 在传输了部分字节之后、但在传输完所有请求字节之前被执行信号处理程序中断。发生部分写入时，调用者可以再次调用 `write()` 来传输剩余字节。后续调用要么传输更多字节，要么可能导致错误（例如，如果磁盘现在已满）。

### NOTES

`write()` 成功返回并不保证数据已提交到磁盘。在某些文件系统（包括 NFS）上，它甚至不保证已成功为数据保留空间。在这种情况下，某些错误可能会延迟到未来的 `write()`、`fsync(2)` 甚至 `close(2)` 时才报告。唯一能确定的方法是，在写完所有数据后调用 `fsync(2)`。

## read - 从文件描述符读取

### SYNOPSIS

```c
#include <unistd.h>

ssize_t read(size_t count;
             int fd, void buf[count], size_t count);
```

```asm
/** 
read ( # 读取到栈
    int fd : rdi = 0 # stdin
    void *buf : rsi = rsp
    size_t count : rdx = 128 
    syscall : rax = 0
) -> 读取字节数 : rax
 */

sub rsp, 128 # 分配栈

mov rdi, 0
mov rsi, rsp
mov rdx, 128
mov rax, 0
syscall

... 
add rsp, 128 # 还原栈
```

### DESCRIPTION

`read()` 尝试从文件描述符 `fd` 读取最多 `count` 个字节到从 `buf` 开始的缓冲区中。

对于支持定位的文件，读取操作从文件偏移量开始，且文件偏移量增加读取的字节数。如果文件偏移量位于或超过文件末尾，则不读取任何字节，`read()` 返回零。

### RETURN VALUE

成功时，返回读取的字节数（零表示文件结束），并且文件位置前进相应的字节数。如果该数字小于请求的字节数，这不是错误；例如，这可能是因为目前实际可用的字节数较少（也许是因为我们接近文件末尾，或者因为我们正在从管道或终端读取），或者是因为 `read()` 被信号中断。另请参见注意部分。

出错时，返回 -1，并设置 `errno` 以指示错误。

## `open`、`openat`、`creat` - 打开并可能创建文件

### SYNOPSIS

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

```c
// fcntl.h
#define O_RDONLY	0
#define O_WRONLY	(1 << 0)
#define O_RDWR		(1 << 1)
```

```asm
/**
open(
    char *path : rdi = rsp + 16 # argv[1]
    int flags : rsi = 0 # O_RDONLY
    syscall : rax = 2
) -> 文件描述符 : rax
 */

mov rdi, [rsp + 16]
mov rsi, 0
mov rax, 2
syscall
```

### DESCRIPTION

`open()` 系统调用打开由 `path` 指定的文件。如果指定的文件不存在，它可以选择性地（如果在 `flags` 中指定了 `O_CREAT`）由 `open()` 创建。

`open()` 的返回值是一个文件描述符，一个小的非负整数，它是进程打开文件描述符表中某个条目的索引。文件描述符用于后续系统调用（`read(2)`、`write(2)`、`lseek(2)`、`fcntl(2)` 等）以引用打开的文件。成功调用返回的文件描述符将是当前未被进程打开的最小编号的文件描述符。

默认情况下，新文件描述符被设置为在 `execve(2)` 期间保持打开（即 `fcntl(2)` 中描述的 `FD_CLOEXEC` 文件描述符标志初始为禁用）；下面描述的 `O_CLOEXEC` 标志可用于更改此默认值。文件偏移量被设置为文件的开头（参见 `lseek(2)`）。

对 `open()` 的调用会创建一个新的*打开文件描述*，即系统级打开文件表中的一个条目。打开文件描述记录文件偏移量和文件状态标志（见下文）。文件描述符是对打开文件描述的引用；如果 `path` 随后被删除或修改为引用不同的文件，此引用不受影响。有关打开文件描述的更多详细信息，请参见 NOTES。

`flags` 参数必须包含以下*访问模式*之一：`O_RDONLY`、`O_WRONLY` 或 `O_RDWR`。它们分别请求以只读、只写或读写方式打开文件。

此外，零个或多个文件创建标志和文件状态标志可以在 `flags` 中按位或。*文件创建标志*是 `O_CLOEXEC`、`O_CREAT`、`O_DIRECTORY`、`O_EXCL`、`O_NOCTTY`、`O_NOFOLLOW`、`O_TMPFILE` 和 `O_TRUNC`。*文件状态标志*是下面列出的所有其余标志。这两组标志之间的区别在于，文件创建标志影响打开操作本身的语义，而文件状态标志影响后续 I/O 操作的语义。文件状态标志可以被检索并且（在某些情况下）被修改；有关详细信息，请参见 `fcntl(2)`。
