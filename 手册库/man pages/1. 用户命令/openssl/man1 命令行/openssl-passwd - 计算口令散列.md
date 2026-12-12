https://docs.openssl.org/master/man1/openssl-passwd/

# openssl-passwd

## 名称

`openssl-passwd` - 计算口令散列

## 概要

```sh
openssl passwd [-help] [-1] [-apr1] [-aixmd5] [-5] [-6] [-salt string] [-in file] [-stdin] [-noverify] [-quiet] [-table] [-reverse] [-rand files] [-writerand file] [-provider name] [-provider-path path] [-provparam [name:]key=value] [-propquery propq] [password]
```

## 描述

此命令计算在运行时输入的口令的散列，或列表中每个口令的散列。口令列表取自 `-in` 选项指定的文件、`-stdin` 选项的标准输入、命令行，或否则从终端读取。

## 选项

- `-help`  
    打印用法消息。

- `-1`  
    使用基于 MD5 的 BSD 口令算法 `1`（默认）。

- `-apr1`  
    使用 `apr1` 算法（BSD 算法的 Apache 变体）。

- `-aixmd5`  
    使用 `AIX MD5` 算法（BSD 算法的 AIX 变体）。

- 
    ```
    -5
    -6
    ```
    使用 Ulrich Drepper 定义的基于 `SHA256` / `SHA512` 的算法。参见 <https://www.akkadia.org/drepper/SHA-crypt.txt>。

- `-salt string`  
    使用指定盐。从终端读取口令时，这隐含 `-noverify`。

- `-in file`  
    从 `file` 读取口令。

- `-stdin`  
    从 `stdin` 读取口令。

- `-noverify`  
    从终端读取口令时不验证。

- `-quiet`  
    命令行给出的口令被截断时不输出警告。

- `-table`  
    在输出列表中，在每个口令散列前添加明文口令和一个制表符。

- `-reverse`  
    使用 `-table` 选项时，反转明文和散列的顺序。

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

## 示例

```text
% openssl passwd -1 -salt xxxxxxxx password
$1$xxxxxxxx$UYCIxa628.9qXjpQCjM4a.

% openssl passwd -apr1 -salt xxxxxxxx password
$apr1$xxxxxxxx$dxHfLAsjHkDRmG83UXe8K0

% openssl passwd -aixmd5 -salt xxxxxxxx password
xxxxxxxx$8Oaipk/GPKhC64w/YVeFD/
```

## 历史

`-crypt` 选项在 OpenSSL 3.0 中移除。

## 版权

Copyright 2000-2021 The OpenSSL Project Authors. 保留所有权利。

根据 Apache License 2.0（“许可证”）授权。除非遵守许可证，否则不得使用此文件。可在源分发中的 LICENSE 文件或 <https://www.openssl.org/source/license.html> 获取许可证副本。