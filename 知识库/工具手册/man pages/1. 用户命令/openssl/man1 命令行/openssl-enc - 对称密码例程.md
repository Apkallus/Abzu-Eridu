https://docs.openssl.org/master/man1/openssl-enc/

# openssl-enc

## 名称

`openssl-enc` - 对称密码例程

## 概要

```sh
openssl enc|cipher [-cipher] [-help] [-list] [-ciphers] [-in filename] [-out filename] [-pass arg] [-e] [-d] [-a] [-base64] [-A] [-k password] [-kfile filename] [-K key] [-iv IV] [-S salt] [-salt] [-nosalt] [-z] [-md digest] [-iter count] [-pbkdf2] [-saltlen size] [-p] [-P] [-bufsize number] [-nopad] [-v] [-debug] [-none] [-skeymgmt skeymgmt] [-skeyopt opt:value] [-skeyuri uri] [-storepass arg] [-rand files] [-writerand file] [-provider name] [-provider-path path] [-provparam [name:]key=value] [-propquery propq]

openssl cipher [...]
```

## 描述

对称密码命令允许使用各种分组密码和流密码对数据进行加密或解密，密钥可基于口令或显式提供。Base64 编码或解码也可单独执行，或在加密或解密之外附加执行。

## 选项

- `-cipher`  
    要使用的密码。此选项通过在密码名前加连字符来指定（例如 `-aes-256-cbc`），而不是作为 `-cipher` 标志的参数。使用 `openssl list -cipher-algorithms` 查看可用密码。

- `-help`  
    打印用法消息。

- `-list`  
    列出所有支持的密码。

- `-ciphers`  
    `-list` 的别名，用于显示所有支持的密码。

- `-in filename`  
    输入文件名，默认为标准输入。

- `-out filename`  
    输出文件名，默认为标准输出。

