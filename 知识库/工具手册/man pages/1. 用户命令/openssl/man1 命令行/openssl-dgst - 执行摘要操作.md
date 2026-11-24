https://docs.openssl.org/master/man1/openssl-dgst/

# openssl-dgst

## 名称

`openssl-dgst` - 执行摘要操作

## 概要

```sh
openssl dgst|digest [-digest] [-list] [-help] [-c] [-d] [-debug] [-hex] [-binary] [-xoflen length] [-r] [-out filename] [-sign filename|uri] [-keyform DER|PEM|P12] [-passin arg] [-verify filename] [-prverify filename] [-signature filename] [-sigopt nm:v] [-hmac key] [-hmac-env var] [-hmac-stdin] [-mac alg] [-macopt nm:v] [-fips-fingerprint] [-rand files] [-writerand file] [-provider name] [-provider-path path] [-provparam [name:]key=value] [-propquery propq] [file ...]
```

## 描述

此命令以十六进制输出所提供文件的消息摘要，并使用消息摘要生成和验证数字签名。

通用名称 `openssl dgst` 可与指定要使用算法的选项一起使用。默认摘要为 `sha256`。支持的 `digest` 名称也可用作子命令名称。要查看支持的算法列表，使用 `openssl list -digest-algorithms`。

## 选项

- `-help`  
    打印用法消息。

- `-digest`  
    指定要使用的受支持摘要的名称。参见下面的 `-list` 选项：

- `-list`  
    打印支持的消​​息摘要列表。

- `-c`  
    以冒号分隔的两位分组打印摘要，仅在同时给出 `-hex` 选项时相关。

- 
    ```
    -d
    -debug
    ```
    打印 BIO 调试信息。

- `-hex`  
    摘要以十六进制转储形式输出。这是"普通"摘要（相对于数字签名）的默认情况。有关使用 `-hex` 的数字签名，参见下面备注。

- `-binary`  
    以二进制形式输出摘要或签名。

- `-xoflen length`  
    设置 XOF 算法（如 `shake128` 和 `shake256`）的输出长度。此选项不支持签名操作。

    对于 OpenSSL 提供者，必须为 shake 算法设置此值，因为先前的默认值仅设置为提供最大安全强度的一半。

    要确保 128 位的最大安全强度，`shake128` 的 xoflen 应至少设置为 32（字节）。为与旧版 OpenSSL 兼容，可设置为 16，导致安全强度仅为 64 位。

    要确保 256 位的最大安全强度，`shake256` 的 xoflen 应至少设置为 64（字节）。为与旧版 OpenSSL 兼容，可设置为 32，导致安全强度仅为 128 位。

