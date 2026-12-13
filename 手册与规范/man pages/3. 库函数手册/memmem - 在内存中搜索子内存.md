https://www.man7.org/linux/man-pages/man3/memmem.3.html

# memmem(3) — Linux 手册页

## 名称

`memmem` - 在内存中搜索子内存

## 库

标准 C 库（`libc`，`-lc`）

## 概要

```c
#define _GNU_SOURCE         /* 参见 feature_test_macros(7) */
#include <string.h>  // 参见 memory.h(3head)

void *memmem(size_t hsize, size_t nsize;
             const void haystack[hsize], size_t hsize,
             const void needle[nsize], size_t nsize);
```

## 描述

`memmem`() 函数在大小为 `hsize` 的内存区域 `haystack` 中查找大小为 `nsize` 的子字符串 `needle` 首次出现的起始位置。

## 返回值

`memmem`() 函数返回指向该子字符串起始位置的指针；如果未找到该子字符串，则返回 `NULL`。

## 属性

有关本节所用术语的解释，请参见“attributes(7)”。

| 接口 | 属性 | 值 |
|---|---|---|
| `memmem`() | 线程安全 | MT-Safe |

## 标准

无。

## 历史

musl libc 0.9.7；FreeBSD 6.0、OpenBSD 5.4、NetBSD、Illumos。

## 缺陷

在 glibc 2.0 中，如果 `needle` 为空，`memmem`() 返回指向 `haystack` 最后一个字节的指针。此问题在 glibc 2.1 中已修复。

## 另请参见

“memory.h(3head)”

## 版权页

本页是 *man-pages*（Linux 内核和 C 库用户空间接口文档）项目的一部分。有关该项目的信息，请访问 <https://www.kernel.org/doc/man-pages/>。如果对本手册页有错误报告，请参见 <https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING>。本页取自 2026-09-09 从 <https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/> 获取的 man-pages-6.19.tar.gz 压缩包。如果你发现本页 HTML 版本存在任何渲染问题，或者你认为有更好或更新的页面来源，或者你对本 COLOPHON 中的信息（该部分*不*属于原始手册页）有更正或改进，请发送邮件至 man-pages@man7.org

Linux man-pages 6.19            2026-08-10                      `memmem`(3)