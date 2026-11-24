https://man.openbsd.org/ssh-keygen

# `ssh-keygen` — OpenSSH 认证密钥工具

## SYNOPSIS

```sh
ssh-keygen [-q] [-a rounds] [-b bits] [-C comment] [-f output_keyfile] [-m format] [-N new_passphrase] [-O option] [-t ecdsa | ecdsa-sk | ed25519 | ed25519-sk | mldsa44-ed25519 | rsa] [-w provider] [-Z cipher]
ssh-keygen -p [-a rounds] [-f keyfile] [-m format] [-N new_passphrase] [-P old_passphrase] [-Z cipher]
ssh-keygen -i [-f input_keyfile] [-m key_format]
ssh-keygen -e [-f input_keyfile] [-m key_format]
ssh-keygen -y [-f input_keyfile]
ssh-keygen -c [-a rounds] [-C comment] [-f keyfile] [-P passphrase]
ssh-keygen -l [-v] [-E fingerprint_hash] [-f input_keyfile]
ssh-keygen -B [-f input_keyfile]
ssh-keygen -D pkcs11
ssh-keygen -F hostname [-lv] [-f known_hosts_file]
ssh-keygen -H [-f known_hosts_file]
ssh-keygen -K [-a rounds] [-w provider]
ssh-keygen -R hostname [-f known_hosts_file]
ssh-keygen -r hostname [-g] [-f input_keyfile]
ssh-keygen -M generate [-O option] output_file
ssh-keygen -M screen [-f input_file] [-O option] output_file
ssh-keygen -I certificate_identity -s ca_key [-hU] [-D pkcs11_provider] [-n principals] [-O option] [-V validity_interval] [-z serial_number] file ...
ssh-keygen -L [-f input_keyfile]
ssh-keygen -A [-a rounds] [-f prefix_path]
ssh-keygen -k -f krl_file [-u] [-s ca_public] [-z version_number] file ...
ssh-keygen -Q [-l] -f krl_file file ...
ssh-keygen -Y find-principals [-O option] -s signature_file -f allowed_signers_file
ssh-keygen -Y match-principals -I signer_identity -f allowed_signers_file
ssh-keygen -Y check-novalidate [-O option] -n namespace -s signature_file
ssh-keygen -Y sign [-O option] -f key_file -n namespace file ...
ssh-keygen -Y verify [-O option] -f allowed_signers_file -I signer_identity -n namespace -s signature_file [-r revocation_file]
```

## DESCRIPTION

`ssh-keygen` 为 `ssh(1)` 生成、管理和转换认证密钥。`ssh-keygen` 可以创建供 SSH 协议第 2 版使用的密钥。

要生成的密钥类型通过 `-t` 选项指定。如果调用时不带任何参数，`ssh-keygen` 将生成 Ed25519 密钥。

`ssh-keygen` 还用于生成供 Diffie-Hellman 组交换（DH-GEX）使用的组。详情请参见“MODULI 生成”一节。

最后，`ssh-keygen` 可用于生成和更新密钥吊销列表，并测试给定密钥是否已被某个吊销列表吊销。详情请参见“密钥吊销列表”一节。

通常，每个希望使用 SSH 公钥认证的用户都会运行一次此程序，以在 `~/.ssh/id_ecdsa`、`~/.ssh/id_ecdsa_sk`、`~/.ssh/id_ed25519`、`~/.ssh/id_ed25519_sk`、`~/.ssh/id_mldsa44_ed25519` 或 `~/.ssh/id_rsa` 中创建认证密钥。此外，系统管理员也可以使用此程序生成主机密钥，如 `/etc/rc` 中所示。

通常，此程序生成密钥后会询问将私钥存储在哪个文件中。公钥存储在同名但附加“.pub”的文件中。程序还会询问口令短语。口令短语可以为空以表示无口令短语（主机密钥必须为空口令短语），也可以是任意长度的字符串。口令短语类似于密码，不同之处在于它可以是包含一系列单词、标点、数字、空白或任意字符的短语。好的口令短语长度为 10-30 个字符，不是简单句子或容易被猜到的内容（英语散文每个字符只有 1-2 比特的熵，提供的口令短语非常糟糕），并且混合包含大小写字母、数字和非字母数字字符。之后可以使用 `-p` 选项更改口令短语。

无法恢复丢失的口令短语。如果口令短语丢失或遗忘，必须生成新密钥并将对应的公钥复制到其他机器。

`ssh-keygen` 默认以 OpenSSH 专用格式写入密钥。此格式为首选，因为它为静态密钥提供更好的保护，并允许在私钥文件本身内存储密钥注释。密钥注释有助于识别密钥。创建密钥时，注释初始化为“user@host”，但可以使用 `-c` 选项更改。

