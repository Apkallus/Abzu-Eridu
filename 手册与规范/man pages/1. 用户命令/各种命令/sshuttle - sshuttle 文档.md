https://man.archlinux.org/man/extra/sshuttle/sshuttle.1.en

# sshuttle - sshuttle 文档

## 概要

```sh
sshuttle [options] -r [username@]sshserver[:port] <subnets ...>
```

## 描述

`sshuttle` 可从本机创建到任意可通过 SSH 连接的远程服务器的 VPN 连接，前提是该服务器安装了足够新的 Python。

本地机器必须具有 root 访问权限，服务器上可使用普通账户。

可以在单台客户端机器上同时多次运行 `sshuttle`，每次连接不同服务器，因此可同时处于多个 VPN 中。

若在路由器上运行，`sshuttle` 可为整个子网将流量转发到 VPN。

## 选项

- `<subnets>`  
    用于通过 VPN 路由的子网列表，格式为 `a.b.c.d[/width][port[-port]]`。有效示例包括 `1.2.3.4`（单个 IP 地址）和 `1.2.3.4/32`（等价于 `1.2.3.4`）、`1.2.3.0/24`（24 位子网，即子网掩码为 `255.255.255.0`）。指定子网 `0/0` 可匹配所有 IPv4 地址，`::/0` 可匹配所有 IPv6 地址。上述任一示例在追加端口或端口范围后仍有效，因此 `1.2.3.4:8000` 仅隧道化目标为 `1.2.3.4:8000` 的流量，而 `1.2.3.0/24:8000-9000` 将隧道化发往 `1.2.3.0/24` 子网中所有 IP 的 `8000` 到 `9000`（含）端口的流量。可提供主机名代替 IP 地址。若主机名解析到多个 IP，则包含所有 IP。若为主机名提供宽度，则该宽度应用于该主机名的所有 IP（前提是这些 IP 全为 IPv4 或全为 IPv6）。不能为同时解析到 IPv4 和 IPv6 的主机名提供宽度。有效示例为 `example.com`、`example.com:8000`、`example.com/24`、`example.com/24:8000` 和 `example.com:8000-9000`。

- `--method <auto|nat|nft|tproxy|pf|ipfw>`  
    指定 `sshuttle` 应使用哪种防火墙方法。对于 `auto`，`sshuttle` 尝试根据 `PATH` 中找到的内容猜测合适的方法。默认值为 `auto`。

- `-l <[ip:]port>, --listen=<[ip:]port>`  
    使用此 IP 地址和端口号作为透明代理端口。默认情况下，`sshuttle` 自动查找可用端口并监听 IP `127.0.0.1`（`localhost`），因此无需覆盖它，连接仅从本机代理，而不是从外部机器代理。若希望接受网络中其他机器的连接（例如在路由器上运行 `sshuttle`），尝试在内核中启用 IP 转发，然后使用 `--listen 0.0.0.0:0`。可使用解析为运行 `sshuttle` 的机器 IP 地址的任意名称，例如 `--listen localhost`。

    对于 `nft`、`tproxy` 和 `pf` 方法，这可以是 IPv6 地址。如需同时提供 IPv4 和 IPv6 地址，可使用逗号分隔值，例如 `--listen 127.0.0.1:0,[::1]:0`。

- `-H, --auto-hosts`  
    扫描远程主机名，并在 VPN 打开期间用匹配条目更新本地 `/etc/hosts` 文件。这比更改系统 DNS（`/etc/resolv.conf`）设置更好，原因有几点。首先，添加主机名时不附带域名，因此可 `ssh thatserver` 而不必担心本地域是否与远程域匹配。其次，若同时 `sshuttle` 进入多个 VPN，本来就不可能同时使用多个 DNS 服务器，但 `sshuttle` 会正确合并所有运行副本之间的 `/etc/hosts` 条目。第三，若仅通过 VPN 路由少数子网，可能更希望其余所有内容继续使用本地 DNS 服务器。

    `sshuttle` 尝试将主机名缓存存储在远程主机的 `~/.sshuttle.hosts` 中。类似地，当稍后启用 `--auto-hosts` 重新连接主机时，它会尝试读取该文件以快速填充主机列表。排查此功能时，在 `sshuttle` 未运行时尝试删除远程主机上的此文件。

