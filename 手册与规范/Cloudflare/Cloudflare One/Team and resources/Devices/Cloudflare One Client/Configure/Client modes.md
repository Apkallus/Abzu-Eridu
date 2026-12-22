https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/modes/

# 客户端模式

Last updated Dec 7, 2026

可以部署 Cloudflare One Client（原 WARP）的不同模式，以控制发送到 Cloudflare Gateway 的流量类型。客户端模式决定了设备上可用的 Zero Trust 功能。

## 流量与 DNS 模式（默认）

Cloudflare One Client 路由所有端口和协议的设备流量，并将 DNS 解析转发到"客户端 DNS 解析器"。

当需要完整的安全覆盖时使用此模式，包括 DNS 过滤、HTTP 检查、网络防火墙策略和设备合规性检查。

| DNS 过滤 | 网络过滤 | HTTP 过滤 | 启用的功能 |
|---|---|---|---|
| 是 | 是 | 是 | DNS 策略、网络策略、HTTP 策略、浏览器隔离、基于身份的策略、设备合规性检查、防病毒扫描和数据丢失防护 |

## 仅 DNS 模式

Cloudflare One Client 将 DNS 解析转发到 Cloudflare 账户解析器，但不路由设备流量。网络和 HTTP 流量由设备上的默认机制处理。

当仅需对公司设备的出站流量应用 DNS 过滤时使用此模式。

| DNS 过滤 | 网络过滤 | HTTP 过滤 | 启用的功能 |
|---|---|---|---|
| 是 | 否 | 否 | DNS 策略 |

## 仅流量模式

Cloudflare One Client 路由所有端口和协议的设备流量。DNS 解析仍由设备操作系统管理。

当需要代理网络和 HTTP 流量但保留现有 DNS 过滤软件时使用此模式。

| DNS 过滤 | 网络过滤 | HTTP 过滤 | 启用的功能 |
|---|---|---|---|
| 否 | 是 | 是 | 网络策略、HTTP 策略、浏览器隔离、基于身份的策略、设备合规性检查、防病毒扫描和数据丢失防护 |

> [!NOTE]
>
> 仅流量模式会禁用所有依赖 Cloudflare One Client 进行 DNS 解析的功能，包括"基于域名的分流隧道"和"本地域名回退"。
>
> 仅在 Windows、Linux 和 macOS 上可用。
>
> 仅流量模式存在一个关于"IPv6 地址 DNS 服务器"的已知限制。

## 本地代理模式

Cloudflare One Client 仅转发显式定向的本地 HTTP 流量。

当需要过滤定向到特定应用程序的流量时使用此模式。

| DNS 过滤 | 网络过滤 | HTTP 过滤 | 启用的功能 |
|---|---|---|---|
| 否 | 否 | 是 | 通过本地代理发送的流量的 HTTP 策略、浏览器隔离、基于身份的策略、防病毒扫描和数据丢失防护 |

### 设置本地代理模式

创建 Cloudflare One 账户时，会以流量与 DNS 模式创建一个默认的"设备配置文件"。要设置本地代理模式，需要编辑默认设备配置文件或创建新的设备配置文件，并将客户端模式设置为本地代理模式。

默认配置文件用于所有未分配到特定配置文件的设备。如果要将本地代理模式应用到特定设备组，需要创建新的设备配置文件并将其分配给这些设备。

设置本地代理模式：

1. 在 [Cloudflare 控制面板](https://dash.cloudflare.com/)中，转到 **Zero Trust** > **Team & Resources** > **Device profiles**。
2. 决定是编辑默认配置文件还是创建新的设备配置文件。
3. 选择要配置的设备配置文件 > **Edit**（如果只看到 **View**，则缺少修改配置文件所需的权限）。
4. 确保 **Device tunnel protocol** 设置为 `MASQUE`。
5. 在 **Service mode** 下，选择 **Local proxy mode**。
6. 选择 **Save profile**。

> MDM 部署
> 
> 如果通过 MDM 部署 Cloudflare One Client，配置文件将覆盖所有设备配置文件设置，包括客户端模式。有关更多信息，请参阅 `service_mode` 参数。

对于使用本地代理模式的设备，Cloudflare One Client 在地址 `127.0.0.1`（`localhost`）的配置端口上监听。Cloudflare 使用 `40000` 作为本地代理模式下 Cloudflare One Client 的默认端口，但可以将其修改为任何可用端口。必须显式配置各个应用程序或系统代理设置以使用此代理。

配置完成后，这些应用程序的进出流量将通过 Cloudflare One Client 安全隧道。

要进行更复杂的路由决策（例如将流量直接路由到互联网或其他代理），可以使用"PAC 文件"。

### 限制

- 本地代理模式仅支持支持 SOCKS5/HTTP 代理通信的应用程序/操作系统。

- 需要基于 HTTP/3 的 MASQUE"设备隧道协议"。不支持 WireGuard，当 MASQUE 回退到 `TCP 443` 上的 HTTP/2 时，本地代理模式无法工作。设备必须能够通过 UDP 访问"MASQUE 入口 IP"。

- 仅在 Windows、Linux 和 macOS 上可用。

- 本地代理模式的请求超时限制为 10 秒。如果请求超过 10 秒限制，Cloudflare 将断开连接。

## 仅合规性模式

Cloudflare One Client 收集设备健康状态和合规性数据，可在安全策略中引用。在此模式下，客户端不路由流量也不转发 DNS 查询。

当仅需对账户中的区域执行"Cloudflare One Client 设备合规性检查"时使用此模式。要设置仅合规性模式，请参阅"专用页面"。

| DNS 过滤 | 网络过滤 | HTTP 过滤 | 启用的功能 |
|---|---|---|---|
| 否 | 否 | 否 | "Access 策略"中的设备合规性规则 |

## 模式对比

每种客户端模式提供不同的 Zero Trust 功能。

| 客户端模式 | 适用场景 | DNS 过滤 | 网络过滤 | HTTP 过滤 | 服务模式（显示在 `warp-cli settings` 中） |
|---|---|---|---|---|---|
| 流量与 DNS 模式（默认） | 具备所有过滤功能的完整安全 | ✅ | ✅ | ✅ | `WarpWithDnsOverHttps` |
| 仅 DNS 模式 | 不路由设备流量的 DNS 过滤 | ✅ | ❌ | ❌ | `DnsOverHttps` |
| 仅流量模式 | 使用现有 DNS 基础设施的流量路由 | ❌ | ✅ | ✅ | `TunnelOnly` |
| 本地代理模式 | 过滤到特定应用程序的流量 | ❌ | ❌ | ✅ | `WarpProxy on port 40000` |
| 仅合规性模式 | 不路由流量的设备合规性检查 | ❌ | ❌ | ❌ | `PostureOnly` |

## 相关资源

"连接状态" — 了解 Cloudflare One Client 在连接过程中显示的状态消息，以及客户端建立到 Cloudflare 的安全隧道时的各个阶段。