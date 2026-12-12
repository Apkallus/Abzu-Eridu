https://manpages.debian.org/unstable/libpam-runtime/pam-auth-update.8.en.html

# PAM-AUTH-UPDATE(8)

系统管理员手册

## 名称

`pam-auth-update` - 使用软件包提供的配置档案管理 PAM 配置

## 概要

```text
pam-auth-update [--package [--remove profile [profile...]]] [--force] [--enable profile [profile...]] [--disable profile [profile...]]
```

## 描述

`pam-auth-update` 是一个实用工具，允许使用 PAM 模块软件包提供的预定义配置档案来配置系统的集中认证策略。随附在 `/usr/share/pam-configs/` 目录中的配置档案指定要启用的模块及其选项、相对于其他配置档案的首选顺序，以及某个配置档案是否应默认启用。提供 PAM 模块的软件包在安装时通过调用 `pam-auth-update --package` 注册其配置档案。配置档案的选择通过标准 `debconf` 接口完成。当添加或移除软件包时，配置档案选择问题将以 `medium` 优先级询问，因此默认不需要用户交互。用户可以直接调用 `pam-auth-update` 来更改其认证配置。

该脚本尽一切努力尊重对 `/etc/pam.d/common-*` 的本地更改。对模块选项列表的本地修改将被保留；而在堆栈中由它管理的部分内添加模块，会使 `pam-auth-update` 将配置文件视为已在本地修改，并且除非给出 `--force` 选项，否则不会对配置文件做进一步更改。

如果用户指定 `pam-auth-update` 应覆盖本地配置更改，则本地已修改的文件将以 `.pam-old` 后缀保存在 `/etc/pam.d/` 中。

## 选项

- `--package`  
    表示调用者是软件包维护者脚本；将 `debconf` 问题的优先级降低到 `medium`，以便默认不提示用户。

- `--disable profile [profile...]`  
    禁用系统配置中的指定配置档案。可由系统管理脚本用于禁用配置档案。

- `--enable profile [profile...]`  
    启用系统配置中的指定配置档案。用于启用默认未启用的配置档案。

- `--remove profile [profile...]`  
    从系统配置中移除指定配置档案。应使用 `pam-auth-update --remove` 在其引用的模块从磁盘移除之前从配置中移除配置档案，以确保在软件包升级或移除期间 PAM 始终处于一致且可用状态。

- `--force`  
    覆盖当前 PAM 配置，而不提示。软件包维护者脚本**不得**使用此选项；它仅供管理员使用。

## 文件

- `/etc/pam.d/common-*`  
    PAM 的全局配置，影响所有已安装的服务。

- `/usr/share/pam-configs/`  
    软件包提供的认证配置档案。

## 作者

Steve Langasek <steve.langasek@canonical.com>

## 版权

版权所有 (C) 2008 Canonical Ltd.

## 另见

“PAM(7)”、“pam.d(5)”、“debconf(7)”

- 08/23/2008  
    Debian