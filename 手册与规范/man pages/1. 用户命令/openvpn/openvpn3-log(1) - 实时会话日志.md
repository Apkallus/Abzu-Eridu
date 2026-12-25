https://github.com/OpenVPN/openvpn3-linux/blob/master/docs/man/openvpn3-log.1.rst

# `openvpn3-log` - 实时会话日志

# 概要

```sh
openvpn3 log [OPTIONS]
openvpn3 log -h | --help
```

# 描述

此命令从各种日志发送方获取日志事件并输出到终端。运行此命令的用户必须事先已被授予这些日志事件的访问权限，否则不会产生任何输出。

通过 `openvpn3 log` 接收的日志事件与系统范围的 `openvpn3-service-log` 进程并行处理。

# 选项

- `-h`, `--help`  
    将用法和帮助详情输出到终端

- `--session-path SESSION-DBUS-PATH`  
    运行中 VPN 会话的 D-Bus 会话路径，用于获取日志事件。使用 `openvpn3 sessions-list` 获取可用的会话 D-Bus 路径列表。

- `-c CONFIG-NAME`, `--config CONFIG-NAME`  
    可代替 `--session-path` 使用，此时改为给出配置档案名称。`CONFIG_NAME` 必须是会话启动时处于活动状态的名称。可通过 `openvpn3 sessions-list` 查找可用的配置名称。

- `-I INTERFACE`, `--interface INTERFACE`  
    可代替 `--session-path` 使用，此时改为给出由 OpenVPN 3 管理的 `tun` 接口名称。

- `--log-level LEVEL`  
    设置日志事件的日志详细程度。有效值为 `0` 到 `6`。值越高，日志事件越详细。日志级别 `6` 将包含所有调试事件。

- `--config-events`  
    从配置管理器获取日志事件。要使其生效，`openvpn3-service-configmgr` 必须已使用 `--signal-broadcast` 启动。

# 另请参阅

“openvpn3(1)” “openvpn3-service-configmgr(8)” “openvpn3-service-log(8)” “openvpn3-session-acl(1)”