https://www.man7.org/linux/man-pages/man2/signal.2.html

# `signal(2)` — Linux 手册页

## 名称

`signal` - ANSI C 信号处理

## 库

标准 C 库（`libc`，`-lc`）

## 概要

```c
#include <signal.h>

typedef typeof(void (int))  *sighandler_t;

sighandler_t signal(int signum, sighandler_t handler);
```

## 描述

**警告**：`signal()` 的行为在不同 UNIX 版本之间有所不同，并且在历史上不同 Linux 版本之间也有所不同。**避免使用它**：请改用 `sigaction(2)`。参见下面的“可移植性”。

`signal()` 将信号 `signum` 的处置方式设置为 `handler`，其值为 `SIG_IGN`、`SIG_DFL`，或程序员定义的函数（“信号处理函数”）的地址。

如果信号 `signum` 被递送到进程，则会发生以下情况之一：

- 如果处置方式设置为 `SIG_IGN`，则忽略该信号。
- 如果处置方式设置为 `SIG_DFL`，则发生与该信号关联的默认动作（参见 `signal(7)`）。
- 如果处置方式设置为某个函数，则首先要么将处置方式重置为 `SIG_DFL`，要么阻塞该信号（参见下面的“可移植性”），然后以参数 `signum` 调用 `handler`。如果调用处理函数导致该信号被阻塞，则从处理函数返回时解除对该信号的阻塞。

`SIGKILL` 和 `SIGSTOP` 信号无法被捕获或忽略。

## 返回值

`signal()` 返回信号处理函数的先前值。失败时，它返回 `SIG_ERR`，并设置 `errno` 以指示错误。

## 错误

- `EINVAL` `signum` 无效。

## 版本

使用 `sighandler_t` 是 GNU 扩展，在定义了 `_GNU_SOURCE` 时暴露；如果定义了 `_BSD_SOURCE`（glibc 2.19 及更早版本）或 `_DEFAULT_SOURCE`（glibc 2.19 及更高版本），glibc 还会定义（源自 BSD 的）`sig_t`。`signal()` 的标准定义是：

```c
typeof(void (int)) *signal(int signum, typeof(void (int)) *handler);
```

### 可移植性

`signal()` 唯一可移植的用法是将信号的处置方式设置为 `SIG_DFL` 或 `SIG_IGN`。使用 `signal()` 建立信号处理函数时的语义因系统而异（POSIX.1 明确允许这种差异）；**不要将其用于此目的。**

POSIX.1 通过规定 `sigaction(2)` 解决了可移植性混乱问题，该接口在调用信号处理函数时提供对语义的显式控制；请使用该接口而不是 `signal()`。

## 标准

C11、POSIX.1-2024。

## 历史

C89、POSIX.1-2001。

在最初的 UNIX 系统中，当使用 `signal()` 建立的处理函数因信号递送而被调用时，该信号的处置方式会被重置为 `SIG_DFL`，并且系统不会阻塞该信号后续实例的递送。这等价于使用以下标志调用 `sigaction(2)`：

```c
sa.sa_flags = SA_RESETHAND | SA_NODEFER;
```

System V 也为 `signal()` 提供这些语义。这很糟糕，因为信号可能在处理函数有机会重新建立自身之前再次被递送。此外，同一信号的快速递送可能导致处理函数的递归调用。

BSD 改进了这种情况，但不幸的是，在这样做时也改变了现有 `signal()` 接口的语义。在 BSD 上，当调用信号处理函数时，信号处置方式不会被重置，并且在处理函数执行期间，该信号的后续实例会被阻止递送。此外，某些阻塞系统调用如果被信号处理函数中断，会自动重启（参见 `signal(7)`）。BSD 语义等价于使用以下标志调用 `sigaction(2)`：

```c
sa.sa_flags = SA_RESTART;
```

Linux 上的情况如下：

- 内核的 `signal()` 系统调用提供 System V 语义。
- 默认情况下，在 glibc 2 及更高版本中，`signal()` 包装函数不会调用内核系统调用。相反，它使用提供 BSD 语义的标志调用 `sigaction(2)`。只要定义了合适的特性测试宏，就会提供此默认行为：在 glibc 2.19 及更早版本中为 `_BSD_SOURCE`，在 glibc 2.19 及更高版本中为 `_DEFAULT_SOURCE`。（默认情况下，这些宏已定义；有关详细信息，请参见 `feature_test_macros(7)`。）如果未定义此类特性测试宏，则 `signal()` 提供 System V 语义。

## 说明

`signal()` 在多线程进程中的效果未指定。

根据 POSIX，进程忽略并非由 `kill(2)` 或 `raise(3)` 生成的 `SIGFPE`、`SIGILL` 或 `SIGSEGV` 信号后，其行为是未定义的。整数除以零的结果未定义。在某些架构上，它会生成 `SIGFPE` 信号。（此外，将最负的整数除以 `-1` 也可能生成 `SIGFPE`。）忽略此信号可能导致无限循环。

有关当 `SIGCHLD` 的处置方式设置为 `SIG_IGN` 时会发生什么的详细信息，请参见 `sigaction(2)`。

有关可从信号处理函数内部安全调用的异步信号安全函数列表，请参见 `signal-safety(7)`。

## 参见

`kill(1)`、`alarm(2)`、`kill(2)`、`pause(2)`、`sigaction(2)`、`signalfd(2)`、`sigpending(2)`、`sigprocmask(2)`、`sigsuspend(2)`、`bsd_signal(3)`、`killpg(3)`、`raise(3)`、`siginterrupt(3)`、`sigqueue(3)`、`sigsetops(3)`、`sigvec(3)`、`sysv_signal(3)`、`signal(7)`

## 版本信息

本页是 `man-pages`（Linux 内核和 C 库用户空间接口文档）项目的一部分。有关该项目的信息，请访问 <https://www.kernel.org/doc/man-pages/>。如果您对本手册页有错误报告，请参见 <https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING>。本页取自 `man-pages-6.19.tar.gz` 压缩包，该压缩包于 2026-09-09 从 <https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/> 获取。如果您发现本页的 HTML 版本存在任何渲染问题，或您认为有更好或更新版本的页面来源，或您对本版本信息（并非原始手册页的一部分）中的信息有更正或改进，请发送邮件至 man-pages@man7.org。

Linux man-pages 6.19 2026-02-08 `signal(2)`