https://docs.openssl.org/master/man1/openssl/

# openssl

## 名称

`openssl` - OpenSSL 命令行程序

## 概要

```sh
openssl command [ options ... ] [ parameters ... ]

openssl no-XXX [ options ]

openssl -help | -version
```

## 描述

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

## 命令摘要

`openssl` 程序提供了丰富多样的命令（即上面“概要”中的 `command`）。每个命令可以有许多选项和参数，如上文所示称为 `options` 和 `parameters`。

大多数标准子命令都有详细的文档和用例（例如 `openssl-x509(1)`）。子命令 `openssl-list(1)` 可用于列出子命令。

命令 `no-XXX` 测试指定名称的命令是否可用。如果不存在名为 `XXX` 的命令，它返回 0（成功）并打印 `no-XXX`；否则返回 1 并打印 `XXX`。两种情况下，输出都发送到 `stdout`，不向 `stderr` 打印任何内容。额外的命令行参数总是被忽略。由于每个密码都有一个同名命令，这为 shell 脚本提供了一种简便方式，来测试 `openssl` 程序中密码的可用性。（`no-XXX` 无法检测诸如 `quit`、`list` 或 `no-XXX` 本身之类的伪命令。）

### 配置选项

许多命令使用外部配置文件作为其部分或全部参数，并有 `-config` 选项来指定该文件。该文件的默认名称是默认证书存储区中的 `openssl.cnf`，可通过 `openssl-version(1)` 命令配合 `-d` 或 `-a` 选项确定。环境变量 `OPENSSL_CONF` 可用于指定不同的文件位置，或禁用加载配置（使用空字符串）。

除其他用途外，配置文件可用于加载模块以及为生成证书和随机数指定参数。详情参见 `config(5)`。

### 标准命令

- `asn1parse`  
    解析 ASN.1 序列。

- `ca`  
    证书颁发机构（CA）管理。

- `ciphers`  
    密码套件描述确定。

- `cms`  
    CMS（密码消息语法）命令。

- `crl`  
    证书吊销列表（CRL）管理。

- `crl2pkcs7`  
    CRL 到 PKCS#7 转换。

- `dgst`  
    消息摘要计算。MAC 计算已被 `openssl-mac(1)` 取代。

- `dhparam`  
    Diffie-Hellman 参数的生成与管理。已被 `openssl-genpkey(1)` 和 `openssl-pkeyparam(1)` 取代。

- `dsa`  
    DSA 数据管理。

- `dsaparam`  
    DSA 参数生成与管理。已被 `openssl-genpkey(1)` 和 `openssl-pkeyparam(1)` 取代。

- `ec`  
    EC（椭圆曲线）密钥处理。

- `ech`  
    加密客户端问候（ECH）管理。参见 `openssl-ech(1)`。

- `ecparam`  
    EC 参数操作与生成。

- `enc`  
    加密、解密和编码。

- `errstr`  
    错误编号到错误字符串的转换。

- `fipsinstall`  
    FIPS 配置安装。

- `gendsa`  
    从参数生成 DSA 私钥。已被 `openssl-genpkey(1)` 和 `openssl-pkey(1)` 取代。

- `genpkey`  
    生成私钥或参数。

- `genrsa`  
    生成 RSA 私钥。已被 `openssl-genpkey(1)` 取代。

- `help`  
    显示命令选项的信息。

- `info`  
    显示内置于 OpenSSL 库中的各种信息。

- `kdf`  
    密钥派生函数。

- `list`  
    列出算法和特性。

- `mac`  
    消息认证码计算。

- `nseq`  
    创建或检查 Netscape 证书序列。

- `ocsp`  
    在线证书状态协议命令。

- `passwd`  
    生成散列密码。

- `pkcs12`  
    PKCS#12 数据管理。

- `pkcs7`  
    PKCS#7 数据管理。

- `pkcs8`  
    PKCS#8 格式私钥转换命令。

- `pkey`  
    公钥和私钥管理。

- `pkeyparam`  
    公钥算法参数管理。

- `pkeyutl`  
    公钥算法密码学操作命令。

- `prime`  
    计算素数。

- `rand`  
    生成伪随机字节。

- `rehash`  
    创建指向以哈希值命名的证书和 CRL 文件的符号链接。

- `req`  
    PKCS#10 X.509 证书签名请求（CSR）管理。

