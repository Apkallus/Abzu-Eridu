https://www.man7.org/linux/man-pages/man3/crypt.3p.html

## 名称

`crypt` — 字符串编码函数（`CRYPT`）

## 概要

```c
#include <unistd.h>

char *crypt(const char *key, const char *salt);
```

## 描述

`crypt()` 函数是字符串编码函数。算法由实现定义。

`key` 参数指向要编码的字符串。`salt` 参数应为长度至少两个字节（不包括空字符）的字符串，取自以下字符集：

```
a b c d e f g h i j k l m n o p q r s t u v w x y z
A B C D E F G H I J K L M N O P Q R S T U V W X Y Z
0 1 2 3 4 5 6 7 8 9 . /
```

此字符串的前两个字节可用于扰动编码算法。

`crypt()` 的返回值指向静态数据，每次调用时被覆盖。

`crypt()` 函数无需线程安全。

## 返回值

成功完成后，`crypt()` 应返回指向编码字符串的指针。返回值的前两个字节应为 `salt` 参数的前两个字节。否则，应返回空指针并设置 `errno` 以指示错误。

## 错误

`crypt()` 函数应在以下情况下失败：

- `ENOSYS`  
    此实现不支持该功能。

*以下各节为参考性内容。*

## 示例

### 编码密码

以下示例查找与特定用户名匹配的用户数据库条目，并将当前密码更改为新密码。`crypt()` 函数生成每个密码的编码版本。第一次调用 `crypt()` 生成旧密码的编码版本；然后将该编码密码与用户数据库中存储的密码比较。第二次调用 `crypt()` 在存储之前对新密码进行编码。

以下示例中使用的 `putpwent()` 函数不是 POSIX.1‐2008 的一部分。

```c
#include <unistd.h>
#include <pwd.h>
#include <string.h>
#include <stdio.h>
...
int valid_change;
int pfd;  /* 整数，用于 open() 返回的文件描述符。 */
FILE *fpfd;  /* 文件指针，用于 putpwent()。 */
struct passwd *p;
char user[100];
char oldpasswd[100];
char newpasswd[100];
char savepasswd[100];
...
valid_change = 0;
while ((p = getpwent()) != NULL) {
    /* 如果找到则更改条目。 */
    if (strcmp(p->pw_name, user) == 0) {
        if (strcmp(p->pw_passwd, crypt(oldpasswd, p->pw_passwd)) == 0) {
            strcpy(savepasswd, crypt(newpasswd, user));
            p->pw_passwd = savepasswd;
            valid_change = 1;
        }
        else {
            fprintf(stderr, "Old password is not valid\n");
        }
    }
    /* 将 passwd 条目放入 ptmp。 */
    putpwent(p, fpfd);
}
```

## 应用用法

此函数返回的值在符合 XSI 的系统之间无需可移植。

若干实现通过 `salt` 参数规定字符集之外的字符提供扩展，用于指定替代算法；虽然不可移植，这些扩展可能提供更好的安全性。不建议将 `crypt()` 用于密码散列之外的任何用途。

## 原理

无。

## 未来方向

无。

## 参见

- “encrypt(3p)”
- “setkey(3p)”

POSIX.1‐2017 的 Base Definitions 卷：“unistd.h(0p)”

## 版权

本文部分内容经许可以电子形式重印和复制自 IEEE Std 1003.1-2017《信息技术标准——可移植操作系统接口（POSIX）》，The Open Group Base Specifications Issue 7，2018 年版，版权所有 (C) 2018 Institute of Electrical and Electronics Engineers, Inc 和 The Open Group。如果本版本与原始 IEEE 和 The Open Group 标准之间存在任何差异，以原始 IEEE 和 The Open Group 标准为准。原始标准可在线获取：[http://www.opengroup.org/unix/online.html](http://www.opengroup.org/unix/online.html)。

本页面中出现的任何排版或格式错误很可能是在将源文件转换为 man 页面格式期间引入的。要报告此类错误，参见：[https://www.kernel.org/doc/man-pages/reporting_bugs.html](https://www.kernel.org/doc/man-pages/reporting_bugs.html)。

*IEEE/The Open Group 2017* `CRYPT(3P)`