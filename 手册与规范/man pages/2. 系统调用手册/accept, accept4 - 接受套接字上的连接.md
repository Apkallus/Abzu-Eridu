https://www.man7.org/linux/man-pages/man2/accept.2.html

# `accept`, `accept4` - 接受套接字上的连接

## 库

标准 C 库（`libc`，`-lc`）

## 概要

```c
#include <sys/socket.h>

int accept(int sockfd, struct sockaddr *_Nullable restrict addr,
           socklen_t *_Nullable restrict addrlen);

#define _GNU_SOURCE             /* 参见 feature_test_macros(7) */
#include <sys/socket.h>

int accept4(int sockfd, struct sockaddr *_Nullable restrict addr,
            socklen_t *_Nullable restrict addrlen, int flags);
```

## 描述

`accept()` 系统调用用于基于连接的套接字类型（`SOCK_STREAM`、`SOCK_SEQPACKET`）。它从监听套接字 `sockfd` 的待处理连接队列中取出第一个连接请求，创建一个新的已连接套接字，并返回引用该套接字的新文件描述符。新创建的套接字不处于监听状态。原始套接字 `sockfd` 不受此调用影响。

参数 `sockfd` 是已用 `socket(2)` 创建、用 `bind(2)` 绑定到本地地址、并在 `listen(2)` 后监听连接的套接字。

参数 `addr` 是指向 `sockaddr` 结构的指针。该结构会填入通信层所知的对端套接字地址。返回地址 `addr` 的确切格式由套接字的地址族决定（参见 `socket(2)` 及各协议手册页）。当 `addr` 为 `NULL` 时，不填充任何内容；此时不使用 `addrlen`，也应将其设为 `NULL`。

参数 `addrlen` 是值-结果参数：调用者必须将其初始化为 `addr` 所指向结构的大小（以字节为单位）；返回时它将包含对端地址的实际大小。

如果提供的缓冲区太小，返回的地址会被截断；此时 `addrlen` 将返回一个大于调用时传入值的值。

如果队列中没有待处理连接，且套接字未标记为非阻塞，`accept()` 会阻塞调用者，直到有连接到来。如果套接字标记为非阻塞且队列中没有待处理连接，`accept()` 会失败，错误为 `EAGAIN` 或 `EWOULDBLOCK`。

为了获知套接字上的传入连接，你可以使用 `select(2)`、`poll(2)` 或 `epoll(7)`。当有新连接尝试时会投递可读事件，然后你可以调用 `accept()` 获取该连接的套接字。或者，你可以设置套接字在发生活动时投递 `SIGIO`；详情参见 `socket(7)`。

如果 `flags` 为 0，则 `accept4()` 与 `accept()` 相同。可以在 `flags` 中按位 OR 下列值以获得不同行为：

- `SOCK_NONBLOCK`  
  在新文件描述符引用的打开文件描述上设置 `O_NONBLOCK` 文件状态标志（参见 `open(2)`）。使用此标志可以省去额外调用 `fcntl(2)` 来达到相同结果。

- `SOCK_CLOEXEC`  
  在新文件描述符上设置执行时关闭（`FD_CLOEXEC`）标志。关于此标志可能有用的原因，参见 `open(2)` 中对 `O_CLOEXEC` 标志的描述。

## 返回值

成功时，这些系统调用返回已接受套接字的文件描述符（非负整数）。出错时返回 -1，设置 `errno` 以指示错误，且 `addrlen` 保持不变。

**错误处理**  
Linux `accept()`（以及 `accept4()`）会将新套接字上已挂起的网络错误作为 `accept()` 的错误码传递。此行为不同于其他 BSD 套接字实现。为了可靠运行，应用程序应在 `accept()` 后检测协议定义的网络错误，并像处理 `EAGAIN` 一样重试。对于 TCP/IP，这些错误是 `ENETDOWN`、`EPROTO`、`ENOPROTOOPT`、`EHOSTDOWN`、`ENONET`、`EHOSTUNREACH`、`EOPNOTSUPP` 和 `ENETUNREACH`。

## 错误

- `EAGAIN` 或 `EWOULDBLOCK`  
  套接字标记为非阻塞，且没有可接受的连接。POSIX.1-2001 和 POSIX.1-2008 允许在这种情况下返回任一错误，且不要求这些常量具有相同值，因此可移植应用程序应检查两种可能性。

