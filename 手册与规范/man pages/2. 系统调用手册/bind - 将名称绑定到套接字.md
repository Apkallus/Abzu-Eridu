https://www.man7.org/linux/man-pages/man2/bind.2.html

# `bind` - 将名称绑定到套接字

## 库

标准 C 库（`libc`，`-lc`）

## 概要

```c
#include <sys/socket.h>

int bind(int sockfd, const struct sockaddr *addr,
         socklen_t addrlen);
```

## 描述

当使用 `socket(2)` 创建套接字时，它存在于某个名称空间（地址族）中，但没有分配地址。`bind()` 将 `addr` 指定的地址分配给文件描述符 `sockfd` 引用的套接字。`addrlen` 指定 `addr` 所指向的地址结构的大小（以字节为单位）。传统上，此操作称为“将名称分配给套接字”。

通常，在 `SOCK_STREAM` 套接字可以接收连接之前，需要使用 `bind()` 分配本地地址（参见 `accept(2)`）。

名称绑定所用规则因地址族而异。详细信息请查阅第 7 节中的手册条目。对于 `AF_INET`，参见 `ip(7)`；对于 `AF_INET6`，参见 `ipv6(7)`；对于 `AF_UNIX`，参见 `unix(7)`；对于 `AF_APPLETALK`，参见 `ddp(7)`；对于 `AF_PACKET`，参见 `packet(7)`；对于 `AF_X25`，参见 `x25(7)`；对于 `AF_NETLINK`，参见 `netlink(7)`。

为 `addr` 参数实际传递的结构将取决于地址族。`sockaddr` 结构的定义大致如下：

```c
struct sockaddr {
    sa_family_t sa_family;
    char        sa_data[14];
}
```

此结构的唯一用途是转换 `addr` 中传入的结构指针，以避免编译器警告。参见下面的示例。

## 返回值

成功时返回零。出错时返回 `-1`，并设置 `errno` 以指示错误。

## 错误

- `EACCES`  
  地址受保护，且用户不是超级用户。

- `EADDRINUSE`  
  给定地址已在使用中。

- `EADDRINUSE`  
  （Internet 域套接字）套接字地址结构中的端口号被指定为零，但在尝试绑定到临时端口时，确定临时端口范围内的所有端口号当前都在使用中。参见 `ip(7)` 中对 `/proc/sys/net/ipv4/ip_local_port_range` 的讨论。

- `EBADF`  
  `sockfd` 不是有效的文件描述符。

- `EINVAL`  
  套接字已绑定到某个地址。

- `EINVAL`  
  `addrlen` 错误，或者 `addr` 不是此套接字域的有效地址。

- `ENOTSOCK`  
  文件描述符 `sockfd` 未引用套接字。

- `EADDRNOTAVAIL`  
  请求了不存在的接口，或者请求的地址不是本地地址。

以下错误特定于 UNIX 域（`AF_UNIX`）套接字：

- `EACCES`  
  路径前缀的某个组件上搜索权限被拒绝。（另请参见 `path_resolution(7)`。）

- `EFAULT`  
  `addr` 指向用户可访问地址空间之外。

- `ELOOP`  
  在解析 `addr` 时遇到太多符号链接。

- `ENAMETOOLONG`  
  `addr` 太长。

- `ENOENT`  
  套接字路径名的目录前缀中的某个组件不存在。

- `ENOMEM`  
  可用内核内存不足。

- `ENOTDIR`  
  路径前缀的某个组件不是目录。

- `EROFS`  
  套接字 inode 将位于只读文件系统上。

其他错误可能由底层协议模块产生。

## 版本

可移植程序必须确保对于 `AF_UNIX` 套接字，`addr.sun_path` 是以空字符结尾的字符串。

## 标准

POSIX.1-2024。

## 历史

POSIX.1-2001, SVr4, 4.2BSD。

## 缺陷

透明代理选项未描述。

## 示例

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
    int                 sfd, cfd;
    socklen_t           peer_addr_size;
    struct sockaddr_un  my_addr, peer_addr;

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

## 参见

`accept(2)`, `connect(2)`, `getsockname(2)`, `listen(2)`, `socket(2)`, `getaddrinfo(3)`, `getifaddrs(3)`, `ip(7)`, `ipv6(7)`, `path_resolution(7)`, `socket(7)`, `unix(7)`

## 版权信息

本页是 `man-pages`（Linux 内核和 C 库用户空间接口文档）项目的一部分。项目信息可在 ⟨https://www.kernel.org/doc/man-pages/⟩ 找到。如果你对本手册页有错误报告，请参见 ⟨https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING⟩。本页取自 2026-09-09 从 ⟨https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/⟩ 获取的 `man-pages-6.19.tar.gz` tarball。如果你发现本页 HTML 版本的任何渲染问题，或认为有更好或更新的本页来源，或对本 COLOPHON 中的信息（这*不是*原始手册页的一部分）有更正或改进，请发送邮件至 `man-pages@man7.org`。

```text
Linux man-pages 6.19            2026-02-08                        bind(2)
```