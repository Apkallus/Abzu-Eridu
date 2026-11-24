https://man7.org/linux/man-pages/man3/creat.3p.html

## 名称

`creat` — 创建新文件或重写现有文件

## 概要

```c
#include <sys/stat.h>
#include <fcntl.h>

int creat(const char *path, mode_t mode);
```

## 描述

`creat()` 函数的行为应如同按如下方式实现：

```c
int creat(const char *path, mode_t mode)
{
    return open(path, O_WRONLY|O_CREAT|O_TRUNC, mode);
}
```

## 返回值

参见 “open(3p)”。

## 错误

参见 “open(3p)”。

*以下各节为参考性内容。*

## 示例

### 创建文件

以下示例创建文件 `/tmp/file`，为文件所有者设置读写权限，并为组和其他用户设置读权限。生成的文件描述符赋给 `fd` 变量。

```c
#include <fcntl.h>
...
int fd;
mode_t mode = S_IRUSR | S_IWUSR | S_IRGRP | S_IROTH;
char *pathname = "/tmp/file";
...
fd = creat(pathname, mode);
...
```

## 应用用法

无。

## 原理

`creat()` 函数是冗余的。其服务也由 `open()` 函数提供。它主要是出于历史原因而保留，因为许多现有应用程序依赖它。最好将其视为 C 语言绑定的一部分，而不是应在其他语言中提供的函数。

## 未来方向

无。

## 参见

- “mknod(3p)”
- “open(3p)”

POSIX.1‐2017 的 Base Definitions 卷：“fcntl.h(0p)”、“sys_stat.h(0p)”、“sys_types.h(0p)”

## 版权

本文部分内容经许可以电子形式重印和复制自 IEEE Std 1003.1-2017《信息技术标准——可移植操作系统接口（POSIX）》，The Open Group Base Specifications Issue 7，2018 年版，版权所有 (C) 2018 Institute of Electrical and Electronics Engineers, Inc 和 The Open Group。如果本版本与原始 IEEE 和 The Open Group 标准之间存在任何差异，以原始 IEEE 和 The Open Group 标准为准。原始标准可在线获取：[http://www.opengroup.org/unix/online.html](http://www.opengroup.org/unix/online.html)。

本页面中出现的任何排版或格式错误很可能是在将源文件转换为 man 页面格式期间引入的。要报告此类错误，参见：[https://www.kernel.org/doc/man-pages/reporting_bugs.html](https://www.kernel.org/doc/man-pages/reporting_bugs.html)。

*IEEE/The Open Group 2017* `CREAT(3P)`