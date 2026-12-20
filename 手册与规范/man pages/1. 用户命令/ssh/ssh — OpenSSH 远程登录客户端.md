https://man.openbsd.org/ssh

# `ssh` — OpenSSH 远程登录客户端

## 概要

```text
ssh [-46AaCfGgKkMNnqsTtVvXxYyZ] [-B bind_interface] [-b bind_address] [-c cipher_spec] [-D [bind_address:]port] [-E log_file] [-e escape_char] [-F configfile] [-I pkcs11] [-i identity_file] [-J destination] [-L address] [-l login_name] [-m mac_spec] [-O ctl_cmd] [-o option] [-P tag] [-p port] [-R address] [-S ctl_path] [-W host:port] [-w local_tun[:remote_tun]] destination [command [argument ...]]

ssh [-Q query_option]
```

## 描述

`ssh`（SSH 客户端）是用于登录远程机器并在远程机器上执行命令的程序。它旨在通过不安全网络在两台不受信任的主机之间提供安全的加密通信。X11 连接、任意 TCP 端口和 Unix 域套接字也可通过安全通道转发。

`ssh` 连接到指定 `destination` 并登录，`destination` 可指定为 `[user@]hostname` 或形式为 `ssh://[user@]hostname[:port]` 的 URI。用户必须使用多种方法之一向远程机器证明身份（见下文）。

如果指定 `command`，则将在远程主机上执行该命令，而不是登录 shell。完整命令行可指定为 `command`，也可带有附加参数。如果提供参数，则在发送到服务器执行之前，这些参数将以空格分隔追加到命令后。

选项如下：

- `-4`  
    强制 `ssh` 仅使用 IPv4 地址。

- `-6`  
    强制 `ssh` 仅使用 IPv6 地址。

- `-A`  
    启用来自认证代理（如 `ssh-agent(1)`）的连接转发。也可在配置文件中按主机指定。

    应谨慎启用代理转发。能够绕过远程主机文件权限（针对代理的 Unix 域套接字）的用户可通过转发连接访问本地代理。攻击者无法从代理获取密钥材料，但可对密钥执行操作，从而使用加载到代理中的身份进行认证。更安全的替代方案可能是使用跳板主机（见 `-J`）。

- `-a`  
    禁用认证代理连接的转发。

- `-B bind_interface`  
    在尝试连接到目标主机之前，绑定到 `bind_interface` 的地址。仅在具有多个地址的系统上有用。

- `-b bind_address`  
    使用本地机器上的 `bind_address` 作为连接的源地址。仅在具有多个地址的系统上有用。

- `-C`  
    请求压缩所有数据（包括标准输入、标准输出、标准错误以及转发的 X11、TCP 和 Unix 域连接的数据）。压缩算法与 `gzip(1)` 使用的算法相同。在调制解调器线路和其他慢速连接上压缩是可取的，但在快速网络上只会降低速度。默认值可在配置文件中按主机设置；参见 `ssh_config(5)` 中的 `Compression` 选项。

- `-c cipher_spec`  
    选择用于加密会话的密码规范。`cipher_spec` 是以逗号分隔的密码列表，按优先顺序排列。详情参见 `ssh_config(5)` 中的 `Ciphers` 关键字。

- `-D [bind_address:]port`  
    指定本地“动态”应用级端口转发。其工作方式是分配一个套接字来监听本地侧的 `port`，可选绑定到指定 `bind_address`。每当建立到该端口的连接时，连接通过安全通道转发，然后使用应用协议确定从远程机器连接到何处。目前支持 SOCKS4 和 SOCKS5 协议，`ssh` 将充当 SOCKS 服务器。仅 root 可转发特权端口。动态端口转发也可在配置文件中指定。

    IPv6 地址可通过将地址括在方括号中指定。仅超级用户可转发特权端口。默认情况下，本地端口按 `GatewayPorts` 设置绑定。但是，可使用显式 `bind_address` 将连接绑定到特定地址。`bind_address` 为 `localhost` 表示监听端口仅绑定供本地使用，而空地址或 `*` 表示该端口应可从所有接口访问。

- `-E log_file`  
    将调试日志追加到 `log_file`，而不是标准错误。

- `-e escape_char`  
    设置带 pty 会话的转义字符（默认：`~`）。转义字符仅在行首识别。转义字符后跟点（`.`）关闭连接；后跟 control-Z 挂起连接；后跟自身发送一次转义字符。将字符设为 `none` 可禁用所有转义，并使会话完全透明。

- `-F configfile`  
    指定替代的每用户配置文件。如果在命令行上给出配置文件，则将忽略系统级配置文件（`/etc/ssh/ssh_config`）。每用户配置文件的默认值为 `~/.ssh/config`。如果设为 `none`，则不读取任何配置文件。

- `-f`  
    请求 `ssh` 在命令执行前转入后台。如果 `ssh` 将询问密码或口令短语，但用户希望其在后台运行，则此选项有用。此选项隐含 `-n`。在远程站点启动 X11 程序的推荐方式是使用类似 `ssh -f host xterm` 的命令。

    如果配置选项 `ExitOnForwardFailure` 设为 `yes`，则以 `-f` 启动的客户端将等待所有远程端口转发成功建立后再转入后台。详情参见 `ssh_config(5)` 中 `ForkAfterAuthentication` 的描述。

