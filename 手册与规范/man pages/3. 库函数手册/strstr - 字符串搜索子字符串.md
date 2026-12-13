https://www.man7.org/linux/man-pages/man3/strstr.3.html

# strstr(3) — Linux 手册页

## 名称

`strstr` - 字符串搜索子字符串

## 库

标准 C 库（`libc`，`-lc`）

## 概要

```c
#include <string.h>

char *strstr(const char *haystack, const char *needle);
```

## 描述

`strstr`() 查找子字符串 `needle` 在字符串 `haystack` 中首次出现的位置。

不比较终止空字节（`'\0'`）。

它等价于

```c
memmem(haystack, strlen(haystack), needle, strlen(needle))
```

## 返回值

“strstr(3)” 返回指向所定位子字符串起始位置的指针；如果未找到该子字符串，则返回 `NULL`。

如果 `needle` 是空字符串，返回值始终是 `haystack` 本身。

## 属性

有关本节所用术语的解释，请参见“attributes(7)”。

| 接口 | 属性 | 值 |
|---|---|---|
| `strstr`() | 线程安全 | MT-Safe |

## 标准

C11、POSIX.1-2008。

## 历史

POSIX.1-2001、C89。

## 另请参见

“strcasestr(3)”、“strchr(3)”、“string(3)”、“strpbrk(3)”、“strsep(3)”、“strspn(3)”、“wcsstr(3)”

## 版权页

本页是 *man-pages*（Linux 内核和 C 库用户空间接口文档）项目的一部分。有关该项目的信息，请访问 <https://www.kernel.org/doc/man-pages/>。如果对本手册页有错误报告，请参见 <https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING>。本页取自 2026-09-09 从 <https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/> 获取的 man-pages-6.19.tar.gz 压缩包。如果你发现本页 HTML 版本存在任何渲染问题，或者你认为有更好或更新的页面来源，或者你对本 COLOPHON 中的信息（该部分*不*属于原始手册页）有更正或改进，请发送邮件至 man-pages@man7.org

Linux man-pages 6.19            2026-08-10                      `strstr`(3)