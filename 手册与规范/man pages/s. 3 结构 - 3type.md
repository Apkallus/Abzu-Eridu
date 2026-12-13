对于系统接口
- 查看内核用户接口
- 查看 glibc 实现

## 网络

### `sockaddr_in`、`in_addr`、`in_addr_t`、`in_port_t` — IPv4 套接字地址

https://www.man7.org/linux/man-pages/man3/sockaddr_in.3type.html

#### 库

标准 C 库（*libc*）

#### 概要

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

```asm
/**
struct sockaddr_in {
    uint16_t sin_family = 2         # 0-2, AF_INET
    uint16_t sin_port = 1337        # 2-4, 端口号，大端序
    uint32_t sin_addr = 127.0.0.1   # 4-8, IPv4 地址，大端序
    # 8-16, 对齐填充 0
}
*/

lea rdi, [rip + sockaddr_in] # 使用可写段或栈

mov WORD PTR [rdi], 2
mov rax, 1337
xchg ah, al
mov WORD PTR [rdi + 2], ax
mov rax, 0x7f000001
bswap eax
mov DWORD PTR [rdi + 4], eax
mov QWORD PTR [rdi + 8], 0

.section .bss
.align 16

sockaddr_in:
    .zero 16
```


#### 描述

- `sockaddr_in`  
    描述 IPv4 Internet 域套接字地址。

    - `sa_family_t` 无符号 short
    - `.sin_port` 和 `.sin_addr` 以网络字节序存储。


------------------------
------------------------

## 未分类