https://www.man7.org/linux/man-pages/man3/memchr.3.html

# memchr(3) — Linux 手册页

## 名称

`memchr` - 内存搜索字符

## 库

标准 C 库（`libc`，`-lc`）

## 概要

```c
#include <string.h>  // 参见 memory.h(3head)

void *memchr(size_t n;
             const void s[n], int c, size_t n);
```

## 描述

`memchr`() 扫描由 `s` 指向的内存区域的前 `n` 个字节，查找 `c` 的首次出现。

`c` 和由 `s` 指向的内存区域的字节均被解释为 `unsigned char`。

## 返回值

`memchr`() 返回指向匹配字节的指针；如果该字符未出现在给定内存区域中，则返回 `NULL`。

## 属性

有关本节所用术语的解释，请参见“attributes(7)”。

| 接口 | 属性 | 值 |
|---|---|---|
| `memchr`() | 线程安全 | MT-Safe |

## 标准

C11、POSIX.1-2008。

## 历史

POSIX.1-2001、C89、SVr4、4.3BSD。

## 另请参见

“memory.h(3head)”、“memrchr(3)”、“wmemchr(3)”

## 版权页

本页是 *man-pages*（Linux 内核和 C 库用户空间接口文档）项目的一部分。有关该项目的信息，请访问 <https://www.kernel.org/doc/man-pages/>。如果对本手册页有错误报告，请参见 <https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING>。本页取自 2026-09-09 从 <https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/> 获取的 man-pages-6.19.tar.gz 压缩包。如果你发现本页 HTML 版本存在任何渲染问题，或者你认为有更好或更新的页面来源，或者你对本 COLOPHON 中的信息（该部分*不*属于原始手册页）有更正或改进，请发送邮件至 man-pages@man7.org

Linux man-pages 6.19            2026-08-10                      `memchr`(3)