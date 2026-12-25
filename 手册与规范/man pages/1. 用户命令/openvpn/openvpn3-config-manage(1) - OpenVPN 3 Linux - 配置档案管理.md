https://manpages.debian.org/unstable/openvpn3-client/openvpn3-config-manage.1.en.html

# openvpn3-config-manage - OpenVPN 3 Linux - 配置档案管理

# 概要

```sh
openvpn3 config-manage -o DBUS-PATH | --path DBUS-PATH | --config CONFIG-NAME [OPTIONS]
openvpn3 config-manage -h | --help
```

# 描述

管理已导入配置档案的设置。这允许覆盖原始配置档案的部分内容。注意这不会反映在 `openvpn3 config-dump` 的输出中。使用 `openvpn3 config-manage --show` 查看现有覆盖。

# 选项

- `-h`, `--help`  
    将用法和帮助详情输出到终端

- `-o DBUS-PATH`, `--path DBUS-PATH`  
    D-Bus 配置路径，指向要删除的配置。可在 `openvpn3 configs-list` 中找到。

- `--config-path DBUS-PATH`  
    `--path` 的别名。

- `-c CONFIG-NAME`, `--config CONFIG-NAME`  
    可代替 `--path` 使用，此时改为给出配置档案名称。可通过 `openvpn3 configs-list` 查找可用的配置名称。

- `-r NEW-CONFIG-NAME`, `--rename NEW-CONFIG-NAME`  
    重命名配置档案

- `--tag TAG-VALUE`  
    向配置档案添加标签值

- `--remove-tag TAG-VALUE`  
    从配置档案移除标签值

- `-s`, `--show`  
    显示当前档案设置

- `--exists`  
    检查配置档案是否存在。需要 `--config` 或 `--path`。若找到配置档案则以 `0` 退出，否则以 `1` 退出。

- `--quiet`  
    修改配置档案时不显示信息性信息。

- `--dco BOOL`  
    启用基于内核的数据通道卸载。这会将隧道网络流量移至内核内处理。这会改善网络流量处理，并将隧道网络流量的加密、解密和数据包认证移至内核内处理，而不是通过用户空间中的 OpenVPN 客户端进程传递。

    仅当 `openvpn3-linux` 在构建时启用此支持，此选项才可用。还要求 `ovpn-dco-v2` 内核模块可用。

- `--server-override HOST`  
    覆盖要连接的远程服务器主机名/IP 地址。

- `--port-override PORT`  
    覆盖要连接的远程服务器端口。有效值：`1` 到 `65535`。

- `--proto-override PROTO`  
    覆盖连接协议。有效值为 `tcp` 和 `udp`。

- `--ipv6 ARG`  
    设置客户端的 IPv6 连接策略。有效值为 `yes`、`no` 和 `default`。

- `--persist-tun BOOL`  
    覆盖配置档案中的 `--persist-tun` 参数。若设为 true，`tun` 适配器将在重新连接期间保持存在。若为 false，`tun` 适配器将在重新连接前拆除。有效值：`true`、`false`。

- `--log-level LEVEL`  
    覆盖默认日志级别。若配置文件不包含 `--verb` 选项，默认日志级别为 `3`。此覆盖将优先于任何其他日志详细程度设置。有效值在 `1` 到 `6` 之间。

- `--dns-fallback-google BOOL`  
    若设为 true，DNS 解析器设置将包含 Google DNS 服务器。有效值：`true`、`false`。

- `--dns-scope SCOPE`  
    定义 DNS 查询范围。目前仅当在 “openvpn3-service-netcfg(8)” 中启用 “systemd-resolved(8)” 解析器支持时受支持。支持的值有：

    - `global`（默认）  
        VPN 服务提供的 DNS 服务器将用于所有类型的 DNS 查询。

    - `tunnel`  
        VPN 服务提供的 DNS 服务器将仅用于 VPN 服务推送的 DNS 域的查询。

    > [!NOTE]
    >
    > 如果各自接口配置为执行全局 DNS 查询，VPN 服务推送的 DNS 域可由 “systemd-resolved(8)” 服务的 DNS 服务器查询。但其他未列出的 DNS 域不会发送到此 VPN 服务提供商的 DNS 服务器。

