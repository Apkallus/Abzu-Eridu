# 系统调用

> 所有库均为：标准 C 库（`libc`，`-lc`）

```asm
# -1 异常退出
test rax, rax
mov rdi, 77
js exception_exit
```

---------------
---------------

## 文件内容读写

### open、openat、creat - 打开并可能创建文件

#### SYNOPSIS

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
    char *path : rdi # 文件路径，argv[1] = rsp + 16
    int flags : rsi # 打开模式，O_RDONLY 0
    [mode_t mode] : rdx # 仅设置 `O_CREAT` 或 `O_TMPFILE` 时，提供参数
    syscall : rax = 2
) -> fd
 */

mov rdi, [rsp + 16]
mov rsi, 0
mov rax, 2
syscall
```

#### DESCRIPTION

`open()` 系统调用打开由 `path` 指定的文件。如果指定的文件不存在，它可以选择性地（如果在 `flags` 中指定了 `O_CREAT`）由 `open()` 创建。

`open()` 的返回值是一个文件描述符，一个小的非负整数，它是进程打开文件描述符表中某个条目的索引。文件描述符用于后续系统调用（`read(2)`、`write(2)`、`lseek(2)`、`fcntl(2)` 等）以引用打开的文件。成功调用返回的文件描述符将是当前未被进程打开的最小编号的文件描述符。

默认情况下，新文件描述符被设置为在 `execve(2)` 期间保持打开（即 `fcntl(2)` 中描述的 `FD_CLOEXEC` 文件描述符标志初始为禁用）；下面描述的 `O_CLOEXEC` 标志可用于更改此默认值。文件偏移量被设置为文件的开头（参见 `lseek(2)`）。

对 `open()` 的调用会创建一个新的*打开文件描述*，即系统级打开文件表中的一个条目。打开文件描述记录文件偏移量和文件状态标志（见下文）。文件描述符是对打开文件描述的引用；如果 `path` 随后被删除或修改为引用不同的文件，此引用不受影响。有关打开文件描述的更多详细信息，请参见 NOTES。

`flags` 参数必须包含以下*访问模式*之一：`O_RDONLY`、`O_WRONLY` 或 `O_RDWR`。它们分别请求以只读、只写或读写方式打开文件。
- `O_RDONLY` 00
- `O_WRONLY` 01
- `O_RDWR` 02


此外，零个或多个文件创建标志和文件状态标志可以在 `flags` 中按位或。*文件创建标志*是 `O_CLOEXEC`、`O_CREAT`、`O_DIRECTORY`、`O_EXCL`、`O_NOCTTY`、`O_NOFOLLOW`、`O_TMPFILE` 和 `O_TRUNC`。*文件状态标志*是下面列出的所有其余标志。这两组标志之间的区别在于，文件创建标志影响打开操作本身的语义，而文件状态标志影响后续 I/O 操作的语义。文件状态标志可以被检索并且（在某些情况下）被修改；有关详细信息，请参见 `fcntl(2)`。


- `O_CREAT` 0100   
    如果 `path` 不存在，则将其创建为常规文件。

    新文件的所有者（用户 ID）被设置为进程的有效用户 ID。

    新文件的组所有权（组 ID）被设置为进程的有效组 ID（System V 语义）或父目录的组 ID（BSD 语义）。

    `mode` 参数指定创建新文件时要应用的文件模式位。如果在 `flags` 中既未指定 `O_CREAT` 也未指定 `O_TMPFILE`，则忽略 `mode`（因此可以指定为 0，或直接省略）。如果在 `flags` 中指定了 `O_CREAT` 或 `O_TMPFILE`，则*必须*提供 `mode` 参数；如果未提供，则会将堆栈中的一些任意字节作为文件模式应用。

    有效模式按通常方式由进程的 `umask` 修改：在没有默认 ACL 的情况下，创建文件的模式为 `(mode & ~umask)`。

    请注意，`mode` 仅适用于对新创建文件的未来访问；创建只读文件的 `open()` 调用很可能返回一个读/写文件描述符。

#### RETURN VALUE

成功时，`open()`、`openat()` 和 `creat()` 返回新的文件描述符（非负整数）。出错时，返回 -1，并设置 `errno` 以指示错误。

### read - 从文件描述符读取

#### SYNOPSIS

```c
#include <unistd.h>

ssize_t read(size_t count;
             int fd, void buf[count], size_t count);