- `-N, --auto-nets`  
    除命令行提供的子网外，询问服务器认为应路由哪些子网，并自动路由这些子网。建议自动取自服务器的路由表。落在通过 `-x` 排除的子网内的建议子网将被忽略。

    此功能不检测 IPv6 路由。需手动指定 IPv6 子网。例如，在命令行指定 `::/0` 子网以路由所有 IPv6 流量。

- `--dns`  
    捕获本地 DNS 请求并转发到远程 DNS 服务器。对本地系统任一 DNS 服务器（`/etc/resolv.conf`，以及若存在 `/run/systemd/resolve/resolv.conf`）的所有查询都将被拦截，并改为在隧道远端解析，若指定了 `--to-ns`，则使用该选项指定的 DNS。仅捕获发送到这些服务器 53 端口的明文 DNS 流量。

- `--no-flush-dns`  
    启动和关闭时跳过刷新 systemd DNS 解析器缓存。默认情况下，`sshuttle` 在 Linux 上刷新此缓存，以免缓存响应绕过 DNS 转发。自行管理缓存或 `systemd-resolved` 不可用时使用此选项。缓存 DNS 应答可能保留到过期或手动刷新。

- `--ns-hosts=<server1[,server2[,server3[...]]]>`  
    捕获发往指定服务器的本地 DNS 请求并转发到远程 DNS 服务器。与 `--dns` 相反，此标志允许指定要拦截其查询的 DNS 服务器，而不是拦截本地机器上的所有 DNS 流量。当只有某些 DNS 请求应在隧道远端解析时有用，例如与 `dnsmasq` 结合使用。

- `--to-ns=<server>`  
    启用远程 DNS 解析时要将请求转发到的 DNS。若未给出，`sshuttle` 将仅使用远端系统配置的解析器（通过远端 `/etc/resolv.conf`）进行解析。

- `--python`  
    指定远程 Python 解释器的名称/路径。默认使用远程系统 `PATH` 中的 `python3`（若 `python3` 失败则使用 `python`）。

- `-r <[username@]sshserver[:port]>, --remote=<[username@]sshserver[:port]>`  
    远程主机名以及可选的用户名和 SSH 端口号，用于连接远程服务器。例如 `example.com`、`<testuser@example.com>`、`<testuser@example.com>:2222` 或 `example.com:2244`。此主机名传给 `ssh`，因此会识别 `~/.ssh/config` 中配置的别名和设置。

- `-x <subnet>, --exclude=<subnet>`  
    显式排除此子网不转发。此选项格式与 `<subnets>` 选项相同。要排除多个子网，多次指定 `-x`。例如 `0/0 -x 1.2.3.0/24` 可转发除本地子网外的所有内容。

- `-X <file>, --exclude-from=<file>`  
    排除文件中指定的子网，每行一个子网。有大量子网需要排除时有用。

- `--no-auto-exclude`  
    不自动排除 SSH 端点转发。默认情况下，`sshuttle` 解析 `-r` 给出的主机（或配置的 `ProxyJump` 主机），并在 SSH 端口上排除其地址，使 SSH 连接本身不经过隧道。配置 `ProxyCommand` 时跳过此操作；此时使用 `-x`。

- `-v, --verbose`  
    打印更多会话信息。此选项可多次使用以增加详细程度。默认情况下，`sshuttle` 仅打印错误消息。

- `-e, --ssh-cmd`  
    用于连接远程服务器的命令。默认是 `ssh`。若 ssh 客户端位于非标准位置，或想为 `ssh` 命令提供额外选项，例如 `-e 'ssh -v'`，可使用此选项。

- `--remote-shell`  
    对于 Windows 目标，指定配置的远程 shell 程序替代事实上的 POSIX shell。除非使用 `git-bash` 之类，否则为 `cmd` 或 `powershell`。