- `-G`  
    使 `ssh` 在评估 `Host` 和 `Match` 块后打印其配置并退出。

- `-g`  
    允许远程主机连接到本地转发端口。如果在复用连接上使用，则必须在主进程上指定此选项。

- `-I pkcs11`  
    指定 `ssh` 应使用的 PKCS#11 共享库，以与提供用户认证密钥的 PKCS#11 令牌通信。

- `-i identity_file`  
    选择用于读取公钥认证身份（私钥）的文件。也可指定公钥文件，以便在本地不存在私钥文件时使用加载到 `ssh-agent(1)` 中的对应私钥。默认值为 `~/.ssh/id_rsa`、`~/.ssh/id_ecdsa`、`~/.ssh/id_ecdsa384_sk`、`~/.ssh/id_ecdsa_sk`、`~/.ssh/id_ed25519`、`~/.ssh/id_ed25519_sk`、`~/.ssh/id_mldsa44_ed25519` 和 `~/.ssh/id_mldsa87_p384`。身份文件也可在配置文件中按主机指定。可指定多个 `-i` 选项（以及配置文件中指定多个身份）。如果未通过 `CertificateFile` 指令显式指定证书，则 `ssh` 还会尝试从身份文件名后附加 `-cert.pub` 得到的文件名加载证书信息。

- `-J destination`  
    先与由 `destination` 描述的跳板主机建立 `ssh` 连接，然后从该处建立到最终目标的 TCP 转发，从而连接到目标主机。多个跳板跳点可用逗号分隔指定。IPv6 地址可通过将地址括在方括号中指定。这是指定 `ProxyJump` 配置指令的快捷方式。注意，命令行提供的配置指令通常应用于目标主机，而不是任何指定的跳板主机。使用 `~/.ssh/config` 为跳板主机指定配置。

- `-K`  
    启用基于 GSSAPI 的认证，并将 GSSAPI 凭据转发（委托）到服务器。

- `-k`  
    禁用将 GSSAPI 凭据转发（委托）到服务器。

-   
    ```
    -L [bind_address:]port:host:hostport
    -L [bind_address:]port:remote_socket
    -L local_socket:host:hostport
    -L local_socket:remote_socket
    ```
    
    指定将本地（客户端）主机上给定 TCP 端口或 Unix 套接字的连接转发到远程侧的给定主机和端口或 Unix 套接字。其工作方式是分配一个套接字来监听本地侧的 TCP `port`（可选绑定到指定 `bind_address`）或 Unix 套接字。每当建立到本地端口或套接字的连接时，该连接通过安全通道转发，并从远程机器建立到 `host` 端口 `hostport` 或 Unix 套接字 `remote_socket` 的连接。

    端口转发也可在配置文件中指定。仅超级用户可转发特权端口。IPv6 地址可通过将地址括在方括号中指定。

    默认情况下，本地端口按 `GatewayPorts` 设置绑定。但是，可使用显式 `bind_address` 将连接绑定到特定地址。`bind_address` 为 `localhost` 表示监听端口仅绑定供本地使用，而空地址或 `*` 表示该端口应可从所有接口访问。

- `-l login_name`  
    指定在远程机器上登录的用户。也可在配置文件中按主机指定。

- `-M`  
    将 `ssh` 客户端置于连接共享的“主”模式。多个 `-M` 选项将 `ssh` 置于“主”模式，但在每次改变复用状态的操作（例如打开新会话）之前，需要使用 `ssh-askpass(1)` 进行确认。详情参见 `ssh_config(5)` 中 `ControlMaster` 的描述。

- `-m mac_spec`  
    以逗号分隔的 MAC（消息认证码）算法列表，按优先顺序指定。详情参见 `ssh_config(5)` 中的 `MACs` 关键字。

- `-N`  
    不执行远程命令。仅用于转发端口时有用。详情参见 `ssh_config(5)` 中 `SessionType` 的描述。

- `-n`  
    将标准输入重定向自 `/dev/null`（实际上阻止从标准输入读取）。当 `ssh` 在后台运行时必须使用此选项。常见技巧是使用此选项在远程机器上运行 X11 程序。例如，`ssh -n shadows.cs.hut.fi emacs &` 将在 `shadows.cs.hut.fi` 上启动 emacs，X11 连接将自动通过加密通道转发。`ssh` 程序将转入后台。（如果 `ssh` 需要询问密码或口令短语，则此方法无效；另见 `-f` 选项。）详情参见 `ssh_config(5)` 中 `StdinNull` 的描述。

- `-O ctl_cmd`  
    控制活动的连接复用主进程。指定 `-O` 选项时，解释 `ctl_cmd` 参数并传递给主进程。有效命令如下：

    - `check`  
        检查主进程是否正在运行。

    - `conninfo`  
        报告主连接的信息。

    - `channels`  
        报告打开通道的信息。

    - `forward`  
        请求转发而不执行命令。

    - `cancel`  
        取消转发。

    - `proxy`  
        以代理模式连接到正在运行的复用主进程。

    - `exit`  
        请求主进程退出。

    - `stop`  
        请求主进程停止接受进一步复用请求。