- `-r`  
    以"coreutils"格式输出摘要，包括换行。被 [sha1sum(1)](https://docs.openssl.org/master/man1/sha1sum) 等程序使用。

- `-out filename`  
    要输出到的文件名，默认为标准输出。

- `-sign filename|uri`  
    使用给定私钥对摘要进行数字签名。

    注意，对于仅支持单次签名（例如 Ed25519、ED448、ML-DSA-44、ML-DSA-65 和 ML-DSA-87）的算法，不得设置摘要。对于这些算法，输入在签名前被缓冲（而不是摘要）。当输入来自文件时，在支持的平台（类 Unix）上使用内存映射 I/O，允许大文件没有大小限制；当输入来自标准输入或在不受支持的平台上时，输入限制为 16MB。

- `-keyform DER|PEM|P12`  
    用于签名的密钥格式；默认未指定。详情参见 [openssl-format-options(1)](https://docs.openssl.org/master/man1/openssl-format-options/)。

- `-sigopt nm:v`  
    在签名或验证操作期间向签名算法传递选项。这些选项的名称和值取决于算法，记录在 [provider-signature(7) 中的“签名参数”](https://docs.openssl.org/master/man7/provider-signature/)中。

- `-passin arg`  
    私钥口令来源。有关 `arg` 格式的更多信息，参见 [openssl-passphrase-options(1)](https://docs.openssl.org/master/man1/openssl-passphrase-options/)。

- `-verify filename`  
    使用 "filename" 中的公钥验证签名。输出为 "Verified OK" 或 "Verification Failure"。对于单次验证算法（例如 Ed25519、Ed448），当输入来自文件时，在支持的平台（类 Unix）上使用内存映射 I/O，允许大文件；当输入来自标准输入或在不受支持的平台上时，输入限制为 16MB。

- `-prverify filename`  
    使用 "filename" 中的私钥验证签名。

- `-signature filename`  
    要验证的实际签名。

- `-hmac key`  
    使用"key"创建哈希 MAC。

    不能与 `-mac` 选项一起使用。如果指定了多个 `-hmac`、`-hmac-env` 或 `-hmac-stdin` 选项，则应用最后一个。

    应优先使用 [openssl-mac(1)](https://docs.openssl.org/master/man1/openssl-mac/) 命令而不是此命令行选项。

- `-hmac-env var`  
    使用环境变量 "var" 中的密钥创建哈希 MAC。

    不能与 `-mac` 选项一起使用。如果指定了多个 `-hmac`、`-hmac-env` 或 `-hmac-stdin` 选项，则应用最后一个。

    应优先使用 [openssl-mac(1)](https://docs.openssl.org/master/man1/openssl-mac/) 命令而不是此命令行选项。

- `-hmac-stdin`  
    使用从标准输入获得的密钥创建哈希 MAC。仅读取标准输入的第一行，`\0` 字符也会终止密钥。

    不能与 `-mac` 选项一起使用。如果指定了多个 `-hmac`、`-hmac-env` 或 `-hmac-stdin` 选项，则应用最后一个。

    应优先使用 [openssl-mac(1)](https://docs.openssl.org/master/man1/openssl-mac/) 命令而不是此命令行选项。

- `-mac alg`  
    创建 MAC（带密钥的消息认证码）。最流行的 MAC 算法是 HMAC（基于哈希的 MAC），但也有其他不基于摘要算法的 MAC 算法，例如 `gostprov` 提供者支持的 `gost-mac` 算法。MAC 密钥和其他选项应通过 `-macopt` 参数设置。

    不能与 `-hmac`、`-hmac-env` 和 `-hmac-stdin` 一起使用。

    应优先使用 [openssl-mac(1)](https://docs.openssl.org/master/man1/openssl-mac/) 命令而不是此命令行选项。

- `-macopt nm:v`  
    向由 `-mac` 键指定的 MAC 算法传递选项。`HMAC` 和 `gost-mac` 都支持以下选项：

    - `key:string`  
        将 MAC 密钥指定为字母数字字符串（如果密钥仅包含可打印字符则使用）。字符串长度必须符合 MAC 算法的任何限制，例如 gost-mac 必须正好 32 个字符。

    - `hexkey:string`  
        以十六进制形式指定 MAC 密钥（每字节两个十六进制数字）。密钥长度必须符合 MAC 算法的任何限制，例如 gost-mac 必须正好 32 个字符。

    - `keyenv:var`  
        从环境变量读取 MAC 密钥作为字母数字字符串（如果密钥仅包含可打印字符则使用）。密钥长度必须符合 MAC 算法的任何限制。必须为每个 MAC 算法指定密钥。

    - `keyenvhex:var`  
        从环境变量以十六进制形式（每字节两个十六进制数字）读取 MAC 密钥。密钥长度必须符合 MAC 算法的任何限制。必须为每个 MAC 算法指定密钥。

    - `keyfile:filename`  
        从指定文件读取 MAC 密钥。密钥作为二进制数据读取。密钥长度必须符合 MAC 算法的任何限制。必须为每个 MAC 算法指定密钥。

    - `keystdin`  
        从标准输入读取 MAC 密钥。仅读取标准输入的第一行，`\0` 字符也会终止密钥。密钥长度必须符合 MAC 算法的任何限制。必须为每个 MAC 算法指定密钥。

    如果指定了多个 MAC 密钥选项，则应用最后一个。

    应优先使用 [openssl-mac(1)](https://docs.openssl.org/master/man1/openssl-mac/) 命令而不是此命令行选项。

- `-fips-fingerprint`  
    使用特定密钥为某些 OpenSSL-FIPS 操作计算 HMAC。

- 
    ```
    -rand files
    -writerand file
    ```
    详情参见 [openssl(1) 中的“随机状态选项”](https://docs.openssl.org/master/man1/openssl/)。

- 
    ```
    -provider name
    -provider-path path
    -provparam [name:]key=value
    -propquery propq
    ```
    参见 [openssl(1) 中的“提供者选项”](https://docs.openssl.org/master/man1/openssl/)、[provider(7)](https://docs.openssl.org/master/man7/provider/) 和 [property(7)](https://docs.openssl.org/master/man7/property/)。

- `file ...`  
    要摘要的一个或多个文件。如果未指定文件，则使用标准输入。

## 示例

创建文件的十六进制编码消息摘要：

```sh
openssl dgst -md5 -hex file.txt
```

或

```sh
openssl md5 file.txt
```

使用 SHA-256 对文件签名并输出二进制文件：

```sh
openssl dgst -sha256 -sign privatekey.pem -out signature.sign file.txt
```

或

```sh
openssl sha256 -sign privatekey.pem -out signature.sign file.txt
```

验证签名：

```sh
openssl dgst -sha256 -verify publickey.pem \
-signature signature.sign \
file.txt
```

## 备注

可用的摘要机制取决于构建 OpenSSL 时使用的选项。可使用 `openssl list -digest-algorithms` 命令列出它们。

新的或敏捷的应用程序可能应使用 SHA-256。其他摘要（特别是 SHA-1 和 MD5）仍广泛用于与现有格式和协议互操作。

签名文件时，此命令将根据私钥的 ASN.1 信息自动确定用于签名的算法（RSA、ECC 等）。验证签名时，它仅处理 RSA、DSA 或 ECDSA 签名本身，而不处理 x.509、CMS 和 S/MIME 等格式中用于标识签名者和所用算法的相关数据。

某些签名算法需要随机数来源，特别是 ECDSA 和 DSA。

仅在对单个文件进行签名或验证时才应使用签名和验证选项。

十六进制签名不能使用 `openssl` 验证。相反，在验证之前使用 `xxd -r` 或类似程序将十六进制签名转换为二进制签名。

[openssl-mac(1)](https://docs.openssl.org/master/man1/openssl-mac/) 命令优先于 `-hmac`、`-mac` 和 `-macopt` 命令行选项。

## 参见

[openssl-mac(1)](https://docs.openssl.org/master/man1/openssl-mac/)

## 历史

默认摘要在 OpenSSL 1.1.0 中从 MD5 更改为 SHA256。FIPS 相关选项在 OpenSSL 1.1.0 中移除。

`-engine` 和 `-engine_impl` 选项在 OpenSSL 4.0 中移除。

`-hmac-env` 和 `-hmac-stdin` 选项在 OpenSSL 4.0 中添加。

自 OpenSSL 4.1 起，使用文件输入的单次签名和验证（例如 Ed25519、Ed448）在支持的平台（类 Unix）上使用内存映射 I/O，允许处理大文件，不再有先前文件输入的 16MB 限制。

## 版权

Copyright 2000-2026 The OpenSSL Project Authors. 保留所有权利。

根据 Apache License 2.0（“许可证”）授权。除非遵守许可证，否则不得使用此文件。可在源分发中的 LICENSE 文件或 <https://www.openssl.org/source/license.html> 获取许可证副本。