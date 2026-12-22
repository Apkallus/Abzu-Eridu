https://developers.cloudflare.com/warp-client/get-started/linux/

# Linux

最后更新于 2026 年 5 月 7 日

> **正在寻找 Zero Trust？**
>
> 本文档适用于 WARP 的消费者版本（1.1.1.1 with WARP）。如果使用 WARP 实现 Zero Trust 安全，请参阅“Cloudflare One Client 文档”。

在 Linux 上安装 WARP 有两种方式，具体取决于所使用的发行版：

- 在 [软件包仓库 ↗︎](https://pkg.cloudflareclient.com/) 中查找最新的 WARP 客户端。

- 安装适合发行版的 `cloudflare-warp` 软件包：
  - 基于 apt 的操作系统（如 Ubuntu）  
      `sudo apt install cloudflare-warp`。

  - 基于 yum 的操作系统（如 CentOS 或 RHEL）  
      `sudo yum install cloudflare-warp`。

> [!NOTE]
> 如果通过终端安装时收到错误消息，请从 [软件包仓库 ↗︎](https://pkg.cloudflareclient.com/) 下载适合发行版的软件包。

## 使用 WARP

命令行界面是使用 WARP 的主要方式。

### 首次连接

首次连接时：

1. 注册客户端 `warp-cli registration new`。
2. 连接 `warp-cli connect`。
3. 运行 `curl https://www.cloudflare.com/cdn-cgi/trace`，并验证 `warp=on`。

### 切换模式

可使用 `warp-cli mode --help` 获取可切换的模式列表。例如：

- 仅 DNS 模式（通过 DoH）  
    `warp-cli mode doh`

- WARP + DoH  
    `warp-cli mode warp+doh`

### 切换隧道协议

可切换 WARP 用于将流量从设备路由到 Cloudflare 的协议。

- WireGuard  
    `warp-cli tunnel protocol set WireGuard`

- MASQUE（默认）  
    `warp-cli tunnel protocol set MASQUE`

> [!NOTE]
> 协议值区分大小写。

有关 WireGuard 与 MASQUE 的对比信息，请参阅我们的 [博客文章 ↗︎](https://blog.cloudflare.com/zero-trust-warp-with-a-masque)。

### 使用 1.1.1.1 for Families

Linux 客户端支持所有 1.1.1.1 for Families 模式，无论处于 WARP 开启还是仅 DNS 模式：

- Families 模式关闭  
    `warp-cli dns families off`

- 恶意软件防护  
    `warp-cli dns families malware`

- 恶意软件和成人内容  
    `warp-cli dns families full`

### 启用 WARP+ Unlimited

要在 Linux 上启用“WARP+ Unlimited”，需要已有 WARP+ Unlimited 订阅的 iOS 或 Android 设备。

1. 在 iOS 或 Android 设备上，启动 **1.1.1.1 Faster Internet** 应用。

2. 转到 **Settings** > **Account**，并复制 **Key** 值。

3. 在 Linux 设备上运行以下命令：

   ```sh
   warp-cli registration license <KEY>
   ```

4. 验证新注册：

   ```sh
   warp-cli registration show
   ```

   ```log
   账户类型：Unlimited
   ...
   ```

WARP+ Unlimited 订阅现已在此设备上激活。

### 其他命令

运行以下命令可找到所有支持命令的完整列表：

```sh
warp-cli --help
```

## 反馈

可运行 `sudo warp-diag` 找到调试 WARP 问题所需的日志。这将在运行命令的路径中放置 `warp-debugging-info.zip` 文件。

要报告缺陷或向团队提供反馈，请使用命令 `sudo warp-diag feedback`。这将提交支持工单。