- `-o option`  
    可用于以配置文件格式给出选项。对于没有单独命令行标志的选项，此选项很有用。选项及其值的完整详情参见 `ssh_config(5)`。

- `-P tag`  
    指定可用于在 `ssh_config(5)` 中选择配置的标签名。详情参见 `ssh_config(5)` 中的 `Tag` 和 `Match` 关键字。

- `-p port`  
    要连接的远程主机端口。可在配置文件中按主机指定。

- `-Q query_option`  
    查询以下功能之一支持的算法：

    - `addressfamily`  
        支持的地址族

    - `cipher`  
        支持的对称密码

    - `cipher-auth`  
        支持认证加密的对称密码

    - `help`  
        支持与 `-Q` 标志一起使用的查询词

    - `mac`  
        支持的消息完整性代码

    - `kex`  
        密钥交换算法

    - `key`  
        密钥类型

    - `key-ca-sign`  
        证书的有效 CA 签名算法

    - `key-cert`  
        证书密钥类型

    - `key-plain`  
        非证书密钥类型

    - `key-sig`  
        所有密钥类型和签名算法

    - `protocol-version`  
        支持的 SSH 协议版本

    - `sig`  
        支持的签名算法

    或者，`ssh_config(5)` 或 `sshd_config(5)` 中任何接受算法列表的关键字都可用作对应 `query_option` 的别名。

- `-q`  
    安静模式。抑制大多数警告和诊断消息。

-   
    ```
    -R [bind_address:]port:host:hostport
    -R [bind_address:]port:local_socket
    -R remote_socket:host:hostport
    -R remote_socket:local_socket
    -R [bind_address:]port
    ```
    
    指定将远程（服务器）主机上给定 TCP 端口或 Unix 套接字的连接转发到本地侧。

    其工作方式是分配一个套接字来监听远程侧的 TCP `port` 或 Unix 套接字。每当建立到该端口或 Unix 套接字的连接时，该连接通过安全通道转发，并从本地机器建立到由 `host` 端口 `hostport` 或 `local_socket` 指定的显式目标；如果未指定显式目标，则 `ssh` 将充当 SOCKS 4/5 代理，并将连接转发到远程 SOCKS 客户端请求的目标。

    端口转发也可在配置文件中指定。仅当以 root 身份登录远程机器时才能转发特权端口。IPv6 地址可通过将地址括在方括号中指定。

    默认情况下，服务器上的 TCP 监听套接字仅绑定到回环接口。可通过指定 `bind_address` 覆盖。空 `bind_address` 或地址 `*` 表示远程套接字应监听所有接口。指定远程 `bind_address` 仅在服务器的 `GatewayPorts` 选项启用时才能成功（见 `sshd_config(5)`）。

    如果 `port` 参数为 `0`，则监听端口将在服务器上动态分配，并在运行时报告给客户端。与 `-O forward` 一起使用时，分配的端口将打印到标准输出。

- `-S ctl_path`  
    指定用于连接共享的控制套接字位置，或字符串 `none` 禁用连接共享。详情参见 `ssh_config(5)` 中 `ControlPath` 和 `ControlMaster` 的描述。

- `-s`  
    可用于请求在远程系统上调用子系统。子系统便于将 SSH 用作其他应用程序的安全传输（例如 `sftp(1)`）。子系统指定为远程命令。详情参见 `ssh_config(5)` 中 `SessionType` 的描述。

- `-T`  
    禁用伪终端分配。

- `-t`  
    强制分配伪终端。可用于在远程机器上执行任意基于屏幕的程序，非常有用，例如实现菜单服务。多个 `-t` 选项强制分配 tty，即使 `ssh` 没有本地 tty。

- `-V`  
    显示版本号并退出。

- `-v`  
    详细模式。使 `ssh` 打印关于其进度的调试消息。有助于调试连接、认证和配置问题。多个 `-v` 选项增加详细程度。最大为 3。

- `-W host:port`  
    请求将客户端上的标准输入和输出通过安全通道转发到 `port` 上的 `host`。隐含 `-N`、`-T`、`ExitOnForwardFailure` 和 `ClearAllForwardings`，但可在配置文件中或使用 `-o` 命令行选项覆盖。

- `-w local_tun[:remote_tun]`  
    请求在客户端（`local_tun`）和服务器（`remote_tun`）之间使用指定的 `tun(4)` 设备进行隧道设备转发。

    设备可通过数字 ID 或关键字 `any` 指定，`any` 使用下一个可用隧道设备。如果未指定 `remote_tun`，则默认为 `any`。另见 `ssh_config(5)` 中的 `Tunnel` 和 `TunnelDevice` 指令。

    如果未设置 `Tunnel` 指令，则将其设置为默认隧道模式 `point-to-point`。如果需要不同的 `Tunnel` 转发模式，应在 `-w` 之前指定。

