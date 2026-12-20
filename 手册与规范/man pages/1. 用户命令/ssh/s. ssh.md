https://www.openssh.org/manual.html

# ssh - OpenSSH 远程登录客户端

https://www.man7.org/linux/man-pages/man1/ssh.1.html
- https://man.openbsd.org/ssh

```sh
ssh [-46AaCfGgKkMNnqsTtVvXxYyZ] [-B bind_interface] [-b bind_address] [-c cipher_spec] [-D [bind_address:]port] [-E log_file] [-e escape_char] [-F configfile] [-I pkcs11] [-i identity_file] [-J destination] [-L address] [-l login_name] [-m mac_spec] [-O ctl_cmd] [-o option] [-P tag] [-p port] [-R address] [-S ctl_path] [-W host:port] [-w local_tun[:remote_tun]] destination [command [argument ...]]

ssh [-Q query_option]
```


## 使用

```sh
# 使用名为 `key` 的私钥认证，用户名@主机名
ssh -i key hacker@dojo.pwn.college
``` 

```sh
# 待测试：SSH 动态转发
ssh -f -N -D [bind_address:]port [user@]hostname[:port]
```

```sh
# 待测试：SSH 隧道
ssh -w local_tun[:remote_tun]
```

```sh
# 待测试：SSH NAT
ssh -R [bind_address:]port:host:hostport [user@]hostname[:port]
```

## 描述

`ssh`（SSH 客户端）是用于登录远程机器并在远程机器上执行命令的程序。它旨在通过不安全网络在两台不受信任的主机之间提供安全的加密通信。X11 连接、任意 TCP 端口和 Unix 域套接字也可通过安全通道转发。

`ssh` 连接到指定 `destination` 并登录，`destination` 可指定为 `[user@]hostname` 或形式为 `ssh://[user@]hostname[:port]` 的 URI。用户必须使用多种方法之一向远程机器证明身份（见下文）。

如果指定 `command`，则将在远程主机上执行该命令，而不是登录 shell。完整命令行可指定为 `command`，也可带有附加参数。如果提供参数，则在发送到服务器执行之前，这些参数将以空格分隔追加到命令后。

选项如下：

- `-f`  
    请求 `ssh` 在命令执行前转入后台。如果 `ssh` 将询问密码或口令短语，但用户希望其在后台运行，则此选项有用。此选项隐含 `-n`。在远程站点启动 X11 程序的推荐方式是使用类似 `ssh -f host xterm` 的命令。

    如果配置选项 `ExitOnForwardFailure` 设为 `yes`，则以 `-f` 启动的客户端将等待所有远程端口转发成功建立后再转入后台。详情参见 `ssh_config(5)` 中 `ForkAfterAuthentication` 的描述。

- `-D [bind_address:]port`  
    指定本地“动态”应用级端口转发。其工作方式是分配一个套接字来监听本地侧的 `port`，可选绑定到指定 `bind_address`。每当建立到该端口的连接时，连接通过安全通道转发，然后使用应用协议确定从远程机器连接到何处。目前支持 SOCKS4 和 SOCKS5 协议，`ssh` 将充当 SOCKS 服务器。仅 root 可转发特权端口。动态端口转发也可在配置文件中指定。

    IPv6 地址可通过将地址括在方括号中指定。仅超级用户可转发特权端口。默认情况下，本地端口按 `GatewayPorts` 设置绑定。但是，可使用显式 `bind_address` 将连接绑定到特定地址。`bind_address` 为 `localhost` 表示监听端口仅绑定供本地使用，而空地址或 `*` 表示该端口应可从所有接口访问。

- `-i identity_file`  
    选择用于读取公钥认证身份（私钥）的文件。也可指定公钥文件，以便在本地不存在私钥文件时使用加载到 `ssh-agent(1)` 中的对应私钥。默认值为 `~/.ssh/id_rsa`、`~/.ssh/id_ecdsa`、`~/.ssh/id_ecdsa384_sk`、`~/.ssh/id_ecdsa_sk`、`~/.ssh/id_ed25519`、`~/.ssh/id_ed25519_sk`、`~/.ssh/id_mldsa44_ed25519` 和 `~/.ssh/id_mldsa87_p384`。身份文件也可在配置文件中按主机指定。可指定多个 `-i` 选项（以及配置文件中指定多个身份）。如果未通过 `CertificateFile` 指令显式指定证书，则 `ssh` 还会尝试从身份文件名后附加 `-cert.pub` 得到的文件名加载证书信息。


- `-p port`  
    要连接的远程主机端口。可在配置文件中按主机指定。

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


- `-N`  
    不执行远程命令。仅用于转发端口时有用。详情参见 `ssh_config(5)` 中 `SessionType` 的描述。

- `-w local_tun[:remote_tun]`  
    请求在客户端（`local_tun`）和服务器（`remote_tun`）之间使用指定的 `tun(4)` 设备进行隧道设备转发。

    设备可通过数字 ID 或关键字 `any` 指定，`any` 使用下一个可用隧道设备。如果未指定 `remote_tun`，则默认为 `any`。另见 `ssh_config(5)` 中的 `Tunnel` 和 `TunnelDevice` 指令。

    如果未设置 `Tunnel` 指令，则将其设置为默认隧道模式 `point-to-point`。如果需要不同的 `Tunnel` 转发模式，应在 `-w` 之前指定。