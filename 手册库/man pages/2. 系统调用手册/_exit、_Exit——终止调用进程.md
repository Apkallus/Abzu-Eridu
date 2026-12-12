https://man7.org/linux/man-pages/man2/_exit.2.html

# `_exit`、`_Exit`——终止调用进程

## 库

标准 C 库（`libc`，`-lc`）

## 概要

```c
#include <unistd.h>

[[noreturn]] void _exit(int status);

#include <stdlib.h>

[[noreturn]] void _Exit(int status);
```

glibc 的特性测试宏要求（参见 `feature_test_macros(7)`）：

```
_Exit():
    _ISOC99_SOURCE || _POSIX_C_SOURCE >= 200112L
```

## 描述

`_exit()` 会“立即”终止调用进程。属于该进程的所有打开的文件描述符都会被关闭。该进程的子进程由 `init(1)`（或通过 `prctl(2)` 的 `PR_SET_CHILD_SUBREAPER` 操作定义的最近“subreaper”进程）继承。该进程的父进程会收到 `SIGCHLD` 信号。

值 `status & 0xFF` 作为进程的退出状态返回给父进程，父进程可使用 `wait(2)` 系列调用之一收集该状态。

函数 `_Exit()` 等价于 `_exit()`。

## 返回值

这些函数不返回。

## 标准

- `_exit()`：POSIX.1-2024。
- `_Exit()`：C11、POSIX.1-2024。

## 历史

- `_exit()`：4.3BSD、SVr4、POSIX.1-1988。
- `_Exit()`：C99、POSIX.1-2001。

## 注意

关于退出的效果、退出状态的传递、僵尸进程、发送的信号等的讨论，请参见 `exit(3)`。

函数 `_exit()` 类似于 `exit(3)`，但不会调用通过 `atexit(3)` 或 `on_exit(3)` 注册的任何函数。打开的 `stdio(3)` 流不会被刷新。另一方面，`_exit()` 确实会关闭打开的文件描述符，这可能导致未知延迟，等待待处理输出完成。如果不希望出现该延迟，可在调用 `_exit()` 之前调用 `tcflush(3)` 等函数。是否有任何待处理 I/O 被取消，以及调用 `_exit()` 时可能取消哪些待处理 I/O，取决于实现。

### C 库/内核差异

上文“描述”中的文本描述了 `_exit()` 的传统效果，即终止进程；这些是 POSIX.1 规定的语义，并由 C 库包装函数实现。在现代系统上，这意味着终止进程中的所有线程。

与 C 库包装函数相反，原始 Linux `_exit()` 系统调用仅终止调用线程；重新指定子进程的父进程或向父进程发送 `SIGCHLD` 等操作，仅当这是线程组中的最后一个线程时才会执行。

直到 glibc 2.3，`_exit()` 包装函数调用同名的内核系统调用。自 glibc 2.3 起，该包装函数调用 `exit_group(2)`，以终止进程中的所有线程。

## 参见

`execve(2)`、`exit_group(2)`、`fork(2)`、`kill(2)`、`wait(2)`、`wait4(2)`、`waitpid(2)`、`atexit(3)`、`exit(3)`、`on_exit(3)`、`termios(3)`

## 版权页

本页面是 *man-pages*（Linux 内核和 C 库用户空间接口文档）项目的一部分。项目信息可在 ⟨[https://www.kernel.org/doc/man-pages/](https://www.kernel.org/doc/man-pages/)⟩ 找到。若您对本手册页有错误报告，请参见 ⟨[https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING](https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING)⟩。本页面取自 2026-05-24 从 ⟨[https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/](https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/)⟩ 获取的 tarball `man-pages-6.18.tar.gz`。如果您发现此 HTML 版页面存在渲染问题，或认为有更好或更新的页面来源，或对本 COLOPHON 中的信息（该信息*并非*原始手册页的一部分）有更正或改进，请发送邮件至 man-pages@man7.org。

Linux man-pages 6.18 2026-02-08 `_exit(2)`