```

```asm
/** 
read ( 
    int fd : rdi # 读取 fd，stdin = 0
    void *buf : rsi # 读取到可写段或栈
    size_t count : rdx # 读取长度
    syscall : rax = 0
) -> 读取字节数 : rax
 */

read_buf_size == 5120

read_loop:
    # 重置 read_buf 指针，仅消耗缓存
    lea read_buf_ptr, [rip + read_buf]

    mov rdi, fd
    mov rsi, read_buf_ptr
    mov rdx, read_buf_size
    mov rax, 0
    syscall

    # 移动 read_buf 指针
    add read_buf_ptr, rax

    # 若满读，继续读取。若短读，完成循环
    cmp rax, read_buf_size
    je read_loop

.section .bss
.align 16

read_buf:
    .zero read_buf_size
```

#### DESCRIPTION

`read()` 尝试从文件描述符 `fd` 读取最多 `count` 个字节到从 `buf` 开始的缓冲区中。

对于支持定位的文件，读取操作从文件偏移量开始，且文件偏移量增加读取的字节数。如果文件偏移量位于或超过文件末尾，则不读取任何字节，`read()` 返回零。

> 对于网络套接字
> - 当 fd 拥有待读取缓存时，立即短读返回
> - 当缓存为空时，阻塞等待数据

#### RETURN VALUE

成功时，返回读取的字节数（零表示文件结束），并且文件位置前进相应的字节数。如果该数字小于请求的字节数，这不是错误；例如，这可能是因为目前实际可用的字节数较少（也许是因为我们接近文件末尾，或者因为我们正在从管道或终端读取），或者是因为 `read()` 被信号中断。另请参见注意部分。

出错时，返回 -1，并设置 `errno` 以指示错误。


### write - 向文件描述符写入

#### SYNOPSIS

```c
#include <unistd.h>

ssize_t write(size_t count;
              int fd, const void buf[count], size_t count);
```

```asm
/** 
write (
    int fd : rdi # 写入 fd，stdout = 1
    void *buf : rsi # 代码段、其他可读段、栈
    size_t count : rdx # 固定或编译器标签计算
    syscall : rax = 1
) -> 写入字节数
 */

mov rdi, fd
lea rsi, [rip + write_buf]
mov rdx, write_buf_end - write_buf
mov rax, 1
syscall

write_buf:
    .ascii "HTTP/1.0 200 OK\r\n\r\n"
write_buf_end:
```

#### DESCRIPTION

`write()` 从缓冲区 `buf` 开始，向文件描述符 `fd` 所引用的文件写入最多 `count` 字节。

写入的字节数可能少于 `count`，例如，底层物理介质空间不足，或遇到 `RLIMIT_FSIZE` 资源限制（参见 `setrlimit(2)`），或者调用在写入少于 `count` 字节后被执行信号处理程序中断。（另见 `pipe(7)`。）
> 短写

对于可定位文件（即可以对其应用 `lseek(2)` 的文件，例如普通文件），写入发生在文件偏移处，并且文件偏移按实际写入的字节数递增。如果文件是以 `O_APPEND` 方式 `open(2)` 打开的，则写入前会先将文件偏移设置为文件末尾。文件偏移的调整与写操作作为一个原子步骤执行。

#### RETURN VALUE

成功时，返回写入的字节数。出错时，返回 -1，并设置 `errno` 以指示错误。

注意，成功的 `write()` 可能传输少于 `count` 字节。这种部分写入可能因各种原因发生；例如，磁盘设备上没有足够空间写入所有请求的字节，或者对套接字、管道或类似对象的阻塞 `write()` 在传输了部分字节之后、但在传输完所有请求字节之前被执行信号处理程序中断。发生部分写入时，调用者可以再次调用 `write()` 来传输剩余字节。后续调用要么传输更多字节，要么可能导致错误（例如，如果磁盘现在已满）。

#### NOTES

`write()` 成功返回并不保证数据已提交到磁盘。在某些文件系统（包括 NFS）上，它甚至不保证已成功为数据保留空间。在这种情况下，某些错误可能会延迟到未来的 `write()`、`fsync(2)` 甚至 `close(2)` 时才报告。唯一能确定的方法是，在写完所有数据后调用 `fsync(2)`。

### close - 关闭文件描述符

https://www.man7.org/linux/man-pages/man2/close.2.html

#### 概要

```c
#include <unistd.h>