`ssh-keygen` 仍然可以使用 `-m` 标志写入以前使用的 PEM 格式私钥。这可以在生成新密钥时使用，现有新格式密钥也可以通过将此选项与 `-p`（更改口令短语）标志结合使用来进行转换。

生成密钥后，`ssh-keygen` 将询问密钥应放置在何处以激活。

选项如下：

- `-A`  
    如果所有默认密钥类型（rsa、ecdsa、mldsa44-ed25519 和 ed25519）的主机密钥尚不存在，则生成它们。主机密钥使用默认密钥文件路径、空口令短语、密钥类型的默认位数和默认注释生成。如果还指定了 `-f`，则其参数将用作生成的主机密钥文件默认路径的前缀。`/etc/rc` 使用此选项生成新的主机密钥。

- `-a` `rounds`  
    保存私钥时，此选项指定使用的 KDF（密钥派生函数，当前为 `bcrypt_pbkdf(3)`）轮数。较高的数字会导致较慢的口令短语验证，并增强对暴力密码破解的抵抗力（在密钥被盗的情况下）。默认为 32 轮。

- `-B`  
    显示指定私钥或公钥文件的 bubblebabble 摘要。

- `-b` `bits`  
    指定要创建的密钥的位数。对于 RSA 密钥，最小大小为 1024 位，默认为 3072 位。通常认为 3072 位已足够。对于 ECDSA 密钥，`-b` 标志通过从三种椭圆曲线大小中选择来确定密钥长度：256、384 或 521 位。尝试对 ECDSA 密钥使用除这三个值以外的位长度将失败。ECDSA-SK、Ed25519 和 Ed25519-SK 密钥具有固定长度，`-b` 标志将被忽略。

- `-C` `comment`  
    提供新注释。

- `-c`  
    请求更改私钥和公钥文件中的注释。程序将提示输入包含私钥的文件、密钥的口令短语（如果密钥有的话）以及新注释。

- `-D` `pkcs11`  
    下载 PKCS#11 共享库 `pkcs11` 提供的公钥。与 `-s` 结合使用时，此选项表示 CA 密钥位于 PKCS#11 令牌中（详情请参见“证书”一节）。

- `-E` `fingerprint_hash`  
    指定显示密钥指纹时使用的哈希算法。有效选项为：“md5”和“sha256”。默认为“sha256”。

- `-e`  
    此选项将读取私钥或公钥 OpenSSH 密钥文件，并将 `-m` 选项指定的格式之一的公钥打印到标准输出。默认导出格式为“RFC4716”。此选项允许导出 OpenSSH 密钥以供其他程序使用，包括若干商业 SSH 实现。

- `-F` `hostname` | `[hostname]:port`  
    在 `known_hosts` 文件中搜索指定的 `hostname`（可选带端口号），列出找到的所有匹配项。此选项可用于查找哈希化的主机名或地址，也可与 `-H` 选项结合使用，以哈希格式打印找到的密钥。

- `-f` `filename`  
    指定密钥文件的文件名。

- `-g`  
    使用 `-r` 命令打印指纹资源记录时使用通用 DNS 格式。

- `-H`  
    对 `known_hosts` 文件进行哈希化。这会将指定文件中的所有主机名和地址替换为哈希表示；原始内容移动到带有 .old 后缀的文件中。这些哈希可以由 `ssh` 和 `sshd` 正常使用，但即使文件内容被披露，也不会泄露识别信息。此选项不会修改现有的哈希主机名，因此可以安全地用于混合哈希和非哈希名称的文件。

- `-h`  
    签署密钥时，创建主机证书而不是用户证书。详情请参见“证书”一节。

- `-I` `certificate_identity`  
    签署公钥时指定密钥身份。详情请参见“证书”一节。

- `-i`  
    此选项将读取 `-m` 选项指定格式的未加密私钥（或公钥）文件，并将 OpenSSH 兼容的私钥（或公钥）打印到标准输出。此选项允许从其他软件导入密钥，包括若干商业 SSH 实现。默认导入格式为“RFC4716”。

- `-K`  
    从 FIDO 认证器下载驻留密钥。对于每个下载的密钥，公钥和私钥文件将写入当前目录。如果连接了多个 FIDO 认证器，将从第一个被触摸的认证器下载密钥。详情请参见“FIDO 认证器”一节。

- `-k`  
    生成 KRL 文件。在此模式下，`ssh-keygen` 将在 `-f` 标志指定的位置生成 KRL 文件，吊销命令行上提供的每个密钥或证书。要吊销的密钥/证书可以通过公钥文件指定，或使用“密钥吊销列表”一节中描述的格式指定。

- `-L`  
    打印一个或多个证书的内容。

- `-l`  
    显示指定公钥文件的指纹。`ssh-keygen` 将尝试查找匹配的公钥文件并打印其指纹。如果与 `-v` 结合使用，还会在指纹旁提供密钥的可视 ASCII 艺术表示。