- `--no-cmd-delimiter`  
    在远程主机调用 Python 前不添加双破折号 `--` 分隔符。当用于连接的 `ssh` 命令是不正确解释此分隔符的自定义命令时有用。

- `--seed-hosts`  
    逗号分隔的主机名列表，用于初始化 `--auto-hosts` 扫描算法。`--auto-hosts` 会轮询 `netstat` 输出以获取本地主机名列表，但使用此选项提供几个起始名称可加快速度。

    若使用此选项但不使用 `--auto-hosts`，则扫描并添加列出的主机名，但不再添加更多主机名。

- `--no-latency-control`  
    牺牲延迟以改善带宽基准。`ssh` 使用非常大的套接字缓冲区，如果开始大文件传输，可能使连接过载，从而使同一隧道内的其他会话变慢。通常 `sshuttle` 通过“充满度检查”避免此问题，只允许一定量的未完成数据同时缓冲。该量会适应链路（见 `--latency-buffer-size`），但单次传输获得的带宽仍可能少于不使用它时。此选项禁用延迟控制功能，最大化带宽使用。使用风险自负。

- `--latency-buffer-size`  
    设置延迟控制窗口的最小大小。默认值为 `32768`。只要给往返时间增加不超过约 30 ms，窗口就从该值增长，最大到 16 MiB。

- `--wrap=<num>`  
    在 `num` 之后重新开始计数通道编号。此选项仅用于测试。

- `-D, --daemon`  
    连接到远程服务器后自动转入后台。隐含 `--syslog`。

- `-s <file>, --subnets=<file>`  
    包含文件中指定的子网而不是在命令行指定。每行一个子网。

- `--syslog`  
    连接后，将所有日志消息发送到 `syslog(3)` 服务而不是 `stderr`。使用 `--daemon` 时隐含。

- `--pidfile=<pidfilename>`  
    使用 `--daemon` 时，将 `sshuttle` 的 pid 保存到 `pidfilename`。默认值为当前目录下的 `sshuttle.pid`。

- `--disable-ipv6`  
    对支持 IPv6 的方法（`nat`、`nft`、`tproxy` 和 `pf`）禁用 IPv6 支持。

- `--user=<user>`  
    仅对此 Linux 用户应用所有规则。仅 `nat` 方法支持。

- `--group=<group>`  
    仅对此 Linux 组应用所有规则。具有此组作为补充组的进程也会匹配。仅 `nat` 方法支持。

- `--firewall`  
    （仅内部使用）运行防火墙管理器。这是 `sshuttle` 中唯一必须以 root 运行的部分。若以非 root 用户启动 `sshuttle`，它会自动运行 `sudo` 或 `su` 启动防火墙管理器，但 `sshuttle` 核心仍以普通用户运行。

- `--hostwatch`  
    （仅内部使用）运行 `hostwatch` 守护进程。此进程在服务器端运行，为 `--auto-hosts` 选项收集主机名。单独使用此选项可更轻松调试和测试 `--auto-hosts` 功能。

- `--sudoers-no-modify`  
    `sshuttle` 向 `stdout` 打印配置，允许用户无需密码运行 `sshuttle`。此选项不安全，因为稍加巧妙即可允许用户无需密码以 root 运行任何命令。输出还包含建议的配置安装方法。

    使用 `--sudoers-user` 修改其适用的用户。

- `--sudoers-user`  
    设置用户名或带 `%group_name` 的组以进行无密码操作。默认当前用户。设为 `ALL` 表示所有用户（不推荐：参见上文 `--sudoers-no-modify` 文档中的安全说明）。仅与 `--sudoers-no-modify` 选项配合使用。

- `--no-sudo-pythonpath`  
    调用 `sudo`（或 `doas`）启动防火墙管理器时不设置 `PYTHONPATH`。默认将其设置为包含 `sshuttle` 包的目录。

- `-t <mark>, --tmark=<mark>`  
    `tproxy` 方法使用的选项：使用指定的流量标记。标记必须为十六进制值。默认 `0x01`。

