https://www.man7.org/linux/man-pages/man2/fcntl.2.html

# `fcntl(2)` — Linux 手册页

## 名称

`fcntl` - 操作文件描述符

## 库

标准 C 库（`libc`，`-lc`）

## 概要

```c
#include <fcntl.h>

int fcntl(int fd, int op, ...);
```

## 描述

`fcntl()` 对打开的文件描述符 `fd` 执行以下描述的操作之一。操作由 `op` 决定。

以下某些操作仅从特定 Linux 内核版本开始支持。检查主机内核是否支持特定操作的首选方法是使用所需的 `op` 值调用 `fcntl()`，然后测试调用是否因 `EINVAL` 而失败，这表明内核不识别此值。

### 复制文件描述符

- “F_DUPFD(2const)”
- “F_DUPFD_CLOEXEC(2const)”

### 文件描述符标志

- “F_GETFD(2const)”
- “F_SETFD(2const)”

### 文件状态标志

- “F_GETFL(2const)”
- “F_SETFL(2const)”

### 建议性记录锁

- “F_SETLK(2const)”
- “F_SETLKW(2const)”
- “F_GETLK(2const)”

### 打开文件描述锁（非 POSIX）

- “F_OFD_SETLK(2const)”
- “F_OFD_SETLKW(2const)”
- “F_OFD_GETLK(2const)”

### 管理信号

- “F_GETOWN(2const)”
- “F_SETOWN(2const)”
- “F_GETOWN_EX(2const)”
- “F_SETOWN_EX(2const)”
- “F_GETSIG(2const)”
- “F_SETSIG(2const)”

### 租约

- “F_SETLEASE(2const)”
- “F_GETLEASE(2const)”

### 委托

- “F_SETDELEG(2const)”
- “F_GETDELEG(2const)”

### 文件和目录更改通知（dnotify）

- “F_NOTIFY(2const)”

### 更改管道容量

- “F_SETPIPE_SZ(2const)”
- “F_GETPIPE_SZ(2const)”

### 文件密封

- “F_ADD_SEALS(2const)”
- “F_GET_SEALS(2const)”

### 文件读写提示

- “F_GET_RW_HINT(2const)”
- “F_SET_RW_HINT(2const)”
- “F_GET_FILE_RW_HINT(2const)”
- “F_SET_FILE_RW_HINT(2const)”

## 返回值

成功调用时，返回值取决于操作。

出错时，返回 -1，并设置 `errno` 以指示错误。

## 错误

- `EACCES` 或 `EAGAIN`  
    操作被其他进程持有的锁禁止。

- `EAGAIN`  
    由于文件已被另一个进程内存映射，操作被禁止。

- `EBADF`  
    `fd` 不是打开的文件描述符。

- `EINVAL`  
    此内核无法识别 `op` 中指定的值。

## 版本

POSIX.1-2024 规定了 `FD_CLOFORK` 和 `F_DUPFD_CLOFORK`，但 Linux 不支持它们。

## 标准

POSIX.1-2024。

## 历史

4.3BSD、SVr4、POSIX.1-1988。

## 另见

“dup2(2)”、 “flock(2)”、 “open(2)”、 “socket(2)”、 “lockf(3)”、 “capabilities(7)”、 “feature_test_macros(7)”、 “lslocks(8)”

## 版本信息

本页是 *man-pages*（Linux 内核和 C 库用户空间接口文档）项目的一部分。有关该项目的信息，可在 <https://www.kernel.org/doc/man-pages/> 找到。如果您对本手册页有错误报告，请参见 <https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING>。本页来自 2026-09-09 从 <https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/> 获取的 `man-pages-6.19.tar.gz` 压缩包。如果您发现本页的 HTML 版本存在任何渲染问题，或认为有更好或更新的页面来源，或对 COLOPHON 中的信息（该信息*不*属于原始手册页的一部分）有更正或改进，请发送邮件至 man-pages@man7.org。

Linux man-pages 6.19 2026-02-08 `fcntl(2)`