https://www.gnupg.org/documentation/manuals/gnupg/Invoking-GPG.html#Invoking-GPG

## 4 调用 GPG

`gpg` 是 GNU Privacy Guard（GnuPG）的 OpenPGP 部分。它提供使用 OpenPGP 标准的数字加密和签名服务。`gpg` 具备完整的密钥管理功能，以及完整 OpenPGP 实现所应具备的全部特性。

GnuPG 有两个主要版本：GnuPG 1.x 和 GnuPG 2.x。GnuPG 2.x 支持现代加密算法，因此应优先使用 GnuPG 2.x，而非 GnuPG 1.x。仅当平台不支持 GnuPG 2.x，或需要 GnuPG 2.x 因安全原因已弃用的某些功能（例如解密使用 PGP-2 密钥创建的数据）时，才需要使用 GnuPG 1.x。

若要寻找 GnuPG 1 版，该版本可能以 `gpg1` 名称安装。

有关 `gpg` 命令和选项的索引，见“选项索引”。

- “GPG 命令”  
    所有命令的列表。

- “GPG 选项”  
    所有选项的列表。

- “GPG 配置”  
    配置文件。

- “GPG 示例”  
    一些用法示例。

开发者信息：

- “无人值守使用 GPG”  
    从其他程序使用 `gpg`。