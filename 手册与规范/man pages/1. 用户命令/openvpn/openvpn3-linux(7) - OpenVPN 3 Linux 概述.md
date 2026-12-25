https://manpages.debian.org/unstable/openvpn3-client/openvpn3-linux.7.en.html

# `openvpn3-linux` - OpenVPN 3 Linux 概述

## 描述

OpenVPN 3 Linux 是一个 OpenVPN 平台，构建于较新 Linux 发行版可用的能力之上。与更经典的 OpenVPN 2.x 代相比，OpenVPN 3 Linux 涵盖 VPN 配置和会话生命周期的更多方面。

快速比较：OpenVPN 2.x 是单个进程，负责单个 VPN 会话。OpenVPN 2.x 本身没有配置或会话管理，它依赖 `systemd` 的 `openvpn-client@.service` 和 `openvpn-server@.service` 单元文件、Network Manager OpenVPN 插件或其他第三方管理工具。

除 VPN 隧道本身外，OpenVPN 3 Linux 还提供完整的配置和会话管理。例如，它内置权限分离和执行模型，以提高进程安全性。这允许非特权用户启动自己的 VPN 会话并自行管理。VPN 配置文件可与系统上的其他用户共享，也可保持私有。

通过此权限分离模型，VPN 隧道的网络配置方面拆分到独立进程中，该进程以尽可能少的权限运行。实际上，这意味着它只能进行网络配置更改。此网络配置服务还能够开箱即用地设置 DNS 解析器。OpenVPN 2.x 要执行此操作，需要运行额外脚本或使用特定插件来触发系统上的此类更新。

借助此架构，OpenVPN 3 Linux 拆分为多个相互独立运行的服务。这些服务称为*后端服务*。与这些服务的交互通过所谓的*用户前端*进行。

## 用户前端

有多种用户前端工具，用于与 OpenVPN 3 Linux 的各个组件交互。

- `openvpn2`  
    此工具旨在与更经典的 `openvpn(8)` 命令行大致相似，区别在于它仅处理客户端相关选项。

- `openvpn3`  
    这是管理 OpenVPN 3 Linux 所有可用功能的主要工具，其用户界面不同于 `openvpn2(1)` 或 `openvpn(8)`。在安装了 `bash-completion` 集成的系统上，`openvpn3` 使用的几乎每个命令、选项和参数都会获得自动补全帮助。

- `openvpn3-admin`  
    此工具主要面向系统管理员，提供用于管理各种 OpenVPN 3 D-Bus 服务的接口。详情请参见 `openvpn3-admin(8)`。

- `openvpn3-session@.service`（`openvpn3-systemd`）  
    可使用 `openvpn3-session@.service` 服务单元，通过 `systemctl(1)` 直接启动和管理 VPN 会话。这还使 VPN 会话能够在系统启动期间自动启动。此服务单元使用辅助工具 `openvpn3-systemd(1)`，该工具充当 OpenVPN 3 Linux 服务与 `systemd` 之间的粘合层。

此外，还提供 Python 3 模块，因此只需少量额外工作即可编写自己的 OpenVPN 3 前端。`openvpn2` 和 `openvpn3-systemd` 都是使用此 OpenVPN 3 Python 模块的 Python 3 脚本。

## OpenVPN 3 D-Bus 服务

前端接口与按需自动启动的服务通信；这些服务通常在不使用时停止运行。共有多个服务，每个服务仅负责相当小的一组功能。

- Configuration Manager（`openvpn3-service-configmgr`）  
    此服务仅负责管理系统上所有用户的 VPN 配置档案。它内置访问控制列表机制，确保只有获授权用户才能访问所需信息。

    D-Bus 名称：`net.openvpn.v3.configuration`

- Session Manager（`openvpn3-service-sessionmgr`）  
    此服务负责管理系统上正在运行的 OpenVPN 会话。它也有自己的一组访问控制列表机制，可授予系统上的用户访问其他用户启动的 VPN 会话的权限。默认行为是仅允许启动 VPN 会话的用户管理和访问该会话。

    D-Bus 名称：`net.openvpn.v3.sessions`

