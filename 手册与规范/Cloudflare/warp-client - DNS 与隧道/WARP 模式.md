https://developers.cloudflare.com/warp-client/warp-modes/

# WARP 模式

最后更新于 2026 年 10 月 12 日

WARP 客户端具有多种模式，以更好地满足不同连接需求。

## DNS only

旧称 `1.1.1.1`。

在 DNS only 模式下，WARP 仅通过 Cloudflare 的 `1.1.1.1` 解析器路由 DNS 查询，不通过隧道传输设备流量。DNS 查询始终加密：`DNS only (HTTPS)` 使用 `DNS-over-HTTPS`（`DoH`），`DNS only (TLS)` 使用 `DNS-over-TLS`（`DoT`）。

有关 DNS 加密的更多信息，见“1.1.1.1 解析器”。

## Traffic and DNS

旧称 `1.1.1.1 with WARP`。

WARP 应用使用 [MASQUE ↗︎](https://blog.cloudflare.com/zero-trust-warp-with-a-masque/) 加密流量，并将流量从设备直接发送到 Cloudflare 全球网络。这可确保设备与互联网之间的互联网流量安全且私密，同时防止第三方访问流量。通过 MASQUE 连接隧道传输的所有流量[^1]均使用 [后量子密码学 ↗︎](https://blog.cloudflare.com/post-quantum-warp/) 加密，以防范[先收集、后解密攻击 ↗︎](https://www.nist.gov/cybersecurity/what-post-quantum-cryptography)。

此模式有三种形式：

- Traffic and DNS (UDP)  
    所有设备流量通过 WARP 路由，DNS 查询在隧道内使用 `UDP`。

- Traffic and DNS (TLS)  
    所有设备流量通过 WARP 路由，DNS 查询通过 `DNS-over-TLS`（`DoT`）加密。

- Traffic and DNS (HTTPS)  
    所有设备流量通过 WARP 路由，DNS 查询通过 `DNS-over-HTTPS`（`DoH`）加密。

如果访问的站点已是 Cloudflare 客户，内容会立即发送到设备。否则，Cloudflare 利用其全球数据中心网络规划到该站点的最短路径。更多信息见我们的博客文章 [推出 WARP：修复移动互联网性能与安全 ↗︎](https://blog.cloudflare.com/1111-warp-better-vpn/)。

> [!CAUTION]  
> WARP 不提供匿名性，也不设计用于防止通信服务器识别用户。WARP 也不允许假装从其他国家/地区访问互联网。

## Traffic only

在 Traffic only 模式下，所有设备流量通过 WARP 路由，但 DNS 解析仍由设备操作系统管理。

## Local proxy

目前，此模式仅适用于桌面客户端。将 WARP 配置为本地代理后，只有配置为使用代理（`HTTPS` 或 `SOCKS5`）的应用程序，其流量才会通过 WARP 发送。这样可选择要加密的流量——例如 Web 浏览器或特定应用程序。其他所有流量不加密，并通过常规互联网连接发送。

由于此功能将 WARP 限制为仅用于配置为使用本地代理的应用程序，默认情况下其他所有互联网流量都不加密，因此我们已将其隐藏在 **Advanced** 菜单中。要启用它：

1. 转到 **Preferences** > **Advanced**，并选择 **Configure Proxy**。
2. 在打开的窗口中，勾选复选框并配置要监听的端口。

这将在 **WARP Settings** 菜单中启用 **Local proxy** 选项。

如果为 TLS 解密启用“FIPS 合规性”，则必须在用户浏览器中“禁用 `QUIC`”。否则，`HTTP/3` 流量将绕过 WARP 客户端的检查。

## WARP+ Unlimited

WARP 可利用全球众多 Cloudflare 数据中心提供更私密、更稳健的连接，而 WARP+ Unlimited 订阅者可访问更大的网络。可连接的城市更多，意味着更可能靠近 Cloudflare 数据中心，从而降低延迟并提高浏览速度。

WARP+ Unlimited 是付费月度订阅，可通过 Apple App Store 或 Google Play Store 购买。

要订阅 WARP+ Unlimited：

1. 在 iOS 或 Android 设备上，启动 **1.1.1.1: Faster Internet** 应用。
2. 选择 **Settings** > **Upgrade to WARP+**。将出现显示订阅价格的对话框。

3. 要确认订阅，选择 **Subscribe to WARP+ Unlimited**。所有付款由 Apple/Google 应用商店处理，与 Apple/Google 账户关联的付款信息将为此订阅扣费。

WARP+ Unlimited 现已在此设备上激活。许可证密钥最多可在五台设备上使用。