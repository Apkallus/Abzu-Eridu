
## ip(7) - Linux IPv4 协议实现

https://www.man7.org/linux/man-pages/man7/ip.7.html

### 描述

#### 地址格式

IP 套接字地址定义为 IP 接口地址与 16 位端口号的组合。基本 IP 协议不提供端口号，端口号由 `udp(7)` 和 `tcp(7)` 等更高层协议实现。在原始套接字上，`.sin_port` 被设置为 IP 协议。

参见 `sockaddr_in(3type)`。

`.sin_family` 始终设置为 `AF_INET`。

`.sin_port` 以网络字节序包含端口。低于 1024 的端口号称为*特权端口*（有时称为：*保留端口*）。只有特权进程（在 Linux 上：在其网络命名空间所属的用户命名空间中具有 `CAP_NET_BIND_SERVICE` 能力的进程）才能 `bind(2)` 到这些套接字。

`.sin_addr` 是 IP 主机地址。`in_addr(3type)` 结构的 `.s_addr` 成员包含网络字节序的主机接口地址。应使用 `htonl(3)` 为 `in_addr(3type)` 分配一个 `INADDR_*` 值（例如 `INADDR_LOOPBACK`），或使用 `inet_aton(3)`、`inet_addr(3)`、`inet_makeaddr(3)` 库函数设置，或直接使用名称解析器（参见 `gethostbyname(3)`）。

IPv4 地址分为单播、广播和多播地址。单播地址指定主机的一个接口，广播地址指定网络上的所有主机，多播地址寻址多播组中的所有主机。仅当设置了 `SO_BROADCAST` 套接字标志时，才能向广播地址发送或接收数据报。在当前实现中，面向连接的套接字仅允许使用单播地址。

注意，地址和端口始终以网络字节序存储。特别是，这意味着需要对分配给端口的数字调用 `htons(3)`。标准库中的所有地址/端口操作函数均以网络字节序工作。
