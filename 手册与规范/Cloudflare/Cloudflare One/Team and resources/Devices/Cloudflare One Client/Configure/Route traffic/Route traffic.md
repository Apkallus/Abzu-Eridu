https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/route-traffic/

# 路由流量

在设备上部署 Cloudflare One Client（原 WARP）时，Cloudflare 默认处理所有 DNS 查询和网络流量。但在某些情况下，可能需要从 Cloudflare One Client 中排除特定的 DNS 查询或网络流量。例如，可能需要使用私有 DNS 解析器而不是 Cloudflare 的“公共 DNS 解析器”来解析内部主机名。

Cloudflare 建议企业用户配置“Gateway 解析器策略”以使用自定义解析器解析流量。Cloudflare One Client 将私有 DNS 查询发送到 Gateway，然后 Gateway 根据匹配的策略将查询发送到自定义解析器。

此外，可以配置以下三个选项以从 Cloudflare One Client 中排除流量：

- “本地域名回退”  
    将特定域名的 DNS 请求发送到 Cloudflare Gateway 以外的解析器。当拥有在公共互联网上无法解析的私有主机名（例如内部企业域名）时使用此选项。

    > [!CAUTION]
    >
    > Gateway 不会对在“本地域名回退”中输入的域名的 DNS 查询进行加密、监控或应用 DNS 策略。

- “拆分隧道”排除模式  
    从 WARP 隧道中排除特定的 IP 地址或域名。排除的流量绕过 Cloudflare One Client 并由本地计算机处理。当希望大部分流量通过 Gateway，但需要排除某些路由以实现应用程序兼容性或与“第三方 VPN”并行运行时，使用此模式。

- “拆分隧道”包含模式  
    仅将到特定 IP 地址或域名的流量通过 WARP 隧道路由。所有其他流量绕过 Cloudflare One Client。当仅希望 Gateway 处理特定流量（例如到“Cloudflare Tunnel”后方资源的流量）时，使用此模式。

    > [!CAUTION]
    >
    > Gateway 不会对通过“拆分隧道”配置从 Cloudflare One Client 中排除的流量进行加密、管理或监控。

## Cloudflare One Client 处理 DNS 请求的方式

将 Cloudflare One Client 与 `cloudflared` 隧道或第三方 VPN 结合使用时，Cloudflare 会评估每个请求并根据以下流量流程进行路由：

*svg 流程图*

## 提及的术语

- 入口（流量如何进入 Cloudflare）
    - 入口：了解有关“入口”的更多信息。
    - “Cloudflare Tunnel”
    - “Cloudflare Mesh”
    - “Cloudflare WAN”

- 路由功能（如何处理查询）
    - “本地域名回退”
    - “拆分隧道”
    - “Gateway 解析器策略”

- 解析器（在哪里解析查询）
    - “内部 DNS”
    - “1.1.1.1”

## 添加 DNS 后缀

要将 DNS 后缀搜索列表部署到“设备配置文件”上的所有设备，请在 Cloudflare One Client 设置中配置“DNS 搜索后缀”。

对于较旧的客户端版本，可以使用以下说明在设备级别手动配置 DNS 后缀。

### macOS

在 macOS 上手动配置 DNS 后缀：

1. 打开 **System Settings**（或在较旧的 macOS 版本中打开 **System Preferences**）。
2. 转到 **Network** 并选择活动连接（Wi-Fi 或 Ethernet）。
3. 选择 **Details**（或 **Advanced**）。
4. 转到 **DNS** 选项卡。
5. 在 **Search Domains** 下，选择 `+` 按钮并添加 DNS 后缀。
6. 选择 **OK**，然后选择 **Apply**。

### Windows

在 Windows 上手动配置 DNS 后缀：

1. 打开 Windows 搜索栏，输入 `View network connections`，然后选择 **Open**。
2. 右键单击要修改的网络适配器（Wi-Fi 或 Ethernet），然后选择 **Properties**（需要管理员权限）。
3. 双击 **Internet Protocol Version 4 (TCP/IPv4)**。
4. 在 **Internet Protocol (TCP/IP) Properties** 窗口中，选择 **Advanced**。
5. 转到 **DNS** 选项卡。
6. 选择 **Append these DNS suffixes (in order)**。
7. 选择 **Add**，输入 DNS 后缀，然后选择 **Add**。
8. 在所有窗口中选择 **OK** 以应用更改。