https://docs.openssl.org/master/man1/openssl-rsa/

# openssl-rsa

## 名称

`openssl-rsa` - RSA 密钥处理命令

## 概要

```sh
openssl rsa [-help] [-inform DER|PEM|P12] [-outform DER|PEM] [-in filename|uri] [-passin arg] [-out filename] [-passout arg] [-aes128] [-aes192] [-aes256] [-aria128] [-aria192] [-aria256] [-camellia128] [-camellia192] [-camellia256] [-des] [-des3] [-idea] [-text] [-noout] [-modulus] [-traditional] [-check] [-pubin] [-pubout] [-RSAPublicKey_in] [-RSAPublicKey_out] [-pvk-strong] [-pvk-weak] [-pvk-none] [-provider name] [-provider-path path] [-provparam [name:]key=value] [-propquery propq]
```

## 描述

此命令处理 RSA 密钥。它们可在各种形式之间转换，并打印出其组件。

## 选项

- `-help`  
    打印用法消息。

- `-inform DER|PEM|P12`  
    密钥输入格式；默认未指定。详情参见 [openssl-format-options(1)](https://docs.openssl.org/master/man1/openssl-format-options/)。

- `-outform DER|PEM`  
    密钥输出格式；默认为 `PEM`。详情参见 [openssl-format-options(1)](https://docs.openssl.org/master/man1/openssl-format-options/)。

- `-traditional`  
    写入私钥时，使用传统 PKCS#1 格式而不是 PKCS#8 格式。

- `-in filename|uri`  
    指定要从中读取密钥的输入，如果未指定此选项则为标准输入。如果密钥已加密，将提示输入口令。

- 
    ```
    -passin arg
    -passout arg
    ```
    输入和输出文件的口令来源。有关 `arg` 格式的更多信息，参见 [openssl-passphrase-options(1)](https://docs.openssl.org/master/man1/openssl-passphrase-options/)。

- `-out filename`  
    指定要写入密钥的输出文件名，如果未指定此选项则为标准输出。如果设置了任何加密选项，将提示输入口令。输出文件名**不应**与输入文件名相同。

- 
    ```
    -aes128
    -aes192
    -aes256
    -aria128
    -aria192
    -aria256
    -camellia128
    -camellia192
    -camellia256
    -des
    -des3
    -idea
    ```
    这些选项在输出前用指定密码加密私钥。将提示输入口令。如果未指定这些选项中的任何一个，密钥以纯文本写入。这意味着此命令可用于通过不给出任何加密选项来移除密钥的口令，或通过设置它们来添加或更改口令。这些选项只能用于 PEM 格式输出文件。

- `-text`  
    除编码版本外，以纯文本打印各种公钥或私钥组件。

- `-noout`  
    此选项阻止输出密钥的编码版本。

- `-modulus`  
    此选项打印密钥的模数值。

- `-check`  
    此选项检查 RSA 私钥的一致性。

- `-pubin`  
    默认从输入读取私钥。使用此选项时改为读取公钥。如果输入不包含公钥但包含私钥，则使用其公共部分。

- `-pubout`  
    默认输出私钥：使用此选项时改为输出公钥。如果输入是公钥，此选项自动设置。

- 
    ```
    -RSAPublicKey_in
    -RSAPublicKey_out
    ```
    类似 `-pubin` 和 `-pubout`，但改用 `RSAPublicKey` 格式。

- `-pvk-strong`  
    启用"强"PVK 编码级别（默认）。

- `-pvk-weak`  
    启用"弱"PVK 编码级别。

- `-pvk-none`  
    不强制 PVK 编码。

- 
    ```
    -provider name
    -provider-path path
    -provparam [name:]key=value
    -propquery propq
    ```
    参见 [openssl(1) 中的“提供者选项”](https://docs.openssl.org/master/man1/openssl/)、[provider(7)](https://docs.openssl.org/master/man7/provider/) 和 [property(7)](https://docs.openssl.org/master/man7/property/)。

## 备注

[openssl-pkey(1)](https://docs.openssl.org/master/man1/openssl-pkey/) 命令能够执行此命令可执行的所有操作，并支持其他公钥类型。

## 示例

[openssl-pkey(1)](https://docs.openssl.org/master/man1/openssl-pkey/) 命令的文档包含与此处所列等价的示例。

移除 RSA 私钥上的口令：

```sh
openssl rsa -in key.pem -out keyout.pem
```

使用三重 DES 加密私钥：

```sh
openssl rsa -in key.pem -des3 -out keyout.pem
```

将私钥从 PEM 转换为 DER 格式：

```sh
openssl rsa -in key.pem -outform DER -out keyout.der
```

将私钥的组件打印到标准输出：

```sh
openssl rsa -in key.pem -text -noout
```

仅输出私钥的公共部分：

```sh
openssl rsa -in key.pem -pubout -out pubkey.pem
```

以 `RSAPublicKey` 格式输出私钥的公共部分：

```sh
openssl rsa -in key.pem -RSAPublicKey_out -out pubkey.pem
```

## 缺陷

应有一个选项能自动处理 `.key` 文件，而无需手动编辑它们。

## 参见

[openssl(1)](https://docs.openssl.org/master/man1/openssl/), [openssl-pkey(1)](https://docs.openssl.org/master/man1/openssl-pkey/), [openssl-pkcs8(1)](https://docs.openssl.org/master/man1/openssl-pkcs8/), [openssl-dsa(1)](https://docs.openssl.org/master/man1/openssl-dsa/), [openssl-genrsa(1)](https://docs.openssl.org/master/man1/openssl-genrsa/), [openssl-gendsa(1)](https://docs.openssl.org/master/man1/openssl-gendsa/)

## 历史

`-engine` 选项在 OpenSSL 4.0 中移除。

## 版权

Copyright 2000-2023 The OpenSSL Project Authors. 保留所有权利。

根据 Apache License 2.0（“许可证”）授权。除非遵守许可证，否则不得使用此文件。可在源分发中的 LICENSE 文件或 <https://www.openssl.org/source/license.html> 获取许可证副本。