- `-M` `generate`  
    生成候选的 Diffie-Hellman 组交换（DH-GEX）参数，供‘diffie-hellman-group-exchange-*’密钥交换方法最终使用。此操作生成的数字必须经过进一步筛选才能使用。详情请参见“MODULI 生成”一节。

- `-M` `screen`  
    筛选 Diffie-Hellman 组交换的候选参数。这将接受一个候选数字列表，并测试它们是否是具有可接受组生成器的安全（Sophie Germain）素数。此操作的结果可以添加到 `/etc/moduli` 文件中。详情请参见“MODULI 生成”一节。

- `-m` `key_format`  
    为密钥生成、`-i`（导入）、`-e`（导出）转换选项以及 `-p` 更改口令短语操作指定密钥格式。后者可用于在 OpenSSH 私钥和 PEM 私钥格式之间转换。支持的密钥格式为：“RFC4716”（RFC 4716/SSH2 公钥或私钥）、“PKCS8”（PKCS8 公钥或私钥）或“PEM”（PEM 公钥）。默认情况下，OpenSSH 以其自身格式写入新生成的私钥，但在导出公钥进行转换时，默认格式为“RFC4716”。在生成或更新受支持的私钥类型时将格式设置为“PEM”将导致密钥以旧版 PEM 私钥格式存储。

- `-N` `new_passphrase`  
    提供新口令短语。

- `-n` `principals`  
    签署密钥时，指定要包含在证书中的一个或多个主体（用户名或主机名）。可以指定多个主体，用逗号分隔。详情请参见“证书”一节。

- `-O` `option`  
    指定键/值选项。这些选项特定于请求 `ssh-keygen` 执行的操作。

    签署证书时，可以在此指定“证书”一节中列出的选项之一。

    执行 moduli 生成或筛选时，可以指定“MODULI 生成”一节中列出的选项之一。

    生成 FIDO 认证器支持的密钥时，可以指定“FIDO 认证器”一节中列出的选项。

    更改现有密钥的口令短语时，可以使用 `-p` 标志文档中列出的选项。

    使用 `-Y` 标志执行签名相关选项时，接受以下选项：

    - `hashalg`=`algorithm`  
        选择用于哈希待签名消息的哈希算法。有效算法为“sha256”和“sha512”。默认为“sha512”。

    - `print-pubkey`  
        签名验证后将完整公钥打印到标准输出。

    - `verify-time`=`timestamp`  
        指定验证签名时使用的时间，而不是当前时间。时间可以指定为 YYYYMMDD[Z] 或 YYYYMMDDHHMM[SS][Z] 格式的日期或时间。日期和时间将按当前系统时区解释，除非后缀为 Z 字符，此时将按 UTC 时区解释。

    使用 `-r` 标志从公钥生成 SSHFP DNS 记录时，接受以下选项：

    - `hashalg`=`algorithm`  
        选择使用 `-D` 标志打印 SSHFP 记录时使用的哈希算法。有效算法为“sha1”和“sha256”。默认同时打印两者。

    `-O` 选项可以多次指定。

- `-P` `passphrase`  
    提供（旧）口令短语。

- `-p`  
    请求更改私钥文件的口令短语，而不是创建新私钥。程序将提示输入包含私钥的文件、旧口令短语，并两次输入新口令短语。

    更新口令短语将导致加密密钥被重新加密，从而可以更改密码和/或 KDF 轮数（分别为 `-Z` 和 `-a` 选项）。

    此选项还可用于通过 `-O` 标志设置或清除 FIDO 相关选项。可以修改以下 FIDO 选项：

    - 
        ```
        touch-required
        no-touch-required
        ```
        添加或移除以下要求：使用此密钥进行的签名必须证明用户在场（例如用户触摸认证器）。

    - 
        ```
        verify-required
        no-verify-required
        ```
        添加或移除以下要求：使用此密钥进行的签名必须先验证用户身份，例如通过 PIN 或令牌上生物识别。

- `-Q`  
    测试密钥是否已在 KRL 中被吊销。如果还指定了 `-l` 选项，则打印 KRL 的内容。

- `-q`  
    使 `ssh-keygen` 静默。

- `-R` `hostname` | `[hostname]:port`  
    从 `known_hosts` 文件中删除属于指定 `hostname`（可选带端口号）的所有密钥。此选项可用于删除哈希主机（参见上面的 `-H` 选项）。

- `-r` `hostname`  
    为指定公钥文件打印名为 `hostname` 的 SSHFP 指纹资源记录。

- `-s` `ca_key`  
    使用指定的 CA 密钥认证（签署）公钥。详情请参见“证书”一节。

    生成 KRL 时，`-s` 指定 CA 公钥文件的路径，用于直接按密钥 ID 或序列号吊销证书。详情请参见“密钥吊销列表”一节。

