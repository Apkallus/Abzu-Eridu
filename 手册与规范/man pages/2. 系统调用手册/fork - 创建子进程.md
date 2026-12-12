https://www.man7.org/linux/man-pages/man2/fork.2.html

# `fork` - 创建子进程

## 库

标准 C 库（`libc`，`-lc`）

## 概要

```c
#include <unistd.h>

pid_t fork(void);
```

## 描述

`fork()` 通过复制调用进程来创建一个新进程。新进程称为*子*进程。调用进程称为*父*进程。

子进程和父进程在各自独立的内存空间中运行。在 `fork()` 时，两个内存空间具有相同内容。其中一个进程执行的内存写入、文件映射（`mmap(2)`）和取消映射（`munmap(2)`）不会影响另一个进程。

子进程是父进程的精确副本，但以下几点除外：

- 子进程有自己唯一的进程 ID，且此 PID 不与任何现有进程组（`setpgid(2)`）或会话的 ID 匹配。
- 子进程的父进程 ID 与父进程的进程 ID 相同。
- 子进程不继承父进程的内存锁（`mlock(2)`、`mlockall(2)`）。
- 进程资源使用量（`getrusage(2)`）和 CPU 时间计数器（`times(2)`）在子进程中重置为零。
- 子进程的待处理信号集合最初为空（`sigpending(2)`）。
- 子进程不继承父进程的信号量调整（`semop(2)`）。
- 子进程不继承父进程的进程关联记录锁（`fcntl(2)`）。（另一方面，它确实继承父进程的 `fcntl(2)` 打开文件描述锁和 `flock(2)` 锁。）
- 子进程不继承父进程的定时器（`setitimer(2)`、`alarm(2)`、`timer_create(2)`）。
- 子进程不继承父进程未完成的异步 I/O 操作（`aio_read(3)`、`aio_write(3)`），也不继承父进程的任何异步 I/O 上下文（参见 `io_setup(2)`）。

前面列表中的进程属性均在 POSIX.1 中规定。父进程和子进程在以下 Linux 特有的进程属性方面也有所不同：

- 子进程不继承父进程的目录更改通知（dnotify）（参见 `fcntl(2)` 中 `F_NOTIFY` 的描述）。
- `prctl(2)` 的 `PR_SET_PDEATHSIG` 设置会被重置，以便父进程终止时子进程不会收到信号。
- 默认定时器松弛值设置为父进程当前的定时器松弛值。参见 `prctl(2)` 中 `PR_SET_TIMERSLACK` 的描述。
- 已使用 `madvise(2)` 的 `MADV_DONTFORK` 标志标记的内存映射不会跨 `fork()` 继承。
- 已使用 `madvise(2)` 的 `MADV_WIPEONFORK` 标志标记的地址范围内的内存，在 `fork()` 后会在子进程中清零。（对于子进程中的那些地址范围，`MADV_WIPEONFORK` 设置仍然保留。）
- 子进程的终止信号始终是 `SIGCHLD`（参见 `clone(2)`）。
- 由 `ioperm(2)` 设置的端口访问权限位不会被子进程继承；子进程必须使用 `ioperm(2)` 打开它所需的任何位。

另请注意以下几点：

- 子进程以单个线程创建——即调用 `fork()` 的那个线程。父进程的整个虚拟地址空间都会复制到子进程中，包括互斥锁、条件变量和其他 pthreads 对象的状态；使用 `pthread_atfork(3)` 可能有助于处理由此引起的问题。
- 在多线程程序中执行 `fork()` 后，子进程在调用 `execve(2)` 之前只能安全地调用异步信号安全函数（参见 `signal-safety(7)`）。
- 子进程继承父进程打开文件描述符集合的副本。子进程中的每个文件描述符引用与父进程中对应文件描述符相同的打开文件描述（参见 `open(2)`）。这意味着两个文件描述符共享打开文件状态标志、文件偏移量和信号驱动 I/O 属性（参见 `fcntl(2)` 中 `F_SETOWN` 和 `F_SETSIG` 的描述）。
- 子进程继承父进程打开消息队列描述符集合的副本（参见 `mq_overview(7)`）。子进程中的每个文件描述符引用与父进程中对应文件描述符相同的打开消息队列描述。这意味着两个文件描述符共享相同的标志（`mq_flags`）。
- 子进程继承父进程打开目录流集合的副本（参见 `opendir(3)`）。POSIX.1 规定父进程和子进程中对应的目录流*可能*共享目录流定位；在 Linux/glibc 上它们不共享。

