https://www.man7.org/linux/man-pages/man3/atoi.3.html

# `atoi(3)` — Linux 手册页

## 名称

`atoi`、`atol`、`atoll` - 将字符串转换为整数

## 库

标准 C 库（`libc`，`-lc`）

## 概要

```c
#include <stdlib.h>

int atoi(const char *nptr);
long atol(const char *nptr);
long long atoll(const char *nptr);
```

glibc 的特性测试宏要求（参见 `feature_test_macros(7)`）：

```
atoll():
    _ISOC99_SOURCE
        || /* glibc <= 2.19: */ _BSD_SOURCE || _SVID_SOURCE
```

## 描述

`atoi()` 函数将 `nptr` 指向的字符串的初始部分转换为 `int`。其行为与

```c
strtol(nptr, NULL, 10);
```

相同，不同之处在于 `atoi()` 不检测错误。

`atol()` 和 `atoll()` 函数的行为与 `atoi()` 相同，不同之处在于它们将字符串的初始部分转换为返回类型 `long` 或 `long long`。

## 返回值

转换后的值；出错时为 0。

## 属性

有关本节所用术语的说明，请参见 `attributes(7)`。

| 接口 | 属性 | 值 |
| --- | --- | --- |
| `atoi()`、`atol()`、`atoll()` | 线程安全 | `MT-Safe locale` |

## 版本

POSIX.1 未规定 `atoi()` 出错时的返回值。在 glibc、musl libc 和 uClibc 上，出错时返回 0。

## 标准

C11、POSIX.1-2008。

## 历史

C99、POSIX.1-2001、SVr4、4.3BSD。

C89 和 POSIX.1-1996 仅包含 `atoi()` 和 `atol()` 函数。

## 缺陷

错误时未设置 `errno`，因此无法区分 0 是错误还是转换后的值。未进行溢出或下溢检查。只能转换十进制输入。建议在新程序中改用 `strtol()` 和 `strtoul()` 系列函数。

## 参见

`atof(3)`、`strtod(3)`、`strtol(3)`、`strtoul(3)`

## 版本信息

本页是 `man-pages`（Linux 内核和 C 库用户空间接口文档）项目的一部分。有关该项目的信息，请访问 <https://www.kernel.org/doc/man-pages/>。如果您对本手册页有错误报告，请参见 <https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING>。本页取自 `man-pages-6.19.tar.gz` 压缩包，该压缩包于 2026-09-09 从 <https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/> 获取。如果您发现本页的 HTML 版本存在任何渲染问题，或您认为有更好或更新版本的页面来源，或您对本版本信息（并非原始手册页的一部分）中的信息有更正或改进，请发送邮件至 man-pages@man7.org。

Linux man-pages 6.19 2026-02-08 `atoi(3)`