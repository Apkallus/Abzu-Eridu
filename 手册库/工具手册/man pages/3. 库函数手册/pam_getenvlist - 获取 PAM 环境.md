https://man7.org/linux/man-pages/man3/pam_getenvlist.3.html

# `pam_getenvlist` - 获取 PAM 环境

## 概要

```c
#include <security/pam_appl.h>

char **pam_getenvlist(pam_handle_t *pamh);
```

## 描述

`pam_getenvlist` 函数返回与句柄 `pamh` 关联的 PAM 环境的完整副本。PAM 环境变量表示服务授予时已认证用户的常规环境变量的内容。

内存格式为 `malloc()` 分配的 `char` 指针数组，其最后一个元素设置为 `NULL`。此数组中每个非 `NULL` 条目指向一个以 NUL 结尾、由 `malloc()` 分配的字符串，形式为 `name=value`。

应注意，此内存永远不会由 libpam 释放。一旦通过调用 `pam_getenvlist` 获得，调用应用程序有责任释放此内存。

返回数组的格式和内容与 `execle(3)` 函数调用的第三个参数所要求的一致，这是设计使然，而非巧合。

## 返回值

`pam_getenvlist` 函数在失败时返回 `NULL`。

## 参见

- “pam_start(3)”
- “pam_getenv(3)”
- “pam_putenv(3)”
- “pam(8)”

## 版权页

本页面是 `linux-pam`（Linux 可插拔认证模块）项目的一部分。有关项目的信息可在 <http://www.linux-pam.org/> 找到。如果对本手册页有缺陷报告，参见 <//www.linux-pam.org/>。本页面于 2026-08-04 从项目的上游 Git 仓库 <https://github.com/linux-pam/linux-pam.git> 获取。（当时，仓库中找到的最近提交日期为 2026-07-30。）如果你发现本页面的 HTML 版本存在渲染问题，或认为有更好或更新的页面来源，或对本版权页（其*并非*原始手册页的一部分）中的信息有更正或改进，请发送邮件至 `man-pages@man7.org`。

*Linux-PAM 08/04/2026* `PAM_GETENVLIST(3)`