- `EBADF`  
  `sockfd` 不是打开的文件描述符。

- `ECONNABORTED`  
  连接已中止。

- `EFAULT`  
  `addr` 参数不在用户地址空间的可写部分。

- `EINTR`  
  系统调用在有效连接到达前被捕获的信号中断；参见 `signal(7)`。

- `EINVAL`  
  套接字未在监听连接，或 `addrlen` 无效（例如为负）。

- `EINVAL`  
  （`accept4()`）`flags` 中的值无效。

- `EMFILE`  
  已达到每进程打开文件描述符数量限制。

- `ENFILE`  
  已达到系统范围内打开文件总数限制。

- `ENOBUFS`  
- `ENOMEM`  
  没有足够的空闲内存。这通常意味着内存分配受套接字缓冲区限制，而不是系统内存限制。

- `ENOTSOCK`  
  文件描述符 `sockfd` 未引用套接字。

- `EOPNOTSUPP`  
  引用的套接字不是 `SOCK_STREAM` 类型。

- `EPERM`  
  防火墙规则禁止连接。

- `EPROTO`  
  协议错误。

此外，还可能返回新套接字的网络错误以及协议定义的错误。各种 Linux 内核可能返回其他错误，例如 `ENOSR`、`ESOCKTNOSUPPORT`、`EPROTONOSUPPORT`、`ETIMEDOUT`。在跟踪期间可能会看到 `ERESTARTSYS` 值。

## 版本

在 Linux 上，`accept()` 返回的新套接字*不会*从监听套接字继承 `O_NONBLOCK` 和 `O_ASYNC` 等文件状态标志。此行为不同于经典 BSD 套接字实现。可移植程序不应依赖文件状态标志的继承或不继承，而应始终在 `accept()` 返回的套接字上显式设置所有所需标志。

## 标准

POSIX.1-2024。

## 历史

- `accept()`  
  POSIX.1-2001, SVr4, 4.4BSD（`accept()` 首次出现在 4.2BSD）。

- `accept4()`  
  POSIX.1-2024。Linux 2.6.28，glibc 2.10。

## 备注

在 `SIGIO` 投递或 `select(2)`、`poll(2)`、`epoll(7)` 返回可读事件后，并不总是有连接在等待，因为在调用 `accept()` 之前，连接可能已被异步网络错误或另一个线程移除。如果发生这种情况，调用将阻塞等待下一个连接到来。为确保 `accept()` 永不阻塞，传入的套接字 `sockfd` 需要设置 `O_NONBLOCK` 标志（参见 `socket(7)`）。

对于某些需要显式确认的协议（如 DECnet），可以将 `accept()` 视为仅将下一个连接请求出队，而不意味着确认。确认可以通过对新文件描述符进行普通读或写来隐含表示，拒绝可以通过关闭新套接字来隐含表示。目前，在 Linux 上只有 DECnet 具有这些语义。

**`socklen_t` 类型**  
在原始 BSD 套接字实现中（以及其他较旧系统上），`accept()` 的第三个参数声明为 `int *`。POSIX.1g 草案标准想将其改为 `size_t *`；后来的 POSIX 标准和 glibc 2.x 使用 `socklen_t *`。

## 示例

参见 `bind(2)`。

## 参见

`bind(2)`, `connect(2)`, `listen(2)`, `select(2)`, `socket(2)`, `socket(7)`

## 版权信息

本页是 *man-pages*（Linux 内核和 C 库用户空间接口文档）项目的一部分。项目信息可在 ⟨https://www.kernel.org/doc/man-pages/⟩ 找到。如果你对本手册页有错误报告，请参见 ⟨https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING⟩。本页取自 2026-09-09 从 ⟨https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/⟩ 获取的 `man-pages-6.19.tar.gz` tarball。如果你发现本页 HTML 版本的任何渲染问题，或认为有更好或更新的本页来源，或对本 COLOPHON 中的信息（这*不是*原始手册页的一部分）有更正或改进，请发送邮件至 man-pages@man7.org。

```text
Linux man-pages 6.19            2025-10-29                      accept(2)
```