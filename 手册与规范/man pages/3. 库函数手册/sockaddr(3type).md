https://www.man7.org/linux/man-pages/man3/sockaddr.3type.html

# `sockaddr(3type)` — Linux 手册页

## 名称

`sockaddr`、`sockaddr_storage`、`socklen_t` - 套接字地址

## 库

标准 C 库（`libc`）

## 概要

```c
#include <sys/socket.h>

struct sockaddr {
    sa_family_t     sa_family;      /* 地址族 */
    char            sa_data[];      /* 套接字地址 */
};

struct sockaddr_storage {
    sa_family_t     ss_family;      /* 地址族 */
};

typedef /* ... */ socklen_t;
typedef /* ... */ sa_family_t;
```

## 描述

- `sockaddr`  
    描述套接字地址。

- `sockaddr_storage`  
    一种结构，其大小至少与任何其他 `sockaddr_*` 地址结构一样大。它的对齐方式使得指向它的指针可以强制转换为指向其他 `sockaddr_*` 结构的指针，并用于访问其字段。

- `socklen_t`  
    描述套接字地址的长度。这是一种至少 32 位的整数类型。

- `sa_family_t`  
    描述套接字的协议族。这是一种无符号整数类型。

### Internet 域套接字

参见 `sockaddr_in(3type)` 和 `sockaddr_in6(3type)`。

### UNIX 域套接字

参见 `sockaddr_un(3type)`。

## 标准

POSIX.1-2024。

## 历史

POSIX.1-2001。

`socklen_t` 由 POSIX 发明。另见 `accept(2)`。

这些结构早于现代 ISO C 严格别名规则。如果严格应用别名规则，这些结构将极难在不引发未定义行为的情况下使用。POSIX.1-2024 通过要求实现确保这些结构可以按其设计安全使用，修复了此问题。

## 备注

`socklen_t` 也在 `<netdb.h>` 中定义。

`sa_family_t` 也在 `<netinet/in.h>` 和 `<sys/un.h>` 中定义。

## 参见

`accept(2)`、`bind(2)`、`connect(2)`、`getpeername(2)`、`getsockname(2)`、`getsockopt(2)`、`sendto(2)`、`setsockopt(2)`、`socket(2)`、`socketpair(2)`、`getaddrinfo(3)`、`gethostbyaddr(3)`、`getnameinfo(3)`、`htonl(3)`、`ipv6(7)`、`socket(7)`

## 版本信息

本页是 *man-pages*（Linux 内核和 C 库用户空间接口文档）项目的一部分。有关该项目的信息，可在 <https://www.kernel.org/doc/man-pages/> 找到。如果您对本手册页有错误报告，请参见 <https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING>。本页来自 2026-09-09 从 <https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/> 获取的 `man-pages-6.19.tar.gz` 压缩包。如果您发现本页的 HTML 版本存在任何渲染问题，或认为有更好或更新的页面来源，或对 COLOPHON 中的信息（该信息*不*属于原始手册页的一部分）有更正或改进，请发送邮件至 man-pages@man7.org。

Linux man-pages 6.19 2026-02-08 `sockaddr(3type)`