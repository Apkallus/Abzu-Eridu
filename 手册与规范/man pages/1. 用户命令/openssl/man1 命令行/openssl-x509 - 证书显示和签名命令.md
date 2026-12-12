https://docs.openssl.org/master/man1/openssl-x509/

# openssl-x509

## 名称

`openssl-x509` - 证书显示和签名命令

## 概要

```sh
openssl x509 [-help] [-in filename|uri] [-passin arg] [-new] [-x509toreq] [-req] [-copy_extensions arg] [-inform DER|PEM] [-vfyopt nm:v] [-key filename|uri] [-keyform DER|PEM|P12] [-signkey filename|uri] [-out filename] [-outform DER|PEM] [-nocert] [-noout] [-dateopt] [-text] [-certopt option] [-fingerprint] [-alias] [-serial] [-startdate] [-enddate] [-dates] [-subject] [-issuer] [-nameopt option] [-email] [-hash] [-subject_hash] [-subject_hash_old] [-issuer_hash] [-issuer_hash_old] [-ext extensions] [-ocspid] [-ocsp_uri] [-purpose] [-pubkey] [-modulus] [-multi] [-checkend num] [-checkhost host] [-checkemail host] [-checkip ipaddr] [-set_serial n] [-next_serial] [-not_before date] [-not_after date] [-days arg] [-preserve_dates] [-set_issuer arg] [-set_subject arg] [-subj arg] [-force_pubkey filename] [-clrext] [-extfile filename] [-extensions section] [-sigopt nm:v] [-badsig] [-digest] [-CA filename|uri] [-CAform DER|PEM|P12] [-CAkey filename|uri] [-CAkeyform DER|PEM|P12] [-CAserial filename] [-CAcreateserial] [-trustout] [-setalias arg] [-clrtrust] [-addtrust arg] [-clrreject] [-addreject arg] [-rand files] [-writerand file] [-provider name] [-provider-path path] [-provparam [name:]key=value] [-propquery propq]
```

## 描述

此命令是一个多用途的证书处理命令。它可用于打印证书信息、将证书转换为各种形式、编辑证书信任设置、从头生成证书或从证书请求生成证书，然后对其进行自签名或像"微型 CA"一样签名。

生成的证书带有 X.509 版本 3。除非另有说明，密钥标识符扩展按 `x509v3_config(5)` 所述包含在内。

由于选项数量众多，它们将分为多个部分。

## 选项

### 输入、输出和通用选项

- `-help`  
    打印用法消息。

- `-in filename|uri`  
    指定要从中读取证书的输入，或在使用 `-req` 标志时读取证书请求的输入文件。两种情况下都默认为标准输入。

    此选项不能与 `-new` 标志组合。