- `-t` `ecdsa` | `ecdsa-sk` | `ed25519` | `ed25519-sk` | `mldsa44-ed25519` | `rsa`  
    指定要创建的密钥类型。可能的值是“ecdsa”、“ecdsa-sk”、“ed25519（默认）”、“ed25519-sk”、“mldsa44-ed25519”或“rsa”。

    此标志也可用于在使用 RSA CA 密钥签署证书时指定所需的签名类型。可用的 RSA 签名变体为“ssh-rsa”（SHA1 签名，不推荐）、“rsa-sha2-256”和“rsa-sha2-512”（RSA 密钥的默认值）。

- `-U`  
    与 `-s` 或 `-Y` `sign` 结合使用时，此选项表示 CA 密钥位于 `ssh-agent(1)` 中。详情请参见“证书”一节。

- `-u`  
    更新 KRL。与 `-k` 一起指定时，通过命令行列出的密钥将添加到现有 KRL 中，而不是创建新的 KRL。

- `-V` `validity_interval`  
    签署证书时指定有效期区间。有效期区间可以由单个时间组成，表示证书从当前时间开始有效并在该时间到期；也可以由冒号分隔的两个时间组成，表示明确的时间区间。

    开始时间可以指定为：

    - 字符串“always”，表示证书没有指定的开始时间。
    - 系统时区中的日期或时间，格式为 YYYYMMDD 或 YYYYMMDDHHMM[SS]。
    - UTC 时区中的日期或时间，格式为 YYYYMMDDZ 或 YYYYMMDDHHMM[SS]Z。
    - 相对于当前系统时间的相对时间，由减号后跟 `sshd_config(5)` 的 TIME FORMATS 一节中描述的格式的区间组成。
    - 自纪元（1970 年 1 月 1 日 00:00:00 UTC）以来的原始秒数，以“0x”开头的十六进制数表示。

    结束时间可以类似地指定：

    - 字符串“forever”，表示证书没有指定的结束时间。
    - 系统时区中的日期或时间，格式为 YYYYMMDD 或 YYYYMMDDHHMM[SS]。
    - UTC 时区中的日期或时间，格式为 YYYYMMDDZ 或 YYYYMMDDHHMM[SS]Z。
    - 相对于当前系统时间的相对时间，由加号后跟 `sshd_config(5)` 的 TIME FORMATS 一节中描述的格式的区间组成。
    - 自纪元（1970 年 1 月 1 日 00:00:00 UTC）以来的原始秒数，以“0x”开头的十六进制数表示。

    例如：

    - `+52w1d`  
        从当前时间到 52 周零一天后有效。

    - `-4w:+4w`  
        从四周前到四周后有效。

    - `20100101123000:20110101123000`  
        从 2010 年 1 月 1 日 12:30 PM 到 2011 年 1 月 1 日 12:30 PM 有效。

    - `20100101123000Z:20110101123000Z`  
        类似，但按 UTC 时区解释，而不是系统时区。

    - `-1d:20110101`  
        从昨天到 2011 年 1 月 1 日午夜有效。

    - `0x1:0x2000000000`  
        大约从 1970 年初到 2033 年 5 月有效。

    - `-1m:forever`  
        从一分钟前开始有效，永不过期。

- `-v`  
    详细模式。使 `ssh-keygen` 打印关于其进度的调试消息。这有助于调试 moduli 生成。多个 `-v` 选项会增加详细程度。最大值为 3。

- `-w` `provider`  
    指定创建 FIDO 认证器托管的密钥时将使用的库路径，覆盖使用内部 USB HID 支持的默认值。

- `-Y` `find-principals`  
    查找与签名公钥关联的主体，签名通过 `-s` 标志提供，授权签名者文件通过 `-f` 标志提供。允许签名者文件的格式在下面的“允许的签名者”一节中有文档说明。如果找到一个或多个匹配的主体，它们将在标准输出上返回。

- `-Y` `match-principals`  
    在使用 `-f` 标志指定的授权签名者文件中，查找与使用 `-I` 标志提供的主体名称匹配的主体。如果找到一个或多个匹配的主体，它们将在标准输出上返回。

- `-Y` `check-novalidate`  
    检查使用 `ssh-keygen` `-Y` `sign` 生成的签名是否具有有效结构。这不会验证签名是否来自授权的签名者。测试签名时，`ssh-keygen` 接受标准输入上的消息和通过 `-n` 指定的签名命名空间。还必须使用 `-s` 标志提供包含相应签名的文件。签名测试成功由 `ssh-keygen` 返回零退出状态表示。