- `-X`  
    启用 X11 转发。也可在配置文件中按主机指定。

    应谨慎启用 X11 转发。能够绕过远程主机文件权限（针对用户的 X 授权数据库）的用户可通过转发连接访问本地 X11 显示。攻击者随后可能执行击键监控等活动。

    因此，默认情况下 X11 转发受 X11 SECURITY 扩展限制。详情参见 `ssh` 的 `-Y` 选项和 `ssh_config(5)` 中的 `ForwardX11Trusted` 指令。

- `-x`  
    禁用 X11 转发。

- `-Y`  
    启用受信任的 X11 转发。受信任的 X11 转发不受 X11 SECURITY 扩展控制。

- `-y`  
    使用 `syslog(3)` 系统模块发送日志信息。默认情况下，此信息发送到标准错误。

- `-Z`  
    按优先顺序列出将尝试用于向指定目标认证的公钥并退出。

`ssh` 还可从每用户配置文件和系统级配置文件获取配置数据。文件格式和配置选项在 `ssh_config(5)` 中描述。

## 认证

OpenSSH SSH 客户端支持 SSH 协议 2。

可用的认证方法有：基于 GSSAPI 的认证、基于主机的认证、公钥认证、键盘交互式认证和密码认证。认证方法按上述顺序尝试，但可使用 `PreferredAuthentications` 更改默认顺序。

基于主机的认证工作方式如下：如果用户登录所用的机器列在远程机器的 `/etc/hosts.equiv` 或 `/etc/shosts.equiv` 中，用户为非 root 且两侧用户名相同，或者远程机器上用户主目录中的 `~/.rhosts` 或 `~/.shosts` 文件存在并包含一行，该行包含客户端机器名和该机器上的用户名，则考虑允许该用户登录。此外，服务器*必须*能够验证客户端的主机密钥（见下文 `/etc/ssh/ssh_known_hosts` 和 `~/.ssh/known_hosts` 的描述），才允许登录。此认证方法可消除由 IP 欺骗、DNS 欺骗和路由欺骗导致的安全漏洞。［管理员注意：`/etc/hosts.equiv`、`~/.rhosts` 以及 `rlogin`/`rsh` 协议整体上本质上不安全，如果需要安全性，应禁用。］

公钥认证工作方式如下：该方案基于公钥密码学，使用加密和解密由不同密钥完成的密码系统，并且从加密密钥推导解密密钥不可行。其思想是每个用户为认证目的创建公钥/私钥对。服务器知道公钥，只有用户知道私钥。`ssh` 自动实现公钥认证协议，使用 `ECDSA`、`Ed25519` 或 `RSA` 算法之一。

`~/.ssh/authorized_keys` 文件列出允许登录的公钥。用户登录时，`ssh` 程序告诉服务器它希望使用哪个密钥对进行认证。客户端证明其可访问私钥，服务器检查对应公钥是否被授权接受该账户。

服务器可在使用其他方法完成认证后，将阻止公钥认证成功的错误告知客户端。可通过将 `LogLevel` 提高到 `DEBUG` 或更高（例如使用 `-v` 标志）查看这些错误。

用户通过运行 `ssh-keygen(1)` 创建密钥对。该程序将私钥存储在用户主目录中的以下文件里，并将公钥存储在同一目录下、文件名额外带有 `.pub` 后缀的文件中：

| 私钥文件 | 算法 |
|---|---|
| `~/.ssh/id_ecdsa` | `ECDSA` |
| `~/.ssh/id_ecdsa384_sk` | 认证器托管的 `ECDSA`（NIST-P384） |
| `~/.ssh/id_ecdsa_sk` | 认证器托管的 `ECDSA` |
| `~/.ssh/id_ed25519` | `Ed25519` |
| `~/.ssh/id_ed25519_sk` | 认证器托管的 `Ed25519` |
| `~/.ssh/id_mldsa44_ed25519` | `MLDSA44-ED25519` |
| `~/.ssh/id_mldsa87_p384` | `MLDSA87-P384` |
| `~/.ssh/id_rsa` | `RSA` |

然后，用户应将公钥复制到远程机器上其主目录中的 `~/.ssh/authorized_keys`。`authorized_keys` 文件对应于传统的 `~/.rhosts` 文件，每行一个密钥，尽管行可能非常长。此后，用户无需提供密码即可登录。

公钥认证的一种变体是证书认证：使用签名证书而非一组公钥/私钥。其优点是可使用单个受信任的认证机构代替许多公钥/私钥。详情参见 `ssh-keygen(1)` 的 CERTIFICATES 章节。

使用公钥或证书认证最方便的方式可能是配合认证代理。详情参见 `ssh-agent(1)` 以及（可选）`ssh_config(5)` 中的 `AddKeysToAgent` 指令。

键盘交互式认证工作方式如下：服务器发送任意“质询”文本并提示响应，可能多次。键盘交互式认证的示例包括 BSD 认证（见 `login.conf(5)`）和 PAM（某些非 OpenBSD 系统）。

最后，如果其他认证方法失败，`ssh` 会提示用户输入密码。密码发送到远程主机进行检查；但由于所有通信均加密，网络上的监听者无法看到密码。

