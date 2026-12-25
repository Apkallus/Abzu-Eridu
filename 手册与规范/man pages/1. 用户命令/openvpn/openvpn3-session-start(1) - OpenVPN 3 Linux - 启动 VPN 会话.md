https://manpages.debian.org/unstable/openvpn3-client/openvpn3-session-start.1.en.html

# `openvpn3-session-start` - OpenVPN 3 Linux - 启动 VPN 会话

# 概要

```sh
openvpn3 session-start [OPTIONS]
openvpn3 session-start -h | --help
```

# 描述

此命令启动新的 VPN 会话，即启动 VPN 客户端进程，收集所需凭据，连接到远程服务器，并在此主机上配置 VPN 接口，设置 VPN IP 地址、网络路由以及可能的 DNS 设置。

# 选项

- `-h`, `--help`  
    将用法和帮助详情输出到终端

- `-c CONFIG-FILE`, `--config CONFIG-FILE`  
    要启动的配置档案名称。`session-start` 命令首先在配置管理器中查找预加载的匹配配置档案名称。若未找到，则尝试加载并解析文件系统上的配置文件。

- `-p CONFIG-DBUS-PATH`, `--config-path CONFIG-DBUS-PATH`  
    可代替 `--config` 使用，此时改为给出配置管理器中配置档案的 D-Bus 路径。使用 `openvpn3 configs-list` 获取可用配置路径列表。

- `--persist-tun`  
    可与 `--config` 一起使用，以确保重新连接时连接不会拆除虚拟 VPN 接口。详情参见 `openvpn3-config-manage`。

- `--timeout SECS`  
    定义中止前尝试建立连接的时长。默认永不超时。

- `--background`  
    在提供基本用户凭据后于后台启动连接。使用此选项后，需要进一步与会话交互时使用 `openvpn3 session-manage`(1)。

- `--dco BOOL`  
    仅为此会话启用基于内核的数据通道卸载。这会将隧道网络流量移至内核内处理。这会改善网络流量处理，并将隧道网络流量的加密、解密和数据包认证移至内核内处理，而不是通过用户空间中的 OpenVPN 客户端进程传递。

    仅当 `openvpn3-linux` 在构建时启用此支持，此选项才可用。还要求 `ovpn-dco-v2` 内核模块可用。

# 另请参阅

“openvpn3(1)” “openvpn3-configs-list(1)” “openvpn3-session-acl(1)” “openvpn3-session-manage(1)” “openvpn3-session-stats(1)” “openvpn3-sessions-list(1)”

源文件：`openvpn3-session-start.1.en.gz`（来自 [openvpn3-client 27.2+dfsg-2](http://snapshot.debian.org/package/openvpn3-client/27.2+dfsg-2/)）

源文件最后更新：2026-12-14T11:28:01Z

转换为 HTML：2026-12-19T02:57:10Z