- `-passin arg`  
    密钥和证书文件的口令来源。有关 `arg` 格式的更多信息，参见 [openssl-passphrase-options(1)](https://docs.openssl.org/master/man1/openssl-passphrase-options/)。

- `-new`  
    从头生成证书，不使用输入证书或证书请求。因此排除 `-in` 和 `-req` 选项。相反，需要给出 `-set_subject` 选项。要包含的公钥可通过 `-force_pubkey` 选项给出，默认为 `-key`（或 `-signkey`）选项给出的密钥，这隐含自签名。

- `-x509toreq`  
    输出 PKCS#10 证书请求（而非证书）。必须使用 `-key`（或 `-signkey`）选项提供用于自签名的私钥；相应的公钥放入 subjectPKInfo 字段。

    默认情况下，证书输入中包含的 X.509 扩展不会被复制。要添加的 X.509 扩展可使用 `-extfile` 选项指定。

- `-req`  
    默认情况下预期输入为证书。使用此选项时，预期输入为 PKCS#10 证书请求，且必须正确自签名。

    默认情况下，请求中包含的 X.509 扩展不会被复制。要添加的 X.509 扩展可使用 `-extfile` 选项指定。

- `-copy_extensions arg`  
    确定使用 `-x509toreq` 选项从证书转换为请求，或使用 `-req` 选项从请求转换为证书时如何处理 X.509 扩展。如果 `arg` 为 `none` 或此选项不存在，则忽略扩展。如果 `arg` 为 `copy` 或 `copyall`，则复制所有扩展，但生成证书请求时不会接管主题标识符和授权密钥标识符扩展。

    `-ext` 选项可用于进一步限制要复制的扩展。

- `-inform DER|PEM`  
    要使用的输入文件格式；默认首先尝试 PEM。详情参见 [openssl-format-options(1)](https://docs.openssl.org/master/man1/openssl-format-options/)。

- `-vfyopt nm:v`  
    在验证操作期间向签名算法传递选项。这些选项的名称和值取决于算法。

- `-key filename|uri`  
    此选项提供用于签署新证书或证书请求的私钥。除非给出 `-force_pubkey`，相应的公钥会放入新证书或证书请求中，从而产生自签名。

    此选项不能与 `-CA` 选项一起使用。

    它将颁发者名称设置为主题名称（即使其自颁发）。除非提供 `-preserve_dates` 选项，它将有效期开始日期设置为当前时间，结束日期设置为由 `-days` 选项确定的值。开始日期和结束日期也可通过 `-not_before` 和 `-not_after` 选项显式提供。

- `-signkey filename|uri`  
    此选项是 `-key` 的别名。

- `-keyform DER|PEM|P12`  
    密钥输入格式；默认未指定。详情参见 [openssl-format-options(1)](https://docs.openssl.org/master/man1/openssl-format-options/)。

- `-out filename`  
    指定要写入的输出文件名，默认为标准输出。

- `-outform DER|PEM`  
    输出格式；默认为 `PEM`。详情参见 [openssl-format-options(1)](https://docs.openssl.org/master/man1/openssl-format-options/)。

- `-nocert`  
    不输出证书（除非下文选项要求打印）。

- `-noout`  
    此选项阻止输出，除非下文选项要求打印。

### 证书打印选项

注意：`-alias` 和 `-purpose` 选项也是打印选项，但在“信任设置”部分描述。

- `-dateopt`  
    指定日期输出格式。值为：`rfc_822` 和 `iso_8601`。默认为 `rfc_822`。

    注意，尽管名称如此，`rfc_822` 格式并不符合 RFC 822 或其后续 RFC 2822 和 RFC 5322。它以 "Mmm DD HH:MM:SS YYYY GMT" 格式输出日期（例如 "Jul 31 22:20:50 2017 GMT"）。月份出现在日期之前，与所有三个 RFC 不同，后者将日期放在前面。4 位年份不同于 RFC 822（使用 2 位年份），时区名 "GMT" 按 RFC 2822 和 RFC 5322 已过时（要求如 "+0000" 的数字偏移）。

- `-text`  
    以文本形式打印证书。打印完整详情，包括公钥、签名算法、颁发者和主题名称、序列号、存在的任何扩展以及任何信任设置。

- `-certopt option`  
    自定义与 `-text` 一起使用的打印格式。`option` 参数可以是单个选项或用逗号分隔的多个选项。`-certopt` 开关也可多次使用以设置多个选项。更多信息参见“文本打印标志”部分。

- `-fingerprint`  
    计算并打印整个证书的 DER 编码版本的摘要（参见摘要选项）。这通常称为"指纹"。由于消息摘要的特性，证书的指纹对该证书是唯一的，具有相同指纹的两个证书可视为相同。

- `-alias`  
    打印证书的"别名"（昵称，如果有）。

- `-serial`  
    打印证书序列号。

- `-startdate`  
    打印证书的开始日期，即 notBefore 日期。

- `-enddate`  
    打印证书的到期日期，即 notAfter 日期。

- `-dates`  
    打印证书的开始和到期日期。

- `-subject`  
    打印主题名称。

- `-issuer`  
    打印颁发者名称。

- `-nameopt option`  
    指定如何显示主题或颁发者名称。详情参见 [openssl-namedisplay-options(1)](https://docs.openssl.org/master/man1/openssl-namedisplay-options/)。

- `-email`  
    打印电子邮件地址（如果有）。

- `-hash`  
    出于向后兼容原因，是 `-subject_hash` 的同义词。

- `-subject_hash`  
    打印证书主题名称的"哈希"。这在 OpenSSL 中用于形成索引，使目录中的证书可按主题名称查找。

- `-subject_hash_old`  
    使用 OpenSSL 1.0.0 之前使用的较旧算法打印证书主题名称的"哈希"。

- `-issuer_hash`  
    打印证书颁发者名称的"哈希"。

- `-issuer_hash_old`  
    使用 OpenSSL 1.0.0 之前使用的较旧算法打印证书颁发者名称的"哈希"。

- `-ext extensions`  
    以文本形式打印证书扩展。也可用于限制要复制的扩展。扩展用逗号分隔字符串指定，例如 "subjectAltName, subjectKeyIdentifier"。扩展名称参见 `x509v3_config(5)` 手册页。

- `-ocspid`  
    打印主题名称和公钥的 OCSP 哈希值。

- `-ocsp_uri`  
    打印 OCSP 响应者地址（如果有）。

- `-purpose`  
    此选项对证书扩展执行测试并输出结果。更完整的描述参见 [openssl-verification-options(1) 中的“证书扩展”](https://docs.openssl.org/master/man1/openssl-verification-options/)。

- `-pubkey`  
    以 PEM 格式打印证书的 SubjectPublicKeyInfo 块。

- `-modulus`  
    此选项打印证书中包含的公钥模数值。

- `-multi`  
    此选项打印关于输入中包含的所有证书的选定信息。

### 证书检查选项

- `-checkend arg`  
    不带 `-multi` 时，检查证书是否在接下来的 `arg` 秒内到期，如果到期则以非零退出，否则以零退出。

    带 `-multi` 时，检查输入中是否有任何证书将在接下来的 `arg` 秒内到期，如果有任何将到期则以非零退出，如果都没有则以零退出。

    仅在接下来的 `arg` 秒后才生效的证书报告为未到期。如果无法解析证书的有效期，则报告错误且退出状态为非零。

- `-checkhost host`  
    检查证书是否匹配指定的主机。

- `-checkemail email`  
    检查证书是否匹配指定的电子邮件地址。

- `-checkip ipaddr`  
    检查证书是否匹配指定的 IP 地址。

    证书检查通过 X.509 证书验证完成，遇到错误时将失败。因此，当组合 `-checkhost`、`-checkemail` 和 `-checkip` 标志时，验证将在所有检查通过时指示成功，否则指示失败。失败情况下，将打印仅第一个遇到的、停止证书验证的失败检查的诊断消息。如果需要对单个检查使用特定诊断消息，则应单独尝试它们。

### 证书输出选项

- `-set_serial n`  
    指定要使用的序列号。此选项可与 `-key`、`-signkey` 或 `-CA` 选项一起使用。如果与 `-CA` 选项一起使用，则不使用序列号文件（由 `-CAserial` 选项指定）。

    序列号可以是十进制或十六进制（如果以 `0x` 开头）。

- `-next_serial`  
    将序列号设置为证书中的数字加一。

- `-not_before date`  
    这允许显式设置开始日期。日期格式为 YYMMDDHHMMSSZ（与 ASN1 UTCTime 结构相同）或 YYYYMMDDHHMMSSZ（与 ASN1 GeneralizedTime 结构相同）。两种格式中，秒 SS 和时区 Z 都必须存在。或者，也可以使用 "today"。

    不能与 `-preserve_dates` 选项一起使用。

- `-not_after date`  
    这允许显式设置到期日期。日期格式为 YYMMDDHHMMSSZ（与 ASN1 UTCTime 结构相同）或 YYYYMMDDHHMMSSZ（与 ASN1 GeneralizedTime 结构相同）。两种格式中，秒 SS 和时区 Z 都必须存在。或者，也可以使用 "today"。

    不能与 `-preserve_dates` 选项一起使用。这会覆盖 `-days` 选项。

- `-days arg`  
    指定从今天起新生成证书到期前的天数。默认值为 30。

    不能与 `-preserve_dates` 选项一起使用。如果设置了 `-not_after` 选项，显式到期日期优先。

- `-preserve_dates`  
    签署证书时，保留任何输入证书的 "notBefore" 和 "notAfter" 日期，而不是将它们调整为当前时间和持续时间。不能与 `-days`、`-not_before` 和 `-not_after` 选项一起使用。

- `-set_issuer arg`  
    创建证书时，将其颁发者名称设置为给定值。

    有关 `arg` 必须如何格式化，参见 `-set_subject`。

- `-set_subject arg`  
    创建证书时，将其主题名称设置为给定值。当证书为自签名时，颁发者名称设置为相同值，除非给出 `-set_issuer` 选项。

    `arg` 必须格式化为 `/type0=value0/type1=value1/type2=...`。特殊字符可用 `\`（反斜杠）转义，保留空白。允许空值，但相应类型不会包含在证书中。给出单个 `/` 将导致空的 RDN 序列（NULL-DN）。多值 RDN 可通过在指定集合成员的 AttributeValueAssertions（AVA）之间放置 `+` 字符而不是 `/` 来形成。示例：

    `/DC=org/DC=OpenSSL/DC=users/UID=123456+CN=John Doe`

    此选项可与 `-new` 和 `-force_pubkey` 选项一起使用，以在不提供输入证书或证书请求的情况下创建新证书。

- `-subj arg`  
    此选项是 `-set_subject` 的别名。

- `-force_pubkey filename`  
    创建新证书或证书请求时，将其公钥设置为给定的密钥，而不是输入中包含的密钥或通过 `-key`（或 `-signkey`）选项给出的密钥。如果输入不包含公钥但包含私钥，则使用其公共部分。

    此选项可与 `-new` 和 `-set_subject` 一起使用，直接生成包含任何所需公钥的证书。

    此选项对于创建非自签名的自颁发证书也很有用，例如当密钥不能用于签名时，如 DH。

- `-clrext`  
    默认情况下，将证书转换为新证书时，保留所有证书扩展。

    转换证书或证书请求时，`-clrext` 选项阻止从源接管任何扩展。无论如何，生成证书请求时，主题标识符和授权密钥标识符扩展都不会包含在内。

- `-extfile filename`  
    包含要添加的证书和请求 X.509 扩展的配置文件。

    同时给出 `-extfile filename` 和 `-extensions section` 选项时，要添加的扩展取自 `filename` 文件中名为 `section` 的部分。此文件必须存在、可读，且所有列出的扩展必须有效。

    仅给出 `-extfile filename` 选项时，要使用的部分名称取自文件未命名部分（也称为其 `default` 部分，参见 `config(5)`）中名为 `extensions` 的变量的值。如果未找到 `extensions` 设置，则改用文件的 `default`（未命名）部分本身作为要添加的扩展列表。如前所述，文件必须可读，且所有扩展必须有效。

    在 OpenSSL 4.0 之前，`-extensions` 选项要求同时指定 `-extfile` 选项。自 OpenSSL 4.0 起，如下所述改用默认配置文件。

    仅给出 `-extensions section` 选项时，使用默认配置文件（来自 `OPENSSL_CONF` 环境变量或内置默认值）中名为 `section` 的部分作为要添加的扩展列表。如前所述，文件必须可读，且所有扩展必须有效。

    如果两个选项都未给出，则尝试打开默认配置文件（如上详述）。如果文件不存在或无法打开，则不添加扩展。如果文件的未命名部分（`default`，参见 `config(5)`）未列出 `extensions` 变量，则不添加扩展。否则，将 `extensions` 变量指定的部分作为要添加的扩展列表。其中列出的扩展必须全部有效。

- `-extensions section`  
    extfile 中要从中添加 X.509 扩展的部分。详情参见上面的 `-extfile` 描述。

    扩展部分格式的详情参见 `x509v3_config(5)` 手册页。

- `-sigopt nm:v`  
    在签名操作期间向签名算法传递选项。此选项可多次给出。使用此选项提供的名称和值取决于算法。

- `-badsig`  
    在写入前损坏签名；这对测试很有用。

- `-digest`  
    要使用的摘要。这影响任何使用消息摘要的签名或打印选项，例如 `-fingerprint`、`-key` 和 `-CA` 选项。可使用 `openssl-dgst(1)` 命令支持的任何摘要。如果未指定，则 `-fingerprint` 使用 SHA1，或使用签名算法的默认摘要（通常为 SHA256）。

### 微型 CA 选项

- `-CA filename|uri`  
    指定要用于签名的"CA"证书。存在时，其行为如下"微型 CA"：将"CA"证书的主题名称作为颁发者名称放入新证书，然后使用如下详述的"CA"密钥签名。

    此选项不能与 `-key`（或 `-signkey`）一起使用。此选项通常与引用 CSR 的 `-req` 选项组合使用。没有 `-req` 选项时，输入必须是现有证书，除非给出 `-new` 选项，它从头生成证书。

- `-CAform DER|PEM|P12,`  
    CA 证书的格式；默认未指定。详情参见 [openssl-format-options(1)](https://docs.openssl.org/master/man1/openssl-format-options/)。

- `-CAkey filename|uri`  
    设置用于签署证书的 CA 私钥。私钥必须与 `-CA` 给出的证书的公钥匹配。如果未提供此选项，则密钥必须存在于 `-CA` 输入中。

- `-CAkeyform DER|PEM|P12`  
    CA 密钥的格式；默认未指定。详情参见 [openssl-format-options(1)](https://docs.openssl.org/master/man1/openssl-format-options/)。

- `-CAserial filename`  
    设置要使用的 CA 序列号文件。

    使用此选项和 `-CA` 选项创建证书时，证书序列号存储在给定文件中。此文件由一行组成，包含上次使用的序列号的偶数个十六进制数字。读取此数字后，递增并使用，然后更新文件。

    默认文件名由 CA 证书文件基名加上 `.srl` 组成。例如，如果 CA 证书文件名为 `mycacert.pem`，则它期望找到名为 `mycacert.srl` 的序列号文件。

    如果指定了 `-CA` 选项，且既未给出 `<-CAserial>` 也未给出 `<-CAcreateserial>`，且默认序列号文件不存在，则生成随机数；这是推荐做法。

- `-CAcreateserial`  
    使用此选项和 `-CA` 选项时，如果 CA 序列号文件不存在则创建它。生成随机数，用于证书，并保存到如上确定的序列号文件中。

### 信任设置

**受信任证书**是普通证书，附加了若干额外信息，例如证书的允许和禁止用途，以及可能的"别名"（昵称）。

通常，验证证书时至少有一个证书必须是"受信任的"。默认情况下，受信任证书必须存储在本地且必须是根 CA：以此 CA 结尾的任何证书链随后可用于任何目的。

信任设置目前仅用于根 CA。它们允许更精细地控制根 CA 可用于的目的。例如，CA 可信任用于 SSL 客户端，但不用于 SSL 服务器。

有关信任设置含义的更多信息，参见 [openssl-verification-options(1)](https://docs.openssl.org/master/man1/openssl-verification-options/)。

未来版本的 OpenSSL 将识别任何证书上的信任设置：不仅仅是根 CA。

- `-trustout`  
    将任何证书 PEM 输出标记为 `<trusted>` 证书而非普通证书。可输入普通或受信任证书，但默认输出普通证书，任何信任设置都被丢弃。使用 `-trustout` 选项时输出受信任证书。如果修改了任何信任设置，会自动输出受信任证书。

- `-setalias arg`  
    设置证书的"别名"。这将允许使用昵称引用证书，例如 "Steve's Certificate"。

- `-clrtrust`  
    清除证书的所有允许或信任用途。

- `-addtrust arg`  
    添加受信任证书用途。此处可使用任何对象名称，但目前仅定义了 `clientAuth`、`serverAuth`、`emailProtection` 和 `anyExtendedKeyUsage`。自 OpenSSL 1.1.0 起，最后一个在拒绝时阻止所有目的，在信任时启用所有目的。其他 OpenSSL 应用程序可能定义额外用途。

- `-clrreject`  
    清除证书的所有禁止或拒绝用途。

- `-addreject arg`  
    添加禁止的信任锚用途。它接受与 `-addtrust` 选项相同的值。

### 通用选项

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

### 文本打印标志

除了自定义名称打印格式外，当存在 `text` 选项时，还可使用 `certopt` 选项自定义实际打印的字段。默认行为是打印所有字段。

- `compatible`  
    使用旧格式。这等价于完全不指定打印选项。

- `no_header`  
    不打印头部信息：即 "Certificate" 和 "Data" 行。

- `no_version`  
    不打印版本号。

- `no_serial`  
    不打印序列号。

- `no_signame`  
    不打印使用的签名算法。

- `no_validity`  
    不打印有效期，即 `notBefore` 和 `notAfter` 字段。

- `no_subject`  
    不打印主题名称。

- `no_issuer`  
    不打印颁发者名称。

- `no_pubkey`  
    不打印公钥。

- `no_sigdump`  
    不给出证书签名的十六进制转储。

- `no_aux`  
    不打印证书信任信息。

- `no_extensions`  
    不打印任何 X509V3 扩展。

- `ext_default`  
    保留默认扩展行为：尝试打印不支持的证书扩展。

- `ext_error`  
    为不支持的证书扩展打印错误消息。

- `ext_parse`  
    对不支持的扩展进行 ASN1 解析。

- `ext_dump`  
    对不支持的扩展进行十六进制转储。

- `ca_default`  
    `openssl-ca(1)` 使用的值，等价于 `no_issuer`、`no_pubkey`、`no_header` 和 `no_version`。

## 示例

注意：在这些示例中，`\` 表示示例应全部在一行上。

打印证书内容：

```sh
openssl x509 -in cert.pem -noout -text
```

打印证书的 "Subject Alternative Name" 扩展：

```sh
openssl x509 -in cert.pem -noout -ext subjectAltName
```

打印证书的更多扩展：

```sh
openssl x509 -in cert.pem -noout -ext subjectAltName,nsCertType
```

打印证书序列号：

```sh
openssl x509 -in cert.pem -noout -serial
```

打印证书主题名称：

```sh
openssl x509 -in cert.pem -noout -subject
```

以 RFC2253 形式打印证书主题名称：

```sh
openssl x509 -in cert.pem -noout -subject -nameopt RFC2253
```

在支持 UTF8 的终端上以单行形式打印证书主题名称：

```sh
openssl x509 -in cert.pem -noout -subject -nameopt oneline,-esc_msb
```

打印证书 SHA1 指纹：

```sh
openssl x509 -sha1 -in cert.pem -noout -fingerprint
```

将证书从 PEM 转换为 DER 格式：

```sh
openssl x509 -in cert.pem -inform PEM -out cert.der -outform DER
```

将证书转换为证书请求：

```sh
openssl x509 -x509toreq -in cert.pem -out req.pem -key key.pem
```

使用 CA 扩展将证书请求转换为自签名证书：

```sh
openssl x509 -req -in careq.pem -extfile openssl.cnf -extensions v3_ca \
       -key key.pem -out cacert.pem
```

使用上述 CA 证书签署证书请求并添加用户证书扩展：

```sh
openssl x509 -req -in req.pem -extfile openssl.cnf -extensions v3_usr \
       -CA cacert.pem -CAkey key.pem -CAcreateserial
```

将证书设置为信任用于 SSL 客户端，并将其别名更改为 "Steve's Class 1 CA"：

```sh
openssl x509 -in cert.pem -addtrust clientAuth \
       -setalias "Steve's Class 1 CA" -out trust.pem
```

检查链中是否有任何证书将在接下来 30 天内到期（如果没有到期则返回零，如果有到期则返回非零）：

```sh
openssl x509 -in chain.pem -multi -checkend $[3600*24*30] \
       && echo 'perform renewal' || echo 'renewal unnecessary'
```

## 备注

与名称选项一起使用的 UTF8 格式转换假定 T61Strings 使用 ISO8859-1 字符集。这是错误的，但 Netscape 和 MSIE 这样做，许多证书也这样做。因此，尽管这不正确，但更可能正确打印大多数证书。

`-email` 选项搜索主题名称和主题备用名称扩展。只打印唯一的电子邮件地址：不会多次打印同一地址。

## 缺陷

通过指定错误的私钥、使用不合适的 X.509 扩展或在某些情况下使用不一致的选项，可能产生无效证书或请求：应检查这些。

应有选项显式设置开始和结束日期之类的内容，而不是从当前时间的偏移量。

## 参见

[openssl(1)](https://docs.openssl.org/master/man1/openssl/), [openssl-req(1)](https://docs.openssl.org/master/man1/openssl-req/), [openssl-ca(1)](https://docs.openssl.org/master/man1/openssl-ca/), [openssl-genrsa(1)](https://docs.openssl.org/master/man1/openssl-genrsa/), [openssl-gendsa(1)](https://docs.openssl.org/master/man1/openssl-gendsa/), [openssl-verify(1)](https://docs.openssl.org/master/man1/openssl-verify/), [config(5)](https://docs.openssl.org/master/man5/config/), [x509v3_config(5)](https://docs.openssl.org/master/man5/x509v3_config/)

## 历史

OpenSSL 1.0.0 之前 `-subject_hash` 和 `-issuer_hash` 选项中使用的哈希算法基于已弃用的 MD5 算法和可分辨名称的编码。在 OpenSSL 1.0.0 及更高版本中，它基于使用 SHA1 的 DN 规范版本。这意味着使用旧形式的任何目录必须使用 [openssl-rehash(1)](https://docs.openssl.org/master/man1/openssl-rehash/) 或类似工具重建其链接。

`-signkey` 选项在 OpenSSL 3.0 中已重命名为 `-key`，保留旧名称作为别名。

`-C` 选项在 OpenSSL 3.0 中移除。

自 OpenSSL 3.2 起，生成的证书带有 X.509 版本 3，默认包含密钥标识符扩展。

`-engine` 选项在 OpenSSL 4.0 中移除。

OpenSSL 4.0 添加了通过默认配置文件指定要添加的扩展的支持。详情参见上面的 `-extfile`。

自 OpenSSL 4.0 起，`x509` 工具不再具有专门的内置逻辑来添加 SKID 或 AKID 扩展，它们像任何其他扩展一样通过配置文件和命令行选项处理。

## 版权

Copyright 2000-2026 The OpenSSL Project Authors. 保留所有权利。

根据 Apache License 2.0（“许可证”）授权。除非遵守许可证，否则不得使用此文件。可在源分发中的 LICENSE 文件或 <https://www.openssl.org/source/license.html> 获取许可证副本。