int close(int fd);
```

```asm
/**
close(
    int fd : rdi # 传递 fd
    syscall : rax = 3
) -> int 执行状态
 */

mov rdi, fd
mov rax, 3
syscall
```

#### 描述

`close()` 关闭一个文件描述符，使其不再引用任何文件并且可以被重用。与该文件相关联且由进程持有的任何记录锁（参见 `fcntl(2)`）都会被移除，无论获取该锁时使用的是哪个文件描述符。这会产生一些不幸的后果，使用建议性记录锁时应格外小心。有关风险和后果以及（可能更优选的）打开文件描述锁的讨论，请参见 `fcntl(2)`。

如果 `fd` 是引用底层打开文件描述（参见 `open(2)`）的最后一个文件描述符，则与打开文件描述关联的资源会被释放；如果该文件描述符是对已使用 `unlink(2)` 删除的文件的最后一个引用，则该文件会被删除。

#### 返回值

`close()` 成功时返回零。出错时返回 -1，并设置 `errno` 以指示错误。

#### 备注

执行时关闭（close-on-exec）文件描述符标志可用于确保文件描述符在成功执行 `execve(2)` 后自动关闭；详情请参见 `fcntl(2)`。


#### 注意事项

成功的 `close` 并不保证数据已成功保存到磁盘，因为内核使用缓冲区缓存来延迟写入。通常，文件系统在关闭文件时不会刷新缓冲区。如果需要确保数据物理存储在底层磁盘上，请使用 `fsync(2)`。（此时这将取决于磁盘硬件。）

##### 多线程进程与 `close()`

当同一进程中的其他线程的系统调用可能正在使用文件描述符时，关闭这些文件描述符可能是不明智的。由于文件描述符可能被重用，存在一些晦涩的竞态条件，可能导致意外的副作用。

此外，考虑以下场景：两个线程正在对同一文件描述符执行操作：

1. 一个线程阻塞在该文件描述符上的 I/O 系统调用中。例如，它试图向一个已满的管道 `write(2)`，或试图从一个当前没有可用数据的流式套接字 `read(2)`。

2. 另一个线程关闭该文件描述符。

这种情况下的行为因系统而异。在某些系统上，当文件描述符被关闭时，阻塞的系统调用会立即返回错误。

在 Linux（可能还有其他一些系统）上，行为不同：阻塞的 I/O 系统调用持有对底层打开文件描述的引用，该引用使描述保持打开，直到 I/O 系统调用完成。（有关打开文件描述的讨论，请参见 `open(2)`。）因此，第一个线程中的阻塞系统调用可能在第二个线程执行 `close()` 之后成功完成。

> 网络程序中 socket fd 部分读取时，`close` 导致服务器发出 RST

----------------------
----------------------

## 网络

### socket - 创建通信端点

[man7](https://www.man7.org/linux/man-pages/man2/socket.2.html)
[syscall](https://syscall.sh/x64/socket/)

#### 概要

```c
#include <sys/socket.h>

int socket(int domain, int type, int protocol);
```

```asm
/**
socket(
    int domain : rdi = 2 # AF_INET
    int type : rsi = 1 # SOCK_STREAM
    int protocol : rdx = 0 # 已为单一协议，不指定协议
    syscall : rax = 41
) -> int socket fd
 */

mov rdi, 2
mov rsi, 1
mov rdx, 0
mov rax, 41
syscall
```

#### 描述

`socket()` 创建一个通信端点，并返回指向该端点的文件描述符。成功调用返回的文件描述符将是当前进程尚未打开的最低编号文件描述符。

`domain` 参数指定通信域；这选择将用于通信的协议族。这些族定义在 `<sys/socket.h>` 中。Linux 内核当前理解的格式包括：

| 名称 | 用途 | 手册页 |
|---|---|---|
| `AF_UNIX` | 本地通信 | “unix(7)” |
| `AF_LOCAL` | `AF_UNIX` 的同义词 | |
| `AF_INET` | IPv4 Internet 协议 | “ip(7)” |
| `AF_INET6` | IPv6 Internet 协议 | “ipv6(7)” |

套接字具有指定的 `type`，它指定通信语义。当前定义的类型有：

- `SOCK_STREAM`  
    TCP 提供有序、可靠、双向、基于连接的字节流。可能支持带外数据传输机制。

- `SOCK_DGRAM`  
    UDP 支持数据报（无连接、不可靠、固定最大长度的消息）。

- `SOCK_RAW`  
    提供原始网络协议访问。

`protocol` 指定要与套接字一起使用的特定协议。通常，在给定协议族内，只有单一协议支持特定套接字类型，此时 `protocol` 可指定为 0。

#### 返回值

成功时，返回新套接字的文件描述符。出错时，返回 -1，并设置 `errno` 以指示错误。


### bind - 将名称绑定到套接字

https://www.man7.org/linux/man-pages/man2/bind.2.html

#### 概要

```c
#include <sys/socket.h>