- `-Y` `sign`  
    使用 SSH 密钥对文件或某些数据进行密码学签名。签名时，`ssh-keygen` 接受命令行上零个或多个要签名的文件——如果未指定文件，则 `ssh-keygen` 将对标准输入上呈现的数据进行签名。签名写入输入文件路径并附加“.sig”，或者如果待签名消息从标准输入读取，则写入标准输出。

    用于签名的密钥通过 `-f` 选项指定，可以引用私钥，也可以通过 `ssh-agent(1)` 获得私有部分的公钥。必须通过 `-n` 标志提供额外的签名命名空间，用于防止不同使用领域（例如文件签名与电子邮件签名）之间的签名混淆。命名空间是任意字符串，可以包括：“file”用于文件签名，“email”用于电子邮件签名。对于自定义用途，建议使用遵循 NAMESPACE@YOUR.DOMAIN 模式的名称来生成无歧义的命名空间。

- `-Y` `verify`  
    请求验证使用 `ssh-keygen` `-Y` `sign` 生成的签名，如上所述。验证签名时，`ssh-keygen` 接受标准输入上的消息和通过 `-n` 指定的签名命名空间。还必须使用 `-s` 标志提供包含相应签名的文件，使用 `-I` 提供签名者身份，并通过 `-f` 标志提供允许的签名者列表。允许签名者文件的格式在下面的“允许的签名者”一节中有文档说明。可以使用 `-r` 标志传递包含已吊销密钥的文件。吊销文件可以是 KRL 或每行一个公钥的列表。授权签名者验证成功由 `ssh-keygen` 返回零退出状态表示。

- `-y`  
    此选项将读取 OpenSSH 格式的私钥文件，并将 OpenSSH 公钥打印到标准输出。

- `-Z` `cipher`  
    指定写入 OpenSSH 格式私钥文件时用于加密的密码。可用密码列表可以使用“ssh -Q cipher”获得。默认为“aes256-ctr”。

- `-z` `serial_number`  
    指定要嵌入证书的序列号，以将此证书与来自同一 CA 的其他证书区分开。如果 `serial_number` 前缀为‘+’字符，则在单个命令行上签署每个证书时序列号将递增。默认序列号为零。

    生成 KRL 时，`-z` 标志用于指定 KRL 版本号。

## MODULI 生成

`ssh-keygen` 可用于为 Diffie-Hellman 组交换（DH-GEX）协议生成组。生成这些组是一个两步过程：首先，使用快速但内存密集的过程生成候选素数。然后测试这些候选素数的适用性（一个 CPU 密集型过程）。

素数的生成使用 `-M` `generate` 选项执行。所需的素数长度可以通过 `-O` `bits` 选项指定。例如：

```console
# ssh-keygen -M generate -O bits=2048 moduli-2048.candidates
```

默认情况下，素数搜索从所需长度范围内的随机点开始。可以使用 `-O` `start` 选项覆盖此设置，该选项指定不同的起始点（十六进制）。

生成一组候选后，必须筛选其适用性。可以使用 `-M` `screen` 选项执行。在此模式下，`ssh-keygen` 将从标准输入（或使用 `-f` 选项指定的文件）读取候选。例如：

```console
# ssh-keygen -M screen -f moduli-2048.candidates moduli-2048
```

默认情况下，每个候选将接受 100 次素性测试。可以使用 `-O` `prime-tests` 选项覆盖。DH 生成器值将针对所考虑的素数自动选择。如果需要特定的生成器，可以通过 `-O` `generator` 选项请求。有效的生成器值为 2、3 和 5。

筛选后的 DH 组可以安装到 `/etc/moduli` 中。重要的是此文件包含各种位长度的 moduli。

通过 `-O` 标志，有若干选项可用于 moduli 生成和筛选：

- `lines`=`number`  
    执行 DH 候选筛选时，在筛选指定行数后退出。

- `start-line`=`line-number`  
    执行 DH 候选筛选时，从指定行号开始筛选。

- `checkpoint`=`filename`  
    执行 DH 候选筛选时，将最后处理的行写入指定文件。如果作业重新启动，这将用于跳过输入文件中已处理的行。

- `start`=`hex-value`  
    为 DH-GEX 生成候选 moduli 时指定起始点（十六进制）。

- `generator`=`value`  
    为 DH-GEX 测试候选 moduli 时指定所需的生成器（十进制）。

## 证书

`ssh-keygen` 支持签署密钥以生成可用于用户或主机认证的证书。证书由公钥、一些身份信息、零个或多个主体（用户或主机）名称以及一组由认证机构（CA）密钥签名的选项组成。然后客户端或服务器可以只信任 CA 密钥并验证其在证书上的签名，而不是信任许多用户/主机密钥。请注意，OpenSSH 证书与 `ssl(8)` 中使用的 X.509 证书不同，并且格式简单得多。

`ssh-keygen` 支持两种类型的证书：用户和主机。用户证书向服务器认证用户，而主机证书向用户认证服务器主机。要生成用户证书：

```console
$ ssh-keygen -s /path/to/ca_key -I id -n user \
      /path/to/user_key.pub
```

