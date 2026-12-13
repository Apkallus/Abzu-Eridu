[源码](https://elixir.bootlin.com/linux/v7.3.4/source/include/linux/socket.h)

```c
typedef __kernel_sa_family_t	sa_family_t;

/* 已弃用于内核内使用。请改用 struct sockaddr_unsized。 */
struct sockaddr {
	sa_family_t	sa_family;	/* 地址族，AF_xxx	*/
	char		sa_data[14];	/* 14 字节的协议地址	*/
};

/**
 * struct sockaddr_unsized - 用于回调的未指定大小 sockaddr
 * @sa_family: 地址族（AF_UNIX、AF_INET、AF_INET6 等）
 * @sa_data: 地址数据的柔性数组
 *
 * 此结构体专为回调接口设计，其总大小通过 sockaddr_len 参数已知。
 * 与具有固定 14 字节 sa_data 限制的 struct sockaddr 或具有固定
 * 128 字节 sa_data 限制的 struct sockaddr_storage 不同，此结构体
 * 可以容纳任意大小的地址，但必须谨慎使用。
 */
struct sockaddr_unsized {
	__kernel_sa_family_t	sa_family;	/* 地址族，AF_xxx */
	char			sa_data[];	/* 柔性地址数据 */
};
```
- `__kernel_sa_family_t` 2字节无符号 short