int bind(int sockfd, const struct sockaddr *addr,
         socklen_t addrlen);
```

```asm
/**
bind(
    int sockfd : rdi # 传递 socket() fd
    struct sockaddr *addr : rsi # *sockaddr_in IPV4 地址族结构指针 
    socklen_t addrlen : rdx = 16 # IPV4 地址族结构大小
    syscall : rax = 49 
) -> int 执行状态 flag
*/

mov rdi, sockfd
lea rsi, [rip + sockaddr_in]
mov rdx, 16
mov rax, 49
syscall

.section .bss
.align 16

sockaddr_in:
    .zero 16
```

#### 描述

当使用 `socket(2)` 创建套接字时，它存在于某个名称空间（地址族）中，但没有分配地址。`bind()` 将 `addr` 指定的地址分配给文件描述符 `sockfd` 引用的套接字。`addrlen` 指定 `addr` 所指向的地址结构的大小（以字节为单位）。传统上，此操作称为“将名称分配给套接字”。

通常，在 `SOCK_STREAM` 套接字可以接收连接之前，需要使用 `bind()` 分配本地地址（参见 `accept(2)`）。

名称绑定所用规则因地址族而异。详细信息请查阅第 7 节中的手册条目。
- `AF_INET`，参见 `ip(7)`
- `AF_INET6`，参见 `ipv6(7)`
- `AF_UNIX`，参见 `unix(7)`

为 `addr` 参数实际传递的结构将取决于地址族。`sockaddr` 结构的定义大致如下：

```c
struct sockaddr {
    sa_family_t     sa_family;      /* 地址族 */
    char            sa_data[];      /* 套接字地址 */
};
```
> 固定长度 2字节地址族 + 柔性数组。地址大小使用参数 `addrlen`（包含填充）。

此结构的唯一用途是转换 `addr` 中传入的结构指针，以避免编译器警告。

#### 返回值

成功时返回零。出错时返回 `-1`，并设置 `errno` 以指示错误。


#### 示例

使用 `bind()` 与 Internet 域套接字的示例可在 `getaddrinfo(3)` 中找到。

以下示例展示如何在 UNIX（`AF_UNIX`）域中绑定流套接字并接受连接：

```c
#include <err.h>
#include <stdlib.h>
#include <string.h>
#include <sys/socket.h>
#include <sys/un.h>
#include <unistd.h>

#define MY_SOCK_PATH "/somepath"
#define LISTEN_BACKLOG 50

int
main(void)
{
    int sfd, cfd;
    socklen_t peer_addr_size;
    struct sockaddr_un my_addr, peer_addr;

    sfd = socket(AF_UNIX, SOCK_STREAM, 0);
    if (sfd == -1)
        err(EXIT_FAILURE, "socket");

    memset(&my_addr, 0, sizeof(my_addr));
    my_addr.sun_family = AF_UNIX;
    strncpy(my_addr.sun_path, MY_SOCK_PATH,
            sizeof(my_addr.sun_path) - 1);

    if (bind(sfd, (struct sockaddr *) &my_addr,
             sizeof(my_addr)) == -1)
        err(EXIT_FAILURE, "bind");

    if (listen(sfd, LISTEN_BACKLOG) == -1)
        err(EXIT_FAILURE, "listen");

    /* 现在我们可以使用 accept(2) 一次接受一个传入连接。 */

    peer_addr_size = sizeof(peer_addr);
    cfd = accept(sfd, (struct sockaddr *) &peer_addr,
                 &peer_addr_size);
    if (cfd == -1)
        err(EXIT_FAILURE, "accept");

    /* 处理传入连接的代码…… */

    if (close(sfd) == -1)
        err(EXIT_FAILURE, "close");

    if (unlink(MY_SOCK_PATH) == -1)
        err(EXIT_FAILURE, "unlink");
}
```

### listen - 监听套接字上的连接

[man7](https://www.man7.org/linux/man-pages/man2/listen.2.html)
[syscall](https://syscall.sh/x64/listen/)

#### 概要

```c
#include <sys/socket.h>

