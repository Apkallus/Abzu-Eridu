[官网文档](https://www.gnupg.org/documentation/manuals/gnupg/Invoking-GPG.html)

[archlinux 手册](https://man.archlinux.org/man/gpg.1.en)

# gpg

```sh
gpg [--homedir dir] [--options file] [options] command [args]
```

`gpg` 是 GNU Privacy Guard（GnuPG）的 OpenPGP 部分。它提供使用 OpenPGP 标准的数字加密和签名服务。`gpg` 具备完整的密钥管理功能，以及完整 OpenPGP 实现所应具备的全部特性。

## 4.2 选项摘要

### 4.2.1 如何更改配置

- `--yes`  
    对大多数问题假定回答“是”。不应在选项文件中使用。

- `--no`  
    对大多数问题假定回答“否”。不应在选项文件中使用。

- 
    ```
    --enarmor
    --dearmor
    ```
    
    将任意输入打包到 OpenPGP ASCII armor 中，或从中解包。这是 GnuPG 对 OpenPGP 的扩展，通常不太有用。`--dearmor` 命令也可用于解码 PEM armor。

### 4.2.3 输入与输出

- 
    ```
    --output file
    -o file
    ```
    
    将输出写入 `file`。要写入 STDOUT，使用 `-` 作为文件名。
