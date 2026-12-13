https://www.man7.org/linux/man-pages/man3/listen.3p.html

# `listen(3p)` — Linux 手册页

## 名称

`listen` — 监听套接字连接并限制传入连接的队列

## 概要

```c
#include <sys/socket.h>

int listen(int socket, int backlog);
```

## 描述

`listen()` 函数应将由 `socket` 参数指定的连接模式套接字标记为接受连接。

`backlog` 参数向实现提供提示，实现应使用该提示来限制套接字监听队列中未完成连接的数量。实现可以对 `backlog` 施加限制并静默减小指定值。通常，较大的 `backlog` 参数值应导致监听队列长度更大或相等。实现应支持 `backlog` 的值最大到 `SOMAXCONN`，该值定义在 `<sys/socket.h>` 中。

实现可以在其监听队列中包含未完成连接。排队的未完成连接数和已完成连接数的限制可能不同。

实现可以对监听队列长度设置上限——无论是全局上限还是每个接受套接字的上限。如果 `backlog` 超过此限制，监听队列长度设置为该限制。

如果调用 `listen()` 时 `backlog` 参数值小于 `0`，则该函数的行为如同以 `backlog` 参数值 `0` 调用。

`backlog` 参数为 `0` 可能允许套接字接受连接，在这种情况下，监听队列长度可以设置为实现定义的最小值。

使用中的套接字可能要求进程具有适当的特权才能使用 `listen()` 函数。

## 返回值

成功完成后，`listen()` 应返回 `0`；否则，应返回 `-1`，并设置 `errno` 以指示错误。

## 错误

`listen()` 函数在以下情况下失败：

- `EBADF`  
    `socket` 参数不是有效的文件描述符。

- `EDESTADDRREQ`  
    套接字未绑定到本地地址，并且协议不支持在未绑定套接字上监听。

- `EINVAL`  
    `socket` 已连接。

- `ENOTSOCK`  
    `socket` 参数不引用套接字。

- `EOPNOTSUPP`  
    套接字协议不支持 `listen()`。

`listen()` 函数可能在以下情况下失败：

- `EACCES`  
    调用进程没有适当的特权。

- `EINVAL`  
    `socket` 已关闭。

- `ENOBUFS`  
    系统中没有足够资源来完成调用。

以下章节为资料性内容。

## 示例

无。

## 应用用法

无。

## 理由

无。

## 未来方向

无。

## 另见

`accept(3p)`、`connect(3p)`、`socket(3p)`

POSIX.1-2017 基础定义卷，`sys_socket.h(0p)`

## 版权

本文字的部分内容以电子形式重印和复制自 IEEE Std 1003.1-2017《信息技术标准——可移植操作系统接口（POSIX）》，The Open Group 基础规范第 7 期，2018 年版，版权 (C) 2018 归电气与电子工程师协会（IEEE）公司和 The Open Group 所有。如果本版本与原始 IEEE 和 The Open Group 标准之间存在任何差异，以原始 IEEE 和 The Open Group 标准为裁判文件。原始标准可在 <http://www.opengroup.org/unix/online.html> 在线获取。

本页中出现的任何排版或格式错误很可能是在将源文件转换为手册页格式期间引入的。要报告此类错误，请参见 <https://www.kernel.org/doc/man-pages/reporting_bugs.html>。

IEEE/The Open Group 2017 `LISTEN(3P)`