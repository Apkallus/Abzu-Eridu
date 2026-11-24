[官网文档](https://docs.openssl.org/master/)
- [命令行概览](https://docs.openssl.org/master/man1/openssl/)

## openssl - OpenSSL 命令行程序

https://docs.openssl.org/master/man1/openssl/

```sh
openssl command [ options ... ] [ parameters ... ]

openssl no-XXX [ options ]

openssl -help | -version
```

### 描述

OpenSSL 是一个密码学工具包，实现了安全套接字层（SSL）和传输层安全（TLS）网络协议及它们所需的相关密码学标准。

`openssl` 程序是一个命令行程序，用于从 shell 中使用 OpenSSL `crypto` 库的各种密码学功能。它可用于

```text
o  私钥、公钥和参数的创建与管理
o  公钥密码学操作
o  X.509 证书、CSR 和 CRL 的创建
o  消息摘要和消息认证码的计算
o  使用密码进行加密和解密
o  SSL/TLS 客户端和服务器测试
o  处理 S/MIME 签名或加密邮件
o  时间戳请求、生成和验证
```

### 命令摘要

#### 标准命令

- `dgst`  
    消息摘要计算。MAC 计算已被 `openssl-mac(1)` 取代。

- `enc`  
    加密、解密和编码。

- `rsa`  
    RSA 密钥管理。

- `s_client`  
    实现一个通用 SSL/TLS 客户端，可与说 SSL/TLS 的远程服务器建立透明连接。仅供测试目的，仅提供基本接口功能，但内部使用 OpenSSL `ssl` 库的大部分功能。

- `s_server`  
    实现一个通用 SSL/TLS 服务器，可接受来自说 SSL/TLS 的远程客户端的连接。仅供测试目的，仅提供基本接口功能，但内部使用 OpenSSL `ssl` 库的大部分功能。它既提供用于测试 SSL 功能的面向命令行的自有协议，也提供用于模拟感知 SSL/TLS 的 Web 服务器的简单 HTTP 响应设施。

- `x509`  
    X.509 证书数据管理。



## `openssl-enc` - 对称密码例程

https://docs.openssl.org/master/man1/openssl-enc/

### 概要

```sh
openssl enc|cipher [-cipher] [-help] [-list] [-ciphers] [-in filename] [-out filename] [-pass arg] [-e] [-d] [-a] [-base64] [-A] [-k password] [-kfile filename] [-K key] [-iv IV] [-S salt] [-salt] [-nosalt] [-z] [-md digest] [-iter count] [-pbkdf2] [-saltlen size] [-p] [-P] [-bufsize number] [-nopad] [-v] [-debug] [-none] [-skeymgmt skeymgmt] [-skeyopt opt:value] [-skeyuri uri] [-storepass arg] [-rand files] [-writerand file] [-provider name] [-provider-path path] [-provparam [name:]key=value] [-propquery propq]

openssl cipher [...]
```

### 描述

对称密码命令允许使用各种分组密码和流密码对数据进行加密或解密，密钥可基于口令或显式提供。Base64 编码或解码也可单独执行，或在加密或解密之外附加执行。

密码参数格式：
- `-加密算法-密钥长度-工作模式`
    - `aes-[128|192|256]-cbc`
		aes 算法，128|192|256 位密钥，密码块链接模式（cbc）

### 选项

- `-e`  
    加密输入数据：这是默认值。

- `-d`  
    解密输入数据。

- `-a`  
    对数据进行 Base64 处理。这意味着如果正在加密，数据在加密后进行 base64 编码。如果设置为解密，输入数据在解密前进行 base64 解码。

    未给出 `-A` 选项时，编码时每 64 个字符后插入换行，解码时预期输入的前 1024 字节内包含换行。
    > 包含换行

- `-base64`  
    与 `-a` 相同

- `-A`  
    如果设置了 `-a` 选项，则 base64 编码产生的输出不带任何换行字符，base64 解码也不要求任何换行。因此，在解码未知输入时使用 `-A` 选项可能会有帮助。
    > 无换行

- `-kfile filename`  
    从 `filename` 的第一行读取用于派生密钥的口令。这是为了与旧版 OpenSSL 兼容。已被 `-pass` 参数取代。


https://docs.openssl.org/master/man1/openssl-x509/

## openssl-x509 - 证书显示和签名命令

### 概要

```sh
openssl x509 [-help] [-in filename|uri] [-passin arg] [-new] [-x509toreq] [-req] [-copy_extensions arg] [-inform DER|PEM] [-vfyopt nm:v] [-key filename|uri] [-keyform DER|PEM|P12] [-signkey filename|uri] [-out filename] [-outform DER|PEM] [-nocert] [-noout] [-dateopt] [-text] [-certopt option] [-fingerprint] [-alias] [-serial] [-startdate] [-enddate] [-dates] [-subject] [-issuer] [-nameopt option] [-email] [-hash] [-subject_hash] [-subject_hash_old] [-issuer_hash] [-issuer_hash_old] [-ext extensions] [-ocspid] [-ocsp_uri] [-purpose] [-pubkey] [-modulus] [-multi] [-checkend num] [-checkhost host] [-checkemail host] [-checkip ipaddr] [-set_serial n] [-next_serial] [-not_before date] [-not_after date] [-days arg] [-preserve_dates] [-set_issuer arg] [-set_subject arg] [-subj arg] [-force_pubkey filename] [-clrext] [-extfile filename] [-extensions section] [-sigopt nm:v] [-badsig] [-digest] [-CA filename|uri] [-CAform DER|PEM|P12] [-CAkey filename|uri] [-CAkeyform DER|PEM|P12] [-CAserial filename] [-CAcreateserial] [-trustout] [-setalias arg] [-clrtrust] [-addtrust arg] [-clrreject] [-addreject arg] [-rand files] [-writerand file] [-provider name] [-provider-path path] [-provparam [name:]key=value] [-propquery propq]
```

### 描述

此命令是一个多用途的证书处理命令。它可用于打印证书信息、将证书转换为各种形式、编辑证书信任设置、从头生成证书或从证书请求生成证书，然后对其进行自签名或像"微型 CA"一样签名。

生成的证书带有 X.509 版本 3。除非另有说明，密钥标识符扩展按 `x509v3_config(5)` 所述包含在内。

### 选项

#### 输入、输出和通用选项

- `-noout`  
    此选项阻止输出，除非下文选项要求打印。


#### 证书打印选项

- `-pubkey`  
    以 PEM 格式打印证书的 SubjectPublicKeyInfo 块。

## openssl-rsa - RSA 密钥处理命令

https://docs.openssl.org/master/man1/openssl-rsa/

### 概要

```sh
openssl rsa [-help] [-inform DER|PEM|P12] [-outform DER|PEM] [-in filename|uri] [-passin arg] [-out filename] [-passout arg] [-aes128] [-aes192] [-aes256] [-aria128] [-aria192] [-aria256] [-camellia128] [-camellia192] [-camellia256] [-des] [-des3] [-idea] [-text] [-noout] [-modulus] [-traditional] [-check] [-pubin] [-pubout] [-RSAPublicKey_in] [-RSAPublicKey_out] [-pvk-strong] [-pvk-weak] [-pvk-none] [-provider name] [-provider-path path] [-provparam [name:]key=value] [-propquery propq]
```

### 描述

此命令处理 RSA 密钥。它们可在各种形式之间转换，并打印出其组件。

### 选项

- `-in filename|uri`  
    指定要从中读取密钥的输入，如果未指定此选项则为标准输入。如果密钥已加密，将提示输入口令。

- `-noout`  
    此选项阻止输出密钥的编码版本。

- `-modulus`  
    此选项打印密钥的模数值。



## openssl-dgst - 执行摘要操作

https://docs.openssl.org/master/man1/openssl-dgst/

### 概要

```sh
openssl dgst|digest [-digest] [-list] [-help] [-c] [-d] [-debug] [-hex] [-binary] [-xoflen length] [-r] [-out filename] [-sign filename|uri] [-keyform DER|PEM|P12] [-passin arg] [-verify filename] [-prverify filename] [-signature filename] [-sigopt nm:v] [-hmac key] [-hmac-env var] [-hmac-stdin] [-mac alg] [-macopt nm:v] [-fips-fingerprint] [-rand files] [-writerand file] [-provider name] [-provider-path path] [-provparam [name:]key=value] [-propquery propq] [file ...]
```

### 描述

此命令以十六进制输出所提供文件的消息摘要，并使用消息摘要生成和验证数字签名。

通用名称 `openssl dgst` 可与指定要使用算法的选项一起使用。默认摘要为 `sha256`。支持的 `digest` 名称也可用作子命令名称。要查看支持的算法列表，使用 `openssl list -digest-algorithms`。


```sh
# 使用 sha1 算法进行哈希签名（mac）
echo -n 'str' | openssl dgst -sha1 -hmac '密钥'
```

### 选项

- `-digest`  
    指定要使用的受支持摘要的名称。参见下面的 `-list` 选项

- `-list`  
    打印支持的消​​息摘要列表。

- `-out filename`  
    要输出到的文件名，默认为标准输出。

- `-sign filename|uri`  
    使用给定私钥对摘要进行数字签名。

- `-hmac key`  
    使用"key"创建哈希 MAC。

    不能与 `-mac` 选项一起使用。如果指定了多个 `-hmac`、`-hmac-env` 或 `-hmac-stdin` 选项，则应用最后一个。

    应优先使用 [openssl-mac(1)](https://docs.openssl.org/master/man1/openssl-mac/) 命令而不是此命令行选项。

- `file ...`  
    要摘要的一个或多个文件。如果未指定文件，则使用标准输入。

### 备注

可用的摘要机制取决于构建 OpenSSL 时使用的选项。可使用 `openssl list -digest-algorithms` 命令列出它们。



## openssl-passwd - 计算口令散列

https://docs.openssl.org/master/man1/openssl-passwd/

### 概要

```sh
openssl passwd [-help] [-1] [-apr1] [-aixmd5] [-5] [-6] [-salt string] [-in file] [-stdin] [-noverify] [-quiet] [-table] [-reverse] [-rand files] [-writerand file] [-provider name] [-provider-path path] [-provparam [name:]key=value] [-propquery propq] [password]
```

### 描述

此命令计算在运行时输入的口令的散列，或列表中每个口令的散列。口令列表取自 `-in` 选项指定的文件、`-stdin` 选项的标准输入、命令行，或否则从终端读取。

```sh
# passwd 的 md5 加盐哈希，盐值为 foo，密码为 bar
openssl passwd -1 -salt foo bar
# $1$foo$te5SBM.7C25fFDu6bIRbX1
```

### 选项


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
