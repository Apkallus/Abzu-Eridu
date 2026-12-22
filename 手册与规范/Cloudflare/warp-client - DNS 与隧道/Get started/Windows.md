https://developers.cloudflare.com/warp-client/get-started/windows/

# Windows

Last updated May 7, 2026

> 正在寻找 Zero Trust？
>
> 此文档适用于 WARP 消费者版本（1.1.1.1 with WARP）。如果使用 WARP 进行 Zero Trust 安全，请参阅"Cloudflare One Client 文档"。

1. [下载](https://downloads.cloudflareclient.com/v1/download/windows/ga) Windows 版 Cloudflare WARP。

2. 转到预定义的下载文件夹，打开可执行文件以安装 WARP。

3. 按照说明完成安装。Cloudflare WARP 将自动启动，并在菜单栏中显示 Cloudflare 徽标。

4. 选择 **Next** 并接受 Cloudflare 隐私策略。

5. 打开开关以启用 WARP。

WARP 现已运行并保护互联网连接。

## WARP 模式

WARP 应用有两种主要操作模式：WARP 和 1.1.1.1。

在 WARP 模式下，离开计算机的所有流量都会加密并通过 WARP 发送，包括 DNS 流量。在 1.1.1.1 模式下，WARP 应用仅加密发送到 1.1.1.1 解析器的 DNS 流量。

WARP 模式是默认且推荐的操作模式。但如果仅需使用 1.1.1.1 解析器模式：

1. 选择 WARP 应用图标。
2. 选择齿轮图标，然后选择首选的 WARP 操作模式。

## WARP 选项

除了两种操作模式外，WARP 应用还可以配置其他选项以更好地满足需求。例如，可以更改用于连接 Cloudflare 的协议，或启用"1.1.1.1 for Families"。要访问这些选项：

1. 选择 WARP 应用图标。
2. 选择齿轮图标 > **Preferences**。

以下是在 **Connection** 选项卡中可以配置的选项列表：

- 对所有 Wi-Fi/有线网络禁用  
    选中要在其中阻止 WARP 工作的网络对应的复选框。

- DNS 协议  
    可用选项取决于已启用的 WARP 模式：

    - WARP：仅在启用 WARP 模式时可用。所有 DNS 流量加密并"发送到 Cloudflare 全球网络"。

    - HTTPS：所有 DNS 流量通过 DNS over HTTPS 在隧道外发送。

    - TLS：所有 DNS 流量通过加密的 TLS 在隧道外发送。

- 1.1.1.1 for Families  
    允许启用"1.1.1.1 for Families"，并选择阻止恶意软件或阻止恶意软件和成人内容。

有关 **Advanced** 选项，请参阅"使用 WARP 排除或包含网络流量"了解更多信息。

## Cloudflare 在设备上放置的内容

### Cloudflare WARP GUI

这是交互的主 GUI 应用程序。可以在以下位置找到：

- **Start** 菜单 > **Cloudflare**。

- 磁盘上的 `C:\Program Files\Cloudflare\Cloudflare WARP\Cloudflare WARP.exe`。

### Cloudflare WARP service

这是负责建立 WireGuard 隧道以及 Cloudflare 服务端点与客户端应用程序之间所有交互的 Windows 服务。可以在 `C:\Program Files\Cloudflare\Cloudflare WARP\warp-svc.exe` 中找到。

### 日志文件

Windows 应用程序根据记录信息的应用程序部分，将日志文件放置在两个位置。在选中 **Feedback** > **Share debug information** 提交反馈时，会包含这些日志。可以在以下位置找到日志：

- WARP 服务：`C:\ProgramData\Cloudflare`。

- 应用程序 GUI 日志：`C:\Users\<your username>\AppData\Local\Cloudflare`。

## 如何删除应用程序

1. 选择 **Start** 菜单并搜索 **Settings**。也可以按 `⊞ Win + I`。
2. 选择 **Apps** > **App & Features**。
3. 向下滚动到 **Cloudflare WARP** 并选择 **Uninstall**。