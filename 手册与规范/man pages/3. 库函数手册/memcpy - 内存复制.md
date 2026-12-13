https://www.man7.org/linux/man-pages/man3/memmove.3.html

# `memcpy(3)` — Linux 手册页

## 名称

`memcpy` - 内存复制

## 库

标准 C 库（`libc`，`-lc`）

## 概要

```c
#include <string.h>  // 参见 memory.h(3head)

void *memcpy(size_t n;
             void dest[restrict n], const void src[restrict n],
             size_t n);
```

## 描述

`memcpy()` 函数从内存区域 `src` 复制 `n` 个字节到内存区域 `dest`。这些内存区域不得重叠。如果内存区域确实重叠，请使用 `memmove(3)`。

## 返回值

`memcpy()` 函数返回指向 `dest` 的指针。

## 属性

有关本节所用术语的说明，请参见 `attributes(7)`。

| 接口 | 属性 | 值 |
| --- | --- | --- |
| `memcpy()` | 线程安全 | `MT-Safe` |

## 标准

C11、POSIX.1-2008。

## 历史

POSIX.1-2001、C89、SVr4、4.3BSD。

## 注意事项

未能遵守内存区域不得重叠这一要求，一直是重大缺陷的来源。（POSIX 和 C 标准明确指出，对重叠区域使用 `memcpy()` 会产生未定义行为。）最值得注意的是，在 glibc 2.13 中，某些平台（包括 x86-64）上对 `memcpy()` 的性能优化包括更改从 `src` 到 `dest` 复制字节的顺序。

这一更改暴露了许多在重叠区域执行复制的应用程序中的故障。在之前的实现中，字节复制的顺序碰巧掩盖了该缺陷，而当复制顺序反转时，该缺陷便暴露出来。在 glibc 2.14 中，添加了一个版本化符号，使得旧二进制文件（即链接到早于 2.14 的 glibc 版本的二进制文件）使用一种能够安全处理缓冲区重叠情况的 `memcpy()` 实现（通过提供一个“较旧”的 `memcpy()` 实现，并将其别名指向 `memmove(3)`）。

## 参见

参见 `memory.h(3head)`、`memmove(3)`、`mempcpy(3)`、`wmemcpy(3)`。

## 版本信息

本页是 `man-pages`（Linux 内核和 C 库用户空间接口文档）项目的一部分。有关该项目的信息，请访问 <https://www.kernel.org/doc/man-pages/>。如果您对本手册页有错误报告，请参见 <https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING>。本页取自 `man-pages-6.19.tar.gz` 压缩包，该压缩包于 2026-09-09 从 <https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/> 获取。如果您发现本页的 HTML 版本存在任何渲染问题，或您认为有更好或更新版本的页面来源，或您对本版本信息（并非原始手册页的一部分）中的信息有更正或改进，请发送邮件至 man-pages@man7.org。

Linux man-pages 6.19 2026-08-10 `memcpy(3)`