https://www.man7.org/linux/man-pages/man7/ip.7.html

# `ip` - Linux IPv4 协议实现

## 概要

```c
#include <sys/socket.h>
#include <netinet/in.h>
#include <netinet/ip.h>  /* 前一个的超集 */

tcp_socket = socket(AF_INET, SOCK_STREAM, 0);
udp_socket = socket(AF_INET, SOCK_DGRAM, 0);
raw_socket = socket(AF_INET, SOCK_RAW, protocol);
```

## 描述

Linux 实现了 RFC 791 和 RFC 1122 中描述的 Internet Protocol 第 4 版。`ip` 包含符合 RFC 1112 的第 2 层多播实现。它还包含一个带有包过滤器的 IP 路由器。

编程接口与 BSD sockets 兼容。有关套接字的更多信息，请参见 `socket(7)`。

IP 套接字使用 `socket(2)` 创建：

```c
socket(AF_INET, socket_type, protocol);
```

有效套接字类型包括 `SOCK_STREAM`（打开流套接字）、`SOCK_DGRAM`（打开数据报套接字）和 `SOCK_RAW`（打开 `raw(7)` 套接字以直接访问 IP 协议）。

`protocol` 是 IP 头中要接收或发送的 IP 协议。`protocol` 的有效值包括：

- `0` 和 `IPPROTO_TCP` 用于 `tcp(7)` 流套接字；
- `0` 和 `IPPROTO_UDP` 用于 `udp(7)` 数据报套接字；
- `IPPROTO_SCTP` 用于 `sctp(7)` 流套接字；以及
- `IPPROTO_UDPLITE` 用于 `udplite(7)` 数据报套接字。

对于 `SOCK_RAW`，可以指定 RFC 1700 分配编号中定义的有效 IANA IP 协议。

当进程希望接收新的传入数据包或连接时，应使用 `bind(2)` 将套接字绑定到本地接口地址。在这种情况下，任何给定的本地（地址、端口）对只能绑定一个 IP 套接字。当在 `bind` 调用中指定 `INADDR_ANY` 时，套接字将绑定到*所有*本地接口。当在未绑定的套接字上调用 `listen(2)` 时，套接字会自动绑定到一个随机空闲端口，并将本地地址设置为 `INADDR_ANY`。当在未绑定的套接字上调用 `connect(2)` 时，套接字会自动绑定到一个随机空闲端口或一个可用的共享端口，并将本地地址设置为 `INADDR_ANY`。

已绑定的 TCP 本地套接字地址在关闭后的一段时间内不可用，除非已设置 `SO_REUSEADDR` 标志。使用此标志时应小心，因为它会降低 TCP 的可靠性。

### 地址格式

IP 套接字地址定义为 IP 接口地址与 16 位端口号的组合。基本 IP 协议不提供端口号，端口号由 `udp(7)` 和 `tcp(7)` 等更高层协议实现。在原始套接字上，`.sin_port` 被设置为 IP 协议。

参见 `sockaddr_in(3type)`。

`.sin_family` 始终设置为 `AF_INET`。这是必需的；在 Linux 2.2 中，如果缺少此设置，大多数网络函数会返回 `EINVAL`。`.sin_port` 以网络字节序包含端口。低于 1024 的端口号称为*特权端口*（有时称为：*保留端口*）。只有特权进程（在 Linux 上：在其网络命名空间所属的用户命名空间中具有 `CAP_NET_BIND_SERVICE` 能力的进程）才能 `bind(2)` 到这些套接字。注意，原始 IPv4 协议本身没有端口概念，端口仅由 `tcp(7)` 和 `udp(7)` 等更高层协议实现。

`.sin_addr` 是 IP 主机地址。`in_addr(3type)` 结构的 `.s_addr` 成员包含网络字节序的主机接口地址。应使用 `htonl(3)` 为 `in_addr(3type)` 分配一个 `INADDR_*` 值（例如 `INADDR_LOOPBACK`），或使用 `inet_aton(3)`、`inet_addr(3)`、`inet_makeaddr(3)` 库函数设置，或直接使用名称解析器（参见 `gethostbyname(3)`）。