生成的证书将放置在 `/path/to/user_key-cert.pub` 中。`-I` 的参数是密钥标识符，将用于日志中，并可用于吊销密钥。`-n` 的参数是证书代表的一个或多个（逗号分隔）主体，通常是用户名。主机证书需要 `-h` 选项：

```console
$ ssh-keygen -s /path/to/ca_key -I id -h -n foo.example.org \
      /path/to/host_key.pub
```

对于主机证书，使用 `-n` 参数指定的主体是主机名，可以包含通配符字符。

主机证书将输出到 `/path/to/host_key-cert.pub`。

可以通过使用 `-D` 提供令牌库，并通过将其公钥部分作为 `-s` 的参数提供来标识 CA 密钥，从而使用存储在 PKCS#11 令牌中的 CA 密钥进行签名：

```console
$ ssh-keygen -s ca_key.pub -D libpkcs11.so -I id -n user \
      user_key.pub
```

类似地，CA 密钥也可以托管在 `ssh-agent(1)` 中。这由 `-U` 标志指示，同样，CA 密钥必须通过其公钥部分标识。

```console
$ ssh-keygen -Us ca_key.pub -I id -n user user_key.pub
```

在所有情况下，`key_id` 是服务器在证书用于认证时记录的“密钥标识符”。

证书仅限于对一组主体（用户/主机）名称有效。要为指定的一组主体生成证书：

```console
$ ssh-keygen -s ca_key -I id -n user1,user2 user_key.pub
$ ssh-keygen -s ca_key -I id -h -n host.domain host_key.pub
```

可以通过证书选项指定对用户证书有效性和使用的额外限制。证书选项可以禁用 SSH 会话的功能，可以仅在从特定源地址呈现时有效，或者可以强制使用特定命令。

对用户证书有效的选项是：

- `clear`  
    清除所有启用的权限。这对于清除默认权限集很有用，以便可以单独添加权限。

- `critical`:`name`[=`contents`]

- `extension`:`name`[=`contents`]  
    包含任意证书关键选项或扩展。指定的 `name` 应包含域后缀，例如“name@example.com”。如果指定了 `contents`，则它作为扩展/选项的内容以字符串编码包含，否则创建无内容的扩展/选项（通常表示标志）。扩展可能会被不识别它们的客户端或服务器忽略，而未知的关键选项将导致证书被拒绝。

- `force-command`=`command`  
    当证书用于认证时，强制执行 `command`，而不是用户指定的任何 shell 或命令。

- `no-agent-forwarding`  
    禁用 `ssh-agent(1)` 转发（默认允许）。

- `no-port-forwarding`  
    禁用端口转发（默认允许）。

- `no-pty`  
    禁用 PTY 分配（默认允许）。

- `no-user-rc`  
    禁用 `sshd(8)` 执行 `~/.ssh/rc`（默认允许）。

- `no-x11-forwarding`  
    禁用 X11 转发（默认允许）。

- `permit-agent-forwarding`  
    允许 `ssh-agent(1)` 转发。

- `permit-port-forwarding`  
    允许端口转发。

- `permit-pty`  
    允许 PTY 分配。

- `permit-user-rc`  
    允许 `sshd(8)` 执行 `~/.ssh/rc`。

- `permit-X11-forwarding`  
    允许 X11 转发。

- `no-touch-required`  
    不要求使用此密钥进行的签名包含用户在场证明（例如用户触摸认证器）。此选项仅对 FIDO 认证器算法 `ecdsa-sk` 和 `ed25519-sk` 有意义。

- `source-address`=`address_list`  
    限制证书被视为有效的源地址。`address_list` 是 CIDR 格式的一个或多个地址/网络掩码对的逗号分隔列表。

- `verify-required`  
    要求使用此密钥进行的签名表明用户已首先验证，例如通过 PIN 或令牌上生物识别。此选项仅对 FIDO 认证器算法 `ecdsa-sk` 和 `ed25519-sk` 有意义。

目前，没有标准选项对主机密钥有效。

最后，证书可以定义有效期。`-V` 选项允许指定证书开始和结束时间。在此范围之外的时间呈现的证书将不被视为有效。默认情况下，证书从 Unix 纪元到遥远的未来有效。

要使证书用于用户或主机认证，CA 公钥必须被 `sshd(8)` 或 `ssh(1)` 信任。详情请参阅这些手册页。

## FIDO 认证器

`ssh-keygen` 能够生成 FIDO 认证器支持的密钥，之后只要在使用密钥时连接了硬件认证器，它们就可以像 OpenSSH 支持的任何其他密钥类型一样使用。FIDO 认证器通常要求用户通过触摸或轻触来明确授权操作。FIDO 密钥由两部分组成：存储在磁盘上私钥文件中的密钥句柄部分，以及每个 FIDO 认证器唯一的、无法从认证器硬件导出的每设备私钥。这些部分在认证时由硬件组合以派生用于签署认证挑战的真实密钥。支持的密钥类型为 `ecdsa-sk` 和 `ed25519-sk`。

