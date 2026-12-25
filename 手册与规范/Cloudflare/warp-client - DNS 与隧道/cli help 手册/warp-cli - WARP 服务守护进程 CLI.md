# `warp-cli` - WARP 服务守护进程 CLI

## 用法

```sh
warp-cli.exe [OPTIONS] <COMMAND>
```

## 命令

- `connect`  
    尽可能保持连接

- `debug`  
    调试命令

- `disconnect`  
    断开客户端

- `dns`  
    配置 DNS 设置

- `environment`  
    配置 WARP 客户端的合规环境

- `hostname`  
    管理此设备的 Mesh DNS 主机名（仅 Zero Trust）

- `mdm`  
    MDM 配置

- `mode`  
    设置客户端的一般运行模式

- `override`  
    允许临时覆盖管理设置

- `proxy`  
    配置代理模式设置

- `registration`  
    注册设置

- `settings`  
    显示或更改一般应用设置

- `status`  
    返回当前连接状态

- `target`  
    管理目标

- `trusted`  
    配置受信任网络，在这些网络中客户端将自动禁用（仅消费者版）

- `tunnel`  
    配置隧道设置

- `uninstall-protection`  
    授权受保护的卸载、升级或降级操作

- `vnet`  
    获取或指定已连接的虚拟网络

- `generate-completions`  
    为给定 shell 生成补全并输出到 stdout

- `stats`  
    显示 Cloudflare WARP 的统计信息

- `global-acceleration`  
    查看或配置 Global Acceleration（中国加速）状态

- `certs`  
    将所有安装到设备上的账户证书输出到 stdout

- `help`  
    输出此消息或给定子命令的帮助

## 选项

- `-l`, `--listen`  
    监听状态变化和 DNS 日志（若已启用）

- `--accept-tos`  
    接受服务条款协议

- `-v`, `--verbose...`  
    启用详细输出。多个 `v` 会增加详细程度

- `-j`, `--json`  
    以 JSON 格式美化输出

- `--no-paginate`  
    禁用自动分页

- `--no-ansi`  
    禁用标准输出中的 ANSI 字符

- `-h`, `--help`  
    输出帮助（使用 `-h` 查看摘要）

- `-V`, `--version`  
    输出版本

## 子命令

### `api`

- `endpoint`  
    为 WARP API 设置覆盖端点

- `help`  
    输出此消息或给定子命令的帮助

### `connect`

尽可能保持连接

### `debug`

- `access-reauth`  
    强制刷新 Cloudflare Access 认证

- `alternate-network`  
    获取当前检测到的备用网络名称（若有）

- `connectivity-check`  
    启用或禁用连接检查

- `dex`  
    获取最近上传的 DEX 数据。返回每个 DEX 指标的最新测试结果

- `network`  
    显示当前网络信息

- `posture`  
    显示最近的设备态势信息

- `pcap`  
    在设备上运行数据包捕获

- `speed-test`  
    在设备上运行速度测试

- `qlog`  
    若隧道协议支持，在隧道上启用 qlog 日志记录

- `frequent-connection-stats`  
    为 QUIC 连接启用频繁连接统计，持续 1 小时

- `high-timeouts`  
    启用、禁用或重置高（宽松）连接超时

- `wfp`  
    启动/停止 netsh WFP 捕获（仅 Windows）

- `tcpip-etw`  
    启动/停止 TCPIP ETW 跟踪（仅 Windows）

- `extra`  
    启用额外日志记录和系统跟踪

- `renew-api-certificate`  
    为当前注册续订 mTLS API 证书

- `help`  
    输出此消息或给定子命令的帮助

### `disconnect`

断开客户端

### `dns`

- `fallback`  
    配置回退域

- `families`  
    配置 Families Mode 设置（仅消费者版）

- `gateway-id`  
    强制应用使用指定的 Gateway ID 进行 DNS 查询

- `log`  
    启用/禁用 DNS 日志记录

- `stats`  
    获取当前连接的 DNS 统计信息

- `default-fallbacks`  
    显示哪些 DNS 服务器正用于默认回退

- `help`  
    输出此消息或给定子命令的帮助

### `environment`

