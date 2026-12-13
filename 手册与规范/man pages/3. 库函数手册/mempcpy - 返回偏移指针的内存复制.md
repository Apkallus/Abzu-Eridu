https://www.man7.org/linux/man-pages/man3/mempcpy.3.html

# `mempcpy(3)` — Linux 手册页

## 名称

`mempcpy` - 返回偏移指针的内存复制

## 库

标准 C 库（`libc`，`-lc`）

## 概要

```c
#define _GNU_SOURCE         /* 参见 feature_test_macros(7) */
#include <string.h>  // 参见 memory.h(3head)

void *mempcpy(size_t n;
              void dest[restrict n], const void src[restrict n],
              size_t n);
```

## 描述

此函数与 `memcpy(3)` 类似，但它返回指向最后一个写入字节之后一个位置的指针。

它等价于

```c
memcpy(dest, src, n) + n
```

## 返回值

`dest + n`。

## 属性

有关本节所用术语的说明，请参见 `attributes(7)`。

| 接口 | 属性 | 值 |
| --- | --- | --- |
| `mempcpy()` | 线程安全 | `MT-Safe` |

## 标准

GNU。

## 历史

glibc 2.1。

## 示例

```c
void *
combine(void *o1, size_t s1, void *o2, size_t s2)
{
    void *result = malloc(s1 + s2);
    if (result != NULL)
        mempcpy(mempcpy(result, o1, s1), o2, s2);
    return result;
}
```

## 参见

参见 `memory.h(3head)`、`memccpy(3)`、`memcpy(3)`、`wmempcpy(3)`。

## 版本信息

本页是 `man-pages`（Linux 内核和 C 库用户空间接口文档）项目的一部分。有关该项目的信息，请访问 <https://www.kernel.org/doc/man-pages/>。如果您对本手册页有错误报告，请参见 <https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING>。本页取自 `man-pages-6.19.tar.gz` 压缩包，该压缩包于 2026-09-09 从 <https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/> 获取。如果您发现本页的 HTML 版本存在任何渲染问题，或您认为有更好或更新版本的页面来源，或您对本版本信息（并非原始手册页的一部分）中的信息有更正或改进，请发送邮件至 man-pages@man7.org。

Linux man-pages 6.19 2026-08-10 `mempcpy(3)`