`ssh` 自动维护并检查一个数据库，其中包含它曾使用过的所有主机的标识。主机密钥存储在用户主目录中的 `~/.ssh/known_hosts`。此外，还会自动检查 `/etc/ssh/ssh_known_hosts` 文件中的已知主机。任何新主机都会自动添加到用户文件中。如果某主机的标识发生变化，`ssh` 会发出警告并禁用密码认证，以防止服务器欺骗或中间人攻击，否则这些攻击可能被用于绕过加密。可使用 `StrictHostKeyChecking` 选项控制对主机密钥未知或已更改的机器的登录。

当用户的身份被服务器接受后，服务器要么在非交互式会话中执行给定命令，要么在未指定命令时登录机器并为用户提供普通 shell 作为交互式会话。与远程命令或 shell 的所有通信都将自动加密。

如果请求交互式会话，默认情况下，`ssh` 仅在客户端具有伪终端（pty）时为交互式会话请求伪终端。可使用 `-T` 和 `-t` 标志覆盖此行为。

如果已分配伪终端，用户可使用下文所述的转义字符。

如果未分配伪终端，则会话是透明的，可用于可靠地传输二进制数据。在大多数系统上，将转义字符设为“none”也会使会话透明，即使使用了 tty。

当远程机器上的命令或 shell 退出，且所有 X11 和 TCP 连接均已关闭时，会话终止。

## 转义字符

当请求伪终端时，`ssh` 通过转义字符支持多种功能。

单个波浪号可通过 `~~` 发送，或在波浪号后跟下文所述之外的字符发送。转义字符必须始终位于换行之后才会被解释为特殊字符。可在配置文件中使用 `EscapeChar` 配置指令或在命令行上使用 `-e` 选项更改转义字符。

支持的转义（假设默认 `~`）如下：

- `~.`  
    断开连接。

- `~^Z`  
    将 `ssh` 置于后台。

- `~#`  
    列出转发的连接。

- `~&`  
    注销时，在等待转发的连接 / X11 会话终止期间将 `ssh` 置于后台。

- `~?`  
    显示转义字符列表。

- `~B`  
    向远程系统发送 BREAK（仅在对端支持时有用）。

- `~C`  
    打开命令行。当前允许使用 `-L`、`-R` 和 `-D` 选项添加端口转发（见上文）。还允许使用 `-KL[bind_address:]port` 取消本地现有端口转发，使用 `-KR[bind_address:]port` 取消远程端口转发，使用 `-KD[bind_address:]port` 取消动态端口转发。如果 `ssh_config(5)` 中启用了 `PermitLocalCommand` 选项，则 `!command` 允许用户执行本地命令。使用 `-h` 选项可获得基本帮助。

- `~I`  
    显示当前 SSH 连接的信息。

- `~R`  
    请求重新协商连接密钥（仅在对端支持时有用）。

- `~V`  
    当错误写入标准错误时降低详细程度（`LogLevel`）。

- `~v`  
    当错误写入标准错误时提高详细程度（`LogLevel`）。

## TCP 转发

可通过命令行或配置文件指定通过安全通道转发任意 TCP 连接。TCP 转发的一种可能应用是与邮件服务器的安全连接；另一种是穿越防火墙。

在下面的示例中，我们为 IRC 客户端加密通信，尽管其连接的 IRC 服务器不直接支持加密通信。其工作方式如下：用户使用 `ssh` 连接到远程主机，并指定用于转发连接的端口。之后可在本地启动程序，`ssh` 将加密连接并将其转发到远程服务器。

以下示例将 IRC 会话从客户端隧道连接到位于 `server.example.com` 的 IRC 服务器，加入频道 `#users`，昵称为 `pinky`，使用标准 IRC 端口 `6667`：

```console
$ ssh -f -L 6667:localhost:6667 server.example.com sleep 10
$ irc -c '#users' pinky IRC/127.0.0.1
```

`-f` 选项将 `ssh` 置于后台，并指定远程命令 `sleep 10`，以留出时间（示例中为 10 秒）启动将使用隧道的程序。如果在指定时间内未建立任何连接，`ssh` 将退出。

## X11 转发

如果 `ForwardX11` 变量设为“yes”（或参见上文 `-X`、`-x` 和 `-Y` 选项的描述），并且用户正在使用 X11（设置了 `DISPLAY` 环境变量），则到 X11 显示的连接会自动转发到远程侧，使得从 shell（或命令）启动的任何 X11 程序都通过加密通道，并且到真实 X 服务器的连接将从本地机器建立。用户不应手动设置 `DISPLAY`。可在命令行或配置文件中配置 X11 连接的转发。

`ssh` 设置的 `DISPLAY` 值将指向服务器机器，但显示号大于零。这是正常的，因为 `ssh` 在服务器机器上创建“代理”X 服务器，以通过加密通道转发连接。

`ssh` 还会自动在服务器机器上设置 Xauthority 数据。为此，它将生成随机授权 cookie，将其存储在服务器上的 Xauthority 中，并验证任何转发的连接都携带此 cookie，并在打开连接时将其替换为真实 cookie。真实认证 cookie 永远不会发送到服务器机器（也不会以明文发送任何 cookie）。