- `--dns-setup-disabled BOOL`  
    若设为 true，将不在系统上配置 DNS 设置。有效值：`true`、`false`。

- `--dns-sync-lookup BOOL`  
    若设为 true，DNS 查找将同步进行。有效值：`true`、`false`。

- `--enterprise-profile PROFILE_NAME`  
    如果服务器请求，则启用设备态势检查。档案名称需匹配 `@DEVPOSTURE_PROFILEDIR@` 目录中的设备态势档案。`PROFILE_NAME` 不带任何文件扩展名。为使设备态势检查成功，档案必须匹配服务器端期望的协议。此信息需由 VPN 服务器管理员提供。

- `--auth-fail-retry BOOL`  
    若设为 true，认证失败时客户端将尝试重新连接而不是断开连接。有效值：`true`、`false`。

- `--allow-compression ARG`  
    这控制客户端是否允许客户端与服务器之间的流量压缩。有效参数值：

    - `no`  
        完全不压缩

    - `asym`  
        仅允许服务器发送压缩数据

    - `yes`  
        客户端和服务器均可使用压缩

- `--enable-legacy-algorithms BOOL`  
    默认情况下，OpenVPN 3 Linux 仅期望与能够在数据通道上执行 AEAD 密码的服务器合作，例如 `AES-GCM` 或 `ChaCha20-Poly1305`（若 TLS 库支持）。要连接到无法在数据通道上执行 AEAD 密码的旧版服务器，启用旧版密码算法可能有帮助。

- `--tls-version-min ARG`  
    设置控制通道的最低 TLS 版本。要使其生效，所使用的 SSL/TLS 库需要在服务器和客户端均支持此限制。有效参数值：

    - `tls_1_0`  
        强制最低 TLSv1.0

    - `tls_1_1`  
        强制最低 TLSv1.1

    - `tls_1_2`  
        强制最低 TLSv1.2

    - `tls_1_3`  
        强制最低 TLSv1.3。目前仅 OpenSSL 1.1.1 支持。

- `--tls-cert-profile ARG`  
    设置可接受的证书和密钥参数。有效参数值：

    - `legacy`  
        允许最小 1024 位 RSA 密钥，证书使用 SHA1 签名。

    - `preferred`  
        允许最小 2048 位 RSA 密钥，证书使用 SHA256 或更高签名。（默认）

    - `suiteb`  
        遵循 NSA Suite-B 规范。

- `--proxy-host PROXY-SERVER`  
    用于建立 VPN 连接的 HTTP 代理。

- `--proxy-port PROXY-PORT`  
    HTTP 代理可用的端口。

- `--proxy-username PROXY-USER`  
    用于 HTTP 代理连接的用户名

- `--proxy-password PROXY-PASSWORD`  
    用于 HTTP 代理连接的密码

- `--proxy-auth-cleartext BOOL`  
    允许 HTTP 代理认证以明文进行。有效值：`true`、`false`。

- `--automatic-restart MODE`  
    指示会话管理器在 OpenVPN 3 客户端进程意外消失时如何处理会话。`MODE` 参数可为 `on-failure` 以启用此功能，或为 `no` 以禁用它。默认值为 `no`。

- `--unset-override OVERRIDE`  
    从配置档案中移除一个覆盖设置。`OVERRIDE` 值是此处列出的设置参数，但不带前导 `--`。例如，若设置了 `--tls-cert-profile suiteb`，可用 `--unset-override tls-cert-profile` 取消设置。

# 另请参阅

“openvpn3(1)” “openvpn3-config-acl(1)” “openvpn3-config-import(1)” “openvpn3-configs-list(1)” “openvpn3-config-remove(1)”

源文件：`openvpn3-config-manage.1.en.gz`（来自 [openvpn3-client 27.2+dfsg-2](http://snapshot.debian.org/package/openvpn3-client/27.2+dfsg-2/)）

源文件最后更新：2026-12-14T11:28:01Z

转换为 HTML：2026-12-19T02:57:10Z