- `set`  
    设置客户端的合规环境

- `reset`  
    重置客户端的合规环境覆盖

- `help`  
    输出此消息或给定子命令的帮助

### `hostname`

- `list`  
    列出分配给此设备的主机名

- `set`  
    为此设备分配主机名。若已分配则成功

- `update`  
    重命名已分配的主机名或将其设为规范名称

- `clear`  
    从此设备移除主机名。若未指定主机名，则移除唯一已分配的主机名

- `help`  
    输出此消息或给定子命令的帮助

### `mdm`

- `get-configs`  
    显示当前 MDM 配置的信息

- `set-config`  
    应用 MDM 文件中找到的配置

- `refresh`  
    立即从本地策略文件刷新 MDM 配置

- `help`  
    输出此消息或给定子命令的帮助

### `mode`

设置客户端的一般运行模式

### `override`

- `show`  
    返回有关当前已应用的管理覆盖的信息

- `unlock`  
    临时覆盖要求客户端保持启用的策略

- `local-network`  
    覆盖设置以访问局域网

- `help`  
    输出此消息或给定子命令的帮助

### `proxy`

- `port`  
    覆盖代理模式的监听端口（`127.0.0.1:{port}`）

- `help`  
    输出此消息或给定子命令的帮助

### `registration`

- `show`  
    显示当前注册的信息

- `new`  
    注册此客户端（首次连接前必须运行！）

- `delete`  
    删除当前注册

- `organization`  
    获取当前 Teams 组织的名称

- `devices`  
    显示与当前注册关联的设备列表（仅消费者版）

- `license`  
    使用许可证密钥将当前注册附加到其他账户（仅消费者版）

- `help`  
    输出此消息或给定子命令的帮助

### `settings`

- `list`  
    获取当前应用设置

- `reset`  
    将设置恢复为默认值

- `support-url`  
    获取当前 Teams 组织的支持 URL

- `mode-switch-allowed`  
    若 Teams 用户应能更改连接模式则输出 `true`，否则输出 `false`

- `help`  
    输出此消息或给定子命令的帮助

### `status`

返回当前连接状态

### `target`

- `list`  
    列出当前用户可访问的可用目标

- `help`  
    输出此消息或给定子命令的帮助

### `trusted`

- `ssid`  
    配置受信任的 Wi-Fi 网络，在这些网络中客户端将自动断开（仅消费者版）

- `ethernet`  
    在所有以太网网络上自动断开（仅消费者版）

- `wifi`  
    在所有 Wi-Fi 网络上自动断开（仅消费者版）

- `help`  
    输出此消息或给定子命令的帮助

### `tunnel`

- `dump`  
    获取拆分隧道路由转储。对于仅包含模式，这显示未包含的路由

- `host`  
    配置拆分隧道主机

- `ip`  
    配置拆分隧道 IP

- `stats`  
    获取当前隧道连接的统计信息

- `rotate-keys`  
    生成新的密钥对，保留当前注册

- `endpoint`  
    强制客户端连接到指定的 `IP:PORT` 端点（Zero Trust 客户必须以此特权用户运行此命令）

- `protocol`  
    修改首选的隧道协议（仅消费者版）

- `lan-override`  
    配置不受限制的 LAN 包含覆盖路由（仅消费者版）

- `masque-options`  
    修改 MASQUE 隧道协议选项（仅消费者版）

- `netbt`  
    在接口上配置 NetBT

- `help`  
    输出此消息或给定子命令的帮助

### `uninstall-protection`

- `show`  
    返回有效的卸载保护状态

- `unlock`  
    临时授权受保护操作

- `help`  
    输出此消息或给定子命令的帮助

### `vnet`

获取或指定已连接的虚拟网络

### `generate-completions`

为给定 shell 生成补全并输出到 stdout

### `stats`

- `enhanced`  
    显示带完整分布数据的增强直方图统计信息

- `help`  
    输出此消息或给定子命令的帮助

### `global-acceleration`

- `status`  
    查看 Global Acceleration 的状态

- `override`  
    覆盖连接端点

- `help`  
    输出此消息或给定子命令的帮助

### `certs`

将所有安装到设备上的账户证书输出到 stdout