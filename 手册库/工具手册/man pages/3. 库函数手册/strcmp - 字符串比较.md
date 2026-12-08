https://www.man7.org/linux/man-pages/man3/strcmp.3.html

# `strcmp` - 字符串比较

## 库

标准 C 库（`libc`，`-lc`）

## 概要

```c
#include <string.h>

int strcmp(const char *s1, const char *s2);
```

## 描述

`strcmp()` 函数比较两个字符串 `s1` 和 `s2`，如同调用 `memcmp(3)`。

它等价于

```c
memcmp(s1, s2, MIN(strlen(s1),strlen(s2))+1)
```

## 返回值

参见 `memcmp(3)`。

## 属性

本节所用术语的解释参见 `attributes(7)`。

| 接口 | 属性 | 值 |
|---|---|---|
| `strcmp()` | 线程安全 | `MT-Safe` |

## 标准

C11、POSIX.1-2008。

## 历史

POSIX.1-2001、C89、SVr4、4.3BSD。

## 注意事项

未考虑区域设置（`locale`）；若需按区域设置进行比较，参见 `strcoll(3)`。

## 示例

以下程序可用于演示 `strcmp()` 的操作。

```console
$ ./strcmp ABC ABC;
<str1> and <str2> are equal
$ ./strcmp ABC AB;      # 'C' 的 ASCII 码为 67；'C' - '\0' = 67
<str1> is greater than <str2> (67)
$ ./strcmp ABA ABZ;     # 'A' 的 ASCII 码为 65；'Z' 的 ASCII 码为 90
<str1> is less than <str2> (-25)
$ ./strcmp ABJ ABC;
<str1> is greater than <str2> (7)
$ ./strcmp $'\201' A;   # 0201 - 0101 = 0100（或十进制 64）
<str1> is greater than <str2> (64)
```

最后一个示例使用 `bash(1)` 特有的语法生成包含 8 位 ASCII 码的字符串；结果表明字符串比较使用无符号字符。

### 程序源码

```c
// strcmp.c
// 依据 GNU 通用公共许可证第 2 版或更高版本授权。

#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int
main(int argc, char *argv[])
{
    int res;

    if (argc != 3) {
        fprintf(stderr, "Usage: %s <str1> <str2>\n", argv[0]);
        exit(EXIT_FAILURE);
    }

    res = strcmp(argv[1], argv[2]);

    if (res == 0) {
        printf("<str1> and <str2> are equal");
        printf("\n");
    } else if (res < 0) {
        printf("<str1> is less than <str2> (%d)\n", res);
    } else {
        printf("<str1> is greater than <str2> (%d)\n", res);
    }

    exit(EXIT_SUCCESS);
}
```

## 参见

`memcmp(3)`、`strcasecmp(3)`、`strcoll(3)`、`streq(3)`、`string(3)`、`strverscmp(3)`、`wcscmp(3)`

## 文档信息

本页是 `man-pages`（Linux 内核和 C 库用户空间接口文档）项目的一部分。项目信息可在 <https://www.kernel.org/doc/man-pages/> 找到。若对本手册页有错误报告，请参见 <https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING>。本页取自 2026-09-09 从 <https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/> 获取的 man-pages-6.19.tar.gz 压缩包。若发现此 HTML 版本页面存在渲染问题，或认为有更好、更新的来源，或对 COLOPHON（不属于原始手册页）中的信息有更正或改进，请发送邮件至 man-pages@man7.org。

Linux man-pages 6.19 2026-08-10 `strcmp(3)`