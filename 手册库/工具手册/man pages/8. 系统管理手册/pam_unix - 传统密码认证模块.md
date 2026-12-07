https://man7.org/linux/man-pages/man8/pam_unix.8.html

# `pam_unix` - 传统密码认证模块

## 概要

```text
pam_unix.so [...]
```

## 描述

这是标准的 Unix 认证模块。它使用系统库中的标准调用获取和设置账户信息以及进行认证。通常，这些信息从 `/etc/passwd` 以及（如果启用了 shadow）`/etc/shadow` 文件中获取。

账户组件根据以下 *shadow* 元素来确定用户账户和密码的状态：`expire`、`last_change`、`max_change`、`min_change`、`warn_change`。对于后者，它可能会建议用户更改密码，或者通过返回 `PAM_AUTHTOKEN_REQD` 来延迟向用户提供服务，直到用户设置了新密码。上面列出的条目记录在 “shadow(5)” 手册页中。如果用户的记录不包含这些条目中的一个或多个，则不执行相应的 *shadow* 检查。

认证组件执行检查用户凭据（密码）的任务。此模块的默认行为是：如果用户的官方密码为空，则不允许用户访问服务。

提供了一个辅助二进制文件 `“unix_chkpwd(8)”`，用于在用户密码存储在受读保护的数据库中时检查密码。此二进制文件非常简单，只会检查调用它的用户的密码。它由本模块的认证组件代表用户透明地调用。通过这种方式，像 `xlock(1)` 这样的应用程序无需 setuid-root 即可工作。默认情况下，模块会在辅助二进制文件执行期间临时关闭 SIGCHLD 处理。这通常是正确的做法，因为许多应用程序没有准备好处理来自它们不知道被 `fork()` 的子进程的这种信号。可以使用 `noreap` 模块参数来抑制这种临时屏蔽，某些应用程序可能需要这样做。

`pam_unix` 模块通过辅助二进制文件支持的密码最大长度为 `PAM_MAX_RESP_SIZE` - 当前为 512 字节。会话函数向模块提供的密码的其余部分将被忽略。

此模块的密码组件执行更新用户密码的任务。默认加密哈希取自 *login.defs* 中的 `ENCRYPT_METHOD` 变量。如果该变量不存在且未向模块传递哈希算法选项，则使用 SHA512 作为内置默认值。

此模块的会话组件在用户登录或离开系统时记录日志。

本模块其他函数支持的剩余参数会被静默忽略。其他参数会通过 `“syslog(3)”` 记录为错误。

## 选项

- `debug`  
    通过 `“syslog(3)”` 开启调试。

- `audit`  
    比 `debug` 更极端一些。

- `quiet`  
    关闭信息性消息，即通过 `“syslog(3)”` 记录的有关会话打开和关闭的消息。

- `nullok`  
    此模块的默认行为是：如果用户的官方密码为空，则不允许用户访问服务。`nullok` 参数覆盖此默认行为。

- `nullresetok`  
    如果强制执行密码重置，即使用户未设置 `nullok`，也允许用户使用空密码进行认证。如果不需要密码重置且未设置 `nullok`，则使用空密码的认证将被拒绝。

- `try_first_pass`  
    在提示用户输入密码之前，模块首先尝试使用先前堆叠模块的密码，以防该密码也能满足此模块。

- `use_first_pass`  
    `use_first_pass` 参数强制模块使用先前堆叠模块的密码，并且永远不会提示用户 - 如果没有可用密码或密码不合适，用户将被拒绝访问。

- `nodelay`  
    此参数可用于阻止认证组件在整体认证失败时请求延迟。默认行为是模块请求约两秒的失败延迟。

- `use_authtok`  
    更改密码时，强制模块将新密码设置为先前堆叠的 `password` 模块提供的密码（这用于下面记录的 `pam_passwdqc` 模块堆叠示例中）。

- `authtok_type=type`  
    此参数可用于在更改密码时修改密码提示，以包含密码类型。默认为空。