int listen(int sockfd, int backlog);
```

```asm
/**
listen(
    int sockfd : rdi # 传递 fd
    int backlog : rsi = 0 # 最小队列长度
    syscall : rax = 50
) -> int 执行状态 flag
 */
 
mov rdi, sockfd
mov rsi, 0
mov rax, 50
syscall
```

#### 描述

`listen()` 将 `sockfd` 引用的套接字标记为被动套接字，即该套接字将用于通过 `accept(2)` 接受传入连接请求。

`sockfd` 参数是引用 `SOCK_STREAM` 或 `SOCK_SEQPACKET` 类型套接字的文件描述符。

`backlog` 参数定义 `sockfd` 的待处理连接队列可增长到的最大长度。如果队列已满时到达连接请求，客户端可能会收到指示 `ECONNREFUSED` 的错误；或者，如果底层协议支持重传，该请求可能被忽略，以便稍后重新尝试连接能够成功。

> `listen(3p)`
> `backlog` 参数为 `0` 可能允许套接字接受连接，在这种情况下，监听队列长度可以设置为实现定义的最小值。

#### 返回值

成功时返回零。出错时返回 -1，并设置 `errno` 以指示错误。

#### 备注

要接受连接，需执行以下步骤：

1. 使用 `socket(2)` 创建套接字。
2. 使用 `bind(2)` 将套接字绑定到本地地址，以便其他套接字可以 `connect(2)` 到它。
3. 使用 `listen()` 指定愿意接受传入连接，并设置传入连接的队列限制。
4. 使用 `accept(2)` 接受连接。


### accept, accept4 - 接受套接字上的连接

https://www.man7.org/linux/man-pages/man2/accept.2.html

#### 概要

```c
#include <sys/socket.h>

int accept(int sockfd, struct sockaddr *_Nullable restrict addr,
           socklen_t *_Nullable restrict addrlen);

#define _GNU_SOURCE             /* 参见 feature_test_macros(7) */
#include <sys/socket.h>

int accept4(int sockfd, struct sockaddr *_Nullable restrict addr,
            socklen_t *_Nullable restrict addrlen, int flags);
```

```asm
/**
accept(
    int sockfd : rdi # 传递 fd
    struct sockaddr *_Nullable restrict addr : rsi = NULL # 省略地址
    socklen_t *_Nullable restrict addrlen : rdx = NULL # 省略地址长度
    syscall : rax = 43
) -> int 接受 fd
 */

