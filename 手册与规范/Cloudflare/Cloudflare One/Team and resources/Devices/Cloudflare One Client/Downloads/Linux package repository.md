https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/download/linux-package-repository/

# 从 Linux 软件包仓库安装

Cloudflare 将适用于 Linux 的 Cloudflare One Client 发布到 `pkg.cloudflareclient.com` 的 APT 和 DNF 软件包仓库。从仓库安装时，软件包管理器会验证每个软件包、安装其依赖项，并通过常规系统更新提供新版本。

客户端以两个软件包提供：

- `cloudflare-warp`  
    包含守护进程、命令行工具和图形界面。

- `cloudflare-mesh`  
    包含守护进程和命令行工具，不包含图形界面或其依赖项。版本 2026.9 及更高版本中可用。

不能在同一设备上安装两个软件包。本页命令安装 `cloudflare-warp`。要安装无界面软件包，请将 `cloudflare-warp` 替换为 `cloudflare-mesh`。

## 要求

| **操作系统版本** | RHEL 9 [^1]、RHEL 10、Debian 12、Debian 13、Fedora 43、Fedora 44、Ubuntu 22.04 LTS、Ubuntu 24.04 LTS、Ubuntu 26.04 LTS |
| --- | --- |
| **处理器** | AMD64 / x86-64 或 ARM64 / AArch64 |
| **vCPU** | 最低 3，推荐 4 |
| **无桌面环境的 RAM** | 最低 1 GB，推荐 2 GB（例如 Ubuntu Server） |
| **有桌面环境的 RAM** | 最低 4 GB，推荐 8 GB（例如 Ubuntu GNOME） |
| **磁盘空间** | 最低 250 MiB，推荐 500 MiB |
| **网络接口类型** | Wi-Fi 或 LAN |
| **MTU** | 推荐 1381 字节 [^2] |

## 安装客户端

以下命令配置稳定（GA）发布渠道。若要改为接收 beta 发布版本，请在添加仓库后“切换发布渠道”。

1. 添加 Cloudflare GPG 密钥：  
   ```sh
   curl -fsSL https://pkg.cloudflareclient.com/pubkey.gpg | sudo gpg --yes --dearmor --output /usr/share/keyrings/cloudflare-warp-archive-keyring.gpg
   ```

2. 将仓库添加到 APT 源：  
   ```sh
   echo "deb [signed-by=/usr/share/keyrings/cloudflare-warp-archive-keyring.gpg] https://pkg.cloudflareclient.com/ $(lsb_release -cs) main" | sudo tee /etc/apt/sources.list.d/cloudflare-client.list
   ```

3. 安装客户端：  
   ```sh
   sudo apt-get update && sudo apt-get install cloudflare-warp
   ```

1) 在 RHEL 上，如果安装 `cloudflare-warp`，请启用 [“企业 Linux 额外软件包（EPEL）↗︎”](https://docs.fedoraproject.org/en-US/epel/getting-started/) 仓库。EPEL 提供托盘图标和强制门户窗口的依赖。`cloudflare-mesh` 不需要 EPEL。

2) 添加仓库：  
   ```sh
   repo_file="$(mktemp)"
   curl -fsSL https://pkg.cloudflareclient.com/cloudflare-warp-ascii.repo --output "$repo_file" \
       && sudo install -m 0644 "$repo_file" /etc/yum.repos.d/cloudflare-warp.repo
   rm -f "$repo_file"
   ```

3) 安装客户端：  
   ```sh
   sudo dnf update && sudo dnf install cloudflare-warp
   ```

## 切换发布渠道

仓库有两个发布渠道：

- GA  
    推荐用于生产环境。使用 APT 组件 `main` 和 DNF 仓库路径 `/rpm`。

- Beta  
    包含用于评估的候选发布版本。使用 APT 组件 `beta` 和 DNF 仓库路径 `/rpm-beta`。

1. 更改 `/etc/apt/sources.list.d/cloudflare-client.list` 中的最后一个组件：  
   ```sh
   # 切换到 beta
   sudo sed -i -E 's/ (main|beta)$/ beta/' /etc/apt/sources.list.d/cloudflare-client.list

   # 或返回 GA
   sudo sed -i -E 's/ (main|beta)$/ main/' /etc/apt/sources.list.d/cloudflare-client.list
   ```

2. 升级已安装的软件包：  
   ```sh
   sudo apt-get update && sudo apt-get install --only-upgrade cloudflare-warp
   ```

1) 替换仓库文件：  
   ```sh
   # 切换到 beta
   curl -fsSL https://pkg.cloudflareclient.com/cloudflare-warp-beta.repo | sudo tee /etc/yum.repos.d/cloudflare-warp.repo

   # 或返回 GA
   curl -fsSL https://pkg.cloudflareclient.com/cloudflare-warp.repo | sudo tee /etc/yum.repos.d/cloudflare-warp.repo
   ```

2) 升级已安装的软件包：  
   ```sh
   sudo dnf clean all && sudo dnf --refresh upgrade cloudflare-warp
   ```

注意

从 beta 切换到 GA 不会降级已安装的较新版本。返回 GA 渠道后，请使用 APT 的 `--allow-downgrades` 选项安装可用的 GA 版本，或运行 `dnf distro-sync`。

## 切换软件包

要在 `cloudflare-warp` 与 `cloudflare-mesh` 之间迁移设备，请安装另一个软件包。切换时，不保证保留注册信息和其他客户端状态，因此可能需要重新注册设备。同一软件包内的升级会保留状态。

```sh
# 完整版到无界面版
sudo apt-get install cloudflare-mesh

# 无界面版到完整版
sudo apt-get install cloudflare-warp
```

```sh
# 完整版到无界面版
sudo dnf swap cloudflare-warp cloudflare-mesh

# 无界面版到完整版
sudo dnf swap cloudflare-mesh cloudflare-warp
```

## 查看软件包变更日志

```sh
apt changelog cloudflare-warp
```

```sh
dnf repoquery --changelogs cloudflare-warp
```

## 脚注

[^1]: 在 RHEL 9 及更高版本上，安装 `cloudflare-warp` 前，启用 [“企业 Linux 额外软件包（EPEL）↗︎”](https://docs.fedoraproject.org/en-US/epel/) 仓库。EPEL 提供客户端 UI 所需的依赖。RHEL 命令请参阅 [“EPEL 入门 ↗︎”](https://docs.fedoraproject.org/en-US/epel/getting-started/)。`cloudflare-mesh` 软件包没有图形界面，不需要 EPEL。

[^2]: 使用 [“路径 MTU 发现”](https://developers.cloudflare.com/cloudflare-one/team-and-resources/devices/cloudflare-one-client/deployment/mdm-deployment/path-mtu-discovery/) 时，最小 1281 字节。