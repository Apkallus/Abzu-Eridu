https://www.man7.org/linux/man-pages/man2/read.2.html

# `read` - 从文件描述符读取

## LIBRARY

标准 C 库（`libc`，`-lc`）

## SYNOPSIS

```c
#include <unistd.h>

ssize_t read(size_t count;
             int fd, void buf[count], size_t count);
```

## DESCRIPTION

`read()` 尝试从文件描述符 `fd` 读取最多 `count` 个字节到从 `buf` 开始的缓冲区中。

对于支持定位的文件，读取操作从文件偏移量开始，且文件偏移量增加读取的字节数。如果文件偏移量位于或超过文件末尾，则不读取任何字节，`read()` 返回零。

如果 `count` 为零，`read()` *可能*会检测到下面描述的错误。在没有任何错误，或者 `read()` 不检查错误的情况下，`count` 为 0 的 `read()` 返回零并且没有其他效果。

根据 POSIX.1，如果 `count` 大于 `SSIZE_MAX`，结果是实现定义的；关于 Linux 上的上限，请参见注意部分。

## RETURN VALUE

成功时，返回读取的字节数（零表示文件结束），并且文件位置前进相应的字节数。如果该数字小于请求的字节数，这不是错误；例如，这可能是因为目前实际可用的字节数较少（也许是因为我们接近文件末尾，或者因为我们正在从管道或终端读取），或者是因为 `read()` 被信号中断。另请参见注意部分。

出错时，返回 -1，并设置 `errno` 以指示错误。在这种情况下，文件位置（如果有）是否改变是未指定的。

## ERRORS

- **`EAGAIN`**  
    文件描述符 `fd` 引用的是非套接字文件，且已被标记为非阻塞（`O_NONBLOCK`），而读取会阻塞。关于 `O_NONBLOCK` 标志的更多细节，请参见 `open(2)`。
- **`EAGAIN` 或 `EWOULDBLOCK`**  
    文件描述符 `fd` 引用的是套接字，且已被标记为非阻塞（`O_NONBLOCK`），而读取会阻塞。POSIX.1-2001 允许在这种情况下返回其中任一错误，并且不要求这些常量具有相同的值，因此可移植应用程序应检查这两种可能性。
- **`EBADF`**  
    `fd` 不是有效的文件描述符，或未以读方式打开。
- **`EFAULT`**  
    `buf` 位于你可访问的地址空间之外。
- **`EINTR`**  
    在读取任何数据之前，调用被信号中断；参见 `signal(7)`。
- **`EINVAL`**  
    `fd` 所附着的对象不适合读取；或者文件是以 `O_DIRECT` 标志打开的，且 `buf` 中指定的地址、`count` 中指定的值或文件偏移未适当对齐。
- **`EINVAL`**  
    `fd` 是通过调用 `timerfd_create(2)` 创建的，并且提供给 `read()` 的缓冲区大小错误；更多信息请参见 `timerfd_create(2)`。
- **`EIO`**  
    I/O 错误。例如，当进程处于后台进程组，试图从其控制终端读取，而它忽略或阻塞了 `SIGTTIN`，或者其进程组是孤儿进程组时，就会发生这种情况。当从磁盘或磁带读取时发生底层 I/O 错误时，也可能发生。网络文件系统上 `EIO` 的另一个可能原因是，文件描述符上曾取得建议锁，而该锁已丢失。更多细节请参见 `fcntl(2)` 的 *Lost locks* 一节。
- **`EISDIR`**  
    `fd` 指向一个目录。

根据连接到 `fd` 的对象，可能发生其他错误。

## STANDARDS

POSIX.1-2008。

## HISTORY

SVr4、4.3BSD、POSIX.1-2001。

## NOTES

在 Linux 上，`read()`（及类似系统调用）最多传输 `0x7ffff000`（2,147,479,552）个字节，返回实际传输的字节数。（这在 32 位和 64 位系统上均适用。）

在 NFS 文件系统上，读取少量数据仅在第一次更新时间戳，后续调用可能不会更新。这是由客户端属性缓存引起的，因为大多数（如果不是全部）NFS 客户端将 `st_atime`（最后文件访问时间）更新留给服务器，并且由客户端缓存满足的客户端读取不会在服务器上引起 `st_atime` 更新，因为没有服务器端读取。可以通过禁用客户端属性缓存来获得 UNIX 语义，但在大多数情况下，这会大幅增加服务器负载并降低性能。

## BUGS

根据 POSIX.1-2008/SUSv4 第 XSI 2.9.7 节（“线程与常规文件操作的交互”）：

> 当以下所有函数对常规文件或符号链接进行操作时，它们彼此之间的效果在 POSIX.1-2008 规定的范围内应是原子的：……

随后列出的 API 中包括 `read()` 和 `readv(2)`。而应跨线程（和进程）原子化的效果中包括文件偏移的更新。然而，在 Linux 3.14 之前并非如此：如果两个共享一个打开文件描述（参见 `open(2)`）的进程同时执行 `read()`（或 `readv(2)`），则这些 I/O 操作在更新文件偏移方面不是原子的，结果两个进程中的读取可能（错误地）在它们获得的数据块上重叠。此问题已在 Linux 3.14 中修复。

## SEE ALSO

`close(2)`、`fcntl(2)`、`ioctl(2)`、`lseek(2)`、`open(2)`、`pread(2)`、`readdir(2)`、`readlink(2)`、`readv(2)`、`select(2)`、`write(2)`、`fread(3)`

## COLOPHON

本页是 *man-pages*（Linux 内核和 C 库用户空间接口文档）项目的一部分。有关该项目的信息，请访问 ⟨https://www.kernel.org/doc/man-pages/⟩。如果你对本手册页有错误报告，请参见 ⟨https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING⟩。本页取自 2026-09-09 从 ⟨https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/⟩ 获取的 man-pages-6.19.tar.gz 压缩包。如果你发现本页 HTML 版本存在任何渲染问题，或者你认为有更好或更最新的页面来源，或者你对本 COLOPHON 中的信息（它*不是*原始手册页的一部分）有更正或改进，请发送邮件至 man-pages@man7.org

Linux man-pages 6.19            2026-02-08                       `read(2)`