mov rdi, sockfd
mov rsi, 0
mov rdx, 0
mov rax, 43
syscall
```

#### 描述

`accept()` 系统调用用于基于连接的套接字类型（`SOCK_STREAM`、`SOCK_SEQPACKET`）。它从监听套接字 `sockfd` 的待处理连接队列中取出第一个连接请求，创建一个新的已连接套接字，并返回引用该套接字的新文件描述符。新创建的套接字不处于监听状态。原始套接字 `sockfd` 不受此调用影响。

参数 `sockfd` 是已用 `socket(2)` 创建、用 `bind(2)` 绑定到本地地址、并在 `listen(2)` 后监听连接的套接字。

参数 `addr` 是指向 `sockaddr` 结构的指针。该结构会填入通信层所知的对端套接字地址。返回地址 `addr` 的确切格式由套接字的地址族决定（参见 `socket(2)` 及各协议手册页）。当 `addr` 为 `NULL` 时，不填充任何内容；此时不使用 `addrlen`，也应将其设为 `NULL`。
> 通常 `addr` 与 `addrlen` 设置为 NULL

参数 `addrlen` 是值-结果参数：调用者必须将其初始化为 `addr` 所指向结构的大小（以字节为单位）；返回时它将包含对端地址的实际大小。

如果队列中没有待处理连接，且套接字未标记为非阻塞，`accept()` 会阻塞调用者，直到有连接到来。如果套接字标记为非阻塞且队列中没有待处理连接，`accept()` 会失败，错误为 `EAGAIN` 或 `EWOULDBLOCK`。

为了获知套接字上的传入连接，使用 `select(2)`、`poll(2)` 或 `epoll(7)`。当有新连接尝试时会投递可读事件，然后调用 `accept()` 获取该连接的套接字。或者，设置套接字在发生活动时投递 `SIGIO`；详情参见 `socket(7)`。

如果 `flags` 为 0，则 `accept4()` 与 `accept()` 相同。可以在 `flags` 中按位 OR 下列值以获得不同行为：

- `SOCK_NONBLOCK`  
  在新文件描述符引用的打开文件描述上设置 `O_NONBLOCK` 文件状态标志（参见 `open(2)`）。使用此标志可以省去额外调用 `fcntl(2)` 来达到相同结果。

- `SOCK_CLOEXEC`  
  在新文件描述符上设置执行时关闭（`FD_CLOEXEC`）标志。关于此标志可能有用的原因，参见 `open(2)` 中对 `O_CLOEXEC` 标志的描述。

#### 返回值

成功时，这些系统调用返回已接受套接字的文件描述符（非负整数）。出错时返回 -1，设置 `errno` 以指示错误，且 `addrlen` 保持不变。


#### 备注

在 `SIGIO` 投递或 `select(2)`、`poll(2)`、`epoll(7)` 返回可读事件后，并不总是有连接在等待，因为在调用 `accept()` 之前，连接可能已被异步网络错误或另一个线程移除。如果发生这种情况，调用将阻塞等待下一个连接到来。为确保 `accept()` 永不阻塞，传入的套接字 `sockfd` 需要设置 `O_NONBLOCK` 标志（参见 `socket(7)`）。

对于某些需要显式确认的协议（如 DECnet），可以将 `accept()` 视为仅将下一个连接请求出队，而不意味着确认。确认可以通过对新文件描述符进行普通读或写来隐含表示，拒绝可以通过关闭新套接字来隐含表示。目前，在 Linux 上只有 DECnet 具有这些语义。


-----------------
-----------------

## 文件状态修改


### rename、renameat、renameat2 - 更改文件的名称或位置

https://man7.org/linux/man-pages/man2/rename.2.html

#### 概要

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

### unlink、unlinkat - 删除一个名称，可能还会删除该名称所引用的文件

https://man7.org/linux/man-pages/man2/unlink.2.html

#### 概要

```c
#include <unistd.h>

int unlink(const char *path);

#include <fcntl.h>           /* AT_* 常量的定义 */
#include <unistd.h>

int unlinkat(int dirfd, const char *path, int flags);
```

> 仅检查目录权限，而非文件权限

---------------------
---------------------

## 进程操作

### execve - 创建新进程

#### 概要

```c
#include <unistd.h>

int execve(const char *path, char *const _Nullable argv[],
           char *const _Nullable envp[]);
```

#### 描述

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


### fork - 创建子进程

https://www.man7.org/linux/man-pages/man2/fork.2.html

#### 概要

```c
#include <unistd.h>

pid_t fork(void);
```

```asm
/**
fork(
    syscall : rax = 57
) -> pid_t 子进程 PID
 */

mov rax, 57
syscall
```

#### 描述

`fork()` 通过复制调用进程来创建一个新进程。新进程称为*子*进程。调用进程称为*父*进程。

子进程和父进程在各自独立的内存空间中运行。在 `fork()` 时，两个内存空间具有相同内容。其中一个进程执行的内存写入、文件映射（`mmap(2)`）和取消映射（`munmap(2)`）不会影响另一个进程。

子进程是父进程的精确副本，但以下几点除外：

- 子进程有自己唯一的进程 ID，且此 PID 不与任何现有进程组（`setpgid(2)`）或会话的 ID 匹配。
- 子进程的父进程 ID 与父进程的进程 ID 相同。

#### 返回值

成功时，在父进程中返回子进程的 PID，在子进程中返回 0。失败时，在父进程中返回 -1，不创建子进程，并设置 `errno` 以指示错误。

#### 备注

在 Linux 下，`fork()` 使用写时复制页实现，因此它唯一付出的代价是复制父进程页表以及为子进程创建唯一任务结构所需的时间和内存。


#### 示例

更多示例参见 `pipe(2)` 和 `wait(2)`。

```c
#include <signal.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <sys/types.h>
#include <unistd.h>

