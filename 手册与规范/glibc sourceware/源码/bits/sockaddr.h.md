https://elixir.bootlin.com/glibc/glibc-2.44.9000/source/bits/sockaddr.h

```c
/*
 * 切勿直接包含此文件；请改用 <sys/socket.h>。
 */

#ifndef _BITS_SOCKADDR_H
#define _BITS_SOCKADDR_H	1


/* POSIX.1g 为 `sa_family` 成员指定了此类型名。 */
typedef unsigned short int sa_family_t;

/* 此宏用于声明套接字地址所用数据类型的初始公共成员，
   `struct sockaddr`、`struct sockaddr_in`、`struct sockaddr_un` 等。 */

#define	__SOCKADDR_COMMON(sa_prefix) \
  sa_family_t sa_prefix##family

#define __SOCKADDR_COMMON_SIZE	(sizeof (unsigned short int))

/* `struct sockaddr_storage` 的大小。 */
#define _SS_SIZE 128

#endif	/* bits/sockaddr.h */
```