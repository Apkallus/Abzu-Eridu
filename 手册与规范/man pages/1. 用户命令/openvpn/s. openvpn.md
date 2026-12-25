# `openvpn3` - OpenVPN 3 Linux - 管理命令行界面

[openvpn 官网](https://openvpn.net/community-docs/)

[community wiki](https://community.openvpn.net/)

[github](https://github.com/OpenVPN/openvpn3-linux/tree/master)
- [github 手册](https://github.com/OpenVPN/openvpn3-linux/tree/master/docs/man)

[debian 手册](https://manpages.debian.org/unstable/openvpn3-client/openvpn3.1.en.html)

## 概要

```sh
openvpn3 [ COMMAND ] [ OPTIONS ]
openvpn3 [ COMMAND ] -h | --help
openvpn3 -h | --help | help
```

## 描述

`openvpn3` 实用程序是用于管理和配置 OpenVPN 配置档案以及 VPN 会话的主要管理工具。

此实用程序基于“命令”方式，其中 `openvpn3` 的第一个参数始终是命令操作符。每个可用命令都有自己的一组选项。

https://manpages.debian.org/unstable/openvpn3-client/openvpn3-session-start.1.en.html

## 异常

### 服务器推送压缩设置

```log
Client -- ERROR --: Compression Error: server pushed compression settings that are not allowed and will result in a non-working connection.
Client INFO: Stopping VPN client
```

openvpn2 无异常，openvpn3 中断连接

## `openvpn3-session-start` - 启动 VPN 会话

### 概要

```sh
openvpn3 session-start [OPTIONS]
openvpn3 session-start -h | --help
```

### 使用

```sh
# 使用已导入的档案配置，或未导入的配置文件

# 旧版 #
sudo openvpn 路径.ovpn

# 新版 #
openvpn3 session-start --config 路径或配置
```
- 若成功 `Connected to ...`

### 描述

此命令启动新的 VPN 会话，即启动 VPN 客户端进程，收集所需凭据，连接到远程服务器，并在此主机上配置 VPN 接口，设置 VPN IP 地址、网络路由以及可能的 DNS 设置。

### 选项

- `-c CONFIG-FILE`, `--config CONFIG-FILE`  
    要启动的配置档案名称。`session-start` 命令首先在配置管理器中查找预加载的匹配配置档案名称。若未找到，则尝试加载并解析文件系统上的配置文件。
    
## `openvpn3-session-manage` - OpenVPN 3 Linux - VPN 会话管理

https://manpages.debian.org/unstable/openvpn3-client/openvpn3-session-manage.1.en.html

### 概要

```sh
openvpn3 session-manage [OPTIONS]
openvpn3 session-manage -h | --help
```

### 使用

```sh
openvpn3 session-manage --config 配置 --disconnect
```

### 描述

此命令管理正在运行的 VPN 会话。


- `-c CONFIG-NAME`, `--config CONFIG-NAME`  
    可代替 `--path` 使用，此时改为给出配置档案名称。`CONFIG_NAME` 必须是会话启动时处于活动状态的配置名称。可通过 `openvpn3 sessions-list` 查找可用的配置名称。

- `--restart`  
    这将触发 VPN 会话的完整重新连接。

- `-D`, `--disconnect`  
    这是最终的连接断开。这将在会话管理器中移除该会话。也可用于移除未能自行成功完成的残留 VPN 会话。断开后，若连接统计信息可用，则会将其输出到终端。



## `openvpn3-log` - 实时会话日志

https://github.com/OpenVPN/openvpn3-linux/blob/master/docs/man/openvpn3-log.1.rst

### 概要

```sh
openvpn3 log [OPTIONS]
openvpn3 log -h | --help
```

### 使用

```sh
# attach 连接以查看实时日志
openvpn3 log --config 配置 --log-level 6
```
- 在会话开始前即启动 `log`，显示 `Waiting for session to start...`

### 描述

此命令从各种日志发送方获取日志事件并输出到终端。运行此命令的用户必须事先已被授予这些日志事件的访问权限，否则不会产生任何输出。

通过 `openvpn3 log` 接收的日志事件与系统范围的 `openvpn3-service-log` 进程并行处理。

### 选项

- `--session-path SESSION-DBUS-PATH`  
    运行中 VPN 会话的 D-Bus 会话路径，用于获取日志事件。使用 `openvpn3 sessions-list` 获取可用的会话 D-Bus 路径列表。

- `-c CONFIG-NAME`, `--config CONFIG-NAME`  
    可代替 `--session-path` 使用，此时改为给出配置档案名称。

- `--log-level LEVEL`  
    设置日志事件的日志详细程度。有效值为 `0` 到 `6`。值越高，日志事件越详细。日志级别 `6` 将包含所有调试事件。

## `openvpn3-configs-list` - OpenVPN 3 Linux - 列出配置档案

https://manpages.debian.org/unstable/openvpn3-client/openvpn3-configs-list.1.en.html

### 概要

```sh
openvpn3 configs-list -h | --help
```

### 描述

列出所有已导入的 VPN 配置档案，包括配置名称和 D-Bus 配置路径。仅列出用户已被授予访问权限或拥有的配置档案。

## openvpn3-config-manage - OpenVPN 3 Linux - 配置档案管理

https://manpages.debian.org/unstable/openvpn3-client/openvpn3-config-manage.1.en.html

### 概要

```sh
openvpn3 config-manage -o DBUS-PATH | --path DBUS-PATH | --config CONFIG-NAME [OPTIONS]
openvpn3 config-manage -h | --help
```

### 使用

```sh
# 修改导入的配置，兼容旧版的服务器推送压缩
openvpn3 config-manage --config 配置 --allow-compression asym
```
- 配置参数可使用 `TAB` 快速选择
- 设置日志等级到档案，或仅在 `log` 命令时传递参数

### 描述

管理已导入配置档案的设置。这允许覆盖原始配置档案的部分内容。注意这不会反映在 `openvpn3 config-dump` 的输出中。使用 `openvpn3 config-manage --show` 查看现有覆盖。
> 注意，仅覆盖部分选项。无法覆盖但被 `openvpn` 支持的参数需编辑 `ovpn` 配置文件

### 选项

- `-c CONFIG-NAME`, `--config CONFIG-NAME`  
    可代替 `--path` 使用，此时改为给出配置档案名称。可通过 `openvpn3 configs-list` 查找可用的配置名称。

- `--allow-compression ARG`  
    这控制客户端是否允许客户端与服务器之间的流量压缩。有效参数值：

    - `no`  
        完全不压缩

    - `asym`  
        仅允许服务器发送压缩数据

    - `yes`  
        客户端和服务器均可使用压缩

    > 旧版默认允许，新版默认禁止。需手动修改配置文件允许

- `--log-level LEVEL`  
    覆盖默认日志级别。若配置文件不包含 `--verb` 选项，默认日志级别为 `3`。此覆盖将优先于任何其他日志详细程度设置。有效值在 `1` 到 `6` 之间。

## `openvpn3-config-import` - OpenVPN 3 Linux - 配置文件导入器

https://manpages.debian.org/unstable/openvpn3-client/openvpn3-config-import.1.en.html

### 概要

```sh
openvpn3 config-import -c FILE | --config FILE [-n NAME | --name NAME] [-p | --persistent]
openvpn3 config-import -h | --help
```

### 使用

```sh
# 导入配置，并持久化
openvpn3 config-import --config 配置 --persistent
```

### 描述

任何 VPN 连接都基于 VPN 配置档案，这些档案由 **OpenVPN 3 配置管理器**管理。`openvpn3 config-import` 命令可将配置文件预加载到配置管理器中，从而可在导入的配置之上添加额外的主机特定调整，此外还可向其他用户授予该档案的访问权限。

### 选项

- `-c FILE, --config FILE`  
    要导入的配置档案的文件名

- `-n NAME, --name NAME`  
    每个配置档案带有一个人类可读的名称。默认值为配置档案文件名，但可在导入时使用此选项进行修改。

- `-p, --persistent`  
    默认情况下，配置档案仅保存在内存中，配置管理器服务重启时会被清除。添加此选项后，档案变为持久化，每次配置管理器启动时将自动加载。