- `-pass arg`  
    口令来源。有关 `arg` 格式的更多信息，参见 [openssl-passphrase-options(1)](https://docs.openssl.org/master/man1/openssl-passphrase-options/)。

- `-e`  
    加密输入数据：这是默认值。

- `-d`  
    解密输入数据。

- `-a`  
    对数据进行 Base64 处理。这意味着如果正在加密，数据在加密后进行 base64 编码。如果设置为解密，输入数据在解密前进行 base64 解码。

    未给出 `-A` 选项时，编码时每 64 个字符后插入换行，解码时预期输入的前 1024 字节内包含换行。

- `-base64`  
    与 `-a` 相同

- `-A`  
    如果设置了 `-a` 选项，则 base64 编码产生的输出不带任何换行字符，base64 解码也不要求任何换行。因此，在解码未知输入时使用 `-A` 选项可能会有帮助。

- `-k password`  
    用于派生密钥的口令。这是为了与旧版 OpenSSL 兼容。已被 `-pass` 参数取代。

- `-kfile filename`  
    从 `filename` 的第一行读取用于派生密钥的口令。这是为了与旧版 OpenSSL 兼容。已被 `-pass` 参数取代。

- `-md digest`  
    使用指定摘要从口令创建密钥。默认算法为 sha-256。

- `-iter count`  
    在派生加密密钥时对口令使用给定迭代次数。较高的值增加暴力破解所得文件所需的时间。此选项启用 PBKDF2 算法来派生密钥。

- `-pbkdf2`  
    使用 PBKDF2 算法，默认迭代次数为 10000，除非 `-iter` 命令行选项另有指定。

- `-saltlen`  
    设置使用 `-pbkdf2` 选项时使用的盐长度。为兼容性原因，默认值为 8 字节。当前最大值为 16 字节。如果未使用 `-pbkdf2` 选项，则忽略此选项，并使用固定的 8 字节盐长度。加密时使用的盐长度在解密时也必须使用。

- `-nosalt`  
    不在密钥派生例程中使用盐。**不应**使用此选项，除非用于测试目的或与古代版本的 OpenSSL 兼容。

- `-salt`  
    加密时使用盐（随机生成或通过 `-S` 选项提供），这是默认值。

- `-S salt`  
    要使用的实际盐：必须表示为十六进制数字字符串。如果在加密时使用此选项，解密时再次需要完全相同的值。此盐可能被截断或零填充以匹配盐长度（参见 `-saltlen`）。

- `-K key`  
    要使用的实际密钥：必须表示为仅由十六进制数字组成的字符串。如果仅指定密钥，则必须额外使用 `-iv` 选项指定 IV。当同时指定密钥和口令时，将使用 `-K` 选项给定的密钥，并采用从口令生成的 IV。同时指定密钥和口令没有太大意义。

- `-iv IV`  
    要使用的实际 IV：必须表示为仅由十六进制数字组成的字符串。当仅使用 `-K` 选项指定密钥时，必须显式定义 IV。当使用其他选项之一指定口令时，IV 从该口令生成。

- `-p`  
    打印使用的密钥和 IV。

- `-P`  
    打印使用的密钥和 IV 后立即退出：不执行任何加密或解密。

- `-bufsize number[k]`  
    设置 I/O 的缓冲区大小。可指定的最大大小为 **2^31-1**（2147483647）字节。可指定 `k` 后缀以表示 `number` 以 kibibyte（1024 字节的倍数）为单位提供。

- `-nopad`  
    禁用标准分组填充。

- `-v`  
    详细打印；显示关于 I/O 和缓冲区大小的一些统计信息。

- `-debug`  
    调试用于 I/O 的 BIO。

- `-z`  
    在加密后或解密前使用 zlib 压缩或解压缩加密数据。仅当 OpenSSL 使用 zlib 或 zlib-dynamic 选项编译时，此选项才存在。

- `-none`  
    使用 NULL 密码（不对输入进行加密或解密）。

- `-skeymgmt skeymgmt`  
    某些提供者可能支持不透明对称密钥对象。要使用它们，我们需要知道要使用的 `EVP_SKEYMGMT` 的名称。如果未指定，将使用密码的名称。

    要找出合适的对称密钥管理的名称，请参阅 `openssl list -skey-managers` 命令的输出。

- `-skeyopt opt:value`  
    要获取现有不透明对称密钥或生成新密钥，密钥选项指定为 `opt:value`。这些选项不能与直接或间接涉及原始密钥的任何选项一起使用。

- `-skeyuri uri`  
    标识要用于加密的对称密钥对象的 URI。此选项不能与直接或间接涉及原始密钥的任何选项一起使用。忽略 `-skeymgmt` 选项。如果同时提供 `-skeyuri` 和 `-skeyopt` 选项，则忽略 `-skeyuri`。

- `-storepass arg`  
    输入 URI 的口令来源。有关 `arg` 格式的更多信息，参见 [openssl-passphrase-options(1)](https://docs.openssl.org/master/man1/openssl-passphrase-options/)。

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

## 备注

该程序可以 `openssl cipher` 或 `openssl enc -cipher` 方式调用。使用 [openssl-list(1)](https://docs.openssl.org/master/man1/openssl-list/) 命令获取支持的密码列表。

当 `enc` 命令列出支持的密码时，配置文件中指定的提供者所提供的密码也会被列出。

如果需要，将提示输入口令以派生密钥和 IV。

如果密钥从口令派生，除非希望与旧版 OpenSSL 兼容，否则**应始终**使用 `-salt` 选项。

不使用 `-salt` 选项时，可能对口令执行高效字典攻击，并攻击流密码加密的数据。原因是没有盐时，同一口令总是生成相同的加密密钥。

当盐随机生成时（即使用口令加密且未通过 `-S` 选项给出显式盐时），加密数据的第一个字节保留用于存储盐，供后续解密使用。

一些密码没有大密钥，另一些如果不正确使用会有安全隐患。建议初学者只使用强分组密码，例如 CBC 模式下的 AES。

所有分组密码通常使用 PKCS#7 填充，也称为标准分组填充。这允许执行基本的完整性或口令检查。但是，由于随机数据通过测试的机会大于 1/256，它不是很好的测试。

如果禁用填充，则输入数据必须是密码分组长度的倍数。

所有 RC2 密码具有相同的密钥和有效密钥长度。

Blowfish 和 RC5 算法使用 128 位密钥。

请注意，OpenSSL 3.0 改变了 `-S` 选项的效果。加密时，通过此选项指定的任何显式盐值不再前置到密文，解密时必须再次显式提供。相反，解密期间使用 `-S` 选项时，预期密文没有前置的盐值。

当使用 OpenSSL 3.0 或更高版本解密在 OpenSSL 1.1.1 下使用显式盐加密的数据时，不要使用 `-S` 选项，此时将从密文中读取盐。要生成可用 OpenSSL 1.1.1 解密的密文，不要使用 `-S` 选项，此时盐将随机生成并前置到输出。

## 支持的密码

注意，其中一些密码可在编译时禁用，一些仅在配置文件中配置了适当提供者时可用。使用 `-list` 选项调用此命令（即 `openssl enc -list`）时的输出是您的 OpenSSL 版本支持的密码列表，包括已配置提供者提供的密码。

此命令不支持 CCM 和 GCM 等认证加密模式，将来也不会支持此类模式。这是因为必须在认证标签可验证之前开始流式输出（例如，未使用 `-out` 时输出到标准输出）。当此命令在管道中使用时，接收端在认证失败时将无法回滚。当前常用的 AEAD 模式在密钥/IV/nonce 重用时还会遭受机密性和/或完整性的灾难性失败，并且由于 `openssl enc` 将密钥/IV/nonce 管理的全部负担放在用户身上，暴露 AEAD 模式的风险太大，不允许。这些密钥/IV/nonce 管理问题也影响此命令当前暴露的其他模式，但在这些情况下失败模式不那么极端，且无法在稳定发布分支中移除该功能。对于数据的大批量加密，无论使用认证加密模式还是其他模式，建议使用 [openssl-cms(1)](https://docs.openssl.org/master/man1/openssl-cms/)，因为它提供标准数据格式并执行所需的密钥/IV/nonce 管理。

当 `enc` 与密钥包装模式一起使用时，输入数据不能流式处理，意味着必须单遍处理。因此，输入数据大小必须小于缓冲区大小（`-bufsize` 参数，默认 8*1024 字节）。`*-wrap` 密码要求输入长度为 8 字节的倍数，因为不涉及填充。`*-wrap-pad` 密码允许任何输入长度。两种情况下都不需要 IV。参见下面的示例。

```text
base64             Base 64

bf-cbc             Blowfish in CBC mode
bf                 Alias for bf-cbc
blowfish           Alias for bf-cbc
bf-cfb             Blowfish in CFB mode
bf-ecb             Blowfish in ECB mode
bf-ofb             Blowfish in OFB mode

cast-cbc           CAST in CBC mode
cast               Alias for cast-cbc
cast5-cbc          CAST5 in CBC mode
cast5-cfb          CAST5 in CFB mode
cast5-ecb          CAST5 in ECB mode
cast5-ofb          CAST5 in OFB mode

chacha20           ChaCha20 algorithm

des-cbc            DES in CBC mode
des                Alias for des-cbc
des-cfb            DES in CFB mode
des-ofb            DES in OFB mode
des-ecb            DES in ECB mode

des-ede-cbc        Two key triple DES EDE in CBC mode
des-ede            Two key triple DES EDE in ECB mode
des-ede-cfb        Two key triple DES EDE in CFB mode
des-ede-ofb        Two key triple DES EDE in OFB mode

des-ede3-cbc       Three key triple DES EDE in CBC mode
des-ede3           Three key triple DES EDE in ECB mode
des3               Alias for des-ede3-cbc
des-ede3-cfb       Three key triple DES EDE CFB mode
des-ede3-ofb       Three key triple DES EDE in OFB mode

desx               DESX algorithm.

idea-cbc           IDEA algorithm in CBC mode
idea               same as idea-cbc
idea-cfb           IDEA in CFB mode
idea-ecb           IDEA in ECB mode
idea-ofb           IDEA in OFB mode

rc2-cbc            128 bit RC2 in CBC mode
rc2                Alias for rc2-cbc
rc2-cfb            128 bit RC2 in CFB mode
rc2-ecb            128 bit RC2 in ECB mode
rc2-ofb            128 bit RC2 in OFB mode
rc2-64-cbc         64 bit RC2 in CBC mode
rc2-40-cbc         40 bit RC2 in CBC mode

rc4                128 bit RC4
rc4-64             64 bit RC4
rc4-40             40 bit RC4

rc5-cbc            RC5 cipher in CBC mode
rc5                Alias for rc5-cbc
rc5-cfb            RC5 cipher in CFB mode
rc5-ecb            RC5 cipher in ECB mode
rc5-ofb            RC5 cipher in OFB mode

seed-cbc           SEED cipher in CBC mode
seed               Alias for seed-cbc
seed-cfb           SEED cipher in CFB mode
seed-ecb           SEED cipher in ECB mode
seed-ofb           SEED cipher in OFB mode

sm4-cbc            SM4 cipher in CBC mode
sm4                Alias for sm4-cbc
sm4-cfb            SM4 cipher in CFB mode
sm4-ctr            SM4 cipher in CTR mode
sm4-ecb            SM4 cipher in ECB mode
sm4-ofb            SM4 cipher in OFB mode

aes-[128|192|256]-cbc  128/192/256 bit AES in CBC mode
aes[128|192|256]       Alias for aes-[128|192|256]-cbc
aes-[128|192|256]-cfb  128/192/256 bit AES in 128 bit CFB mode
aes-[128|192|256]-cfb1 128/192/256 bit AES in 1 bit CFB mode
aes-[128|192|256]-cfb8 128/192/256 bit AES in 8 bit CFB mode
aes-[128|192|256]-ctr  128/192/256 bit AES in CTR mode
aes-[128|192|256]-ecb  128/192/256 bit AES in ECB mode
aes-[128|192|256]-ofb  128/192/256 bit AES in OFB mode

aes-[128|192|256]-wrap     key wrapping using 128/192/256 bit AES
aes-[128|192|256]-wrap-pad key wrapping with padding using 128/192/256 bit AES

aria-[128|192|256]-cbc  128/192/256 bit ARIA in CBC mode
aria[128|192|256]       Alias for aria-[128|192|256]-cbc
aria-[128|192|256]-cfb  128/192/256 bit ARIA in 128 bit CFB mode
aria-[128|192|256]-cfb1 128/192/256 bit ARIA in 1 bit CFB mode
aria-[128|192|256]-cfb8 128/192/256 bit ARIA in 8 bit CFB mode
aria-[128|192|256]-ctr  128/192/256 bit ARIA in CTR mode
aria-[128|192|256]-ecb  128/192/256 bit ARIA in ECB mode
aria-[128|192|256]-ofb  128/192/256 bit ARIA in OFB mode

camellia-[128|192|256]-cbc  128/192/256 bit Camellia in CBC mode
camellia[128|192|256]       Alias for camellia-[128|192|256]-cbc
camellia-[128|192|256]-cfb  128/192/256 bit Camellia in 128 bit CFB mode
camellia-[128|192|256]-cfb1 128/192/256 bit Camellia in 1 bit CFB mode
camellia-[128|192|256]-cfb8 128/192/256 bit Camellia in 8 bit CFB mode
camellia-[128|192|256]-ctr  128/192/256 bit Camellia in CTR mode
camellia-[128|192|256]-ecb  128/192/256 bit Camellia in ECB mode
camellia-[128|192|256]-ofb  128/192/256 bit Camellia in OFB mode
```

## 示例

仅对二进制文件进行 base64 编码：

```sh
openssl base64 -in file.bin -out file.b64
```

解码同一文件：

```sh
openssl base64 -d -in file.b64 -out file.bin
```

使用 AES-128、提示输入口令及 PBKDF2 密钥派生加密文件：

```sh
openssl enc -aes128 -pbkdf2 -in file.txt -out file.aes128
```

使用提供的口令解密文件：

```sh
openssl enc -aes128 -pbkdf2 -d -in file.aes128 -out file.txt \
   -pass pass:<password>
```

使用 AES-256 在 CTR 模式下及 PBKDF2 密钥派生加密文件，然后进行 base64 编码（例如可通过邮件发送）：

```sh
openssl enc -aes-256-ctr -pbkdf2 -a -in file.txt -out file.aes256
```

对文件进行 base64 解码，然后使用文件中提供的口令解密：

```sh
openssl enc -aes-256-ctr -pbkdf2 -d -a -in file.aes256 -out file.txt \
   -pass file:<passfile>
```

AES 密钥包装：

```sh
openssl enc -e -a -id-aes128-wrap-pad -K 000102030405060708090A0B0C0D0E0F -in file.bin
```

或 `openssl aes128-wrap-pad -e -a -K 000102030405060708090A0B0C0D0E0F -in file.bin`

## 缺陷

`-A` 选项与大型文件一起使用时不能正常工作。另一方面，不使用 `-A` 选项进行 base64 解码时，如果输入的前 1024 字节不包含换行字符，则输入的前两行会被忽略。

`openssl enc` 命令仅支持具有特定参数的固定数量的算法。因此，例如，如果要使用 76 位密钥的 RC2 或 84 位密钥的 RC4，则不能使用此程序。

## 参见

[openssl-list(1)](https://docs.openssl.org/master/man1/openssl-list/), [EVP_SKEY(3)](https://docs.openssl.org/master/man3/EVP_SKEY/), [openssl-passphrase-options(1)](https://docs.openssl.org/master/man1/openssl-passphrase-options/)

## 历史

默认摘要在 OpenSSL 1.1.0 中从 MD5 更改为 SHA256。

`-list` 选项在 OpenSSL 1.1.1e 中添加。

`-ciphers` 选项在 OpenSSL 3.0 中弃用。

`-saltlen` 选项在 OpenSSL 3.2 中添加。

`-skeymgmt` 和 `-skeyopt` 选项在 OpenSSL 3.5 中添加。

`-engine` 选项在 OpenSSL 4.0 中移除。

`-skeyuri` 和 `-storepass` 选项在 OpenSSL 4.0 中添加。

## 版权

Copyright 2000-2026 The OpenSSL Project Authors. 保留所有权利。

根据 Apache License 2.0（“许可证”）授权。除非遵守许可证，否则不得使用此文件。可在源分发中的 LICENSE 文件或 <https://www.openssl.org/source/license.html> 获取许可证副本。