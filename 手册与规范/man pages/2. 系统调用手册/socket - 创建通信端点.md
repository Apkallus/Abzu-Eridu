https://www.man7.org/linux/man-pages/man2/socket.2.html

# `socket` - 创建通信端点

## 库

标准 C 库（`libc`，`-lc`）

## 概要

```c
#include <sys/socket.h>

int socket(int domain, int type, int protocol);
```

## 描述

`socket()` 创建一个通信端点，并返回指向该端点的文件描述符。成功调用返回的文件描述符将是当前进程尚未打开的最低编号文件描述符。

`domain` 参数指定通信域；这选择将用于通信的协议族。这些族定义在 `<sys/socket.h>` 中。Linux 内核当前理解的格式包括：

| 名称 | 用途 | 手册页 |
|---|---|---|
| `AF_UNIX` | 本地通信 | “unix(7)” |
| `AF_LOCAL` | `AF_UNIX` 的同义词 | |
| `AF_INET` | IPv4 Internet 协议 | “ip(7)” |
| `AF_AX25` | 业余无线电 AX.25 协议 | “ax25(4)” |
| `AF_IPX` | IPX - Novell 协议 | |
| `AF_APPLETALK` | AppleTalk | “ddp(7)” |
| `AF_X25` | ITU-T X.25 / ISO/IEC 8208 协议 | “x25(7)” |
| `AF_INET6` | IPv6 Internet 协议 | “ipv6(7)” |
| `AF_DECnet` | DECet 协议套接字 | |
| `AF_KEY` | 密钥管理协议，最初为与 IPsec 一起使用而开发 | |
| `AF_NETLINK` | 内核用户接口设备 | “netlink(7)” |
| `AF_PACKET` | 低层数据包接口 | “packet(7)” |
| `AF_RDS` | 可靠数据报套接字（RDS）协议 | “rds(7)”, “rds-rdma(7)” |
| `AF_PPPOX` | 通用 PPP 传输层，用于建立 L2 隧道（L2TP 和 PPPoE） | |
| `AF_LLC` | 逻辑链路控制（IEEE 802.2 LLC）协议 | |
| `AF_IB` | InfiniBand 原生寻址 | |
| `AF_MPLS` | 多协议标签交换 | |
| `AF_CAN` | 控制器局域网汽车总线协议 | |
| `AF_TIPC` | TIPC，“集群域套接字”协议 | |
| `AF_BLUETOOTH` | 蓝牙低层套接字协议 | |
| `AF_ALG` | 内核加密 API 的接口 | |
| `AF_VSOCK` | VSOCK（最初为“VMWare VSockets”）协议，用于虚拟机监控程序与客户机通信 | “vsock(7)” |
| `AF_KCM` | KCM（内核连接多路复用器）接口 | |
| `AF_XDP` | XDP（快速数据路径）接口 | |

上述地址族的更多细节，以及其他几个地址族的信息，可在 “address_families(7)” 中找到。

套接字具有指定的 `type`，它指定通信语义。当前定义的类型有：

- `SOCK_STREAM`  
  提供有序、可靠、双向、基于连接的字节流。可能支持带外数据传输机制。

- `SOCK_DGRAM`  
  支持数据报（无连接、不可靠、固定最大长度的消息）。

- `SOCK_SEQPACKET`  
  为固定最大长度的数据报提供有序、可靠、双向、基于连接的数据传输路径；每次输入系统调用要求消费者读取整个数据包。

- `SOCK_RAW`  
  提供原始网络协议访问。

- `SOCK_RDM`  
  提供不保证顺序的可靠数据报层。

- `SOCK_PACKET`  
  已过时，不应在新程序中使用；参见 “packet(7)”。

某些套接字类型可能并非所有协议族都实现。

自 Linux 2.6.27 起，`type` 参数还有第二个用途：除了指定套接字类型外，它还可以包含下列任意值的按位 OR，以修改 `socket()` 的行为：

- `SOCK_NONBLOCK`  
  在新文件描述符引用的打开文件描述上设置 `O_NONBLOCK` 文件状态标志（参见 “open(2)”）。使用此标志可以省去额外调用 “fcntl(2)” 来达到相同结果。

- `SOCK_CLOEXEC`  
  在新文件描述符上设置执行时关闭（`FD_CLOEXEC`）标志。关于此标志可能有用的原因，参见 “open(2)” 中对 `O_CLOEXEC` 标志的描述。

`protocol` 指定要与套接字一起使用的特定协议。通常，在给定协议族内，只有单一协议支持特定套接字类型，此时 `protocol` 可指定为 0。然而，可能存在多种协议，此时必须以这种方式指定特定协议。要使用的协议号特定于通信将发生的“通信域”；参见 “protocols(5)”。关于如何将协议名称字符串映射到协议号，参见 “getprotoent(3)”。

类型为 `SOCK_STREAM` 的套接字是全双工字节流。它们不保留记录边界。流套接字必须处于*已连接*状态，才能在其上发送或接收任何数据。到另一个套接字的连接通过 “connect(2)” 调用创建。一旦连接，数据可使用 “read(2)” 和 “write(2)” 调用或 “send(2)” 和 “recv(2)” 调用的某些变体传输。会话完成后，可执行 “close(2)”。带外数据也可按 “send(2)” 所述发送，并按 “recv(2)” 所述接收。

