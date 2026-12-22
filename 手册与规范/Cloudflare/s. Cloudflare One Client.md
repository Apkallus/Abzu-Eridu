# Cloudflare One Client

[原始公告](https://blog.cloudflare.com/zh-cn/announcing-warp-for-linux-and-proxy-mode/)

## 下载

https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/download/
- 直接下载安装文件，或在 linux 设置软件仓库

### 从 Linux 软件包仓库安装

https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/download/linux-package-repository/

Cloudflare 将适用于 Linux 的 Cloudflare One Client 发布到 `pkg.cloudflareclient.com` 的 APT 和 DNF 软件包仓库。

客户端以两个软件包提供：

- `cloudflare-warp`  
    包含守护进程、命令行工具和图形界面。

- `cloudflare-mesh`  
    包含守护进程和命令行工具，不包含图形界面或其依赖项。版本 2026.9 及更高版本中可用。

不能在同一设备上安装两个软件包。本页命令安装 `cloudflare-warp`。要安装无界面软件包，请将 `cloudflare-warp` 替换为 `cloudflare-mesh`。

#### 安装客户端

以下命令配置稳定（GA）发布渠道。若要改为接收 beta 发布版本，请在添加仓库后“切换发布渠道”。

1. 添加 Cloudflare GPG 密钥到常用位置：  
   ```sh
   curl -fsSL https://pkg.cloudflareclient.com/pubkey.gpg | sudo gpg --yes --dearmor --output /usr/share/keyrings/cloudflare-warp-archive-keyring.gpg
   ```

2. 将仓库添加到 APT 源，使用步骤1的 GPG 密钥：  
   ```sh
   echo "deb [signed-by=/usr/share/keyrings/cloudflare-warp-archive-keyring.gpg] https://pkg.cloudflareclient.com/ $(lsb_release -cs) main" | sudo tee /etc/apt/sources.list.d/cloudflare-client.list
   ```

3. 安装客户端：  
   ```sh
   sudo apt-get update && sudo apt-get install cloudflare-warp
   ```

## 使用 WARP

### GUI 型

https://developers.cloudflare.com/warp-client/get-started/windows/
- Windows 文档侧重 GUI

1. 接受隐私声明
2. 选择模式
3. 连接

### 命令行型

https://developers.cloudflare.com/warp-client/get-started/linux/
- Linux 文档侧重命令行

#### 首次连接 - 模式设置与连通性测试

首次连接时：

1. 注册客户端 
    ```sh
    warp-cli registration new
    ```

2. 连接 
    ```sh
    warp-cli connect
    ```

3. 运行 
    ```sh
    curl https://www.cloudflare.com/cdn-cgi/trace
    ```
    - 并验证 `warp=on`

#### 切换模式

```sh
warp-cli mode [OPTIONS] <MODE>
```

可使用 `warp-cli mode --help` 获取可切换的模式列表。例如：

- 仅 DNS 模式（通过 DoH）  
    ```sh
    warp-cli mode doh
    ```

- WARP + DoH  
    ```sh
    warp-cli mode warp+doh
    ```

## 配置

https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/configure/route-traffic/

### 路由流量

在设备上部署 Cloudflare One Client（原 WARP）时，Cloudflare 默认处理所有 DNS 查询和网络流量。但在某些情况下，可能需要从 Cloudflare One Client 中排除特定的 DNS 查询或网络流量。例如，可能需要使用私有 DNS 解析器而不是 Cloudflare 的“公共 DNS 解析器”来解析内部主机名。

此外，可以配置以下三个选项以从 Cloudflare One Client 中排除流量：

- “本地域名回退”  
    将特定域名的 DNS 请求发送到 Cloudflare Gateway 以外的解析器。

- “拆分隧道”排除模式  
    从 WARP 隧道中排除特定的 IP 地址或域名。排除的流量绕过 Cloudflare One Client 并由本地计算机处理。

- “拆分隧道”包含模式  
    仅将到特定 IP 地址或域名的流量通过 WARP 隧道路由。所有其他流量绕过 Cloudflare One Client。

### 配置文件

JSON 配置文件路径
- Windows `C:\ProgramData\Cloudflare\settings.json`

GUI 编辑后立即写入文件，而直接编辑文件不会显示到 GUI 中。且退出 GUI 时将最后写入一次文件，导致之前的直接覆盖失效。
- 若写入文件，应关闭 warp 程序