- `--namespace=<name>`  
    （仅 Linux）在给定名称的网络命名空间中运行，名称见 `/var/run/netns`。不能与 `--namespace-pid` 组合。

- `--namespace-pid=<pid>`  
    （仅 Linux）在使用给定 pid 的进程所用的网络命名空间中运行。不能与 `--namespace` 组合。

- `-V, --version`  
    打印程序版本。

## 配置文件

上述所有选项可选择在配置文件中指定。

要使用例如 `/etc/sshuttle.conf` 中定义的选项运行 `sshuttle`，只需传入文件路径并在前面加 `@` 字符，例如 `@/etc/sshuttle.conf`。

当使用配置文件中定义的选项运行 `sshuttle` 时，除文件中的定义外，仍可通过命令行传递选项。若某选项同时定义在文件和命令行中，命令行中的值优先。

从文件读取的参数必须每行一个，如下所示：

```
value
--option1
value1
--option2
value2
```

选项及其值也可共享一行，如同在命令行中：

```
--option1 value1
-r user@example.com
```

配置文件支持注释以便人类可读的标注。例如：

```
# 公司内部 API
8.8.8.8/32
# 家庭 IoT
192.168.63.0/24
```

## 环境变量

可使用 `SSHUTTLE_ARGS` 环境变量指定命令行选项。若某选项同时定义在环境变量和命令行中，命令行中的值优先。

例如：

```sh
SSHUTTLE_ARGS="-e 'ssh -v' --dns" sshuttle -r example.com 0/0
```

## 示例

使用以下命令将所有 IPv4 TCP 流量通过远程（`-r`）主机 `example.com` 路由（根据所选 `--method`，也可能路由其他流量）。`0/0` 子网是 `0.0.0.0/0` 的简写，匹配所有 IPv4 地址。可向示例添加匹配所有 IPv6 地址的 `::/0` 子网。SSH 连接端点会自动排除转发。配置 `ProxyCommand` 时，自动排除会被跳过；使用 `-x` 手动排除所需地址。按 `Ctrl+C` 退出。若还要通过 `sshuttle` 路由 DNS 查询，尝试添加 `--dns`。添加或移除 `-v` 选项以查看更多或更少信息：

```console
$ sshuttle -r example.com 0/0
正在启动 sshuttle 代理（版本 ...）。
[本地 sudo] 密码：
fw: 正在启动防火墙，Python 版本 3.9.5
fw: 方法名 nat 已就绪。
c : 因 nat 方法不支持，IPv6 已禁用。
c : 方法：nat
c : IPv4：开启
c : IPv6：关闭（nat 方法不可用）
c : UDP：关闭（nat 方法不可用）
c : DNS：关闭（可用）
c : 用户：关闭（可用）
c : 要通过远程主机转发的子网（类型、IP、CIDR 掩码宽度、起始端口、结束端口）：
c :   (<AddressFamily.AF_INET: 2>, '0.0.0.0', 0, 0, 0)
c : 要从转发中排除的子网：
c :   (<AddressFamily.AF_INET: 2>, '127.0.0.1', 32, 0, 0)
c :   (<AddressFamily.AF_INET: 2>, '...', 32, 0, 0)
c : TCP 重定向器正在监听 ('127.0.0.1', 12299)。
c : 正在启动客户端，Python 版本 3.9.5
c : 正在连接到服务器...
user@example.com 的密码：
 s: 正在启动服务器，Python 版本 3.6.8
 s: 延迟控制设置 = True
 s: auto-nets:False
c : 已连接到服务器。
fw: 正在设置。
fw: iptables -w -t nat -N sshuttle-12299
fw: iptables -w -t nat -F sshuttle-12299
...
Accept: 192.168.42.121:60554 -> 77.141.99.22:22.
^C
c : 键盘中断：正在退出。
c : SW'unknown':Mux#1: 正在删除（剩余 1 个）
c : SW#7:192.168.42.121:60554: 正在删除（剩余 0 个）
```

连接到远程服务器，并自动猜测主机名和子网：

