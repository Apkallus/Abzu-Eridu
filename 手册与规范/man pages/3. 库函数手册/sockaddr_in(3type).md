https://www.man7.org/linux/man-pages/man3/sockaddr_in.3type.html

# `sockaddr_in(3type)` — Linux 手册页

## 名称

`sockaddr_in`、`in_addr`、`in_addr_t`、`in_port_t` — IPv4 套接字地址

## 库

标准 C 库（*libc*）

## 概要

```c
#include <netinet/in.h>

struct sockaddr_in {
    sa_family_t     sin_family;     /* AF_INET */
    in_port_t       sin_port;       /* 端口号 */
    struct in_addr  sin_addr;       /* IPv4 地址 */
};

struct in_addr {
    in_addr_t s_addr;
};

typedef uint32_t in_addr_t;
typedef uint16_t in_port_t;
```

## 描述

- `sockaddr_in`  
    描述 IPv4 Internet 域套接字地址。

    `.sin_port` 和 `.sin_addr` 以网络字节序存储。

## 标准

POSIX.1-2024。

## 历史

POSIX.1-2001。

## 另见

`sockaddr(3type)`、`sockaddr_in6(3type)`

## 版权页

本页是 *man-pages*（Linux 内核和 C 库用户空间接口文档）项目的一部分。有关该项目的信息，请参见 <https://www.kernel.org/doc/man-pages/>。如果发现此手册页有错误报告，请参见 <https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING>。本页取自 2026-09-09 从 <https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/> 获取的 tarball `man-pages-6.19.tar.gz`。如果你发现此 HTML 版本页面存在渲染问题，或认为有更好或更新的页面来源，或对 COLOPHON 中的信息有更正或改进（该部分*不是*原始手册页的一部分），请发送邮件至 <man-pages@man7.org>。

```text
Linux man-pages 6.19            2025-11-25             sockaddr_in(3type)
```