- `rsa`  
    RSA 密钥管理。

- `rsautl`  
    用于签名、验证、加密和解密的 RSA 命令。已被 `openssl-pkeyutl(1)` 取代。

- `s_client`  
    实现一个通用 SSL/TLS 客户端，可与说 SSL/TLS 的远程服务器建立透明连接。仅供测试目的，仅提供基本接口功能，但内部使用 OpenSSL `ssl` 库的大部分功能。

- `s_server`  
    实现一个通用 SSL/TLS 服务器，可接受来自说 SSL/TLS 的远程客户端的连接。仅供测试目的，仅提供基本接口功能，但内部使用 OpenSSL `ssl` 库的大部分功能。它既提供用于测试 SSL 功能的面向命令行的自有协议，也提供用于模拟感知 SSL/TLS 的 Web 服务器的简单 HTTP 响应设施。

- `s_time`  
    SSL 连接计时器。

- `sess_id`  
    SSL 会话数据管理。

- `smime`  
    S/MIME 邮件处理。

- `speed`  
    算法速度测量。

- `spkac`  
    SPKAC 打印和生成命令。

- `srp`  
    维护 SRP 密码文件。此命令已弃用。

- `storeutl`  
    用于列出和显示证书、密钥、CRL 等的命令。

- `ts`  
    时间戳权威命令。

- `verify`  
    X.509 证书验证。另见 `openssl-verification-options(1)` 手册页。

- `version`  
    OpenSSL 版本信息。

- `x509`  
    X.509 证书数据管理。

### 消息摘要命令

- `blake2b512`  
    BLAKE2b-512 摘要

- `blake2s256`  
    BLAKE2s-256 摘要

- `md2`  
    MD2 摘要

- `md4`  
    MD4 摘要

- `md5`  
    MD5 摘要

- `mdc2`  
    MDC2 摘要

- `rmd160`  
    RMD-160 摘要

- `sha1`  
    SHA-1 摘要

- `sha224`  
    SHA-2 224 摘要

- `sha256`  
    SHA-2 256 摘要

- `sha384`  
    SHA-2 384 摘要

- `sha512`  
    SHA-2 512 摘要

- `sha3-224`  
    SHA-3 224 摘要

- `sha3-256`  
    SHA-3 256 摘要

- `sha3-384`  
    SHA-3 384 摘要

- `sha3-512`  
    SHA-3 512 摘要

- `keccak-224`  
    KECCAK 224 摘要

- `keccak-256`  
    KECCAK 256 摘要

- `keccak-384`  
    KECCAK 384 摘要

- `keccak-512`  
    KECCAK 512 摘要

- `shake128`  
    SHA-3 SHAKE128 摘要

- `shake256`  
    SHA-3 SHAKE256 摘要

- `sm3`  
    SM3 摘要

### 加密、解密和编码命令

以下别名提供了对最常用编码和密码的便捷访问。

取决于 OpenSSL 的配置和构建方式，此处列出的密码可能并非全部存在。更多信息参见 `openssl-enc(1)`。

- `aes128`, `aes-128-cbc`, `aes-128-cfb`, `aes-128-ctr`, `aes-128-ecb`, `aes-128-ofb`  
    AES-128 密码

- `aes192`, `aes-192-cbc`, `aes-192-cfb`, `aes-192-ctr`, `aes-192-ecb`, `aes-192-ofb`  
    AES-192 密码

- `aes256`, `aes-256-cbc`, `aes-256-cfb`, `aes-256-ctr`, `aes-256-ecb`, `aes-256-ofb`  
    AES-256 密码

- `aria128`, `aria-128-cbc`, `aria-128-cfb`, `aria-128-ctr`, `aria-128-ecb`, `aria-128-ofb`  
    Aria-128 密码

- `aria192`, `aria-192-cbc`, `aria-192-cfb`, `aria-192-ctr`, `aria-192-ecb`, `aria-192-ofb`  
    Aria-192 密码

- `aria256`, `aria-256-cbc`, `aria-256-cfb`, `aria-256-ctr`, `aria-256-ecb`, `aria-256-ofb`  
    Aria-256 密码

- `base64`  
    Base64 编码

- `bf`, `bf-cbc`, `bf-cfb`, `bf-ecb`, `bf-ofb`  
    Blowfish 密码

