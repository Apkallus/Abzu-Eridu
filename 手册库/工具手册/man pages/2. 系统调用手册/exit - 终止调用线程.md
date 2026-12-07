https://man7.org/linux/man-pages/man2/exit.2.html

# `exit` - 终止调用线程

## 库

标准 C 库（`libc`，`-lc`）

## 概要

```c
#include <sys/syscall.h>  /* SYS_* 常量的定义 */
#include <unistd.h>

[[noreturn]] long syscall(SYS_exit, int status);
```

## 描述

`exit()` 终止调用线程。

与 “_exit(3)” 相比，`exit()` 系统调用仅终止调用线程；仅当这是线程组中的最后一个线程时，才会执行诸如重新设置子进程的父进程或将 `SIGCHLD` 发送给父进程等操作。

## 返回值

`exit()` 不会返回。

## 标准

Linux。

## 历史

Linux。

## 另见

“exit_group(2)”， “_exit(3)”， “exit(3)”， “pthread_exit(3)”

## COLOPHON

本页面是 `man-pages`（Linux 内核和 C 库用户空间接口文档）项目的一部分。项目信息可在 ⟨https://www.kernel.org/doc/man-pages/⟩ 找到。如果您对本手册页有错误报告，请参见 ⟨https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING⟩。本页面获取自 `man-pages-6.19.tar.gz` tarball，该 tarball 于 2026-09-09 从 ⟨https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/⟩ 获取。如果您发现本页面的 HTML 版本存在渲染问题，或认为该页面有更好或更新的来源，或对本 COLOPHON 中的信息有更正或改进（该 COLOPHON 不属于原始手册页的一部分），请发送邮件至 `man-pages@man7.org`。

Linux man-pages 6.19 2026-06-05 `exit(2)`