对 FIDO 密钥有效的选项是：

- `application`  
    覆盖默认的 FIDO 应用程序/来源字符串“ssh:”。这在生成主机或域特定的驻留密钥时可能有用。指定的应用程序字符串必须以“ssh:”开头。

- `challenge`=`path`  
    指定在密钥生成期间将传递给 FIDO 认证器的挑战字符串路径。挑战字符串可以用作密钥注册的带外协议的一部分（默认使用随机挑战）。

- `device`  
    显式指定要使用的 `fido(4)` 设备，而不是让认证器中间件选择。

- `no-touch-required`  
    表示生成的私钥在进行签名时不应要求触摸事件（用户在场）。请注意，`sshd(8)` 默认将拒绝此类签名，除非通过 authorized_keys 选项覆盖。

- `resident`  
    表示密钥句柄应存储在 FIDO 认证器本身上。这使得在多台计算机上使用认证器更容易。FIDO2 认证器可能支持驻留密钥，通常要求在生成之前在认证器上设置 PIN。驻留密钥可以使用 `ssh-add(1)` 从认证器加载。将密钥的两部分都存储在 FIDO 认证器上会增加攻击者能够使用被盗认证器设备的可能性。

- `user`  
    要与驻留密钥关联的用户名，覆盖空的默认用户名。在为同一应用程序名称生成多个驻留密钥时，指定用户名可能有用。

- `verify-required`  
    表示此私钥应要求每次签名都进行用户验证。并非所有 FIDO 认证器都支持此选项。目前 PIN 认证是唯一支持的验证方法，但将来可能支持其他方法。

- `write-attestation`=`path`  
    可在密钥生成时用于记录 FIDO 认证器在密钥生成期间返回的证明数据。此信息可能敏感。默认情况下，此信息被丢弃。

## 密钥吊销列表

`ssh-keygen` 能够管理 OpenSSH 格式的密钥吊销列表（KRL）。这些二进制文件使用紧凑格式指定要吊销的密钥或证书，如果按序列号吊销，每个证书只需一位。

可以使用 `-k` 标志生成 KRL。此选项从命令行读取一个或多个文件并生成新的 KRL。文件可以包含 KRL 规范（见下文）或公钥（每行一个）。普通公钥通过在 KRL 中列出其哈希或内容来吊销，证书通过序列号或密钥 ID 吊销（如果序列号为零或不可用）。

使用 KRL 规范吊销密钥可以显式控制用于吊销密钥的记录类型，并且可以用于直接按序列号或密钥 ID 吊销证书，而无需手头有完整的原始证书。KRL 规范由包含以下指令之一的行组成，后跟冒号和一些指令特定信息。

- `serial`: `serial_number`[-`serial_number`]  
    吊销具有指定序列号的证书。序列号是 64 位值，不包括零，可以用十进制、十六进制或八进制表示。如果指定两个用连字符分隔的序列号，则吊销包括两者之间及其本身的序列号范围。必须在 `ssh-keygen` 命令行上使用 `-s` 选项指定 CA 密钥。

- `id`: `key_id`  
    吊销具有指定密钥 ID 字符串的证书。必须在 `ssh-keygen` 命令行上使用 `-s` 选项指定 CA 密钥。

- `key`: `public_key`  
    吊销指定的密钥。如果列出了证书，则作为普通公钥吊销。

- `sha1`: `public_key`  
    通过在 KRL 中包含其 SHA1 哈希来吊销指定的密钥。

- `sha256`: `public_key`  
    通过在 KRL 中包含其 SHA256 哈希来吊销指定的密钥。通过 SHA256 哈希吊销密钥的 KRL 在 7.9 之前的 OpenSSH 版本中不受支持。

- `hash`: `fingerprint`  
    使用指纹哈希吊销密钥，指纹哈希可从 `sshd(8)` 认证日志消息或 `ssh-keygen` `-l` 标志获得。此处仅支持 SHA256 指纹，生成的 KRL 在 7.9 之前的 OpenSSH 版本中不受支持。

除了 `-k` 之外，还可以使用 `-u` 标志更新 KRL。指定此选项时，通过命令行列出的密钥将合并到 KRL 中，添加到已有的密钥中。

给定一个 KRL，还可以测试它是否吊销了特定密钥（或多个密钥）。`-Q` 标志将查询现有 KRL，测试命令行上指定的每个密钥。命令行上指定的文件可以包含多个公钥，每行一个，所有这些都将被测试。如果命令行上列出的任何密钥已被吊销（或遇到错误），则 `ssh-keygen` 将以非零退出状态退出。仅当没有密钥被吊销时才会返回零退出状态。

## 允许的签名者