- `camellia128`, `camellia-128-cbc`, `camellia-128-cfb`, `camellia-128-ctr`, `camellia-128-ecb`, `camellia-128-ofb`  
    Camellia-128 密码

- `camellia192`, `camellia-192-cbc`, `camellia-192-cfb`, `camellia-192-ctr`, `camellia-192-ecb`, `camellia-192-ofb`  
    Camellia-192 密码

- `camellia256`, `camellia-256-cbc`, `camellia-256-cfb`, `camellia-256-ctr`, `camellia-256-ecb`, `camellia-256-ofb`  
    Camellia-256 密码

- `cast`, `cast-cbc`  
    CAST 密码

- `cast5-cbc`, `cast5-cfb`, `cast5-ecb`, `cast5-ofb`  
    CAST5 密码

- `chacha20`  
    Chacha20 密码

- `des`, `des-cbc`, `des-cfb`, `des-ecb`, `des-ede`, `des-ede-cbc`, `des-ede-cfb`, `des-ede-ofb`, `des-ofb`  
    DES 密码

- `des3`, `desx`, `des-ede3`, `des-ede3-cbc`, `des-ede3-cfb`, `des-ede3-ofb`  
    三重 DES 密码

- `idea`, `idea-cbc`, `idea-cfb`, `idea-ecb`, `idea-ofb`  
    IDEA 密码

- `rc2`, `rc2-cbc`, `rc2-cfb`, `rc2-ecb`, `rc2-ofb`  
    RC2 密码

- `rc4`  
    RC4 密码

- `rc5`, `rc5-cbc`, `rc5-cfb`, `rc5-ecb`, `rc5-ofb`  
    RC5 密码

- `seed`, `seed-cbc`, `seed-cfb`, `seed-ecb`, `seed-ofb`  
    SEED 密码

- `sm4`, `sm4-cbc`, `sm4-cfb`, `sm4-ctr`, `sm4-ecb`, `sm4-ofb`  
    SM4 密码

## 选项

可用选项的详情取决于具体命令。本节介绍一些具有常见行为的通用选项。

### 程序选项

这些选项可在不指定命令的情况下指定，以获取帮助或版本信息。

- `-help`  
    提供所有选项的简要摘要。更多详细信息，每个命令都支持 `-help` 选项。也接受 `--help`。

- `-version`  
    提供 `openssl` 程序版本的简要摘要。更多详细信息参见 `openssl-version(1)`。也接受 `--version`。

### 通用选项

- `-help`  
    如果选项接受参数，还会给出参数的“类型”。

- `--`  
    终止选项列表。如果任何文件名参数以减号开头，这最有用：

    ```sh
    openssl verify [flags...] -- -cert1.pem...
    ```

### 格式选项

参见 `openssl-format-options(1)` 手册页。

### 口令选项

参见 `openssl-passphrase-options(1)` 手册页。

### 随机状态选项

在 OpenSSL 1.1.1 之前，应用程序通常将随机数生成器状态的信息存储在文件中，在启动时加载并在退出时重写。在现代操作系统上，这通常不再必要，因为 OpenSSL 会从操作系统提供的可信熵源自行播种。这些标志仍受支持，用于可能需要的特殊平台或情况。

重复使用同一 seed 文件通常是错误的，每次使用 `-rand` 都应搭配 `-writerand`。

- `-rand files`  
    包含用于为随机数生成器播种的随机数据的一个或多个文件。可指定多个文件，用操作系统相关字符分隔。分隔符为 `;`（MS-Windows）、`,`（OpenVMS）和 `:`（所有其他系统）。指定多个文件的另一种方式是用不同文件名重复此标志。

- `-writerand file`  
    退出时将种子数据写入指定 `file`。此文件可在后续命令调用中使用。

### 证书验证选项

参见 `openssl-verification-options(1)` 手册页。

### 名称格式选项

参见 `openssl-namedisplay-options(1)` 手册页。

### TLS 版本选项

若干命令使用 SSL、TLS 或 DTLS。默认情况下，命令使用 TLS，客户端将提供其支持的最低和最高协议版本，服务器将选择客户端提供且服务器也支持的最高版本。

以下选项可用于限制使用的协议版本，以及使用 TCP（SSL 和 TLS）还是 UDP（DTLS）。注意，并非所有协议和标志都可用，取决于 OpenSSL 的构建方式。

