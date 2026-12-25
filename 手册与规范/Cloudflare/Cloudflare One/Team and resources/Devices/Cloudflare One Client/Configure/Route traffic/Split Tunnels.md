https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/route-traffic/split-tunnels/

# Split Tunnels

最后更新：2026年10月12日

Split Tunnels 可配置为将 IP 地址或域排除或包含在通过“Cloudflare One Client”（前身为 WARP）的流量之外。此功能通常用于在 Exclude 模式下将 Cloudflare One Client 与 VPN 一起运行，或在 Include 模式下提供对特定私有网络的访问。

> [!CAUTION]
>
> Split Tunnels 仅影响 IP 流量的流向。除非将域添加到“Local Domain Fallback”配置，否则 DNS 请求仍由 Gateway 解析并受 DNS 策略约束。

由于 Split Tunnels 控制 Gateway 在网络层面的可见性，建议在向最终用户推出更新之前测试所有更改。

## 更改 Split Tunnels 模式

**Dashboard**

1. 在 [Cloudflare dashboard](https://dash.cloudflare.com/) 中，前往 **Zero Trust** > **Team & Resources** > **Devices** > **Device profiles** > **General profiles**。
2. 找到要修改的“设备配置文件”并选择 **Configure**。
3. 向下滚动到 **Split Tunnels**。
4. （可选）要查看现有 Split Tunnel 配置，选择 **Manage**。将看到 Cloudflare Zero Trust 根据所选模式排除或包含的 IP 和域列表。建议复制 Split Tunnel 条目，因为切换模式后它们将恢复为默认值。
5. 在 **Split Tunnels** 下，选择模式：
   - **Exclude IPs and domains** — （默认）除指定的 IP 和域外，所有流量都将发送到 Cloudflare Gateway。
   - **Include IPs and Domains** — 仅目标为指定 IP 或域的流量将发送到 Cloudflare Gateway。所有其他流量将绕过 Gateway，不再受网络或 HTTP 策略过滤。为使用某些功能，需要手动添加“Zero Trust 域”。

**Terraform (v5)**

1. 将以下权限添加到你的 [`cloudflare_api_token`](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/api_token)：
   - `Zero Trust Write`

2. 选择要修改的 [`cloudflare_zero_trust_device_default_profile`](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/zero_trust_device_default_profile) 或 [`cloudflare_zero_trust_device_custom_profile`](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/zero_trust_device_custom_profile)，或“创建设备配置文件”。

3. 在设备配置文件中，配置 `exclude` 或 `include` 参数。不能在给定设备配置文件中同时设置 `exclude` 和 `include`。

   a. 要在 **Exclude** 模式下管理 Split Tunnel 路由，使用 `exclude` 参数：

   ```tf
   resource "cloudflare_zero_trust_device_custom_profile" "exclude_example" {
   	account_id            = var.cloudflare_account_id
   	name                  = "Custom profile in Split Tunnels Exclude mode"
   	enabled               = true
   	precedence            = 101
   	service_mode_v2       = {mode = "warp"}
   	match 								=  "identity.email == \"test@cloudflare.com\""

   	exclude = [{
   			address = "10.0.0.0/8"
   			description = "Example route to exclude from WARP tunnel"
   	}]
   }
   ```

   在此示例中，除目标为 `10.0.0.0/8` 的流量外，所有流量都将发送到 Cloudflare Gateway。要排除 Cloudflare 推荐的默认 IP 和域，请参阅“添加路由”。

   b. 要在 **Include** 模式下管理 Split Tunnel 路由，使用 `include` 参数：

   ```tf
   resource "cloudflare_zero_trust_device_custom_profile" "include_example" {
   	account_id            = var.cloudflare_account_id
   	name                  = "Custom profile in Split Tunnels Include mode"
   	enabled               = true
   	precedence            = 101
   	service_mode_v2       = {mode = "warp"}
   	match 								=  "identity.email == \"test@cloudflare.com\""

   	include = [{
   			address = "10.0.0.0/8"
   			description = "Example route to include in WARP tunnel"
   	}]
   }
   ```

   在此示例中，仅目标为 `10.0.0.0/8` 的流量将发送到 Cloudflare Gateway。

此设备配置文件的所有客户端现在将切换到新模式及其默认路由配置。接下来，从 Split Tunnel 配置中“添加”或“移除”路由。

## 添加路由

**Dashboard**

1. 在 [Cloudflare dashboard](https://dash.cloudflare.com/) 中，前往 **Zero Trust** > **Team & Resources** > **Devices** > **Device profiles** > **General profiles**。
2. 找到要修改的“设备配置文件”并选择 **Configure**。
3. 在 **Split Tunnels** 下，检查“Split Tunnels 模式”设置为 **Exclude** 还是 **Include**。
4. 选择 **Manage**。
5. 可根据 IP 地址或域排除或包含路由。建议尽可能添加 IP 地址而不是域。要了解添加域的后果，请参阅“基于域的 Split Tunnels”。

   **Add an IP**

   要将 IP 地址添加到 Split Tunnels：

   1. 选择 *IP Address*。
   2. 输入要排除或包含的 IP 地址或 `CIDR`。
   3. 选择 **Save destination**。

   现在，到此 IP 地址的流量已从 WARP 隧道中排除或包含。

   > [!NOTE]
   >
   > 若要从较大的 IP 范围中排除特定 IP 范围，可使用以下计算器：
   >
   > - 基础 CIDR：`172.16.0.0/12`
   > - 减去的 CIDR：`172.31.0.0/16`
   > - 选择 **Calculate**
   > - 结果：`172.16.0.0/13`、`172.24.0.0/14`、`172.28.0.0/15`、`172.30.0.0/16`

   **Add a domain**

   要将域添加到 Split Tunnels：

   1. 选择 *Domain*。
   2. 输入要排除或包含的“有效域”。
   3. 选择 **Save destination**。
   4. （可选）若域没有公共 DNS 记录，创建“Local Domain Fallback”条目以允许私有 DNS 服务器处理域解析。

   当用户访问该域时，域将根据 Local Domain Fallback 配置（由 Gateway 或私有 DNS 服务器）解析。Split Tunnels 随后将动态包含或排除 DNS 查找中返回的 IP 地址。

**Terraform (v5)**

1. 将以下权限添加到你的 [`cloudflare_api_token`](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/api_token)：
   - `Zero Trust Write`

2. 选择要修改的 [`cloudflare_zero_trust_device_default_profile`](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/zero_trust_device_default_profile) 或 [`cloudflare_zero_trust_device_custom_profile`](https://registry.terraform.io/providers/cloudflare/cloudflare/latest/docs/resources/zero_trust_device_custom_profile)，或“创建设备配置文件”。

3. （可选）创建可在多个设备配置文件之间复用的 Split Tunnel 路由列表。例如，可在与设备配置文件相同的模块中声明局部值：

   **split-tunnels.local.tf**

   ```tf
   locals {
   	global_exclude_list = [
   		# Cloudflare 推荐的默认 Split Tunnel 条目
   		{
   			address     = "ff05::/16"
   		},
   		{
   			address     = "ff04::/16"
   		},
   		{
   			address     = "ff03::/16"
   		},
   		{
   			address     = "ff02::/16"
   		},
   		{
   			address     = "ff01::/16"
   		},
   		{
   			address     = "fe80::/10"
   			description = "IPv6 Link Local"
   		},
   		{
   			address     = "fd00::/8"
   		},
   		{
   			address     = "255.255.255.255/32"
   			description = "DHCP Broadcast"
   		},
   		{
   			address     = "240.0.0.0/4"
   		},
   		{
   			address     = "224.0.0.0/24"
   		},
   		{
   			address     = "192.168.0.0/16"
   		},
   		{
   			address     = "192.0.0.0/24"
   		},
   		{
   			address     = "172.16.0.0/12"
   		},
   		{
   			address     = "169.254.0.0/16"
   			description = "DHCP Unspecified"
   		},
   		{
   			address     = "100.64.0.0/10"
   		},
   		{
   			address     = "10.0.0.0/8"
   		}
   	]
   }
   ```

4. 在设备配置文件中，根据 IP 地址或域排除或包含路由：

   **device-profiles.tf**

   ```tf
   resource "cloudflare_zero_trust_device_custom_profile" "example" {
   	account_id            = var.cloudflare_account_id
   	name                  = "Example custom profile with split tunnels"
   	enabled               = true
   	precedence            = 101
   	service_mode_v2       = {mode = "warp"}
   	match                 =  "identity.email == \"test@cloudflare.com\""

   	exclude = concat(
   		# 全局条目
   		local.global_exclude_list,

   		# 配置文件特定条目
   		[
   			{
   				address = "192.0.2.0/24"
   				description = "Example IP to exclude from WARP"
   			},
   			{
   				host = "example.com"
   				description = "Example domain to exclude from WARP"
   			}
   		]
   	)
   }
   ```

   建议尽可能添加 IP 地址而不是域。要了解添加域的后果，请参阅“基于域的 Split Tunnels”。

新更新的设置可能需要最多 10 分钟才能传播到设备。

建议保持 Split Tunnels 列表简短，因为客户端解析每个条目都需要时间。特别是，域比 IP 地址处理更慢，因为它们需要即时 IP 查找以及路由表/本地防火墙更改。较短的列表也更容易理解和调试配置。有关设备配置文件限制的信息，请参阅“账户限制”。

### 何时使用 Split Tunnels

当需要完全绕过 Gateway 访问某个站点，或允许流量通过 Cloudflare One Client 创建的防火墙时，请使用 Split Tunnels。常见场景包括：

- 连接到需要最终用户设备实际 IP 地址的第三方应用（例如“Microsoft 365”）。
- 优化语音和视频。
- 连接到“第三方 VPN”端点。

### 何时不使用 Split Tunnels

如果希望在 Gateway 日志中看到流量，请不要从 Split Tunnels 中排除站点。特别是，不建议使用 Split Tunnels 来：

- 解决特定网站的连接问题。有关配置指导，请参阅“故障排查指南”。
- 解决特定网站的性能问题。由于 Cloudflare 在 95% 的互联网连接人口 50 毫秒范围内运营，通过我们发送流量通常更快。如果遇到性能相关问题，最好先检查 Gateway 策略或联系支持。

## Split Tunnels Include 模式的路由

许多 Cloudflare Zero Trust 服务依赖流量通过 Cloudflare One Client，例如“设备态势检查”和“设备客户端会话持续时间”。若在 Include 模式下使用 Split Tunnels，需要手动添加 Cloudflare Zero Trust 域和 IP，以便这些功能正常工作。

### Cloudflare Zero Trust 域

若在 Include 模式下使用 Split Tunnels，必须包含以下域：

- 用于向 Cloudflare Zero Trust 认证的 IdP
- `<your-team-name>.cloudflareaccess.com`
- 受 Access 或 Gateway 策略保护的应用
- 若使用“浏览器隔离”，则为 `edge.browser.run`

### Cloudflare Zero Trust IP 地址

#### 阻止页面

若在 Include 模式下使用 Split Tunnels，并启用了带“阻止页面”的“DNS 策略”，则必须包含被阻止域将解析到的 IP。除非使用“专用或 BYOIP 解析器 IP”，否则阻止页面将解析到：

- `162.159.36.12`
- `162.159.46.12`

#### 团队域

在“仅流量模式”下，不能将域添加到 Split Tunnels。若在 Include 模式下使用 Split Tunnels，则必须包含解析到 `<your-team-name>.cloudflareaccess.com` 的 IP：

- `104.19.194.29`
- `104.19.195.29`

## 设备 IP 范围

在 Exclude 模式下，默认设备配置文件会排除 CGNAT 范围（`100.64.0.0/10`），其中包含默认“设备 IP 范围”（`100.96.0.0/12`）。Mesh 设置向导会更新默认配置文件，以通过 Cloudflare 路由设备 IP 范围。若未使用向导，或另一个配置文件适用于该设备，请验证该配置文件未排除设备 IP 范围或包含它的父范围。

## 自动管理的范围

Cloudflare One Client 在 Include 模式下自动包含以下范围，并在 Exclude 模式下配置的任何排除项中自动移除它们。这发生在设备运行时：这些范围不存储在设备配置文件中，不会出现在仪表板的 Split Tunnels 列表中，也无需手动添加。

- **IPv4**：`172.64.128.0/20` — 默认的“Gateway 初始解析 IP 范围”
- **IPv6**：`2606:4700:0cf1::/48` — 覆盖“设备 IP”、“Cloudflare 源 IP”和“Gateway 初始解析 IP”

无需将这些范围添加到 Split Tunnels 配置。若正在排查依赖这些范围之一的功能（例如“主机名路由”或“Cloudflare Mesh”），仍可显式添加该范围作为诊断步骤，但正常操作不应需要。

若账户使用“自定义初始解析 IP 范围”而不是默认的 `172.64.128.0/20`，请将该自定义范围添加到 Split Tunnels 配置。

## 基于域的 Split Tunnels

基于域的拆分隧道在部署到组织之前有几个影响需要注意：

- 从 Cloudflare One Client 和 Gateway 可见性中排除或包含的路由可能每天变化，并且可能因用户所在位置而异。
- 可能会无意中排除或包含恰好共享 IP 地址的其他主机名。若添加由 CDN 或大型互联网提供商（如 Cloudflare、AWS 或 Azure）托管的域，通常会发生这种情况。例如，若想排除托管在 AWS 上的 VPN，不要添加 `*.amazonaws.com`，因为这会向所有 AWS 流量开放设备。而应添加特定 VPN 端点（`*.cvpn-endpoint-<UUID>.prod.clientvpn.us-west-2.amazonaws.com`）。
- 大多数服务是一组主机名。在 Split Tunnels 模式支持“App Types”之前，需要手动添加特定应用或服务使用的所有域。
- Cloudflare One Client 必须处理该域的 DNS 查找请求。如果 DNS 结果已被操作系统缓存或以其他方式拦截（例如通过浏览器的安全 DNS 设置），则 IP 地址不会动态添加到 Split Tunnel。

### 有效域

| Split Tunnel 域 | 匹配 | 不匹配 |
|---|---|---|
| `example.com` | 精确匹配 `example.com` | 子域，如 `www.example.com` |
| `example.example.com` | 精确匹配 `example.example.com` | `example.com` 或子域，如 `www.example.example.com` |
| `*.example.com` | 子域，如 `www.example.com` 和 `sub2.sub1.example.com` | `example.com` |

### 平台差异

基于域的 Split Tunnels 在移动客户端与桌面客户端上的工作方式不同。若移动和桌面客户端都将连接到组织，建议使用基于 IP 地址或 CIDR 的 Split Tunnels，因为它们在所有平台上工作方式相同。

#### Windows、Linux 和 macOS

这些平台上的客户端通过在域解析后立即将其 IP 地址动态插入拆分隧道路由表来工作。这允许桌面客户端支持通配符域前缀（例如 `*.example.com`），而不仅是单个域（如 `example.com` 或 `www.example.com`）。

Cloudflare One Client 版本 `2026.8.1755.1` 及以上尝试在隧道连接之间保持基于名称的 Split Tunnel 规则结果。较早版本不保持这些结果，因此客户端断开或重新连接时无法保持对这些域的访问。然而，在首次隧道连接之前，客户端防火墙会阻止这些域。这是因为客户端尚未查询每个域关联的 IP 地址，因此默认阻止此流量以避免意外泄漏。

#### iOS、Android 和 ChromeOS

由于平台差异，移动客户端只能在隧道初始启动时应用 Split Tunnels 规则。这意味着：

- 基于域的 Split Tunnels 规则在隧道建立时根据当时该域的 IP 地址创建。每次建立隧道时都会刷新路由。
- 通配符域前缀（例如 `*.example.com`）仅在具有有效通配符 DNS 记录时受支持。其他通配符域不受支持，因为客户端在启动隧道时无法将通配符域与主机名匹配。不支持的通配符域前缀仍可存在于配置中，但在移动平台上将被忽略。

## 移除路由

> [!CAUTION]
>
> 移除默认 Split Tunnel 条目可能导致用户失去互联网连接或阻止其访问本地资源。

1. 在 [Cloudflare dashboard](https://dash.cloudflare.com/) 中，前往 **Zero Trust** > **Team & Resources** > **Devices** > **Device profiles** > **General profiles**。
2. 找到要修改的“设备配置文件”并选择 **Edit**。
3. 在 **Split Tunnels** 下，选择 **Manage**。
4. 在列表中找到 IP 地址或主机名，选择 **Action** 按钮。从下拉菜单中选择 *Delete*。

新更新的设置可能需要最多 10 分钟才能传播到设备。

若需要恢复 Cloudflare 推荐的默认 Split Tunnel 条目，选择 **Restore default entries**。

## 相关资源

- “Local Domain Fallback” - 通过本地 DNS 而非 Cloudflare Gateway 解析所选域。
- “带防火墙的 Cloudflare One Client” - 了解允许哪些 IP、域和端口，以便用户成功在防火墙后部署和连接 Cloudflare One Client。