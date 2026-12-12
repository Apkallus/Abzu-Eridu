https://www.man7.org/linux/man-pages/man3/scanf.3.html

# `scanf`、`fscanf`、`vscanf`、`vfscanf`——输入 `FILE` 格式转换

## 库

标准 C 库（`libc`，`-lc`）

## 概要

```c
#include <stdio.h>

int scanf(const char *restrict format, ...);
int fscanf(FILE *restrict stream,
           const char *restrict format, ...);

#include <stdarg.h>

int vscanf(const char *restrict format, va_list ap);
int vfscanf(FILE *restrict stream,
           const char *restrict format, va_list ap);
```

glibc 的特性测试宏要求（见 `feature_test_macros(7)`）：

```c
vscanf(), vfscanf():
    _ISOC99_SOURCE || _POSIX_C_SOURCE >= 200112L
```

## 描述

`scanf()` 系列函数像 `sscanf(3)` 那样扫描格式化输入，但从 `FILE` 读取。正确使用这些函数非常困难，最好用 `fgets(3)` 或 `getline(3)` 读取整行，然后用 `sscanf(3)` 或更专门的函数（如 `strtol(3)`）解析。

`scanf()` 函数从标准输入流 `stdin` 读取输入，`fscanf()` 从流指针 `stream` 读取输入。

`vfscanf()` 函数类似于 `vfprintf(3)`，使用指针的可变参数列表从流指针 `stream` 读取输入（见 `stdarg(3)`）。`vscanf()` 函数类似于 `vprintf(3)`，从标准输入读取。

## 返回值

成功时，这些函数返回成功匹配并赋值的输入项数；如果发生早期匹配失败，返回值可能少于提供的项数，甚至为零。

如果在第一次成功转换或匹配失败之前到达输入末尾，则返回 `EOF`。如果发生读取错误，也返回 `EOF`，此时流的错误指示符（见 `ferror(3)`）被设置，`errno` 被设置以指示错误。

## 错误

- `EAGAIN`  
    `stream` 底层的文件描述符被标记为非阻塞，且读取操作会阻塞。

- `EBADF`  
    `stream` 底层的文件描述符无效，或未以读取方式打开。

- `EILSEQ`  
    输入字节序列未形成有效字符。

- `EINTR`  
    读取操作被信号中断；见 `signal(7)`。

- `EINVAL`  
    参数不足；或 `format` 为 `NULL`。

- `ENOMEM`  
    内存不足。

## 属性

关于本节中使用的术语说明，见 `attributes(7)`。

| 接口 | 属性 | 值 |
|---|---|---|
| `scanf()`、`fscanf()`、`vscanf()`、`vfscanf()` | 线程安全 | `MT-Safe locale` |

## 标准

C11、POSIX.1-2008。

## 历史

C99、POSIX.1-2001。

## 注意事项

这些函数难以区分换行符与其他空白字符。对于行缓冲输入（如标准输入流），这尤其成问题。

这些函数无法在最后一个非抑制转换说明之后报告错误。

## 缺陷

无法准确知道这些函数从输入流中消耗了多少字符，因为它们只报告成功转换的次数。例如，如果输入为 `"123\n a"`，`scanf("%d %d", &a, &b)` 会消耗数字、换行符和空格，但不会消耗字母 `a`。这使得从无效输入中恢复变得困难。

## 另见

`fgets(3)`、`getline(3)`、`sscanf(3)`

## 版权声明

本页是 `man-pages`（Linux 内核和 C 库用户空间接口文档）项目的一部分。项目信息见 ⟨https://www.kernel.org/doc/man-pages/⟩。如果对本手册页有错误报告，请见 ⟨https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING⟩。本页取自 2026-09-09 从 ⟨https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/⟩ 获取的 tarball man-pages-6.19.tar.gz。如果你发现此 HTML 版本页面有任何渲染问题，或认为有更好或更最新的页面来源，或对本 COLOPHON 中的信息（该信息**不是**原始手册页的一部分）有更正或改进，请发送邮件至 man-pages@man7.org。

*Linux man-pages 6.19 2025-09-21 `scanf(3)`*