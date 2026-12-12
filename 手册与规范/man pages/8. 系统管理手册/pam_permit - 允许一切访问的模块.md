https://www.man7.org/linux/man-pages/man8/pam_permit.8.html

# `pam_permit` - 允许一切访问的模块

## 概要

```text
pam_permit.so
```

## 描述

`pam_permit` 是一个始终允许访问的 PAM 模块。它不做其他任何事情。

在认证的情况下，如果应用程序未设置用户名，则用户名将被设置为 `nobody`。如果此名称未知，许多应用程序和 PAM 模块会陷入混乱。

此模块非常危险。应极其谨慎地使用。

## 选项

此模块不识别任何选项。

## 提供的模块类型

提供 `auth`、`account`、`password` 和 `session` 模块类型。

## 返回值

- `PAM_SUCCESS`  
    此模块始终返回此值。

## 示例

将以下行添加到其他登录条目中以禁用账户管理，但继续允许用户登录。

```text
account  required  pam_permit.so
```

## 参见

- “pam.conf(5)”
- “pam.d(5)”
- “pam(8)”

## 作者

`pam_permit` 由 Andrew G. Morgan 编写，`<morgan@kernel.org>`。

## 版权页

本页面是 `linux-pam`（Linux 可插拔认证模块）项目的一部分。有关项目的信息可在 <http://www.linux-pam.org/> 找到。如果对本手册页有缺陷报告，参见 <//www.linux-pam.org/>。本页面于 2026-08-04 从项目的上游 Git 仓库 <https://github.com/linux-pam/linux-pam.git> 获取。（当时，仓库中找到的最近提交日期为 2026-07-30。）如果你发现本页面的 HTML 版本存在渲染问题，或认为有更好或更新的页面来源，或对本版权页（其*并非*原始手册页的一部分）中的信息有更正或改进，请发送邮件至 `man-pages@man7.org`。

*Linux-PAM 08/04/2026* `PAM_PERMIT(8)`