如果 `ForwardAgent` 变量设为“yes”（或参见上文 `-A` 和 `-a` 选项的描述），并且用户正在使用认证代理，则到代理的连接会自动转发到远程侧。

## 验证主机密钥

首次连接到服务器时，会向用户呈现服务器公钥的指纹（除非已禁用 `StrictHostKeyChecking` 选项）。可在服务器上使用 `ssh-keygen(1)` 确定指纹：

```console
$ ssh-keygen -l -f /etc/ssh/ssh_host_ed25519_key.pub
```

如果指纹已知，可进行匹配并接受或拒绝该密钥。如果只有服务器的旧式（MD5）指纹可用，可使用 `ssh-keygen(1)` 的 `-E` 选项降级指纹算法以进行匹配。

由于仅通过查看指纹字符串来比较主机密钥很困难，因此还支持使用*随机艺术*直观比较主机密钥。通过将 `VisualHostKey` 选项设为“yes”，每次登录服务器时都会显示一个小型 ASCII 图形，无论会话本身是否为交互式。通过学习已知服务器产生的图案，当显示完全不同的图案时，用户可轻松发现主机密钥已更改。然而，由于这些图案并非明确无歧义，看起来与记忆中的图案相似的图案只能提供主机密钥相同的较高概率，而非保证证明。

要列出所有已知主机的指纹及其随机艺术，可使用以下命令行：

```console
$ ssh-keygen -lv -f ~/.ssh/known_hosts
```

如果指纹未知，可使用另一种验证方法：通过 DNS 验证 SSH 指纹。将附加资源记录（RR）`SSHFP` 添加到区域文件，连接客户端即可将指纹与呈现的密钥指纹进行匹配。

在此示例中，我们将客户端连接到服务器 `host.example.com`。应首先将 SSHFP 资源记录添加到 `host.example.com` 的区域文件：

```console
$ ssh-keygen -r host.example.com.
```

输出行必须添加到区域文件。要检查区域是否响应指纹查询：

```console
$ dig -t SSHFP host.example.com
```

最后，客户端连接：

```console
$ ssh -o "VerifyHostKeyDNS ask" host.example.com
[...]
Matching host key fingerprint found in DNS.
Are you sure you want to continue connecting (yes/no)?
```

详情参见 `ssh_config(5)` 中的 `VerifyHostKeyDNS` 选项。

## 基于 SSH 的虚拟专用网络

`ssh` 支持使用 `tun(4)` 网络伪设备进行虚拟专用网络（VPN）隧道传输，允许安全地连接两个网络。`sshd_config(5)` 配置选项 `PermitTunnel` 控制服务器是否支持此功能以及支持级别（第 2 层或第 3 层流量）。

以下示例将客户端网络 `10.0.50.0/24` 与远程网络 `10.0.99.0/24` 通过从 `10.1.1.1` 到 `10.1.1.2` 的点对点连接连接起来，前提是运行在远程网络网关 `192.168.1.15` 上的 SSH 服务器允许这样做。

在客户端：

```console
# ssh -f -w 0:1 192.168.1.15 true
# ifconfig tun0 10.1.1.1 10.1.1.2 netmask 255.255.255.252
# route add 10.0.99.0/24 10.1.1.2
```

在服务器：

```console
# ifconfig tun1 10.1.1.2 10.1.1.1 netmask 255.255.255.252
# route add 10.0.50.0/24 10.1.1.1
```

可通过 `/root/.ssh/authorized_keys` 文件（见下文）和 `PermitRootLogin` 服务器选项更精细地调整客户端访问。如果 `PermitRootLogin` 设为 `forced-commands-only`，以下条目将允许用户“jane”在 `tun(4)` 设备 1 上连接，以及用户“john”在 tun 设备 2 上连接：

```text
tunnel="1",command="sh /etc/netstart tun1" ssh-rsa ... jane
tunnel="2",command="sh /etc/netstart tun2" ssh-rsa ... john
```

由于基于 SSH 的设置会带来相当多的开销，它可能更适合临时设置，例如无线 VPN。更永久的 VPN 更适合由 `ipsecctl(8)` 和 `isakmpd(8)` 等工具提供。

## 环境

`ssh` 通常设置以下环境变量：

- `DISPLAY`  
    `DISPLAY` 变量指示 X11 服务器的位置。`ssh` 自动将其设置为指向形式为“hostname:n”的值，其中“hostname”指示 shell 运行所在的主机，`n` 是整数 ≥ 1。`ssh` 使用此特殊值通过安全通道转发 X11 连接。用户通常不应显式设置 `DISPLAY`，因为这会使得 X11 连接不安全（并且要求用户手动复制任何所需的授权 cookie）。

- `HOME`  
    设置为用户主目录的路径。

- `LOGNAME`  
    `USER` 的同义词；为兼容使用此变量的系统而设置。

- `MAIL`  
    设置为用户邮箱的路径。

- `PATH`  
    设置为编译 `ssh` 时指定的默认 `PATH`。