实现 `SOCK_STREAM` 的通信协议确保数据不丢失或重复。如果某块数据在对方协议有缓冲区空间的情况下仍无法在合理时间内成功传输，则认为连接已死。当在套接字上启用 `SO_KEEPALIVE` 时，协议会以特定于协议的方式检查另一端是否仍然存活。如果进程在已断开的流上发送或接收，会引发 `SIGPIPE` 信号；这会导致不处理该信号的简单进程退出。`SOCK_SEQPACKET` 套接字使用与 `SOCK_STREAM` 套接字相同的系统调用。唯一区别是 “read(2)” 调用只返回请求的数据量，到达数据包中剩余的任何数据都会被丢弃。此外，传入数据报中的所有消息边界都会保留。

`SOCK_DGRAM` 和 `SOCK_RAW` 套接字允许将数据报发送到 “sendto(2)” 调用中指定的通信方。数据报通常用 “recvfrom(2)” 接收，它返回下一个数据报及其发送方地址。

`SOCK_PACKET` 是一种过时的套接字类型，用于直接从设备驱动程序接收原始数据包。请改用 “packet(7)”。

`fcntl(2)` 的 `F_SETOWN` 操作可用于指定一个进程或进程组，在带外数据到达时接收 `SIGURG` 信号，或在 `SOCK_STREAM` 连接意外断开时接收 `SIGPIPE` 信号。此操作还可用于设置通过 `SIGIO` 接收 I/O 及 I/O 事件异步通知的进程或进程组。使用 `F_SETOWN` 等价于以 `FIOSETOWN` 或 `SIOCSPGRP` 参数调用 “ioctl(2)”。

当网络向协议模块发出错误条件信号（例如，对 IP 使用 ICMP 消息）时，会为该套接字设置待处理错误标志。对该套接字的下一次操作将返回待处理错误的错误码。对于某些协议，可以启用每套接字错误队列来获取有关错误的详细信息；参见 “ip(7)” 中的 `IP_RECVERR`。

套接字的操作由套接字级选项控制。这些选项定义在 `<sys/socket.h>` 中。函数 “setsockopt(2)” 和 “getsockopt(2)” 用于设置和获取选项。

## 返回值

成功时，返回新套接字的文件描述符。出错时，返回 -1，并设置 `errno` 以指示错误。

## 错误

- `EACCES`  
  创建指定类型和/或协议的套接字的权限被拒绝。

- `EAFNOSUPPORT`  
  实现不支持指定的地址族。

- `EINVAL`  
  未知协议，或协议族不可用。

- `EINVAL`  
  `type` 中的标志无效。

- `EMFILE`  
  已达到每进程打开文件描述符数量限制。

- `ENFILE`  
  已达到系统范围内打开文件总数限制。

- `ENOBUFS` 或 `ENOMEM`  
  可用内存不足。在释放足够资源之前无法创建套接字。

- `EPROTONOSUPPORT`  
  此域内不支持该协议类型或指定协议。

其他错误可能由底层协议模块产生。

## 版本

POSIX.1-2024 指定 `SOCK_CLOFORK`，但 Linux 不支持。

## 标准

POSIX.1-2024。

## 历史

POSIX.1-2001, 4.2BSD。

它通常可移植到/从支持 BSD 套接字层克隆的非 BSD 系统（包括 System V 变体）。

在 4.x BSD 下用于协议族的清单常量是 `PF_UNIX`、`PF_INET` 等，而 `AF_UNIX`、`AF_INET` 等用于地址族。然而，BSD 手册页早已承诺：“协议族通常与地址族相同”，后续标准则在各处使用 `AF_*`。

`SOCK_NONBLOCK`、`SOCK_CLOEXEC`：POSIX.1-2024。

## 示例

`socket()` 的使用示例见 “getaddrinfo(3)”。

## 参见

accept(2), bind(2), close(2), connect(2), fcntl(2), getpeername(2), getsockname(2), getsockopt(2), ioctl(2), listen(2), read(2), recv(2), select(2), send(2), shutdown(2), socketpair(2), write(2), getprotoent(3), address_families(7), ip(7), socket(7), tcp(7), udp(7), unix(7)

《4.3BSD 进程间通信入门教程》和《BSD 进程间通信教程》，重印于《UNIX 程序员补充文档 第 1 卷》。

## 版权信息

本页是 `man-pages`（Linux 内核和 C 库用户空间接口文档）项目的一部分。项目信息可在 ⟨<https://www.kernel.org/doc/man-pages/>⟩ 找到。如果你对本手册页有错误报告，请参见 ⟨<https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING>⟩。本页取自 2026-09-09 从 ⟨<https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/>⟩ 获取的 `man-pages-6.19.tar.gz` tarball。如果你发现本页 HTML 版本的任何渲染问题，或认为有更好或更新的本页来源，或对本 COLOPHON 中的信息（这*不是*原始手册页的一部分）有更正或改进，请发送邮件至 `man-pages@man7.org`。

```text
Linux man-pages 6.19            2025-10-29                      socket(2)
```