- VPN Client Backend（`openvpn3-service-client`）  
    这是核心 VPN 客户端。每个活动 VPN 会话将运行一个此类进程。

    D-Bus 名称：`net.openvpn.v3.backends.be${PID}`

- VPN Backend Starter（`openvpn3-service-backendstart`）  
    这是会话管理器用于启动新 VPN 后端服务的辅助服务。当请求启动客户端配置档案时，它将为每个 VPN 会话启动一个 `openvpn3-service-client` 进程。

    D-Bus 名称：`net.openvpn.v3.backends`

- Network Configuration（`openvpn3-service-netcfg`）  
    这是权限最高的 D-Bus 服务，供后端 VPN 客户端进程使用。它负责创建和管理虚拟网络接口、配置 IP 地址和路由，并处理 DNS 设置。

    D-Bus 名称：`net.openvpn.v3.netcfg`

- Logging（`openvpn3-service-log`）  
    此服务负责接收上述所有服务的日志事件，并确保正确记录这些事件。记录到终端、日志文件还是 syslog，取决于配置。默认使用 syslog 集成启动此服务。

    D-Bus 名称：`net.openvpn.v3.log`

上述所有服务都是系统总线上的 D-Bus 服务。它们都会在需要时自动启动。

## D-Bus 策略

D-Bus 强制执行策略，该策略定义谁可以访问哪个 D-Bus 服务，以及该服务提供的哪些功能、对象和属性。

默认的 OpenVPN 3 Linux 策略位于 `/usr/share/dbus-1/system.d` 中以 `net.openvpn.v3` 为前缀的多个文件中。OpenVPN 3 Linux 提供的默认策略允许系统上的所有用户加载、启动和管理自己的 OpenVPN 配置档案与 VPN 会话。

当前端请求服务时，所有 D-Bus 服务都会自动启动。每个服务都有自己的 D-Bus 服务定义，可在 `/usr/share/dbus-1/system-services/net.openvpn.v3.*.service` 中找到。

当 OpenVPN 3 Linux D-Bus 服务空闲一段时间，且无需保留内存中的任何数据时，它将自动停止运行。各服务的默认空闲时间请参见对应手册页。

## 与 OpenVPN 2.x 的兼容性

OpenVPN 3 与 OpenVPN 2.x 中的大多数客户端选项基本兼容。但在一些重要细节上存在差异。

- 不支持 `TAP`  
    OpenVPN 3 不支持 `TAP` 接口，仅支持 `TUN` 接口。这是有意设计，因为所有提供 VPN API 的操作系统平台（Apple iOS、macOS、Android、Microsoft Universal Windows Platform）都仅支持 `TUN` 接口。

- 不支持 `--fragment`  
    虽然已认可此功能的用例，但该功能并不容易实现；目前正在研究替代方案，在不使用 `--fragment` 的情况下提供大致等同的用户体验，届时将自动配置。如果替代方案不可行，最终可能会实现此功能。

- 当前不支持 `PKCS#11`  
    这是一项较大的任务，将在后续处理；但会尝试更好地集成到整个 Linux 平台，而不是提供 OpenVPN 专用实现。

这些是用户会注意到的最明显功能。随着收到更多反馈，此列表可能会扩展。

## 另请参见

- `openvpn2(1)`
- `openvpn3(1)`
- `openvpn3-admin-init-config(8)`
- `openvpn3-service-backendstart(8)`
- `openvpn3-service-client(8)`
- `openvpn3-service-configmgr(8)`
- `openvpn3-service-log(8)`
- `openvpn3-service-netcfg(8)`
- `openvpn3-service-sessionmgr(8)`
- `openvpn3-systemd(8)`

---

Source file: 	openvpn3-linux.7.en.gz (from openvpn3-client 27.2+dfsg-2)
Source last updated: 	2026-12-14T11:28:01Z
Converted to HTML: 	2026-12-19T02:57:10Z 