- `SSH_ASKPASS`  
    如果 `ssh` 需要口令短语，且它从终端运行，则将从当前终端读取口令短语。如果 `ssh` 没有关联终端，但设置了 `DISPLAY` 和 `SSH_ASKPASS`，则它将执行 `SSH_ASKPASS` 指定的程序并打开 X11 窗口读取口令短语。当从 `.xsession` 或相关脚本调用 `ssh` 时，这特别有用。（注意，在某些机器上可能需要从 `/dev/null` 重定向输入才能使其工作。）

- `SSH_ASKPASS_REQUIRE`  
    允许进一步控制 askpass 程序的使用。如果此变量设为“never”，则 `ssh` 永远不会尝试使用它。如果设为“prefer”，则 `ssh` 在请求密码时优先使用 askpass 程序而非 TTY。最后，如果变量设为“force”，则无论是否设置了 `DISPLAY`，所有口令短语输入都将使用 askpass 程序。

- `SSH_AUTH_SOCK`  
    标识用于与代理通信的 Unix 域套接字的路径。

- `SSH_CONNECTION`  
    标识连接的客户端和服务器端。该变量包含四个空格分隔的值：客户端 IP 地址、客户端端口号、服务器 IP 地址和服务器端口号。

- `SSH_ORIGINAL_COMMAND`  
    如果执行强制命令，此变量包含原始命令行。可用于提取原始参数。

- `SSH_TTY`  
    设置为与当前 shell 或命令关联的 tty 名称（设备路径）。如果当前会话没有 tty，则不设置此变量。

- `SSH_TUNNEL`  
    可选地由 `sshd(8)` 设置，包含客户端请求隧道转发时分配的接口名称。

- `SSH_USER_AUTH`  
    可选地由 `sshd(8)` 设置，此变量可包含一个文件的路径名，该文件列出建立会话时成功使用的认证方法，包括使用的任何公钥。

- `TZ`  
    如果守护进程启动时设置了此变量，则将其设置为指示当前时区（即守护进程将值传递给新连接）。

- `USER`  
    设置为登录用户的名称。

此外，如果 `~/.ssh/environment` 文件存在且允许用户更改其环境，`ssh` 会读取该文件，并将格式为“VARNAME=value”的行添加到环境中。详情参见 `sshd_config(5)` 中的 `PermitUserEnvironment` 选项。

## 文件

- `~/.rhosts`  
    此文件用于基于主机的认证（见上文）。在某些机器上，如果用户主目录位于 NFS 分区，此文件可能需要全局可读，因为 `sshd(8)` 以 root 身份读取它。此外，此文件必须归用户所有，且不得对任何其他人具有写权限。对大多数机器推荐的权限是用户读/写，其他人不可访问。

- `~/.shosts`  
    此文件的使用方式与 `.rhosts` 完全相同，但允许基于主机的认证而不允许通过 rlogin/rsh 登录。

- `~/.ssh/`  
    此目录是所有用户特定配置和认证信息的默认位置。并不普遍要求将此目录的全部内容保密，但推荐的权限是用户读/写/执行，其他人不可访问。

- `~/.ssh/authorized_keys`  
    列出可用于以此用户身份登录的公钥（`ECDSA`、`Ed25519`、`RSA`）。此文件的格式在 `sshd(8)` 手册页中描述。此文件不是高度敏感，但推荐的权限是用户读/写，其他人不可访问。

- `~/.ssh/config`  
    这是每用户配置文件。文件格式和配置选项在 `ssh_config(5)` 中描述。由于可能被滥用，此文件必须具有严格权限：用户读/写，其他人不可写。

- `~/.ssh/environment`  
    包含环境变量的附加定义；参见上文“环境”。

- 
    ```
    ~/.ssh/id_ecdsa
    ~/.ssh/id_ecdsa384_sk
    ~/.ssh/id_ecdsa_sk
    ~/.ssh/id_ed25519
    ~/.ssh/id_ed25519_sk
    ~/.ssh/id_mldsa44_ed25519
    ~/.ssh/id_mldsa87_p384
    ~/.ssh/id_rsa
    ```
    
    包含用于认证的私钥。这些文件包含敏感数据，应可由用户读取但其他人不可访问（读/写/执行）。如果私钥文件可被其他人访问，`ssh` 将直接忽略它。生成密钥时可指定口令短语，用于使用 `AES-128` 加密此文件的敏感部分。

- 
    ```
    ~/.ssh/id_ecdsa.pub
    ~/.ssh/id_ecdsa384_sk.pub
    ~/.ssh/id_ecdsa_sk.pub
    ~/.ssh/id_ed25519.pub
    ~/.ssh/id_ed25519_sk.pub
    ~/.ssh/id_mldsa44_ed25519.pub
    ~/.ssh/id_mldsa87_p384.pub
    ~/.ssh/id_rsa.pub
    ```
    
    包含用于认证的公钥。这些文件不敏感，可以（但不必）被任何人读取。

- `~/.ssh/known_hosts`  
    包含用户已登录过的所有主机的密钥列表，这些主机尚未在系统级已知主机密钥列表中。此文件格式的更多详情参见 `sshd(8)`。

- `~/.ssh/rc`  
    用户登录时，在用户的 shell（或命令）启动之前，`ssh` 会执行此文件中的命令。详情参见 `sshd(8)` 手册页。

