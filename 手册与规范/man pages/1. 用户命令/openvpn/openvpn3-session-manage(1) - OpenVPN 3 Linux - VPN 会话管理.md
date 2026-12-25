https://manpages.debian.org/unstable/openvpn3-client/openvpn3-session-manage.1.en.html

# `openvpn3-session-manage` - OpenVPN 3 Linux - VPN 会话管理

# 概要

```sh
openvpn3 session-manage [OPTIONS]
openvpn3 session-manage -h | --help
```

# 描述

此命令管理正在运行的 VPN 会话。

# 选项

- `-h`, `--help`  
    将用法和帮助详情输出到终端

- `-o SESSION-DBUS-PATH`, `--path SESSION-DBUS-PATH`  
    必需。要管理的当前正在运行的会话的 D-Bus 会话路径。使用 `openvpn3 sessions-list` 获取可用的会话 D-Bus 路径列表。

- `--session-path DBUS-PATH`  
    `--path` 的别名。

- `-c CONFIG-NAME`, `--config CONFIG-NAME`  
    可代替 `--path` 使用，此时改为给出配置档案名称。`CONFIG_NAME` 必须是会话启动时处于活动状态的配置名称。可通过 `openvpn3 sessions-list` 查找可用的配置名称。

- `-I INTERFACE`, `--interface INTERFACE`  
    可代替 `--path` 使用，此时改为给出由 OpenVPN 3 管理的 `tun` 接口名称。

- `--log-level[=LEVEL]`  
    查看/更改此会话的日志级别。下次 VPN 会话产生新日志事件时，这会对日志级别立即生效。若未给出新的日志级别，则仅显示当前日志级别。

- `--timeout SECS`  
    定义重启或恢复会话时尝试重新建立连接的时长。默认永不超时。若未提供超时，连接重建将在后台进行。

- `-P`, `--pause`  
    挂起/暂停正在运行的 VPN 会话。这不是完全关闭，可用于临时断开，以便稍后重新建立 VPN 隧道。大多数情况下不需要重新输入任何凭据。

- `-R`, `--resume`  
    恢复已挂起/暂停的 VPN 会话。

- `--restart`  
    这将触发 VPN 会话的完整重新连接。

- `-D`, `--disconnect`  
    这是最终的连接断开。这将在会话管理器中移除该会话。也可用于移除未能自行成功完成的残留 VPN 会话。断开后，若连接统计信息可用，则会将其输出到终端。

- `--cleanup`  
    移除所有没有运行 VPN 客户端后端进程的过期会话。这些会话通常没有可用状态。

# 另请参阅

“openvpn3(1)” “openvpn3-session-acl(1)” “openvpn3-session-manage(1)” “openvpn3-session-stats(1)” “openvpn3-sessions-list(1)”

源文件：`openvpn3-session-manage.1.en.gz`（来自 [openvpn3-client 27.2+dfsg-2](http://snapshot.debian.org/package/openvpn3-client/27.2+dfsg-2/)）

源文件最后更新：2026-12-14T11:28:01Z

转换为 HTML：2026-12-19T02:57:10Z