int
main(void)
{
    pid_t pid;

    if (signal(SIGCHLD, SIG_IGN) == SIG_ERR) {
        perror("signal");
        exit(EXIT_FAILURE);
    }
    pid = fork();
    switch (pid) {
    case -1:
        perror("fork");
        exit(EXIT_FAILURE);
    case 0:
        puts("Child exiting.");
        fflush(stdout);
        _exit(EXIT_SUCCESS);
    default:
        printf("Child is PID %jd\n", (intmax_t) pid);
        puts("Parent exiting.");
        exit(EXIT_SUCCESS);
    }
}
```


### exit - 终止调用线程

- https://man7.org/linux/man-pages/man2/exit.2.html
- https://syscall.sh/x64/exit/

#### 概要

```c
#include <sys/syscall.h>  /* SYS_* 常量的定义 */
#include <unistd.h>

[[noreturn]] long syscall(SYS_exit, int status);
```

```asm
/**
exit(
    int status : rdi # 退出状态，正常 = 0
    syscall : rax = 60
)
 */
 
mov rdi, 0
mov rax, 60
syscall
```

#### 描述

`exit()` 终止调用线程。

与 “_exit(3)” 相比，`exit()` 系统调用仅终止调用线程；仅当这是线程组中的最后一个线程时，才会执行诸如重新设置子进程的父进程或将 `SIGCHLD` 发送给父进程等操作。

#### 返回值

`exit()` 不会返回。


------------------------
------------------------

## 信号

### `signal` - ANSI C 信号处理

https://www.man7.org/linux/man-pages/man2/signal.2.html

#### 库

标准 C 库（`libc`，`-lc`）

#### 概要

```c
#include <signal.h>

typedef typeof(void (int))  *sighandler_t;

sighandler_t signal(int signum, sighandler_t handler);
```

#### 描述

**警告**：`signal()` 的行为在不同 UNIX 版本之间有所不同，并且在历史上不同 Linux 版本之间也有所不同。**避免使用它**：请改用 `sigaction(2)`。参见下面的“可移植性”。

`signal()` 将信号 `signum` 的处置方式设置为 `handler`，其值为 `SIG_IGN`、`SIG_DFL`，或程序员定义的函数（“信号处理函数”）的地址。

如果信号 `signum` 被递送到进程，则会发生以下情况之一：

- 如果处置方式设置为 `SIG_IGN`，则忽略该信号。
- 如果处置方式设置为 `SIG_DFL`，则发生与该信号关联的默认动作（参见 `signal(7)`）。
- 如果处置方式设置为某个函数，则首先要么将处置方式重置为 `SIG_DFL`，要么阻塞该信号（参见下面的“可移植性”），然后以参数 `signum` 调用 `handler`。如果调用处理函数导致该信号被阻塞，则从处理函数返回时解除对该信号的阻塞。

`SIGKILL` 和 `SIGSTOP` 信号无法被捕获或忽略。

#### 返回值

`signal()` 返回信号处理函数的先前值。失败时，它返回 `SIG_ERR`，并设置 `errno` 以指示错误。

------------------------
------------------------

## 未分类


### `_exit`、`_Exit`——终止调用进程

https://man7.org/linux/man-pages/man2/_exit.2.html


#### 概要

```c
#include <unistd.h>

[[noreturn]] void _exit(int status);

#include <stdlib.h>

[[noreturn]] void _Exit(int status);
```

#### 描述

`_exit()` 会“立即”终止调用进程。属于该进程的所有打开的文件描述符都会被关闭。该进程的子进程由 `init(1)`（或通过 `prctl(2)` 的 `PR_SET_CHILD_SUBREAPER` 操作定义的最近“subreaper”进程）继承。该进程的父进程会收到 `SIGCHLD` 信号。

值 `status & 0xFF` 作为进程的退出状态返回给父进程，父进程可使用 `wait(2)` 系列调用之一收集该状态。

函数 `_Exit()` 等价于 `_exit()`。

#### 返回值

这些函数不返回。

#### 注意

关于退出的效果、退出状态的传递、僵尸进程、发送的信号等的讨论，请参见 `exit(3)`。

函数 `_exit()` 类似于 `exit(3)`，但不会调用通过 `atexit(3)` 或 `on_exit(3)` 注册的任何函数。打开的 `stdio(3)` 流不会被刷新。另一方面，`_exit()` 确实会关闭打开的文件描述符，这可能导致未知延迟，等待待处理输出完成。如果不希望出现该延迟，可在调用 `_exit()` 之前调用 `tcflush(3)` 等函数。是否有任何待处理 I/O 被取消，以及调用 `_exit()` 时可能取消哪些待处理 I/O，取决于实现。

> `fork` 子进程使用 `_exit()` 避免 `stdio` 流刷新