- `-tls1`, `-tls1_1`, `-tls1_2`, `-tls1_3`, `-no_ssl3`, `-no_tls1`, `-no_tls1_1`, `-no_tls1_2`, `-no_tls1_3`  
    这些选项要求或禁用指定 SSL 或 TLS 协议的使用。要求特定 TLS 版本时，只提供或接受该版本。只能给出一个特定协议，且不能与任何 `no_` 选项组合。`no_*` 选项不适用于 `s_time` 和 `ciphers` 命令，但适用于 `s_client` 和 `s_server` 命令。

- `-dtls`, `-dtls1`, `-dtls1_2`, `-dtls1_3`  
    这些选项指定使用 DTLS 而非 TLS。使用 `-dtls` 时，客户端将协商任何支持的 DTLS 协议版本。使用 `-dtls1`、`-dtls1_2` 或 `-dtls1_3` 选项分别仅支持 DTLS1.0、DTLS1.2 或 DTLS1.3。

### 提供者选项

- `-provider name`  
    加载并初始化由 `name` 标识的提供者。`name` 也可以是提供者模块的路径。此时提供者名称将是指定路径，而不仅仅是提供者模块名称。相对路径的解释取决于平台。配置的 “MODULESDIR” 路径、`OPENSSL_MODULES` 环境变量或 `-provider-path` 指定的路径会前置到相对路径。更详细的描述参见 `provider(7)`。

- `-provider-path path`  
    指定用于查找提供者的搜索路径。等效地，可设置 `OPENSSL_MODULES` 环境变量。

- `-provparam [name:]key=value`  
    在提供者 `name`（可选）中将配置参数 `key` 设置为值 `val`，如果未指定 `name`，该设置将应用于所有已加载的提供者。此选项可多次指定，以设置多个参数。如果设置旨在应用于将要加载的提供者，指定非默认提供者加载的选项应放在此选项之前。仅影响提供者初始化的参数目前必须在配置文件中设置，通过此接口设置的参数只有那些稍后按需查询的参数才会生效。仅支持 UTF8 字符串值参数。有关任何支持的参数，参见特定提供者和相关算法的文档。

- `-propquery propq`  
    指定从已加载提供者获取算法时要使用的属性查询子句。更详细的描述参见 `property(7)`。

## 环境变量

OpenSSL 库可从环境获取一些配置参数。

有关 OpenSSL 库使用的所有环境变量（例如 `OPENSSL_CONF`、`OPENSSL_MODULES` 和 `OPENSSL_TRACE`）的信息，参见 `openssl-env(7)`。

有关配置中使用环境变量的信息，参见 `config(5)` 中的“环境变量”部分。

有关特定命令的信息，参见 `openssl-rehash(1)` 和 `tsget(1)`。

有关查询或指定 CPU 架构标志的信息，参见 [OPENSSL_armcap(3)](https://docs.openssl.org/master/man3/OPENSSL_armcap/)、[OPENSSL_ia32cap(3)](https://docs.openssl.org/master/man3/OPENSSL_ia32cap/)、[OPENSSL_ppccap(3)](https://docs.openssl.org/master/man3/OPENSSL_ppccap/)、[OPENSSL_s390xcap(3)](https://docs.openssl.org/master/man3/OPENSSL_s390xcap/) 和 [OPENSSL_riscvcap(3)](https://docs.openssl.org/master/man3/OPENSSL_riscvcap/)。

## 历史

`list -XXX-algorithms` 选项在 OpenSSL 1.0.0 中添加；有关其他命令的可用性说明，参见它们各自的手册页。

`-issuer_checks` 选项自 OpenSSL 1.1.0 起已弃用，并被静默忽略。

`-xcertform` 和 `-xkeyform` 选项自 OpenSSL 3.0 起已过时，且无效。

交互模式（可通过不带进一步参数运行 `openssl` 调用）在 OpenSSL 3.0 中已移除，现在不带参数运行该程序等价于 `openssl help`。

`engine` 命令、整个引擎支持以及 `org.openssl.engine` URI 方案在 OpenSSL 4.0 中已移除；请改用提供者。

## 版权

Copyright 2000-2026 The OpenSSL Project Authors. 保留所有权利。

根据 Apache License 2.0（“许可证”）授权。除非遵守许可证，否则不得使用此文件。可在源分发中的 LICENSE 文件或 <https://www.openssl.org/source/license.html> 获取许可证副本。