- `nis`  
    使用 NIS RPC 设置新密码。

- `remember=n`  
    每个用户的最后 *n* 个密码保存在 `/etc/security/opasswd` 中，以强制密码更改历史并防止用户过于频繁地在同一密码之间交替。MD5 密码哈希算法用于存储旧密码。应使用 `pam_pwhistory` 模块代替此选项。

- `shadow`  
    尝试维护基于 shadow 的系统。

- `md5`  
    当用户下次更改密码时，使用 MD5 算法加密。

- `bigcrypt`  
    当用户下次更改密码时，使用 DEC C2 算法加密。

- `sha256`  
    当用户下次更改密码时，使用 SHA256 算法加密。`“crypt(3)”` 函数必须支持 SHA256 算法。

- `sha512`  
    当用户下次更改密码时，使用 SHA512 算法加密。`“crypt(3)”` 函数必须支持 SHA512 算法。

- `blowfish`  
    当用户下次更改密码时，使用 blowfish 算法加密。`“crypt(3)”` 函数必须支持 blowfish 算法。

- `gost_yescrypt`  
    当用户下次更改密码时，使用 gost-yescrypt 算法加密。`“crypt(3)”` 函数必须支持 gost-yescrypt 算法。

- `yescrypt`  
    当用户下次更改密码时，使用 yescrypt 算法加密。`“crypt(3)”` 函数必须支持 yescrypt 算法。

- `rounds=n`  
    将 SHA256、SHA512、blowfish、gost-yescrypt 和 yescrypt 密码哈希算法的可选轮数设置为 *n*。

- `broken_shadow`  
    在账户管理模块中忽略读取用户 shadow 信息时的错误。

- `minlen=n`  
    设置最小密码长度为 *n* 个字符。基于 DES crypt 的密码最大长度为 8 个字符。

- `no_pass_expiry`  
    设置后，忽略由用户的 *shadow* 条目定义的密码过期。此选项仅在 *pam_unix* 未用于认证或返回认证失败（意味着其他认证源或方法成功）时有效。示例可以是 *sshd* 中的公钥认证。模块将返回 `PAM_SUCCESS` 而不是最终的 `PAM_NEW_AUTHTOK_REQD` 或 `PAM_AUTHTOK_EXPIRED`。

无效参数通过 `“syslog(3)”` 记录。

## 提供的模块类型

提供所有模块类型（`account`、`auth`、`password` 和 `session`）。

## 返回值

- `PAM_IGNORE`  
    忽略此模块。

## 示例

`/etc/pam.d/login` 的示例用法如下：

```text
# Authenticate the user
auth       required   pam_unix.so
# Ensure user's account and password are still active
account    required   pam_unix.so
# Change the user's password, but at first check the strength
# with pam_passwdqc(8)
password   required   pam_passwdqc.so config=/etc/passwdqc.conf
password   required   pam_unix.so use_authtok nullok yescrypt
session    required   pam_unix.so
```

## 另见

“login.defs(5)”、“pam.conf(5)”、“pam.d(5)”、“pam(8)”

## 作者

`pam_unix` 由多人编写。

## 版本说明

本页是 *linux-pam*（Linux 可插拔认证模块）项目的一部分。有关该项目的信息可在 ⟨[http://www.linux-pam.org/](http://www.linux-pam.org/)⟩ 找到。如果你对本手册页有错误报告，请参见 ⟨//www.linux-pam.org/⟩。本页于 2026-08-04 从项目的上游 Git 仓库 ⟨[https://github.com/linux-pam/linux-pam.git](https://github.com/linux-pam/linux-pam.git)⟩ 获取。（当时，仓库中找到的最新提交日期为 2026-07-30。）如果你发现本页 HTML 版本存在任何渲染问题，或认为有更好或更最新的页面来源，或对本版本说明中的信息有更正或改进（该说明**不是**原始手册页的一部分），请发送邮件至 man-pages@man7.org。

```text
Linux-PAM                       08/04/2026                    PAM_UNIX(8)
```