```console
$ sshuttle -vNHr example.com
正在启动 sshuttle 代理（版本 ...）。
[本地 sudo] 密码：
fw: 正在启动防火墙，Python 版本 3.9.5
fw: 方法名 nat 已就绪。
c : 因 nat 方法不支持，IPv6 已禁用。
c : 方法：nat
c : IPv4：开启
c : IPv6：关闭（nat 方法不可用）
c : UDP：关闭（nat 方法不可用）
c : DNS：关闭（可用）
c : 用户：关闭（可用）
c : 要通过远程主机转发的子网（类型、IP、CIDR 掩码宽度、起始端口、结束端口）：
c : 注意：更多要转发的子网可能由 --auto-nets 在下方添加。
c : 要从转发中排除的子网：
c :   (<AddressFamily.AF_INET: 2>, '127.0.0.1', 32, 0, 0)
c :   (<AddressFamily.AF_INET: 2>, '...', 32, 0, 0)
c : TCP 重定向器正在监听 ('127.0.0.1', 12300)。
c : 正在启动客户端，Python 版本 3.9.5
c : 正在连接到服务器...
user@example.com 的密码：
 s: 正在启动服务器，Python 版本 3.6.8
 s: 延迟控制设置 = True
 s: auto-nets:True
c : 已连接到服务器。
c : seed_hosts: []
 s: 可用路由：
 s:   77.141.99.0/24
fw: 正在设置。
fw: iptables -w -t nat -N sshuttle-12300
fw: iptables -w -t nat -F sshuttle-12300
...
c : Accept: 192.168.42.121:60554 -> 77.141.99.22:22.
^C
c : 键盘中断：正在退出。
c : SW'unknown':Mux#1: 正在删除（剩余 1 个）
c : SW#7:192.168.42.121:60554: 正在删除（剩余 0 个）
```

使用 `/etc/sshuttle.conf` 配置文件运行 `sshuttle`：

```console
$ sshuttle @/etc/sshuttle.conf
```

使用 `/etc/sshuttle.conf` 中定义的选项，但更详细：

```console
$ sshuttle @/etc/sshuttle.conf -vvv
```

覆盖 `/etc/sshuttle.conf` 中定义的远程服务器：

```console
$ sshuttle @/etc/sshuttle.conf -r otheruser@test.example.com
```

示例配置文件：

```
192.168.0.0/16
--remote
user@example.com
```

## 讨论

启动时，`sshuttle` 创建到 `-r` 选项指定服务器的 ssh 会话。

连接到远程服务器后，`sshuttle` 将其（Python）源代码上传到远端并在那里执行。因此无需在远程服务器上安装 `sshuttle`，客户端与服务器之间也永远不会出现 `sshuttle` 版本冲突。

与大多数 VPN 不同，`sshuttle` 转发会话而非数据包。也就是说，它使用内核透明代理（Linux 上的 `iptables` `REDIRECT` 规则）捕获出站 TCP 会话，然后在隧道另一端创建到原始目标的完全独立 TCP 会话。

数据包级转发（例如使用 Linux 上的 `tun/tap` 设备）乍看优雅，但会导致若干问题，尤其是“TCP over TCP”问题。TCP 协议从根本上依赖丢包来实现拥塞控制算法；若通过基于 TCP 的隧道（如 `ssh`）传递 TCP 数据包，内部 TCP 数据包永远不会被丢弃，因此内部 TCP 流的拥塞控制会完全失效，性能会非常糟糕。因此，基于数据包的 VPN（如 `IPsec` 和 `openvpn`）不能使用 `ssh` 或 `ssl` 这类基于 TCP 的加密流，而必须从头实现自己的加密，这非常复杂且容易出错。

`sshuttle` 的简洁性来自它可安全使用现有 ssh 加密隧道而不产生性能损失。它通过让客户端内核管理传入 TCP 流、服务器端内核管理传出 TCP 流来实现这一点；无需在两个独立流之间共享拥塞控制，因此基于 TCP 的隧道没有问题。

**另见：**

`ssh(1)`、`python(1)`

## 作者

Brian May

## 版权

2016, Brian May