验证签名时，`ssh-keygen` 使用一个简单的身份和密钥列表来确定签名是否来自授权源。此“允许的签名者”文件使用仿照 `sshd(8)` 中描述的 AUTHORIZED_KEYS FILE FORMAT 的格式。文件的每一行包含以下空格分隔的字段：主体、选项、密钥类型、base64 编码的密钥。空行和以‘`#`’开头的行作为注释忽略。

主体字段是一个模式列表（参见 `ssh_config(5)` 中的 PATTERNS），由一个或多个逗号分隔的 USER@DOMAIN 身份模式组成，这些模式被接受用于签名。验证时，通过 `-I` 选项呈现的身份必须与主体模式匹配，相应的密钥才被视为可接受用于验证。

选项（如果存在）由逗号分隔的选项规范组成。除双引号内之外，不允许有空格。支持以下选项规范（请注意选项关键字不区分大小写）：

- `cert-authority`  
    表示此密钥被接受为证书颁发机构（CA），并且由此 CA 签署的证书可以被接受用于验证。证书必须使用 `ssh_config(5)` 中列出的默认 `CASignatureAlgorithms` 之一签署；特别是，使用旧版 RSA-SHA1“ssh-rsa”算法签署的证书不被接受。

- `namespaces`=namespace-list  
    指定此密钥接受的命名空间模式列表。如果存在此选项，则嵌入在签名对象中并在验证命令行上呈现的签名命名空间必须与指定列表匹配，密钥才被视为可接受。

- `valid-after`=timestamp  
    表示密钥在指定时间戳或之后有效，时间戳可以是 YYYYMMDD[Z] 或 YYYYMMDDHHMM[SS][Z] 格式的日期或时间。日期和时间将按当前系统时区解释，除非后缀为 Z 字符，此时将按 UTC 时区解释。

- `valid-before`=timestamp  
    表示密钥在指定时间戳或之前有效。

验证由证书制作的签名时，预期的主体名称必须同时匹配允许签名者文件中的主体模式和证书本身中嵌入的主体。

允许签名者文件示例：

```
# Comments allowed at start of line
user1@example.com,user2@example.com ssh-rsa AAAAX1...
# A certificate authority, trusted for all principals in a domain.
*@example.com cert-authority ssh-ed25519 AAAB4...
# A key that is accepted only for file signing.
user2@example.com namespaces="file" ssh-ed25519 AAA41...
```

## ENVIRONMENT

- `SSH_SK_PROVIDER`  
    指定加载任何 FIDO 认证器托管的密钥时将使用的库路径，覆盖使用内置 USB HID 支持的默认值。

## FILES

- 
    ```
    ~/.ssh/id_ecdsa
    ~/.ssh/id_ecdsa_sk
    ~/.ssh/id_ed25519
    ~/.ssh/id_ed25519_sk
    ~/.ssh/id_mldsa44_ed25519
    ~/.ssh/id_rsa
    ```
    包含用户的 ECDSA、认证器托管的 ECDSA、Ed25519、认证器托管的 Ed25519 或 RSA 认证身份。此文件除用户外不应可读。生成密钥时可以指定口令短语；该口令短语将用于使用 128 位 AES 加密此文件的私有部分。此文件不会由 `ssh-keygen` 自动访问，但作为私钥的默认文件提供。`ssh(1)` 将在进行登录尝试时读取此文件。

- 
    ```
    ~/.ssh/id_ecdsa.pub
    ~/.ssh/id_ecdsa_sk.pub
    ~/.ssh/id_ed25519.pub
    ~/.ssh/id_ed25519_sk.pub
    ~/.ssh/id_mldsa44_ed25519.pub
    ~/.ssh/id_rsa.pub
    ```
    包含用于认证的 ECDSA、认证器托管的 ECDSA、Ed25519、认证器托管的 Ed25519 或 RSA 公钥。此文件的内容应添加到用户希望使用公钥认证登录的所有机器上的 `~/.ssh/authorized_keys` 中。无需对此文件内容保密。

- `/etc/moduli`  
    包含用于 DH-GEX 的 Diffie-Hellman 组。文件格式在 `moduli(5)` 中有描述。

## SEE ALSO

`ssh(1)`、`ssh-add(1)`、`ssh-agent(1)`、`moduli(5)`、`sshd(8)`

*The Secure Shell (SSH) Public Key File Format*，[RFC 4716](https://www.rfc-editor.org/rfc/rfc4716.html)，2006。

## AUTHORS

OpenSSH 源自 Tatu Ylonen 的原始免费 ssh 1.2.12 发行版。Aaron Campbell、Bob Beck、Markus Friedl、Niels Provos、Theo de Raadt 和 Dug Song 修复了许多错误，重新添加了更新的功能并创建了 OpenSSH。Markus Friedl 贡献了对 SSH 协议版本 1.5 和 2.0 的支持。