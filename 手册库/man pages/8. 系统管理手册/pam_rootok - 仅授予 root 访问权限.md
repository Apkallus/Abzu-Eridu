https://man7.org/linux/man-pages/man8/pam_rootok.8.html

## 名称

`pam_rootok` - 仅授予 root 访问权限

## 概要

```text
pam_rootok.so [debug]
```

## 描述

`pam_rootok` 是一个 PAM 模块，如果用户的 `UID` 为 `0`，则认证该用户。以 setuid-root 方式创建的应用程序通常保留用户的 `UID`，但以增强的有效 UID 的权限运行。检查的是真实 `UID`。

## 选项

- `debug`  
    打印调试信息。

## 提供的模块类型

提供 `auth`、`account` 和 `password` 模块类型。

## 返回值

- `PAM_SUCCESS`  
    `UID` 为 `0`。

- `PAM_AUTH_ERR`  
    `UID` **不是** `0`。

## 示例

对于 `su(1)` 应用程序，历史用法是允许超级用户在不使用密码的情况下采用较低权限用户的身份。要使用 PAM 获得此行为，`/etc/pam.d/su` 配置文件中的相应条目需要以下两行：

```text
# su 认证。默认授予 root 访问权限。
auth  sufficient   pam_rootok.so
auth  required     pam_unix.so
```

## 参见

- “su(1)”
- “pam.conf(5)”
- “pam.d(5)”
- “pam(8)”

## 作者

`pam_rootok` 由 Andrew G. Morgan 编写，`<morgan@kernel.org>`。

## 版权页

本页面是 `linux-pam`（Linux 可插拔认证模块）项目的一部分。有关项目的信息可在 <http://www.linux-pam.org/> 找到。如果对本手册页有缺陷报告，参见 <//www.linux-pam.org/>。本页面于 2026-08-04 从项目的上游 Git 仓库 <https://github.com/linux-pam/linux-pam.git> 获取。（当时，仓库中找到的最近提交日期为 2026-07-30。）如果你发现本页面的 HTML 版本存在渲染问题，或认为有更好或更新的页面来源，或对本版权页（其*并非*原始手册页的一部分）中的信息有更正或改进，请发送邮件至 `man-pages@man7.org`。

*Linux-PAM 08/04/2026* `PAM_ROOTOK(8)`