- `/etc/hosts.equiv`  
    此文件用于基于主机的认证（见上文）。它应仅可由 root 写入。

- `/etc/shosts.equiv`  
    此文件的使用方式与 `hosts.equiv` 完全相同，但允许基于主机的认证而不允许通过 rlogin/rsh 登录。

- `/etc/ssh/ssh_config`  
    系统级配置文件。文件格式和配置选项在 `ssh_config(5)` 中描述。

- 
    ```
    /etc/ssh/ssh_host_ecdsa_key
    /etc/ssh/ssh_host_ed25519_key
    /etc/ssh/ssh_host_mldsa44_ed25519_key
    /etc/ssh/ssh_host_mldsa87_p384_key
    /etc/ssh/ssh_host_rsa_key
    ```
    
    这些文件包含主机密钥的私有部分，用于基于主机的认证。

- `/etc/ssh/ssh_known_hosts`  
    系统级已知主机密钥列表。此文件应由系统管理员准备，包含组织中所有机器的公开主机密钥。它应全局可读。此文件格式的更多详情参见 `sshd(8)`。

- `/etc/ssh/sshrc`  
    用户登录时，在用户的 shell（或命令）启动之前，`ssh` 会执行此文件中的命令。详情参见 `sshd(8)` 手册页。

## 退出状态

`ssh` 以远程命令的退出状态退出，如果发生错误则为 `255`。

## 另请参阅

`scp(1)`、`sftp(1)`、`ssh-add(1)`、`ssh-agent(1)`、`ssh-keygen(1)`、`ssh-keyscan(1)`、`tun(4)`、`ssh_config(5)`、`ssh-keysign(8)`、`sshd(8)`

## 标准

S. Lehtinen 和 C. Lonvick，《Secure Shell (SSH) 协议分配编号》，[RFC 4250](https://www.rfc-editor.org/rfc/rfc4250.html)，2006 年 1 月。

T. Ylonen 和 C. Lonvick，《Secure Shell (SSH) 协议架构》，[RFC 4251](https://www.rfc-editor.org/rfc/rfc4251.html)，2006 年 1 月。

T. Ylonen 和 C. Lonvick，《Secure Shell (SSH) 认证协议》，[RFC 4252](https://www.rfc-editor.org/rfc/rfc4252.html)，2006 年 1 月。

T. Ylonen 和 C. Lonvick，《Secure Shell (SSH) 传输层协议》，[RFC 4253](https://www.rfc-editor.org/rfc/rfc4253.html)，2006 年 1 月。

T. Ylonen 和 C. Lonvick，《Secure Shell (SSH) 连接协议》，[RFC 4254](https://www.rfc-editor.org/rfc/rfc4254.html)，2006 年 1 月。

J. Schlyter 和 W. Griffin，《使用 DNS 安全发布 Secure Shell (SSH) 密钥指纹》，[RFC 4255](https://www.rfc-editor.org/rfc/rfc4255.html)，2006 年 1 月。

F. Cusack 和 M. Forssen，《Secure Shell 协议（SSH）的通用消息交换认证》，[RFC 4256](https://www.rfc-editor.org/rfc/rfc4256.html)，2006 年 1 月。

J. Galbraith 和 P. Remaker，《Secure Shell (SSH) 会话通道中断扩展》，[RFC 4335](https://www.rfc-editor.org/rfc/rfc4335.html)，2006 年 1 月。

M. Bellare、T. Kohno 和 C. Namprempre，《Secure Shell (SSH) 传输层加密模式》，[RFC 4344](https://www.rfc-editor.org/rfc/rfc4344.html)，2006 年 1 月。

B. Harris，《Secure Shell (SSH) 传输层协议的改进 Arcfour 模式》，[RFC 4345](https://www.rfc-editor.org/rfc/rfc4345.html)，2006 年 1 月。

M. Friedl、N. Provos 和 W. Simpson，《Secure Shell (SSH) 传输层协议的 Diffie-Hellman 组交换》，[RFC 4419](https://www.rfc-editor.org/rfc/rfc4419.html)，2006 年 3 月。

J. Galbraith 和 R. Thayer，《Secure Shell (SSH) 公钥文件格式》，[RFC 4716](https://www.rfc-editor.org/rfc/rfc4716.html)，2006 年 11 月。

D. Stebila 和 J. Green，《Secure Shell 传输层中的椭圆曲线算法集成》，[RFC 5656](https://www.rfc-editor.org/rfc/rfc5656.html)，2009 年 12 月。

A. Perrig 和 D. Song，《哈希可视化：一种改进现实世界安全性的新技术》，1999 年，密码技术与电子商务国际研讨会（CrypTEC '99）。

## 作者

OpenSSH 是原始免费 `ssh 1.2.12` 发行版的衍生物，由 Tatu Ylonen 创建。  
Aaron Campbell、  
Bob Beck、  
Markus Friedl、  
Niels Provos、  
Theo de Raadt 和  
Dug Song 移除了许多缺陷，重新添加了较新的功能并创建了 OpenSSH。  
Markus Friedl 贡献了对 SSH 协议 1.5 和 2.0 版本的支持。

OpenBSD-current · 2026 年 12 月 18 日 · SSH(1)