IPv4 地址分为单播、广播和多播地址。单播地址指定主机的一个接口，广播地址指定网络上的所有主机，多播地址寻址多播组中的所有主机。仅当设置了 `SO_BROADCAST` 套接字标志时，才能向广播地址发送或接收数据报。在当前实现中，面向连接的套接字仅允许使用单播地址。

注意，地址和端口始终以网络字节序存储。特别是，这意味着需要对分配给端口的数字调用 `htons(3)`。标准库中的所有地址/端口操作函数均以网络字节序工作。

### 特殊和保留地址

有若干特殊地址：

- `INADDR_LOOPBACK` (127.0.0.1)  
    始终通过环回设备引用本地主机；

- `INADDR_ANY` (0.0.0.0)  
    表示用于套接字绑定的任意地址；

- `INADDR_BROADCAST` (255.255.255.255)  
    通过设置了 `SO_BROADCAST` 的套接字发往 `INADDR_BROADCAST` 的数据包将被广播到本地网段上的所有主机，只要链路支持广播。

- 
    ```
    编号最高的地址
    编号最低的地址
    ```
    在任何本地连接的、链路类型支持广播的非点对点 IP 子网上，编号最高的地址（例如，子网掩码为 255.255.255.0 的子网中的 .255 地址）被指定为广播地址。它无法有效地分配给单个接口，并且只能通过设置了 `SO_BROADCAST` 选项的套接字来寻址。Internet 标准历史上还保留了编号最低的地址（例如，子网掩码为 255.255.255.0 的子网中的 .0 地址）用于广播，尽管他们称此用途为“过时的”。（一些来源也将此称为“网络地址”。）自 Linux 5.14 起，它被视为普通单播地址，可以分配给接口。

Internet 标准传统上还为特定用途保留了各种地址，尽管 Linux 不再对其中一些地址做特殊处理。

- 
    ```
    [0.0.0.1, 0.255.255.255]
    [240.0.0.0, 255.255.255.254]
    ```
    这些范围（0/8 和 240/4）中的地址在全球范围内保留。自 Linux 5.3 和 Linux 2.6.25 起，0/8 和 240/4 地址中除 `INADDR_ANY` 和 `INADDR_BROADCAST` 之外的地址分别被视为普通单播地址。遵循传统行为的系统可能无法与这些历史上保留的地址互操作。

- `[127.0.0.1, 127.255.255.254]`  
    此范围（127/8）中的地址被视为环回地址，类似于标准化本地环回地址 `INADDR_LOOPBACK` (127.0.0.1)；

- `[224.0.0.0, 239.255.255.255]`  
    此范围（224/4）中的地址专用于多播。

### 套接字选项

参见 `IPPROTO_IP(2const)`。

### `/proc` 接口

参见 `proc_sys_net_ipv4(5)`。

### ioctl

`socket(7)` 中描述的所有 ioctl 都适用于 `ip`。

用于配置通用设备参数的 ioctl 在 `netdevice(7)` 中描述。

## 错误

- `EACCES`  
    用户试图执行没有必要权限的操作。这些操作包括：在未设置 `SO_BROADCAST` 标志的情况下向广播地址发送数据包；通过 *prohibit* 路由发送数据包；在没有超级用户权限（`CAP_NET_ADMIN` 能力）的情况下修改防火墙设置；在没有超级用户权限（`CAP_NET_BIND_SERVICE` 能力）的情况下绑定到特权端口。

- `EADDRINUSE`  
    尝试绑定到已在使用中的地址。

- `EADDRNOTAVAIL`  
    请求了不存在的接口，或请求的源地址不是本地地址。

- `EAGAIN`  
    对非阻塞套接字的操作会阻塞。

- `EALREADY`  
    非阻塞套接字上的连接操作已在进行中。

- `ECONNABORTED`  
    在 `accept(2)` 期间连接被关闭。

- `EHOSTUNREACH`  
    没有有效的路由表项与目标地址匹配。此错误可能由来自远程路由器的 ICMP 消息或本地路由表引起。

- `EINVAL`  
    传入了无效参数。对于发送操作，这可能是由于发送到 *blackhole* 路由引起的。

