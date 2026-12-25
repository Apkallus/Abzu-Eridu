https://manpages.debian.org/unstable/openvpn3-client/openvpn3.1.en.html

# `openvpn3` - OpenVPN 3 Linux - 管理命令行界面

# 概要

```sh
openvpn3 [ COMMAND ] [ OPTIONS ]
openvpn3 [ COMMAND ] -h | --help
openvpn3 -h | --help | help
```

# 描述

`openvpn3` 实用程序是用于管理和配置 OpenVPN 配置档案以及 VPN 会话的主要管理工具。

此实用程序基于“命令”方式，其中 `openvpn3` 的第一个参数始终是命令操作符。每个可用命令都有自己的一组选项。

# 命令

- `version`  
    显示 OpenVPN 3 版本信息

## 配置管理

- `config-import`  
    导入配置档案

- `config-manage`  
    管理配置属性

- `config-acl`  
    管理配置的访问控制列表

- `config-dump`  
    显示/转储配置档案

- `config-remove`  
    移除可用的配置档案

- `configs-list`  
    列出所有可用的配置档案

## 会话管理

- `session-start`  
    启动新的 VPN 会话

- `session-manage`  
    管理 VPN 会话

- `session-auth`  
    查看正在进行的会话认证并与之交互

- `session-acl`  
    管理会话的访问控制列表

- `session-stats`  
    显示会话统计信息

- `sessions-list`  
    列出可用的 VPN 会话

## 日志命令

- `log`  
    在日志事件发生时接收它们

# 另请参阅

“openvpn2(1)” “openvpn3-admin(8)” “openvpn3-config-acl(1)” “openvpn3-config-dump(1)” “openvpn3-config-import(1)” “openvpn3-config-manage(1)” “openvpn3-config-remove(1)” “openvpn3-configs-list(1)” “openvpn3-log(1)” “openvpn3-session-acl(1)” “openvpn3-session-auth(1)” “openvpn3-session-manage(1)” “openvpn3-session-start(1)” “openvpn3-session-stats(1)” “openvpn3-sessions-list(1)”

源文件：`openvpn3.1.en.gz`（来自 [openvpn3-client 27.2+dfsg-2](http://snapshot.debian.org/package/openvpn3-client/27.2+dfsg-2/)）

源文件最后更新：2026-12-14T11:28:01Z

转换为 HTML：2026-12-19T02:57:10Z