## 返回值

成功时，在父进程中返回子进程的 PID，在子进程中返回 0。失败时，在父进程中返回 -1，不创建子进程，并设置 `errno` 以指示错误。

## 错误

- `EAGAIN`  
  遇到了系统施加的线程数限制。可能触发此错误的限制有：

  - 已达到 `RLIMIT_NPROC` 软资源限制（通过 `setrlimit(2)` 设置），它限制真实用户 ID 的进程和线程数；
  - 已达到内核系统范围的进程和线程数限制 `/proc/sys/kernel/threads-max`（参见 `proc(5)`）；
  - 已达到最大 PID 数 `/proc/sys/kernel/pid_max`（参见 `proc(5)`）；或
  - 已达到 cgroup“进程号”（PIDs）控制器施加的 PID 限制（`pids.max`）。

- `EAGAIN`  
  调用者正在 `SCHED_DEADLINE` 调度策略下运行，且未设置 `reset-on-fork` 标志。参见 `sched(7)`。

- `ENOMEM`  
  `fork()` 因内存紧张未能分配必要的内核结构。

- `ENOMEM`  
  尝试在“init”进程已终止的 PID 命名空间中创建子进程。参见 `pid_namespaces(7)`。

- `ENOSYS`  
  `fork()` 在此平台上不受支持（例如，没有内存管理单元的硬件）。

- `ERESTARTNOINTR`（自 Linux 2.6.17 起）  
  系统调用被信号中断，并将重新启动。（这只能在跟踪期间看到。）

## 版本

**C 库/内核差异**  
自 glibc 2.3.3 起，作为 NPTL 线程实现一部分提供的 glibc `fork()` 包装函数不再调用内核的 `fork()` 系统调用，而是调用 `clone(2)`，并传入与传统系统调用效果相同的标志。（调用 `fork()` 等价于调用 `clone(2)` 并仅将 `flags` 指定为 `SIGCHLD`。）glibc 包装函数会调用任何已使用 `pthread_atfork(3)` 建立的 fork 处理程序。

**异步信号安全**  
`_Fork(3)` 是 `fork(2)` 的异步信号安全变体。

## 标准

POSIX.1-2024。

## 历史

4.3BSD、SVr4、POSIX.1-1988。

## 备注

在 Linux 下，`fork()` 使用写时复制页实现，因此它唯一付出的代价是复制父进程页表以及为子进程创建唯一任务结构所需的时间和内存。

## 示例

更多示例参见 `pipe(2)` 和 `wait(2)`。

```c
#include <signal.h>
#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
#include <sys/types.h>
#include <unistd.h>

int
main(void)
{
    pid_t pid;

    if (signal(SIGCHLD, SIG_IGN) == SIG_ERR) {
        perror("signal");
        exit(EXIT_FAILURE);
    }
    pid = fork();
    switch (pid) {
    case -1:
        perror("fork");
        exit(EXIT_FAILURE);
    case 0:
        puts("Child exiting.");
        fflush(stdout);
        _exit(EXIT_SUCCESS);
    default:
        printf("Child is PID %jd\n", (intmax_t) pid);
        puts("Parent exiting.");
        exit(EXIT_SUCCESS);
    }
}
```

## 参见

`clone(2)`, `execve(2)`, `exit(2)`, `_exit(3)`, `setrlimit(2)`, `unshare(2)`, `vfork(2)`, `wait(2)`, `daemon(3)`, `_Fork(3)`, `pthread_atfork(3)`, `capabilities(7)`, `credentials(7)`

## 版权信息

本页是 *man-pages*（Linux 内核和 C 库用户空间接口文档）项目的一部分。项目信息可在 ⟨<https://www.kernel.org/doc/man-pages/>⟩ 找到。如果你对本手册页有错误报告，请参见 ⟨<https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING>⟩。本页取自 2026-09-09 从 ⟨<https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/>⟩ 获取的 `man-pages-6.19.tar.gz` tarball。如果你发现本页 HTML 版本的任何渲染问题，或认为有更好或更新的本页来源，或对本 COLOPHON 中的信息（这*不是*原始手册页的一部分）有更正或改进，请发送邮件至 `man-pages@man7.org`。

```text
Linux man-pages 6.19            2026-06-05                        fork(2)
```