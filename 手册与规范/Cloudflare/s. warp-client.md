# warp-client

## 使用

> 使用时，关闭 steamcommunity 302 的 CDN 重定向

### 添加排除项

```sh
# 添加 CIDR 排除项
warp-cli.exe tunnel ip add-range 排除CIDR
# 添加 IP 排除项
warp-cli.exe tunnel ip add 排除IP

# 重置到默认
warp-cli.exe tunnel ip reset
```

> 注意：添加时每隔几百条1-2秒错误，需持续重试

## WARP 模式

https://developers.cloudflare.com/warp-client/warp-modes/

```sh
# 断开当前连接
warp-cli disconnect

# 切换到选定模式
warp-cli mode 模式

# 特定模式或存在配置项

# 重新连接
warp-cli connect

# 查看状态
warp-cli status

# 查看出口 IP #
# 全局
curl https://cloudflare.com/cdn-cgi/trace

# SOCKS5
curl --proxy socks5://127.0.0.1:40000 https://cloudflare.com/cdn-cgi/trace
```

### DNS only - 仅 DNS

```sh
# 切换到 dns 模式
warp-cli mode doh
warp-cli mode dot
```

旧称 `1.1.1.1`。

在 DNS only 模式下，WARP 仅通过 Cloudflare 的 `1.1.1.1` 解析器路由 DNS 查询，不通过隧道传输设备流量。DNS 查询始终加密：`DNS only (HTTPS)` 使用 `DNS-over-HTTPS`（`DoH`），`DNS only (TLS)` 使用 `DNS-over-TLS`（`DoT`）。

有关 DNS 加密的更多信息，见“1.1.1.1 解析器”。

### Traffic and DNS - 流量与 DNS

```sh
# 切换到 warp 模式
warp-cli mode warp
```

旧称 `1.1.1.1 with WARP`。
> 当本地无 DNS 配置时使用，由隧道解析 DNS

WARP 应用使用 [MASQUE ↗︎](https://blog.cloudflare.com/zero-trust-warp-with-a-masque/) 加密流量，并将流量从设备直接发送到 Cloudflare 全球网络。这可确保设备与互联网之间的互联网流量安全且私密，同时防止第三方访问流量。通过 MASQUE 连接隧道传输的所有流量[^1]均使用 [后量子密码学 ↗︎](https://blog.cloudflare.com/post-quantum-warp/) 加密，以防范[先收集、后解密攻击 ↗︎](https://www.nist.gov/cybersecurity/what-post-quantum-cryptography)。

此模式有三种形式：

- Traffic and DNS (UDP)  
    所有设备流量通过 WARP 路由，DNS 查询在隧道内使用 `UDP`。

- Traffic and DNS (TLS)  
    所有设备流量通过 WARP 路由，DNS 查询通过 `DNS-over-TLS`（`DoT`）加密。

- Traffic and DNS (HTTPS)  
    所有设备流量通过 WARP 路由，DNS 查询通过 `DNS-over-HTTPS`（`DoH`）加密。

如果访问的站点已是 Cloudflare 客户，内容会立即发送到设备。否则，Cloudflare 利用其全球数据中心网络规划到该站点的最短路径。更多信息见我们的博客文章 [推出 WARP：修复移动互联网性能与安全 ↗︎](https://blog.cloudflare.com/1111-warp-better-vpn/)。

## Traffic only - 仅流量

```sh
# 切换到 tunnel_only 模式
warp-cli mode tunnel_only
```

在 Traffic only 模式下，所有设备流量通过 WARP 路由，但 DNS 解析仍由设备操作系统管理。
> 当本地已配置 DNS 解析时使用

### Local proxy

```sh
# 切换到 proxy 模式
warp-cli mode proxy

# 设置端口
warp-cli proxy port 40000
```

> 仅 `HTTPS` 或 `SOCKS5`，其中 `QUIC` 协议不被隧道

目前，此模式仅适用于桌面客户端。将 WARP 配置为本地代理后，只有配置为使用代理（`HTTPS` 或 `SOCKS5`）的应用程序，其流量才会通过 WARP 发送。这样可选择要加密的流量——例如 Web 浏览器或特定应用程序。其他所有流量不加密，并通过常规互联网连接发送。

由于此功能将 WARP 限制为仅用于配置为使用本地代理的应用程序，默认情况下其他所有互联网流量都不加密，因此我们已将其隐藏在 **Advanced** 菜单中。要启用它：

1. 转到 **Preferences** > **Advanced**，并选择 **Configure Proxy**。
2. 在打开的窗口中，勾选复选框并配置要监听的端口。

这将在 **WARP Settings** 菜单中启用 **Local proxy** 选项。

如果为 TLS 解密启用“FIPS 合规性”，则必须在用户浏览器中“禁用 `QUIC`”。否则，`HTTP/3` 流量将绕过 WARP 客户端的检查。
