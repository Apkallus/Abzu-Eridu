https://www.man7.org/linux/man-pages/man8/chpasswd.8.html

# chpasswd - 批量更新密码

## 概要

```sh
chpasswd [options]
```

## 描述

`chpasswd` 命令从标准输入读取用户名和密码对列表，并使用这些信息更新一组现有用户。每一行的格式为：

```text
user_name:password
```

默认情况下，密码必须以明文提供，并由 `chpasswd` 加密。如果存在密码老化信息，也会更新它。

默认使用 PAM 加密密码，但（即使不推荐）你可以使用 `-e`、`-m` 或 `-c` 选项选择不同的加密方法。

除非使用 PAM 加密密码，否则 `chpasswd` 首先在内存中更新所有密码，然后如果没有对任何用户发生错误，则将所有更改提交到磁盘。

当使用 PAM 加密密码（并更新系统数据库中的密码）时，如果某个密码无法更新，`chpasswd` 会继续更新后续用户的密码，并在退出时返回错误代码。

此命令旨在用于同时创建许多账户的大型系统环境。

## 选项

适用于 `chpasswd` 命令的选项有：

- `-c`, `--crypt-method` `METHOD`  
    使用指定的方法加密密码。

    如果你的 libc 支持这些方法，可用的方法有 `DES`、`MD5`、`SHA256`、`SHA512` 和 `NONE`。

    默认使用 PAM 加密密码。

- `-e`, `--encrypted`  
    提供的密码已处于加密形式。

- `-h`, `--help`  
    显示帮助消息并退出。

- `-m`, `--md5`  
    当提供的密码未加密时，使用 MD5 加密而不是 DES。

- `-R`, `--root` `CHROOT_DIR`  
    在 `CHROOT_DIR` 目录中应用更改，并使用 `CHROOT_DIR` 目录中的配置文件。仅支持绝对路径。不支持 SELINUX。

- `-P`, `--prefix` `PREFIX_DIR`  
    将更改应用到 `PREFIX_DIR` 目录下根文件系统中的配置文件。此选项不会 chroot，适用于准备交叉编译目标。存在一些限制：不验证 NIS 和 LDAP 用户/组。PAM 认证使用主机文件。不支持 SELINUX。

- `-s`, `--sha-rounds` `ROUNDS`  
    使用指定的轮数加密密码。

    只能将此选项与加密方法 `SHA256`、`SHA512` 一起使用。

    默认情况下，`SHA256` 或 `SHA512` 的轮数由 `/etc/login.defs` 中的 `SHA_CRYPT_MIN_ROUNDS` 和 `SHA_CRYPT_MAX_ROUNDS` 变量定义。

    对于 `SHA256` 和 `SHA512`，将强制最小值为 `1000`，最大值为 `999,999,999`。默认轮数为 `5000`。

## 注意事项

请记得设置权限或 `umask`，以防止其他用户读取未加密文件。

## 配置

以下 `/etc/login.defs` 中的配置变量会改变此工具的行为：

- 
    ```text
    SHA_CRYPT_MIN_ROUNDS (number)
    SHA_CRYPT_MAX_ROUNDS (number)
    ```
    当 `ENCRYPT_METHOD` 设置为 `SHA256` 或 `SHA512` 时，这定义了加密算法默认使用的 SHA 轮数（当命令行未指定轮数时）。

    轮数很多时，暴力破解密码会更困难。但也要注意，认证用户将需要更多 CPU 资源。

    如果未指定，libc 将选择默认轮数（`5000`），这对现代硬件来说低了好几个数量级。

    值必须在 `1000-999,999,999` 范围内。

    如果只设置了 `SHA_CRYPT_MIN_ROUNDS` 或 `SHA_CRYPT_MAX_ROUNDS` 中的一个值，则将使用该值。

    如果 `SHA_CRYPT_MIN_ROUNDS` > `SHA_CRYPT_MAX_ROUNDS`，则将使用较高的值。

    > **注意**：这仅影响组密码的生成。用户密码的生成由 PAM 完成，并受 PAM 配置约束。建议将此变量设置得与 PAM 配置一致。

## 文件

- `/etc/passwd`  
    用户账户信息。

- `/etc/shadow`  
    安全的用户账户信息。

- `/etc/login.defs`  
    shadow 密码套件配置。

- `/etc/pam.d/chpasswd`  
    `chpasswd` 的 PAM 配置。

## 另见

“passwd(1)”、“newusers(8)”、“login.defs(5)”、“useradd(8)”。

## 版本说明

本页是 `shadow-utils`（用于管理账户和 shadow 密码文件的实用工具）项目的一部分。有关该项目的信息可在 ⟨[https://github.com/shadow-maint/shadow](https://github.com/shadow-maint/shadow)⟩ 找到。如果你对本手册页有错误报告，请发送至 pkg-shadow-devel@alioth-lists.debian.net。本页于 2026-08-04 从 ⟨[https://github.com/shadow-maint/shadow/releases](https://github.com/shadow-maint/shadow/releases)⟩ 获取的 `shadow-4.19.0.tar` 压缩包获得。如果你发现本页 HTML 版本存在任何渲染问题，或认为有更好或更最新的页面来源，或对本版本说明中的信息有更正或改进（该说明不是原始手册页的一部分），请发送邮件至 man-pages@man7.org。

```text
shadow-utils 4.19.0             08/04/2026                    CHPASSWD(8)
```