- `EISCONN`  
    在已连接的套接字上调用了 `connect(2)`。

- `EMSGSIZE`  
    数据报大于路径上的 MTU，并且无法分片。

- 
    ```
    ENOBUFS
    ENOMEM
    ```
    没有足够的空闲内存。这通常意味着内存分配受套接字缓冲区限制，而不是受系统内存限制，但这并非 100% 一致。

- `ENOENT`  
    在未收到任何数据包的套接字上调用了 `SIOCGSTAMP`。

- `ENOPKG`  
    未配置某个内核子系统。

- 
    ```
    ENOPROTOOPT
    EOPNOTSUPP
    ```
    传入了无效的套接字选项。

- `ENOTCONN`  
    该操作仅定义于已连接的套接字，但该套接字未连接。

- `EPERM`  
    用户没有权限设置高优先级、更改配置或向请求的进程或组发送信号。

- `EPIPE`  
    连接被另一端意外关闭或关闭。

- `ESOCKTNOSUPPORT`  
    套接字未配置，或请求了未知的套接字类型。

其他错误可能由覆盖协议生成；参见 `tcp(7)`、`raw(7)`、`udp(7)` 和 `socket(7)`。

## 注意

使用 `SO_BROADCAST` 选项时要非常小心——它在 Linux 中不是特权操作。粗心的广播很容易使网络过载。对于新的应用协议，最好使用多播组而不是广播。不鼓励广播。有关使用更现代的多播方式与本地网络上开放式主机组通信的协议（mDNS）示例，请参见 RFC 6762。

使用 `SOL_IP` 套接字选项级别不可移植；基于 BSD 的协议栈使用 `IPPROTO_IP` 级别。

`INADDR_ANY` (0.0.0.0) 和 `INADDR_BROADCAST` (255.255.255.255) 是字节序中立的。这意味着 `htonl(3)` 对它们没有影响。

### 兼容性

为了与 Linux 2.0 兼容，仍然支持已过时的 `socket(AF_INET, SOCK_PACKET, protocol)` 语法来打开 `packet(7)` 套接字。此用法已弃用，应改为 `socket(AF_PACKET, SOCK_RAW, protocol)`。主要区别是使用新的 `sockaddr_ll` 地址结构来表示通用链路层信息，而不是旧的 `sockaddr_pkt`。

## 缺陷

错误值太多且不一致。

用于诊断临时端口范围耗尽的错误在可能分配临时端口的各种系统调用（`connect(2)`、`bind(2)`、`listen(2)`、`sendto(2)`）中有所不同。

未描述用于配置 IP 特定接口选项和 ARP 表的 ioctl。

在某些 Linux 2.2 内核中，通过 `recvmsg(2)` 使用 `MSG_ERRQUEUE` 在 `msg_name` 中接收原始目标地址不起作用。

## 另见

`IPPROTO_IP(2const)`、`recvmsg(2)`、`sendmsg(2)`、`byteorder(3)`、`capabilities(7)`、`icmp(7)`、`ipv6(7)`、`netdevice(7)`、`netlink(7)`、`raw(7)`、`socket(7)`、`tcp(7)`、`udp(7)`、`ip(8)`

内核源文件 `Documentation/networking/ip-sysctl.rst`。

RFC 791 对应原始 IP 规范。RFC 1122 对应 IPv4 主机要求。RFC 1812 对应 IPv4 路由器要求。

## 版权页

本页是 *man-pages*（Linux 内核和 C 库用户空间接口文档）项目的一部分。有关该项目的信息，请参见 <https://www.kernel.org/doc/man-pages/>。如果发现此手册页有错误报告，请参见 <https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING>。本页取自 2026-09-09 从 <https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/> 获取的 tarball `man-pages-6.19.tar.gz`。如果你发现此 HTML 版本页面存在渲染问题，或认为有更好或更新的页面来源，或对 COLOPHON 中的信息有更正或改进（该部分*不是*原始手册页的一部分），请发送邮件至 <man-pages@man7.org>。

```
Linux man-pages 6.19            2026-02-08                          ip(7)
```