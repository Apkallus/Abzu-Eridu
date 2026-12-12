https://www.man7.org/linux/man-pages/man2/listen.2.html

# `listen` - 监听套接字上的连接

## 库

标准 C 库（`libc`，`-lc`）

## 概要

```c
#include <sys/socket.h>

int listen(int sockfd, int backlog);
```

## 描述

`listen()` 将 `sockfd` 引用的套接字标记为被动套接字，即该套接字将用于通过 `accept(2)` 接受传入连接请求。

`sockfd` 参数是引用 `SOCK_STREAM` 或 `SOCK_SEQPACKET` 类型套接字的文件描述符。

`backlog` 参数定义 `sockfd` 的待处理连接队列可增长到的最大长度。如果队列已满时到达连接请求，客户端可能会收到指示 `ECONNREFUSED` 的错误；或者，如果底层协议支持重传，该请求可能被忽略，以便稍后重新尝试连接能够成功。

## 返回值

成功时返回零。出错时返回 -1，并设置 `errno` 以指示错误。

## 错误

- `EADDRINUSE`  
  另一个套接字已在同一端口上监听。

- `EADDRINUSE`  
  （Internet 域套接字）`sockfd` 引用的套接字此前未绑定到地址，并且在尝试将其绑定到临时端口时，确定临时端口范围内的所有端口号当前都在使用中。参见 `ip(7)` 中对 `/proc/sys/net/ipv4/ip_local_port_range` 的讨论。

- `EBADF`  
  参数 `sockfd` 不是有效的文件描述符。

- `ENOTSOCK`  
  文件描述符 `sockfd` 未引用套接字。

- `EOPNOTSUPP`  
  套接字类型不支持 `listen()` 操作。

## 标准

POSIX.1-2024。

## 历史

4.2BSD，POSIX.1-2001。

## 备注

要接受连接，需执行以下步骤：

1. 使用 `socket(2)` 创建套接字。
2. 使用 `bind(2)` 将套接字绑定到本地地址，以便其他套接字可以 `connect(2)` 到它。
3. 使用 `listen()` 指定愿意接受传入连接，并设置传入连接的队列限制。
4. 使用 `accept(2)` 接受连接。

`backlog` 参数在 TCP 套接字上的行为在 Linux 2.2 中发生了变化。现在它指定等待被接受的*完全建立*套接字的队列长度，而不是未完成连接请求的数量。未完成套接字队列的最大长度可以使用 `/proc/sys/net/ipv4/tcp_max_syn_backlog` 设置。启用 syncookies 时，没有逻辑最大长度，此设置会被忽略。更多信息参见 `tcp(7)`。

如果 `backlog` 参数大于 `/proc/sys/net/core/somaxconn` 中的值，则会被静默截断为该值。自 Linux 5.4 起，该文件中的默认值为 4096；在更早的内核中，默认值为 128。在 Linux 2.4.25 之前，此限制是硬编码值 `SOMAXCONN`，值为 128。

## 示例

参见 `bind(2)`。

## 参见

`accept(2)`, `bind(2)`, `connect(2)`, `socket(2)`, `socket(7)`

## 版权信息

本页是 *man-pages*（Linux 内核和 C 库用户空间接口文档）项目的一部分。项目信息可在 ⟨[https://www.kernel.org/doc/man-pages/](https://www.kernel.org/doc/man-pages/)⟩ 找到。如果你对本手册页有错误报告，请参见 ⟨[https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING](https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING)⟩。本页取自 2026-09-09 从 ⟨[https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/](https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/)⟩ 获取的 `man-pages-6.19.tar.gz` tarball。如果你发现本页 HTML 版本的任何渲染问题，或认为有更好或更新的本页来源，或对本 COLOPHON 中的信息（这*不是*原始手册页的一部分）有更正或改进，请发送邮件至 man-pages@man7.org。

```text
Linux man-pages 6.19            2026-02-11                      listen(2)
```