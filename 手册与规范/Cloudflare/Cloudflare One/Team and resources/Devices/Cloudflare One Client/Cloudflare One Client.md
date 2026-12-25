https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/

# Cloudflare One Client

最后更新：2026年10月12日

## 关于 Cloudflare One Client

Cloudflare One Client（前身为 WARP）安全且私密地将设备流量发送到 Cloudflare 全球网络，其中“Cloudflare Gateway”可应用高级 Web 过滤。客户端还报告设备健康信息——例如操作系统版本、磁盘加密状态以及特定应用是否存在——以便在 Access 和 Gateway 策略中强制执行“设备态势检查”。

## Cloudflare One Client 如何工作

Cloudflare One Client 在设备和 Cloudflare 网络之间创建加密连接。它通过两种方式实现：

- 代理隧道  
    使用 [WireGuard](https://www.wireguard.com/) 或 [MASQUE](https://blog.cloudflare.com/zero-trust-warp-with-a-masque) 协议，将设备的互联网和私有网络流量加密并通过 Cloudflare 路由。

- DNS 代理  
    通过加密通道（[DNS-over-HTTPS](https://developers.cloudflare.com/1.1.1.1/encryption/dns-over-https/)）将设备的 DNS 查询发送到 Cloudflare，其中“Gateway DNS 策略”可对其进行过滤。

客户端可在所有主流操作系统上运行，并可通过常见端点管理工具（如 Intune、JAMF 或 JumpCloud）部署。

Cloudflare One Client 包含：

- 图形用户界面（GUI）  
    控制面板，允许最终用户查看客户端的“状态”并执行连接或断开等操作。

- WARP 守护进程（或服务）  
    核心后台进程，负责建立上述加密连接并处理设备上的所有客户端功能。

有关 Cloudflare One Client 如何路由流量的更多信息，请参阅“客户端架构”页面并观看下方视频。

[理解 Cloudflare WARP 基础](https://customer-1mwganm1ma0xgnmj.cloudflarestream.com/31178cc41d0ec56d42ef892160589635/iframe?preload=true&letterboxColor=transparent&poster=https%3A%2F%2Fimagedelivery.net%2FxDOJvHcv1KwTQn6S-BGFIw%2F4fdd3005-7995-4876-8faa-4375f9236500%2Fpublic)

章节：

- 介绍与 WARP GUI 基础（0s）
- 消费者版与企业版 WARP（57s）
- 设备配置文件说明（1m35s）
- WARP 运行模式（2m12s）
- 拆分隧道（3m44s）
- 总结（4m56s）

## 安装详情

GUI 和守护进程（或服务）具有不同名称，并存储在以下位置：

### Windows

|  | Windows |
|---|---|
| 服务/守护进程 | `C:\Program Files\Cloudflare\Cloudflare WARP\warp-svc.exe` |
| GUI 应用 | `C:\Program Files\Cloudflare\Cloudflare WARP\Cloudflare WARP.exe` |
| 日志位置 | 守护进程：`C:\ProgramData\Cloudflare\`<br>GUI 日志：`C:\Users\<USER>.WARP\AppData\Local`<br>或<br>`%LOCALAPPDATA%\Cloudflare` |

### macOS

|  | macOS |
|---|---|
| 服务/守护进程 | `/Applications/Cloudflare WARP.app/Contents/Resources/CloudflareWARP` |
| GUI 应用 | `/Applications/Cloudflare WARP.app/Contents/MacOS/Cloudflare WARP` |
| 日志位置 | 守护进程：`/Library/Application Support/Cloudflare/`<br>GUI 日志：`~/Library/Logs/Cloudflare/` |

### Linux

|  | Linux |
|---|---|
| 服务/守护进程 | `/bin/warp-svc` |
| GUI 应用 | `/bin/warp-taskbar` |
| 日志位置 | `/var/log/cloudflare-warp/`<br>`/var/lib/cloudflare-warp` |

除 Cloudflare One Client GUI 和守护进程外，`warp-cli` 和 `warp-diag` 也“安装”在机器上，并添加到系统路径，以便从任何终端会话使用。

`warp-diag` 是命令行诊断工具，收集日志、配置详情和连接数据，以帮助排查问题。

`warp-cli` 是用于管理和配置 Cloudflare One Client 的命令行界面（CLI），允许用户以编程方式连接、断开和调整设置。

## 使用 Cloudflare One Client 的主要优势

在 Cloudflare Zero Trust 中部署 Cloudflare One Client 可显著增强组织的安全性和可见性：

- 统一的安全策略随处可用  
    在 Traffic and DNS 模式下部署 Cloudflare One Client 后，“Gateway 策略”不依赖位置——可在任何地方强制执行。

- 高级 Web 过滤与威胁防护  
    为设备流量激活 Gateway 功能，包括：
    - “防病毒扫描”
    - “HTTP 过滤”
    - “浏览器隔离”
    - “基于身份的策略”

- 应用与设备特定洞察  
    查看用户正在访问哪些 SaaS 应用，并在“Shadow IT Discovery”页面查看其批准状态。使用“Digital Experience Monitoring（DEX）”监控设备和网络性能，以便在用户报告之前检测连接或性能问题。

- 设备态势检查  
    Cloudflare One Client 通过支持检查“设备态势”提供高级 Zero Trust 保护。通过设置设备态势检查，可构建 Access 或 Gateway 策略，检查设备位置、磁盘加密状态、操作系统版本等。

- 安全的私有与基础设施访问  
    通过“Cloudflare Tunnel”将设备连接到内部网络和应用，而不将其暴露到公共互联网。客户端也是“Access for Infrastructure”所必需的，后者使用短期证书和详细审计日志提供 SSH 访问。

## 客户端模式

Cloudflare One Client 提供灵活的“运行模式”，以满足特定需求：

- Traffic and DNS 模式（默认）  
    路由设备流量（默认所有端口和协议）和 DNS 查询通过 Cloudflare，以进行过滤、检查和策略强制执行。可使用“Split Tunnels”配置流量排除项。

- DNS-only 模式  
    仅通过 Cloudflare 路由 DNS 查询。若仅需 DNS 级过滤而不检查 Web 或应用流量，请使用此模式。

其他模式（仅流量、本地代理、仅态势）也可用。详情请参阅“运行模式”页面。

## 后续步骤

- 查看“首次设置”指南，以在企业设备上“安装”并“部署” Cloudflare One Client。
- 查看可能的“客户端模式”和“设置”，以最好地满足组织需求。
- 探索“Cloudflare Gateway”，以使用 Cloudflare One Client 强制执行高级 DNS、网络、HTTP 和出口策略。