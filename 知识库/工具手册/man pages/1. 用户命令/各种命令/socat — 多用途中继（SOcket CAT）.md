https://www.man7.org/linux/man-pages/man1/socat.1.html

未包含章节
- DATA VALUES

# `socat` — 多用途中继（SOcket CAT）

## 概要

```sh
socat [options] <address> <address>
socat -V
socat -h[h[h]] | -?[?[?]]
filan
procan
```

## 描述

`socat` 是一个基于命令行的实用程序，它建立两个双向字节流，并在它们之间传输数据。由于这些流可以由大量不同类型的数据接收器和数据源（参见地址类型）构造，并且可以对这些流应用许多地址选项，因此 `socat` 可用于许多不同目的。

`Filan` 是一个实用程序，它将有关其活动文件描述符的信息打印到 `stdout`。它编写用于调试 `socat`，但也可能对其他目的有用。使用 `-h` 选项查找更多信息。

`Procan` 是一个实用程序，它将有关进程参数的信息打印到 `stdout`。它编写用于更好地理解某些 UNIX 进程属性并用于调试 `socat`，但也可能对其他目的有用。

`socat` 实例的生命周期通常由四个阶段组成。

在 `init` 阶段，解析命令行选项并初始化日志记录。

在 `open` 阶段，`socat` 打开第一个地址，然后打开第二个地址。这些步骤通常是阻塞的；因此，特别是对于像 `socks` 这样的复杂地址类型，连接请求或身份验证对话框必须在下一步开始之前完成。

在 `transfer` 阶段，`socat` 通过 `select()` 监视两个流的读取和写入文件描述符，并且当一侧有数据可用并且可以写入另一侧时，`socat` 读取它，执行所需的换行符转换，并将数据写入另一个流的写入文件描述符，然后继续等待两个方向上的更多数据。

当其中一个流有效到达 `EOF` 时，`closing` 阶段开始。`socat` 将 `EOF` 条件传输到另一个流，即尝试仅关闭其写入流，给它一个优雅终止的机会。在定义的时间内，`socat` 继续在另一个方向传输数据，但随后关闭所有剩余通道并终止。

## 选项

`socat` 提供一些命令行选项来修改程序的行为。它们与所谓地址选项无关，地址选项用作地址规范的一部分。

- `-V`  
    将版本和可用特性信息打印到 `stdout`，然后退出。

- `-h | -?`  
    将描述命令行选项和可用地址类型的帮助文本打印到 `stdout`，然后退出。

- `-hh | -??`  
    类似 `-h`，外加所有可用地址选项短名称的列表。某些选项依赖于平台，因此此输出有助于检查特定实现。

- `-hhh | -???`  
    类似 `-hh`，外加所有可用地址选项名称的列表。

- `-d`  
    不使用此选项时，只打印致命、错误和警告消息；应用此选项还会打印通知消息。更多信息请参见“诊断”。

- `-d0`  
    使用此选项时，只打印致命和错误消息；这恢复 `socat` 直到 1.7.4 版本的行为。

- `-d -d | -dd | -d2`  
    打印致命、错误、警告和通知消息。

- `-d -d -d | -ddd | -d3`  
    打印致命、错误、警告、通知和信息消息。

- `-d -d -d -d | -dddd | -d4`  
    打印致命、错误、警告、通知、信息和调试消息。

- `-D`  
    在开始传输阶段之前记录有关文件描述符的信息。

- `--experimental`  
    未充分测试或将来可能更改的新特性必须使用此选项显式启用。

- `-ly[<facility>]`  
    将消息写入 `syslog` 而不是 `stderr`；严重性由 `-d` 选项定义。使用可选 `<facility>` 可以选择 `syslog` 类型，默认是 `daemon`。第三方库可能不遵守此选项。

- `-lf <logfile>`  
    将消息写入 `<logfile>` [文件名] 而不是 `stderr`。某些第三方库，特别是 `libwrap`，可能不遵守此选项。

- `-ls`  
    将消息写入 `stderr`（这是默认值）。某些第三方库可能不遵守此选项，特别是 `libwrap` 似乎只记录到 `syslog`。

- `-lp<progname>`  
    覆盖错误消息中打印的程序名，以及用于构造环境变量名的程序名。

- `-lu`  
    将错误消息的时间戳扩展到微秒分辨率。记录到 `syslog` 时不起作用。

- `-lm[<facility>]`  
    混合日志模式。启动期间消息打印到 `stderr`；当 `socat` 启动传输阶段循环或守护进程模式时（即打开所有流之后、开始数据传输之前，或者对于带 `fork` 选项的监听套接字，在第一次 `accept` 调用之前），它将日志记录切换到 `syslog`。使用可选 `<facility>` 可以选择 `syslog` 类型，默认是 `daemon`。

- `-lh`  
    向日志消息添加主机名。使用环境变量 `HOSTNAME` 的值，如果未设置 `HOSTNAME`，则使用通过 `uname()` 获取的值。

- `-v`  
    将传输的数据不仅写入其目标流，还写入 `stderr`。输出格式为文本，并带有一些便于阅读的转换，前缀为 `> ` 或 `< ` 表示流向。

- `-x`  
    将传输的数据不仅写入其目标流，还写入 `stderr`。输出格式为十六进制，前缀为 `> ` 或 `< ` 表示流向。可与 `-v` 组合使用。

- `-r <file>`  
    将从左地址流向右地址的原始（二进制）数据转储到给定文件。文件名可以包含对环境变量的引用以及 `$$`（pid）、`$PROGNAME`（参见选项 `-lp`）、`$TIMESTAMP`（使用格式 `%Y%m%dT%H%M%S`）和 `MICROS`（一天中的微秒）。当然，这些引用必须防止 shell 展开。

- `-R <file>`  
    将从右地址流向左地址的原始（二进制）数据转储到给定文件。有关文件名自定义，请参见选项 `-r`。

- `-b<size>`  
    设置数据传输块 `<size>` [size_t]。每一步最多传输 `<size>` 字节。默认是 `8192` 字节。

- `-s`  
    默认情况下，发生错误时 `socat` 会终止，以防止在某个选项无法应用时进程继续运行。使用此选项时，`socat` 对错误较为宽松并尝试继续。即使使用此选项，`socat` 也会在致命错误时退出，并在安全检查失败时中止连接尝试。

- `-S<signals-bitmap>`  
    更改 `socat` 仅为了打印日志消息而捕获的信号集。这种捕获有助于将信号信息写入 `socat` 的日志，但会阻止核心转储或其他标准动作。这些信号的默认集合是 `SIGHUP`、`SIGINT`、`SIGQUIT`、`SIGILL`、`SIGABRT`、`SIGBUS`、`SIGFPE`、`SIGSEGV` 和 `SIGTERM`；用位图替换此集合（Linux 上为 `0x89de`）（例如，`SIGFPE` 的值为 8，其位为 `0x0080`）。  
    注意：信号 `SIGHUP`、`SIGINT`、`SIGQUIT`、`SIGUSR1`、`SIGPIPE`、`SIGALRM`、`SIGTERM` 和 `SIGCHLD` 可能无论如何都会被特殊处理。

- `-t<timeout>`  
    当一个通道到达 `EOF`（即未被选项 `ignoreeof` 忽略）时，另一个通道的写入部分被关闭。然后，`socat` 等待 `<timeout>` [timeval] 秒后终止。在超时间隔内，如果该另一个通道的读取部分给出 `EOF`，`socat` 会终止而不等待超时。默认是 `0.5` 秒，`0` 有效。此超时仅对写入和读取部分可以独立关闭或关闭的地址有用。

- `-T<timeout>`  
    总不活动超时：当 `socat` 已经进入传输循环，并且在 `<timeout>` [timeval] 秒内没有发生任何事情（没有数据到达，没有发生中断……）时，它终止。直到 1.8.0.0 版本，“0”表示“无限”；从 1.8.0.1 版本开始，“0”表示 0，小于 0 的值表示无限，默认是 `-1`。  
    对像 `UDP` 这样无法传输 `EOF` 的协议有用。

- `-u`  
    使用单向模式。第一个地址仅用于读取，第二个地址仅用于写入（示例）。

- `-U`  
    以相反方向使用单向模式。第一个地址仅用于写入，第二个地址仅用于读取。

- `-g`  
    在地址选项解析期间，不检查该选项在给定地址环境中是否被认为有用。如果你想强制将例如套接字选项应用于串行设备，请使用它。

- `-L<lockfile>`  
    如果 `lockfile` 存在，则报错退出。如果 `lockfile` 不存在，则创建它并继续，退出时删除 `lockfile`。

- `-W<lockfile>`  
    如果 `lockfile` 存在，则等待直到它消失。当 `lockfile` 不存在时，创建它并继续，退出时删除 `lockfile`。

- `-4`  
    在地址未隐式或显式指定版本的情况下使用 IP 版本 4。从 1.8.0.1 版本开始，这是默认值。

- `-6`  
    在地址未隐式或显式指定版本的情况下使用 IP 版本 6。

- `-0`  
    不偏好特定 IP 版本；这会让被动地址（`LISTEN`、`RECV` 等）在某些平台上同时服务两个版本（不是 BSD）。

- 
    ```
    --statistics
    -S
    ```
    在终止 `socat` 前记录传输统计信息（两个方向的字节和块计数器）。另请参阅信号 `USR1`。

## 地址规范

通过地址命令行参数，用户向 `socat` 提供建立字节流所需的指令和必要信息。

地址规范通常由地址类型关键字、零个或多个必需地址参数（用 `:` 与关键字以及彼此分隔）以及零个或多个地址选项（用 `,` 分隔）组成。

关键字指定地址类型（例如 `TCP4`、`OPEN`、`EXEC`）。某些关键字存在同义词（`-` 表示 `STDIO`，`TCP` 表示 `TCP4`）。关键字不区分大小写。对于少数特殊地址类型，可以省略关键字：以数字开头的地址规范被假定为 `FD`（原始文件描述符）地址；如果在第一个 `:` 或 `,` 之前找到 `/`，则假定为 `GOPEN`（通用文件打开）。

必需地址参数的数量和类型取决于地址类型。例如，`TCP4` 需要服务器规范（名称或地址）和端口规范（编号或服务名）。

每个地址可以给出零个或多个地址选项。它们以某种方式影响地址。选项由选项关键字或选项关键字和值组成，值用 `=` 分隔。选项关键字不区分大小写。为了筛选对地址类型有用的选项，每个选项属于一个选项组。对于每种地址类型，允许一组选项组。只有属于这些地址组之一的选项才可使用（使用选项 `-g` 时除外）。

遵循上述模式的地址规范也称为单地址规范。两个单地址可以用 `!!` 组合，形成一个通道的双类型地址。这里，第一个地址由 `socat` 用于读取数据，第二个地址用于写入数据。无法只指定一次选项并将其同时应用于两个单地址。

通常，地址以读/写模式打开。当地址是双地址规范的一部分，或使用选项 `-u` 或 `-U` 时，地址可能仅用于读取或仅用于写入。考虑这一点对于某些地址类型很重要。

从 `socat` 1.5.0 及更高版本开始，词法分析尝试有意义地处理引号和括号，并允许转义特殊字符。如果找到字符 `{`、`[`、`'` 之一，则查找相应的结束字符 `}`、`]`、`'`；它们也可以嵌套。在这些结构内，`socat` 的特殊字符和字符串 `:`、`,`、`!!` 不会被特殊处理。所有这些字符和字符串都可以用 `\` 或在 `""` 内转义。

## 地址类型

本节描述可用的地址类型及其关键字、参数和语义。

### `CREATE:<filename>`

```
CREATE:<filename>
```

使用 `creat()` 打开 `<filename>`，并将文件描述符用于写入。这是只写地址，因为用 `creat` 打开的文件无法读取。请参见选项 `-u` 和 `-U`，以及双地址。  
像 `O_LARGEFILE` 这样的标志无法应用。如果需要它们，请使用 `OPEN` 并配合选项 `create`、`create`。  
`<filename>` 必须是有效存在或不存在的路径。如果 `<filename>` 是命名管道，`creat()` 可能会阻塞；如果 `<filename>` 引用套接字，这是错误。  
选项组：`FD`、`REG`、`NAMED`  
有用选项：`mode`、`mode`、`user`、`group`、`unlink-early`、`unlink-late`、`append`  
另请参阅：`OPEN`、`GOPEN`

### `DCCP-CONNECT:<host>:<port> (DCCP:<host>:<port>)`

```
DCCP-CONNECT:<host>:<port> (DCCP:<host>:<port>)
```

建立到指定 `<host>` [IP 地址] 和 `<port>` [DCCP 服务] 的 DCCP 连接，根据地址规范、名称解析或选项 `pf` 使用 IP 版本 4 或 6。  
选项组：`FD`、`SOCKET`、`IP4`、`IP6`、`SCTP`、`CHILD`、`RETRY`  
有用选项：`bind`、`connect-timeout`、`tos`、`dccp-set-ccid`、`nonblock`、`sourceport`、`retry`、`readbytes`  
另请参阅：`DCCP4-CONNECT`、`DCCP6-CONNECT`、`DCCP-LISTEN`、`TCP-CONNECT`、`SCTP-CONNECT`

### `DCCP4-CONNECT:<host>:<port> (DCCP4:<host>:<port>)`

```
DCCP4-CONNECT:<host>:<port> (DCCP4:<host>:<port>)
```

类似 `DCCP-CONNECT`，但仅支持 IPv4 协议。  
选项组：`FD`、`SOCKET`、`IP4`、`DCCP`、`CHILD`、`RETRY`

### `DCCP6-CONNECT:<host>:<port> (DCCP6:<host>:<port>)`

```
DCCP6-CONNECT:<host>:<port> (DCCP6:<host>:<port>)
```

类似 `DCCP-CONNECT`，但仅支持 IPv6 协议。  
选项组：`FD`、`SOCKET`、`IP6`、`DCCP`、`CHILD`、`RETRY`

### `DCCP-LISTEN:<port> (DCCP-L:<port>)`

```
DCCP-LISTEN:<port> (DCCP-L:<port>)
```

在 `<port>` [DCCP 服务] 上监听并接受 DCCP 连接。IP 版本为 4，或由地址选项 `pf`、`socat` 选项（`-4`、`-6`）或环境变量 `SOCAT_DEFAULT_LISTEN_IP` 指定。注意，打开此地址通常会阻塞直到客户端连接。  
选项组：`FD`、`SOCKET`、`LISTEN`、`CHILD`、`RANGE`、`IP4`、`IP6`、`DCCP`、`RETRY`  
有用选项：`fork`、`bind`、`range`、`max-children`、`backlog`、`accept-timeout`、`dccp-set-sid`、`su`、`reuseaddr`、`retry`  
另请参阅：`DCCP4-LISTEN`、`DCCP6-LISTEN`、`TCP-LISTEN`、`SCTP-LISTEN`、`DCCP-CONNECT`

### `DCCP4-LISTEN:<port> (DCCP4-L:<port>)`

```
DCCP4-LISTEN:<port> (DCCP4-L:<port>)
```

类似 `DCCP-LISTEN`，但仅支持 IPv4 协议。  
选项组：`FD`、`SOCKET`、`LISTEN`、`CHILD`、`RANGE`、`IP4`、`DCCP`、`RETRY`

### `DCCP6-LISTEN:<port> (DCCP6-L:<port>)`

```
DCCP6-LISTEN:<port> (DCCP6-L:<port>)
```

类似 `DCCP-LISTEN`，但仅支持 IPv6 协议。  
选项组：`FD`、`SOCKET`、`LISTEN`、`CHILD`、`RANGE`、`IP6`、`DCCP`、`RETRY`

### `EXEC:<command-line>`

```
EXEC:<command-line>
```

派生一个子进程，使其与父进程建立通信，并使用 `execvp()` 调用指定程序。`<command-line>` 是简单命令，参数由单个空格分隔。如果程序名包含 `/`，最后一个 `/` 之后的部分作为 `ARGV[0]`。如果程序名是相对路径，则适用 `execvp()` 通过 `$PATH` 查找程序的语义。程序成功启动后，`socat` 将数据写入进程的 `stdin`，并从其 `stdout` 读取；默认使用由 `socketpair()` 生成的 UNIX 域套接字。（示例）  
选项组：`FD`、`SOCKET`、`EXEC`、`FORK`、`TERMIOS`  
有用选项：`path`、`fdin`、`fdout`、`chroot`、`su`、`su-d`、`nofork`、`socktype`、`pty`、`stderr`、`ctty`、`setsid`、`pipes`、`umask`、`login`、`sigint`、`sigquit`、`netns`  
另请参阅：`SYSTEM`、`SHELL`

### `FD:<fdnum>`

```
FD:<fdnum>
```

使用文件描述符 `<fdnum>`。它必须已经作为有效的 UN*X 文件描述符存在。  
选项组：`FD`（`TERMIOS`、`REG`、`SOCKET`）  
另请参阅：`STDIO`、`STDIN`、`STDOUT`、`STDERR`

### `GOPEN:<filename>`

```
GOPEN:<filename>
```

（通用打开）此地址类型尝试以有用的方式处理除目录之外的任何文件系统条目。`<filename>` 可以是相对或绝对路径。如果它已存在，则检查其类型。如果是 UNIX 域套接字，`socat` 连接；如果连接失败，`socat` 假定是数据报套接字并使用 `sendto()` 调用。如果该条目不是套接字，`socat` 使用 `O_APPEND` 标志打开它。如果它不存在，则使用 `O_CREAT` 标志作为常规文件打开（示例）。  
选项组：`FD`、`REG`、`SOCKET`、`NAMED`、`OPEN`  
另请参阅：`OPEN`、`CREATE`、`UNIX-CONNECT`

### `IP-SENDTO:<host>:<protocol>`

```
IP-SENDTO:<host>:<protocol>
```

打开原始 IP 套接字。根据主机规范或选项 `pf`，使用 IP 协议版本 4 或 6。它使用 `<protocol>` 向 `<host>` [IP 地址] 发送数据包，并接收来自该主机的数据包，忽略来自其他主机的数据包。协议 `255` 使用原始套接字，其中 IP 头是数据的一部分。  
选项组：`FD`、`SOCKET`、`IP4`、`IP6`  
有用选项：`pf`、`ttl`  
另请参阅：`IP4-SENDTO`、`IP6-SENDTO`、`IP-RECVFROM`、`IP-RECV`、`UDP-SENDTO`、`UNIX-SENDTO`

### `INTERFACE:<interface>`

```
INTERFACE:<interface>
```

使用包括链路层数据的原始数据包与连接到某个接口的网络通信。`<interface>` 是网络接口的名称。目前仅在 Linux 上可用。  
选项组：`FD`、`SOCKET`  
有用选项：`pf`、`type`  
另请参阅：`ip-recv`

### `IP4-SENDTO:<host>:<protocol>`

```
IP4-SENDTO:<host>:<protocol>
```

类似 `IP-SENDTO`，但始终使用 IPv4。  
选项组：`FD`、`SOCKET`、`IP4`

### `IP6-SENDTO:<host>:<protocol>`

```
IP6-SENDTO:<host>:<protocol>
```

类似 `IP-SENDTO`，但始终使用 IPv6。  
选项组：`FD`、`SOCKET`、`IP6`

### `IP-DATAGRAM:<address>:<protocol>`

```
IP-DATAGRAM:<address>:<protocol>
```

将传出数据发送到指定地址，该地址尤其可以是广播或多播地址。到达本地套接字的数据包会检查其源地址是否匹配 `RANGE` 或 `TCPWRAP` 选项。此地址类型例如可用于实现对称或非对称广播或多播通信。  
选项组：`FD`、`SOCKET`、`IP4`、`IP6`、`RANGE`  
有用选项：`bind`、`range`、`tcpwrap`、`broadcast`、`ip-multicast-loop`、`ip-multicast-ttl`、`ip-multicast-if`、`ip-add-membership`、`ip-add-source-membership`、`ipv6-join-group`、`ipv6-join-source-group`、`ttl`、`tos`、`pf`  
另请参阅：`IP4-DATAGRAM`、`IP6-DATAGRAM`、`IP-SENDTO`、`IP-RECVFROM`、`IP-RECV`、`UDP-DATAGRAM`

### `IP4-DATAGRAM:<host>:<protocol>`

```
IP4-DATAGRAM:<host>:<protocol>
```

类似 `IP-DATAGRAM`，但始终使用 IPv4。（示例）  
选项组：`FD`、`SOCKET`、`IP4`、`RANGE`

### `IP6-DATAGRAM:<host>:<protocol>`

```
IP6-DATAGRAM:<host>:<protocol>
```

类似 `IP-DATAGRAM`，但始终使用 IPv6。请注意，IPv6 不支持广播。  
选项组：`FD`、`SOCKET`、`IP6`、`RANGE`

### `IP-RECVFROM:<protocol>`

```
IP-RECVFROM:<protocol>
```

打开 `<protocol>` 的原始 IP 套接字。根据选项 `pf`，使用 IP 协议版本 4 或 6。它从未指定的对等方接收一个数据包，并可以向该对等方发送一个或多个应答数据包。此模式在配合 `fork` 选项时特别有用，其中每个到达的数据包（来自任意对等方）由自己的子进程处理。这允许类似典型基于 UDP 的服务器（如 `ntpd` 或 `named`）的行为。  
请注意，当发送方和接收方 IP 地址相同时，应答数据包可能会被当作传入流量获取，因为没有端口号来区分套接字。  
此地址与 `IP-SENDTO` 地址对等方配合良好（见上文）。协议 `255` 使用原始套接字，其中 IP 头是数据的一部分。  
请参阅关于 `RECVFROM` 地址的说明。  
选项组：`FD`、`SOCKET`、`IP4`、`IP6`、`CHILD`、`RANGE`  
有用选项：`pf`、`fork`、`range`、`ttl`、`broadcast`  
另请参阅：`IP4-RECVFROM`、`IP6-RECVFROM`、`IP-SENDTO`、`IP-RECV`、`UDP-RECVFROM`、`UNIX-RECVFROM`

### `IP4-RECVFROM:<protocol>`

```
IP4-RECVFROM:<protocol>
```

类似 `IP-RECVFROM`，但始终使用 IPv4。  
选项组：`FD`、`SOCKET`、`IP4`、`CHILD`、`RANGE`

### `IP6-RECVFROM:<protocol>`

```
IP6-RECVFROM:<protocol>
```

类似 `IP-RECVFROM`，但始终使用 IPv6。  
选项组：`FD`、`SOCKET`、`IP6`、`CHILD`、`RANGE`

### `IP-RECV:<protocol>`

```
IP-RECV:<protocol>
```

打开 `<protocol>` 的原始 IP 套接字。根据选项 `pf`，使用 IP 协议版本 4 或 6。它从多个未指定的对等方接收数据包并合并数据。不可能回复；这是只读地址，请参见选项 `-u` 和 `-U`，以及双地址。例如，它可以由 `socat` 的 `IP-SENDTO` 地址对等方寻址。协议 `255` 使用原始套接字，其中 IP 头是数据的一部分。  
选项组：`FD`、`SOCKET`、`IP4`、`IP6`、`RANGE`  
有用选项：`pf`、`range`  
另请参阅：`IP4-RECV`、`IP6-RECV`、`IP-SENDTO`、`IP-RECVFROM`、`UDP-RECV`、`UNIX-RECV`

### `IP4-RECV:<protocol>`

```
IP4-RECV:<protocol>
```

类似 `IP-RECV`，但始终使用 IPv4。  
选项组：`FD`、`SOCKET`、`IP4`、`RANGE`

### `IP6-RECV:<protocol>`

```
IP6-RECV:<protocol>
```

类似 `IP-RECV`，但始终使用 IPv6。  
选项组：`FD`、`SOCKET`、`IP6`、`RANGE`

### `OPEN:<filename>`

```
OPEN:<filename>
```

使用 `open()` 系统调用打开 `<filename>`（示例）。此操作在 UNIX 域套接字上失败。  
注意：此地址类型在双向模式下很少有用。  
选项组：`FD`、`REG`、`NAMED`、`OPEN`  
有用选项：`creat`、`excl`、`noatime`、`nofollow`、`append`、`rdonly`、`wronly`、`lock`、`readbytes`、`ignoreeof`  
另请参阅：`CREATE`、`GOPEN`、`UNIX-CONNECT`

### `OPENSSL:<host>:<port>`

```
OPENSSL:<host>:<port>
```

尝试建立到 `<host>` [IP 地址] 上 `<port>` [TCP 服务] 的 SSL 连接，根据地址规范、名称解析或选项 `pf` 使用 TCP/IP 版本 4 或 6。  
注意：直到 1.7.2.4 版本，服务器证书仅根据系统证书存储、`cafile` 或 `capath` 检查有效性，而不检查与服务器名称或其 IP 地址的匹配。从 1.7.3.0 版本开始，`socat` 检查对等证书是否与 `<host>` 参数或 `openssl-commonname` 选项的值匹配。`socat` 尝试将其与证书的 subject commonName 以及证书扩展 subjectAltName DNS 名称匹配。支持证书中的通配符。  
选项组：`FD`、`SOCKET`、`IP4`、`IP6`、`TCP`、`OPENSSL`、`RETRY`  
有用选项：`min-proto-version`、`cipher`、`verify`、`commonname`、`cafile`、`capath`、`certificate`、`key`、`compress`、`bind`、`pf`、`connect-timeout`、`sourceport`、`retry`  
另请参阅：`OPENSSL-LISTEN`、`TCP`

### `OPENSSL-LISTEN:<port>`

```
OPENSSL-LISTEN:<port>
```

在 TCP `<port>` [TCP 服务] 上监听。IP 版本为 4，或由 `pf` 指定。当连接被接受时，此地址表现为 SSL 服务器。  
注意：你可能希望对此地址使用 `certificate` 选项。  
注意：客户端证书仅根据 `cafile` 或 `capath` 检查有效性，而不检查与客户端名称或其 IP 地址的匹配！  
选项组：`FD`、`SOCKET`、`IP4`、`IP6`、`TCP`、`LISTEN`、`OPENSSL`、`CHILD`、`RANGE`、`RETRY`  
有用选项：`pf`、`min-proto-version`、`cipher`、`verify`、`commonname`、`cafile`、`capath`、`certificate`、`key`、`compress`、`fork`、`bind`、`range`、`tcpwrap`、`su`、`reuseaddr`、`retry`  
另请参阅：`OPENSSL`、`TCP-LISTEN`

### `OPENSSL-DTLS-CLIENT:<host>:<port>`

```
OPENSSL-DTLS-CLIENT:<host>:<port>
```

尝试建立到 `<host>` [IP 地址] 上 `<port>` [UDP 服务] 的 DTLS 连接，根据地址规范、名称解析或选项 `pf` 使用 UDP/IP 版本 4 或 6。  
`socat` 根据 `openssl-commonname` 选项或主机名检查对等证书的 subjectAltName 或 commonName。支持证书中的通配符。  
使用 `socat` 选项 `-b` 使数据报足够小，以便连同开销适合网络。使用选项 `-T` 防止对等方静默关闭时无限挂起。  
选项组：`FD`、`SOCKET`、`IP4`、`IP6`、`OPENSSL`、`RETRY`  
有用选项：`min-proto-version`、`cipher`、`verify`、`commonname`、`cafile`、`capath`、`certificate`、`key`、`compress`、`bind`、`pf`、`sourceport`、`retry`、`rcvtimeo`  
另请参阅：`OPENSSL-DTLS-SERVER`、`OPENSSL-CONNECT`、`UDP-CONNECT`

### `OPENSSL-DTLS-SERVER:<port>`

```
OPENSSL-DTLS-SERVER:<port>
```

在 UDP `<port>` [UDP 服务] 上监听。IP 版本为 4，或由 `pf` 指定。当连接被接受时，此地址表现为 DTLS 服务器。  
注意：你可能希望对此地址使用 `certificate` 选项。  
注意：客户端证书仅根据 `cafile` 或 `capath` 检查有效性，而不检查与客户端名称或其 IP 地址的匹配！使用 `socat` 选项 `-b` 使数据报足够小，以便连同开销适合网络。使用选项 `-T` 防止对等方静默关闭时无限挂起。  
选项组：`FD`、`SOCKET`、`IP4`、`IP6`、`LISTEN`、`OPENSSL`、`CHILD`、`RANGE`、`RETRY`  
有用选项：`pf`、`min-proto-version`、`cipher`、`verify`、`commonname`、`cafile`、`capath`、`certificate`、`key`、`compress`、`fork`、`bind`、`range`、`tcpwrap`、`su`、`reuseaddr`、`retry`、`rcvtimeo`  
另请参阅：`OPENSSL-DTLS-CLIENT`、`OPENSSL-LISTEN`、`UDP-LISTEN`

### `PIPE:<filename>`

```
PIPE:<filename>
```

如果 `<filename>` 已存在，则打开它。如果它不存在，则创建并打开一个命名管道。从 `socat` 1.4.3 版本开始，当地址关闭时删除命名管道（但请参见选项 `unlink-close`）。  
注意：当管道同时用于读取和写入时，它作为回显服务工作。  
注意：当管道同时用于读取和写入，并且 `socat` 尝试写入的字节数超过管道可缓冲的字节数（Linux 2.4：`2048` 字节）时，`socat` 可能会阻塞。考虑使用 `socat` 选项，例如 `-b 2048`。  
选项组：`FD`、`NAMED`、`OPEN`  
有用选项：`rdonly`、`nonblock`、`group`、`user`、`mode`、`unlink-early`  
另请参阅：无名管道

### `PIPE`

创建无名管道并将其用于读取和写入。它作为回显工作，因为写入它的所有内容都会立即作为读取数据出现。  
注意：当 `socat` 尝试写入的字节数超过管道可排队的字节数（Linux 2.4：`2048` 字节）时，`socat` 可能会阻塞。考虑例如使用选项 `-b 2048`。  
选项组：`FD`  
另请参阅：命名管道、`SOCKETPAIR`

### `SOCKETPAIR`

创建 `socketpair` 并将其用于读取和写入。它作为回显工作，因为写入它的所有内容都会立即作为读取数据出现。默认套接字类型是数据报，因此它保留数据包边界。  
选项组：`FD`  
有用选项：`socktype`  
另请参阅：无名管道

### `STALL`

此地址的读取部分从不提供任何数据，也不提供 `EOF`；写入部分从不准备好写入数据。这可能对测试和某些特殊场景有用。

### `TEXT:<string>`

```
TEXT:<string>
```

作为参数提供的文本被当作输入数据：它被缓冲在内部管道中，然后照常处理。标准转换会应用于该字符串，因此你可以检查参数如何被解析和准备，这对于像 `EXEC` 这样的地址很关键。  
此地址上的输出发送到 `stdout`。因此此地址可以替换如下构造：

```sh
echo "<string>" | socat STDIO TCP:<server>:<port>
```

替换为：

```sh
socat TEXT:"<string>\n" TCP:<server>:<port>
```

请查看下面带有 `sudo` 的示例。

### `POSIXMQ-READ:/<mqueue>`

```
POSIXMQ-READ:/<mqueue>
```

打开或创建指定的 POSIX 消息队列并读取消息（数据包）。它保留数据包边界。这是只读地址，请参见选项 `-u` 和 `-U` 以及双地址。  
`socat` 仅在 Linux 上提供此地址类型，因为那里的 POSIX MQ 基于 UNIX 文件描述符。  
有用选项：`posixmq-priority`、`unlink-early`、`unlink-close`、`o-nonblock`、`o-creat`、`o-excl`、`umask`

### `POSIXMQ-RECEIVE:/<mqueue>`, `POSIXMQ-RECV:/<mqueue>`

```
POSIXMQ-RECEIVE:/<mqueue>
POSIXMQ-RECV:/<mqueue>
```

打开或创建指定的 POSIX 消息队列并读取一条消息（数据包）。  
这是只读地址。更多信息请参见 `POSIXMQ-READ`。  
示例：带 `fork` 的 POSIX MQ 接收  
有用选项：`posixmq-priority`、`fork`、`max-children`、`unlink-early`、`unlink-close`、`o-creat`、`o-excl`、`umask`

### `POSIXMQ-SEND:/<mqueue>`

```
POSIXMQ-SEND:/<mqueue>
```

打开或创建指定的 POSIX 消息队列并写入消息（数据包）。  
这是只写地址。更多信息请参见 `POSIXMQ-READ`。  
（示例）  
有用选项：`posixmq-priority`、`posixmq-flush`、`fork`、`max-children`、`unlink-early`、`unlink-close`、`o-creat`、`o-excl`、`umask`

### `POSIXMQ-WRITE:/<mqueue>`

```
POSIXMQ-WRITE:/<mqueue>
```

与 `POSIXMQ-SEND` 相同。

### `POSIXMQ-BIDIRECTIONAL:/mqueue`, `POSIXMQ:/mqueue`

```
POSIXMQ-BIDIRECTIONAL:/mqueue
POSIXMQ:/mqueue
```

根据上下文以读取和/或写入模式打开或创建指定的 POSIX 消息队列，然后读取和/或写入消息（数据包）。在双向模式下，这只是另一个回显服务。`POSIXMQ` 拒绝双向模式以防止队列意外刷新；需要时使用 `POSIXMQ-BIDIRECTIONAL`。  
更多信息请参见 `POSIXMQ-READ` 和 `POSIXMQ-SEND`。

### `PROXY:<proxy>:<hostname>:<port>`

```
PROXY:<proxy>:<hostname>:<port>
```

连接到端口 `8080` 上的 HTTP 代理服务器，根据地址规范、名称解析或选项 `pf` 使用 TCP/IP 版本 4 或 6，并为 `hostname:port` 发送 `CONNECT` 请求。如果代理授予访问权限并成功连接到目标，`socat` 与目标之间的数据传输就可以开始（示例）。注意，流量不必是 HTTP，可以是任意协议。  
选项组：`FD`、`SOCKET`、`IP4`、`IP6`、`TCP`、`HTTP`、`RETRY`  
有用选项：`proxyport`、`ignorecr`、`proxyauth`、`resolve`、`crnl`、`bind`、`connect-timeout`、`mss`、`sourceport`、`retry`  
另请参阅：`SOCKS`、`TCP`

### `PTY`

生成伪终端（pty）并使用其主端。另一个进程可以像串行线或终端一样打开该 pty 的从端（示例）。如果 `ptmx` 和 `openpty` 机制都可用，则使用 `ptmx`（POSIX）。  
选项组：`FD`、`NAMED`、`PTY`、`TERMIOS`  
有用选项：`link`、`openpty`、`wait-slave`、`mode`、`user`、`group`  
另请参阅：`UNIX-LISTEN`、`PIPE`、`EXEC`、`SYSTEM`、`SHELL`

### `READLINE`

在 `stdio` 上使用 GNU readline 和历史记录，以允许编辑和重用输入行（示例）。这需要 GNU readline 和历史记录库。注意 `stdio` 应该是（伪）终端设备，否则 readline 似乎无法工作。  
选项组：`FD`、`READLINE`、`TERMIOS`  
有用选项：`history`、`noecho`  
另请参阅：`STDIO`

### `SCTP-CONNECT:<host>:<port>`

```
SCTP-CONNECT:<host>:<port>
```

建立到指定 `<host>` [IP 地址] 和 `<port>` [TCP 服务] 的 SCTP 流连接，根据地址规范、名称解析或选项 `pf` 使用 IP 版本 4 或 6。  
选项组：`FD`、`SOCKET`、`IP4`、`IP6`、`SCTP`、`CHILD`、`RETRY`  
有用选项：`bind`、`pf`、`connect-timeout`、`tos`、`mtudiscover`、`mtudiscover6`、`sctp-maxseg`、`sctp-nodelay`、`nonblock`、`sourceport`、`retry`、`readbytes`  
另请参阅：`SCTP4-CONNECT`、`SCTP6-CONNECT`、`SCTP-LISTEN`、`TCP-CONNECT`

### `SCTP4-CONNECT:<host>:<port>`

```
SCTP4-CONNECT:<host>:<port>
```

类似 `SCTP-CONNECT`，但仅支持 IPv4 协议。  
选项组：`FD`、`SOCKET`、`IP4`、`SCTP`、`CHILD`、`RETRY`

### `SCTP6-CONNECT:<host>:<port>`

```
SCTP6-CONNECT:<host>:<port>
```

类似 `SCTP-CONNECT`，但仅支持 IPv6 协议。  
选项组：`FD`、`SOCKET`、`IP6`、`SCTP`、`CHILD`、`RETRY`

### `SCTP-LISTEN:<port>`

```
SCTP-LISTEN:<port>
```

在 `<port>` [TCP 服务] 上监听并接受 SCTP 连接。IP 版本为 4，或由地址选项 `pf`、`socat` 选项（`-4`、`-6`）或环境变量 `SOCAT_DEFAULT_LISTEN_IP` 指定。注意，打开此地址通常会阻塞直到客户端连接。  
选项组：`FD`、`SOCKET`、`LISTEN`、`CHILD`、`RANGE`、`IP4`、`IP6`、`SCTP`、`RETRY`  
有用选项：`crnl`、`fork`、`bind`、`range`、`tcpwrap`、`pf`、`max-children`、`backlog`、`accept-timeout`、`sctp-maxseg`、`sctp-nodelay`、`su`、`reuseaddr`、`retry`  
另请参阅：`SCTP4-LISTEN`、`SCTP6-LISTEN`、`TCP-LISTEN`、`SCTP-CONNECT`

### `SCTP4-LISTEN:<port>`

```
SCTP4-LISTEN:<port>
```

类似 `SCTP-LISTEN`，但仅支持 IPv4 协议。  
选项组：`FD`、`SOCKET`、`LISTEN`、`CHILD`、`RANGE`、`IP4`、`SCTP`、`RETRY`

### `SCTP6-LISTEN:<port>`

```
SCTP6-LISTEN:<port>
```

类似 `SCTP-LISTEN`，但仅支持 IPv6 协议。  
选项组：`FD`、`SOCKET`、`LISTEN`、`CHILD`、`RANGE`、`IP6`、`SCTP`、`RETRY`

### `SOCKET-CONNECT:<domain>:<protocol>:<remote-address>`

```
SOCKET-CONNECT:<domain>:<protocol>:<remote-address>
```

使用前两个给定套接字参数和 `SOCK_STREAM` 创建流套接字（参见 `man socket(2)`），并连接到 `remote-address`。这两个套接字参数必须用整数指定。请查阅操作系统文档和包含文件以找到适当的值。`remote-address` 必须是 `sockaddr` 结构的数据表示，不包含 `sa_family` 和（BSD）`sa_len` 组件。  
请注意，除了指定组的选项之外，当应用 `socat` 选项 `-g` 时，还可以使用更高层协议的选项。  
选项组：`FD`、`SOCKET`、`CHILD`、`RETRY`  
有用选项：`bind`、`setsockopt`  
另请参阅：`TCP`、`UDP-CONNECT`、`UNIX-CONNECT`、`SOCKET-LISTEN`、`SOCKET-SENDTO`

### `SOCKET-DATAGRAM:<domain>:<type>:<protocol>:<remote-address>`

```
SOCKET-DATAGRAM:<domain>:<type>:<protocol>:<remote-address>
```

使用前三个给定套接字参数创建数据报套接字（参见 `man socket(2)`），并将传出数据发送到 `remote-address`。这三个套接字参数必须用整数指定。请查阅操作系统文档和包含文件以找到适当的值。`remote-address` 必须是 `sockaddr` 结构的数据表示，不包含 `sa_family` 和（BSD）`sa_len` 组件。  
请注意，除了指定组的选项之外，当应用 `socat` 选项 `-g` 时，还可以使用更高层协议的选项。  
选项组：`FD`、`SOCKET`、`RANGE`  
有用选项：`bind`、`range`、`setsockopt`  
另请参阅：`UDP-DATAGRAM`、`IP-DATAGRAM`、`SOCKET-SENDTO`、`SOCKET-RECV`、`SOCKET-RECVFROM`

### `SOCKET-LISTEN:<domain>:<protocol>:<local-address>`

```
SOCKET-LISTEN:<domain>:<protocol>:<local-address>
```

使用前两个给定套接字参数和 `SOCK_STREAM` 创建流套接字（参见 `man socket(2)`），并在 `local-address` 上等待传入连接。这两个套接字参数必须用整数指定。请查阅操作系统文档和包含文件以找到适当的值。`local-address` 必须是 `sockaddr` 结构的数据表示，不包含 `sa_family` 和（BSD）`sa_len` 组件。  
请注意，除了指定组的选项之外，当应用 `socat` 选项 `-g` 时，还可以使用更高层协议的选项。  
选项组：`FD`、`SOCKET`、`LISTEN`、`RANGE`、`CHILD`、`RETRY`  
有用选项：`setsockopt`、`setsockopt-listen`  
另请参阅：`TCP`、`UDP-CONNECT`、`UNIX-CONNECT`、`SOCKET-LISTEN`、`SOCKET-SENDTO`、`SOCKET-SENDTO`

### `SOCKET-RECV:<domain>:<type>:<protocol>:<local-address>`

```
SOCKET-RECV:<domain>:<type>:<protocol>:<local-address>
```

使用三个给定套接字参数创建套接字（参见 `man socket(2)`），并将其绑定到 `<local-address>`。接收到达的数据。这三个参数必须用整数指定。请查阅操作系统文档和包含文件以找到适当的值。`local-address` 必须是 `sockaddr` 结构的数据表示，不包含 `sa_family` 和（BSD）`sa_len` 组件。  
选项组：`FD`、`SOCKET`、`RANGE`  
有用选项：`range`、`setsockopt`、`setsockopt-listen`  
另请参阅：`UDP-RECV`、`IP-RECV`、`UNIX-RECV`、`SOCKET-DATAGRAM`、`SOCKET-SENDTO`、`SOCKET-RECVFROM`

### `SOCKET-RECVFROM:<domain>:<type>:<protocol>:<local-address>`

```
SOCKET-RECVFROM:<domain>:<type>:<protocol>:<local-address>
```

使用三个给定套接字参数创建套接字（参见 `man socket(2)`），并将其绑定到 `<local-address>`。接收到达的数据并将回复发送回发送方。前三个参数必须用整数指定。请查阅操作系统文档和包含文件以找到适当的值。`local-address` 必须是 `sockaddr` 结构的数据表示，不包含 `sa_family` 和（BSD）`sa_len` 组件。  
请参阅关于 `RECVFROM` 地址的说明。  
选项组：`FD`、`SOCKET`、`CHILD`、`RANGE`  
有用选项：`fork`、`range`、`setsockopt`、`setsockopt-listen`  
另请参阅：`UDP-RECVFROM`、`IP-RECVFROM`、`UNIX-RECVFROM`、`SOCKET-DATAGRAM`、`SOCKET-SENDTO`、`SOCKET-RECV`

### `SOCKET-SENDTO:<domain>:<type>:<protocol>:<remote-address>`

```
SOCKET-SENDTO:<domain>:<type>:<protocol>:<remote-address>
```

使用三个给定套接字参数创建套接字（参见 `man socket(2)`）。将传出数据发送到给定地址并接收回复。这三个参数必须用整数指定。请查阅操作系统文档和包含文件以找到适当的值。`remote-address` 必须是 `sockaddr` 结构的数据表示，不包含 `sa_family` 和（BSD）`sa_len` 组件。  
选项组：`FD`、`SOCKET`  
有用选项：`bind`、`setsockopt`、`setsockopt-listen`  
另请参阅：`UDP-SENDTO`、`IP-SENDTO`、`UNIX-SENDTO`、`SOCKET-DATAGRAM`、`SOCKET-RECV`、`SOCKET-RECVFROM`

### `ACCEPT-FD:<fdnum>`

```
ACCEPT-FD:<fdnum>
```

期望 `<fdnum>` 中有一个监听套接字，并接受一个或多个（使用 `fork` 选项时）连接。此地址类型在 `systemd` 控制的“inetd 模式”下有用。  
示例：（示例）  
选项组：`FD`、`SOCKET`、`TCP`、`CHILD`、`RETRY`  
有用选项：`fork`、`range`、`sourceport`、`lowport`、`tcpwrap`

### `SOCKS4:<socks-server>:<host>:<port>`

```
SOCKS4:<socks-server>:<host>:<port>
```

通过 `<socks-server>` [IP 地址] 连接到 `<host>` [IPv4 地址] 上的 `<port>` [TCP 服务]，根据地址规范、名称解析或选项 `pf` 使用 IP 版本 4 或 6 上的 SOCKS 版本 4 协议（示例）。  
选项组：`FD`、`SOCKET`、`IP4`、`IP6`、`TCP`、`SOCKS4`、`RETRY`  
有用选项：`socksuser`、`socksport`、`sourceport`、`pf`、`retry`  
另请参阅：`SOCKS5`、`SOCKS4A`、`PROXY`、`TCP`

### `SOCKS4A:<socks-server>:<host>:<port>`

```
SOCKS4A:<socks-server>:<host>:<port>
```

类似 `SOCKS4`，但使用 SOCKS 协议版本 4a，因此将主机名解析留给 SOCKS 服务器。  
选项组：`FD`、`SOCKET`、`IP4`、`IP6`、`TCP`、`SOCKS4`、`RETRY`

### `SOCKS5-CONNECT:<socks-server>:<socks-port>:<target-host>:<target-port>`

```
SOCKS5-CONNECT:<socks-server>:<socks-port>:<target-host>:<target-port>
```

### `SOCKS5-CONNECT:<socks-server>:<target-host>:<target-port>`

```
SOCKS5-CONNECT:<socks-server>:<target-host>:<target-port>
```

通过 `<socks-server>` [IP 地址] 连接到 `<target-host>` [IPv4 地址] 上的 `<target-port>` [TCP 服务]，使用 TCP 上的 SOCKS 版本 5 协议。目前不提供身份验证机制。  
选项组：`FD`、`SOCKET`、`IP4`、`IP6`、`TCP`、`CHILD`、`RETRY`  
有用选项：`socksport`、`socksuser`、`sockspass`、`sourceport`、`pf`、`retry`  
另请参阅：`SOCKS5-LISTEN`、`SOCKS4`、`SOCKS4A`、`PROXY`、`TCP`

### `SOCKS5-LISTEN:<socks-server>:<socks-port>:<listen-host>:<listen-port>`

```
SOCKS5-LISTEN:<socks-server>:<socks-port>:<listen-host>:<listen-port>
```

### `SOCKS5-LISTEN:<socks-server>:<listen-host>:<listen-port>`

```
SOCKS5-LISTEN:<socks-server>:<listen-host>:<listen-port>
```

使用 TCP 上的 SOCKS 版本 5 协议连接到 `<socks-server>` [IP 地址]，并使其在 `<listen-port>` [TCP 服务] 上监听传入连接，绑定到 `<listen-host>` [IPv4 地址]。目前不提供身份验证机制。  
选项组：`FD`、`SOCKET`、`IP4`、`IP6`、`TCP`、`CHILD`、`RETRY`  
有用选项：`sourceport`、`pf`、`retry`  
另请参阅：`SOCKS5-CONNECT`

### `STDERR`

使用文件描述符 `2`。  
这是只写地址，请参见选项 `-u` 和 `-U`，以及双地址。  
选项组：`FD`（`TERMIOS`、`REG`、`SOCKET`）  
另请参阅：`FD`

### `STDIN`

使用文件描述符 `0`。  
这是只读地址，请参见选项 `-u` 和 `-U`，以及双地址。  
选项组：`FD`（`TERMIOS`、`REG`、`SOCKET`）  
有用选项：`readbytes`  
另请参阅：`FD`

### `STDIO`

使用文件描述符 `0` 进行读取，使用 `1` 进行写入。  
选项组：`FD`（`TERMIOS`、`REG`、`SOCKET`）  
有用选项：`readbytes`  
另请参阅：`FD`

### `STDOUT`

使用文件描述符 `1`。  
这是只写地址，请参见选项 `-u` 和 `-U`，以及双地址。  
选项组：`FD`（`TERMIOS`、`REG`、`SOCKET`）  
另请参阅：`FD`

### `SHELL:<shell-command>`, `SHELL`

```
SHELL:<shell-command>
SHELL
```

派生一个子进程，使其与父进程建立通信，并使用配置的 shell（`$SHELL`）调用指定程序。注意 `<shell-command>` [字符串] 不得包含 `,` 或 `!!`，并且 `:` 和 shell 元字符可能需要保护。程序成功启动后，`socat` 将数据写入进程的 `stdin`，并从其 `stdout` 读取。  
不带参数调用时，这会打开交互式 shell。  
选项组：`FD`、`SOCKET`、`EXEC`、`FORK`、`TERMIOS`  
有用选项：`path`、`fdin`、`fdout`、`chroot`、`su`、`su-d`、`nofork`、`socktype`、`pty`、`stderr`、`ctty`、`setsid`、`pipes`、`umask`、`sigint`、`sigquit`  
另请参阅：`EXEC`、`SYSTEM`

### `SYSTEM:<shell-command>`

```
SYSTEM:<shell-command>
```

派生一个子进程，使其与父进程建立通信，并使用 `system()` 调用指定程序。请注意 `<shell-command>` [字符串] 不得包含 `,` 或 `!!`，并且 shell 元字符可能需要保护。程序成功启动后，`socat` 将数据写入进程的 `stdin`，并从其 `stdout` 读取。  
选项组：`FD`、`SOCKET`、`EXEC`、`FORK`、`TERMIOS`  
有用选项：`path`、`fdin`、`fdout`、`chroot`、`su`、`su-d`、`nofork`、`socktype`、`pty`、`stderr`、`ctty`、`setsid`、`pipes`、`umask`、`sigint`、`sigquit`、`netns`  
另请参阅：`EXEC`、`SHELL`

### `TCP:<host>:<port>`

```
TCP:<host>:<port>
```

连接到 `<host>` [IP 地址] 上的 `<port>` [TCP 服务]，根据地址规范、名称解析或选项 `pf` 使用 TCP/IP 版本 4 或 6。  
选项组：`FD`、`SOCKET`、`IP4`、`IP6`、`TCP`、`RETRY`  
有用选项：`connect-timeout`、`retry`、`sourceport`、`netns`、`crnl`、`bind`、`pf`、`tos`、`mtudiscover`、`mtudiscover6`、`mss`、`nodelay`、`nonblock`、`readbytes`  
另请参阅：`TCP4`、`TCP6`、`TCP-LISTEN`、`UDP`、`SCTP-CONNECT`、`UNIX-CONNECT`

### `TCP4:<host>:<port>`

```
TCP4:<host>:<port>
```

类似 `TCP`，但仅支持 IPv4 协议（示例）。  
选项组：`FD`、`SOCKET`、`IP4`、`TCP`、`RETRY`

### `TCP6:<host>:<port>`

```
TCP6:<host>:<port>
```

类似 `TCP`，但仅支持 IPv6 协议。  
选项组：`FD`、`SOCKET`、`IP6`、`TCP`、`RETRY`

### `TCP-LISTEN:<port>`

```
TCP-LISTEN:<port>
```

在 `<port>` [TCP 服务] 上监听并接受 TCP/IP 连接。IP 版本为 4，或由地址选项 `pf`、`socat` 选项（`-4`、`-6`）或环境变量 `SOCAT_DEFAULT_LISTEN_IP` 指定。注意，打开此地址通常会阻塞直到客户端连接。  
选项组：`FD`、`SOCKET`、`LISTEN`、`CHILD`、`RANGE`、`IP4`、`IP6`、`TCP`、`RETRY`  
有用选项：`crnl`、`fork`、`bind`、`range`、`tcpwrap`、`pf`、`max-children`、`backlog`、`accept-timeout`、`mss`、`su`、`reuseaddr`、`retry`、`cool-write`  
另请参阅：`TCP4-LISTEN`、`TCP6-LISTEN`、`UDP-LISTEN`、`SCTP-LISTEN`、`UNIX-LISTEN`、`OPENSSL-LISTEN`、`TCP-CONNECT`

### `TCP4-LISTEN:<port>`

```
TCP4-LISTEN:<port>
```

类似 `TCP-LISTEN`，但仅支持 IPv4 协议（示例）。  
选项组：`FD`、`SOCKET`、`LISTEN`、`CHILD`、`RANGE`、`IP4`、`TCP`、`RETRY`

### `TCP6-LISTEN:<port>`

```
TCP6-LISTEN:<port>
```

类似 `TCP-LISTEN`，但仅支持 IPv6 协议。  
额外有用选项：`ipv6only`  
选项组：`FD`、`SOCKET`、`LISTEN`、`CHILD`、`RANGE`、`IP6`、`TCP`、`RETRY`

### `TUN[:<if-addr>/<bits>]`

```
TUN[:<if-addr>/<bits>]
```

创建 Linux TUN/TAP 设备，并可选地为其分配参数给出的地址和网络掩码。生成的网络接口几乎已可供其他进程使用；`socat` 服务其“线路侧”。此地址需要对隧道克隆设备（通常是 `/dev/net/tun`）的读写访问权限，以及执行某些 `ioctl()` 的权限。

> 需要选项 `iff-up` 才能立即激活接口！

注意：如果你打算在两个 `socat`“线路侧”之间传输数据包，你需要一种保留数据包边界的协议，例如 `UDP`；`TCP` 在配合选项 `nodelay` 时可能可行。  
选项组：`FD`、`NAMED`、`OPEN`、`TUN`  
有用选项：`iff-up`、`tun-device`、`tun-name`、`tun-type`、`interface-mtu`、`iff-no-pi`、`netns`  
另请参阅：`ip-recv`

### `UDP:<host>:<port>`

```
UDP:<host>:<port>
```

连接到 `<host>` [IP 地址] 上的 `<port>` [UDP 服务]，根据地址规范、名称解析或选项 `pf` 使用 UDP/IP 版本 4 或 6。  
请注意，由于 UDP 协议属性，不会建立真正的连接；必须发送数据才能“连接”到服务器，并且无法传输文件结束条件。  
从 1.8.1.0 版本开始，关闭时套接字会发送一个零长度 UDP 数据包，这可能触发对等方的 `EOF`（隐式选项 `shut-null`）。使用选项 `shut-none` 恢复旧行为。  
选项组：`FD`、`SOCKET`、`IP4`、`IP6`  
有用选项：`ttl`、`tos`、`bind`、`sourceport`、`pf`  
另请参阅：`UDP4`、`UDP6`、`UDP-LISTEN`、`TCP`、`IP`

### `UDP4:<host>:<port>`

```
UDP4:<host>:<port>
```

类似 `UDP`，但仅支持 IPv4 协议。  
选项组：`FD`、`SOCKET`、`IP4`

### `UDP6:<host>:<port>`

```
UDP6:<host>:<port>
```

类似 `UDP`，但仅支持 IPv6 协议。  
选项组：`FD`、`SOCKET`、`IP6`

### `UDP-DATAGRAM:<address>:<port>`

```
UDP-DATAGRAM:<address>:<port>
```

将传出数据发送到指定地址，该地址尤其可以是广播或多播地址。仅在使用了选项 `sourceport` 时，才会检查到达本地套接字的数据包是否具有正确的远程端口（这是 `Socat` 1.7.4.0 版本的变化），并且检查其源地址是否匹配 `RANGE` 或 `TCPWRAP` 选项。此地址类型例如可用于实现对称或非对称广播或多播通信。  
选项组：`FD`、`SOCKET`、`IP4`、`IP6`、`RANGE`  
有用选项：`bind`、`range`、`tcpwrap`、`broadcast`、`ip-multicast-loop`、`ip-multicast-ttl`、`ip-multicast-if`、`ip-add-membership`、`ip-add-source-membership`、`ipv6-join-group`、`ipv6-join-source-group`、`ttl`、`tos`、`sourceport`、`pf`  
另请参阅：`UDP4-DATAGRAM`、`UDP6-DATAGRAM`、`UDP-SENDTO`、`UDP-RECVFROM`、`UDP-RECV`、`UDP-CONNECT`、`UDP-LISTEN`、`IP-DATAGRAM`

### `UDP4-DATAGRAM:<address>:<port>`

```
UDP4-DATAGRAM:<address>:<port>
```

类似 `UDP-DATAGRAM`，但仅支持 IPv4 协议（示例 1、示例 2）。  
选项组：`FD`、`SOCKET`、`IP4`、`RANGE`

### `UDP6-DATAGRAM:<address>:<port>`

```
UDP6-DATAGRAM:<address>:<port>
```

类似 `UDP-DATAGRAM`，但仅支持 IPv6 协议。  
选项组：`FD`、`SOCKET`、`IP6`、`RANGE`

### `UDP-LISTEN:<port>`

```
UDP-LISTEN:<port>
```

等待到达 `<port>` [UDP 服务] 的 UDP/IP 数据包，并“连接”回发送方。接受的 IP 版本为 4，或由选项 `pf` 指定。请注意，由于 UDP 协议属性，不会建立真正的连接；数据必须先来自对等方，因此打开此地址通常会阻塞直到客户端连接。此外，UDP 中未规定文件结束条件。  
从 1.8.1.0 版本开始，关闭时套接字会发送一个零长度 UDP 数据包，这可能触发对等方的 `EOF`（隐式选项 `shut-null`）。使用选项 `shut-none` 恢复旧行为。  
选项组：`FD`、`SOCKET`、`LISTEN`、`CHILD`、`RANGE`、`IP4`、`IP6`  
有用选项：`fork`、`bind`、`range`、`pf`  
另请参阅：`UDP`、`UDP4-LISTEN`、`UDP6-LISTEN`、`TCP-LISTEN`

### `UDP4-LISTEN:<port>`

```
UDP4-LISTEN:<port>
```

类似 `UDP-LISTEN`，但仅支持 IPv4 协议。  
选项组：`FD`、`SOCKET`、`LISTEN`、`CHILD`、`RANGE`、`IP4`

### `UDP6-LISTEN:<port>`

```
UDP6-LISTEN:<port>
```

类似 `UDP-LISTEN`，但仅支持 IPv6 协议。  
选项组：`FD`、`SOCKET`、`LISTEN`、`CHILD`、`RANGE`、`IP6`

### `UDP-SENDTO:<host>:<port>`

```
UDP-SENDTO:<host>:<port>
```

与指定对等套接字通信，该套接字由 `<host>` [IP 地址] 上的 `<port>` [UDP 服务] 定义，根据地址规范、名称解析或选项 `pf` 使用 UDP/IP 版本 4 或 6。它只向该对等套接字发送数据包并从中接收数据包。此地址有效地实现数据报客户端。它与 `socat` 的 `UDP-RECVFROM` 和 `UDP-RECV` 地址对等方配合良好。当对等方可能先发送数据时，`UDP-DATAGRAM` 更可取。  
选项组：`FD`、`SOCKET`、`IP4`、`IP6`  
有用选项：`ttl`、`tos`、`bind`、`sourceport`、`pf`  
另请参阅：`UDP4-SENDTO`、`UDP6-SENDTO`、`UDP-RECVFROM`、`UDP-RECV`、`UDP-CONNECT`、`UDP-LISTEN`、`IP-SENDTO`

### `UDP4-SENDTO:<host>:<port>`

```
UDP4-SENDTO:<host>:<port>
```

类似 `UDP-SENDTO`，但仅支持 IPv4 协议。  
选项组：`FD`、`SOCKET`、`IP4`

### `UDP6-SENDTO:<host>:<port>`

```
UDP6-SENDTO:<host>:<port>
```

类似 `UDP-SENDTO`，但仅支持 IPv6 协议。  
选项组：`FD`、`SOCKET`、`IP6`

### `UDP-RECVFROM:<port>`

```
UDP-RECVFROM:<port>
```

使用 UDP/IP 版本 4 或 6（取决于选项 `pf`）在 `<port>` [UDP 服务] 上创建 UDP 套接字。它从未指定的对等方接收一个数据包，并可以向该对等方发送一个或多个应答数据包。此模式在配合 `fork` 选项时特别有用，其中每个到达的数据包（来自任意对等方）由自己的子进程处理。这允许类似典型基于 UDP 的服务器（如 `ntpd` 或 `named`）的行为。此地址与 `socat` 的 `UDP-SENDTO` 地址对等方配合良好。  
注意：当第二个地址在进入传输循环之前失败时，数据包会被丢弃。在第二个地址上使用选项 `retry` 或 `forever` 以避免数据丢失。当你知道对等方地址时，`UDP-DATAGRAM` 更可取。  
选项组：`FD`、`SOCKET`、`IP4`、`IP6`、`CHILD`、`RANGE`  
有用选项：`fork`、`ttl`、`tos`、`bind`、`sourceport`、`pf`  
另请参阅：`UDP4-RECVFROM`、`UDP6-RECVFROM`、`UDP-SENDTO`、`UDP-RECV`、`UDP-CONNECT`、`UDP-LISTEN`、`IP-RECVFROM`、`UNIX-RECVFROM`

### `UDP4-RECVFROM:<port>`

```
UDP4-RECVFROM:<port>
```

类似 `UDP-RECVFROM`，但仅支持 IPv4 协议。  
选项组：`FD`、`SOCKET`、`IP4`、`CHILD`、`RANGE`

### `UDP6-RECVFROM:<port>`

```
UDP6-RECVFROM:<port>
```

类似 `UDP-RECVFROM`，但仅支持 IPv6 协议。  
选项组：`FD`、`SOCKET`、`IP6`、`CHILD`、`RANGE`

### `UDP-RECV:<port>`

```
UDP-RECV:<port>
```

使用 UDP/IP 版本 4 或 6（取决于选项 `pf`）在 `<port>` [UDP 服务] 上创建 UDP 套接字。它从多个未指定的对等方接收数据包并合并数据。不可能回复。它与例如 `socat` 的 `UDP-SENDTO` 地址对等方配合良好；其行为类似于 `syslog` 服务器。  
这是只读地址，请参见选项 `-u` 和 `-U`，以及双地址。  
注意：如果你需要 `fork` 选项，请改用单向模式（配合选项 `-u`）的 `UDP-RECVFROM`。  
选项组：`FD`、`SOCKET`、`IP4`、`IP6`、`RANGE`  
有用选项：`pf`、`bind`、`sourceport`、`ttl`、`tos`  
另请参阅：`UDP4-RECV`、`UDP6-RECV`、`UDP-SENDTO`、`UDP-RECVFROM`、`UDP-CONNECT`、`UDP-LISTEN`、`IP-RECV`、`UNIX-RECV`

### `UDP4-RECV:<port>`

```
UDP4-RECV:<port>
```

类似 `UDP-RECV`，但仅支持 IPv4 协议。  
选项组：`FD`、`SOCKET`、`IP4`、`RANGE`

### `UDP6-RECV:<port>`

```
UDP6-RECV:<port>
```

类似 `UDP-RECV`，但仅支持 IPv6 协议。  
选项组：`FD`、`SOCKET`、`IP6`、`RANGE`

### UDPLITE 系列地址

```
UDPLITE-CONNECT:<host>:<port>
UDPLITE4-CONNECT:<host>:<port>
UDPLITE6-CONNECT:<host>:<port>
UDPLITE-DATAGRAM:<address>:<port>
UDPLITE4-DATAGRAM:<address>:<port>
UDPLITE6-DATAGRAM:<address>:<port>
UDPLITE-LISTEN:<port>
UDPLITE4-LISTEN:<port>
UDPLITE6-LISTEN:<port>
UDPLITE-SENDTO:<host>:<port>
UDPLITE4-SENDTO:<host>:<port>
UDPLITE6-SENDTO:<host>:<port>
UDPLITE-RECVFROM:<port>
UDPLITE4-RECVFROM:<port>
UDPLITE6-RECVFROM:<port>
UDPLITE-RECV:<port>
UDPLITE4-RECV:<port>
UDPLITE6-RECV:<port>
```

`UDPLITE` 地址与相关 `UDP` 地址几乎相同，但它们使用 UDP-Lite 协议，并具有额外的 `UDPLITE` 选项组。

### `UNIX-CONNECT:<filename>`

```
UNIX-CONNECT:<filename>
```

连接到 `<filename>`，假定它是 UNIX 域套接字。如果 `<filename>` 不存在，这是错误；如果 `<filename>` 不是 UNIX 域套接字，这是错误；如果 `<filename>` 是 UNIX 域套接字但没有进程在监听，这是错误。  
选项组：`FD`、`SOCKET`、`NAMED`、`RETRY`、`UNIX`  
有用选项：`bind`  
另请参阅：`UNIX-LISTEN`、`UNIX-SENDTO`、`TCP`

### `UNIX-LISTEN:<filename>`

```
UNIX-LISTEN:<filename>
```

使用 UNIX 域流套接字在 `<filename>` 上监听并接受连接。如果 `<filename>` 存在且不是套接字，这是错误。如果 `<filename>` 存在且是 UNIX 域套接字，则绑定到该地址会失败（请使用选项 `unlink-early`！）。注意，打开此地址通常会阻塞直到客户端连接。从 `socat` 1.4.3 版本开始，当地址关闭时删除文件系统条目（但请参见选项 `unlink-close`）（示例）。  
选项组：`FD`、`SOCKET`、`NAMED`、`LISTEN`、`CHILD`、`RETRY`、`UNIX`  
有用选项：`fork`、`umask`、`mode`、`user`、`group`、`unlink-early`  
另请参阅：`UNIX-CONNECT`、`UNIX-RECVFROM`、`UNIX-RECV`、`TCP-LISTEN`

### `UNIX-SENDTO:<filename>`

```
UNIX-SENDTO:<filename>
```

与指定对等套接字通信，该套接字由 [ `<filename>` ] 定义，假定它是 UNIX 域数据报套接字。它只向该对等套接字发送数据包并从中接收数据包。请注意，可能有必要将本地套接字绑定到某个地址（例如 `/tmp/sock1`，该地址之前必须不存在）。此地址类型与 `socat` 的 `UNIX-RECVFROM` 和 `UNIX-RECV` 地址对等方配合良好。  
选项组：`FD`、`SOCKET`、`NAMED`、`UNIX`  
有用选项：`bind`  
另请参阅：`UNIX-RECVFROM`、`UNIX-RECV`、`UNIX-CONNECT`、`UDP-SENDTO`、`IP-SENDTO`

### `UNIX-RECVFROM:<filename>`

```
UNIX-RECVFROM:<filename>
```

创建 UNIX 域数据报套接字 [ `<filename>` ]。接收一个数据包，并可以向该对等方发送一个或多个应答数据包。此模式在配合 `fork` 选项时特别有用，其中每个到达的数据包（来自任意对等方）由自己的子进程处理。此地址与 `socat` 的 `UNIX-SENDTO` 地址对等方配合良好。  
选项组：`FD`、`SOCKET`、`NAMED`、`CHILD`、`UNIX`  
请参阅关于 `RECVFROM` 地址的说明。  
有用选项：`fork`、`umask`  
另请参阅：`UNIX-SENDTO`、`UNIX-RECV`、`UNIX-LISTEN`、`UDP-RECVFROM`、`IP-RECVFROM`

### `UNIX-RECV:<filename>`

```
UNIX-RECV:<filename>
```

创建 UNIX 域数据报套接字 [ `<filename>` ]。从多个未指定的对等方接收数据包并合并数据。不可能回复；这是只读地址，请参见选项 `-u` 和 `-U`，以及双地址。例如，它可以由 `socat` 的 `UNIX-SENDTO` 地址对等方寻址。其行为类似于 `syslog` 服务器。  
选项组：`FD`、`SOCKET`、`NAMED`、`UNIX`  
有用选项：`umask`  
另请参阅：`UNIX-SENDTO`、`UNIX-RECVFROM`、`UNIX-LISTEN`、`UDP-RECV`、`IP-RECV`

### `UNIX-CLIENT:<filename>`

```
UNIX-CLIENT:<filename>
```

与指定对等套接字通信，该套接字由 [ `<filename>` ] 定义，假定它是 UNIX 域套接字。它首先尝试连接；如果失败，则假定它是数据报套接字，从而支持两种类型。  
选项组：`FD`、`SOCKET`、`NAMED`、`UNIX`  
有用选项：`bind`  
另请参阅：`UNIX-CONNECT`、`UNIX-SENDTO`、`GOPEN`

### `VSOCK-CONNECT:<cid>:<port>`

```
VSOCK-CONNECT:<cid>:<port>
```

建立到指定 `<cid>` [VSOCK cid] 和 `<port>` [VSOCK 端口] 的 VSOCK 流连接。  
选项组：`FD`、`SOCKET`、`CHILD`、`RETRY`  
有用选项：`bind`、`connect-timeout`、`retry`、`readbytes`  
另请参阅：`VSOCK-LISTEN`

### `VSOCK-LISTEN:<port>`

```
VSOCK-LISTEN:<port>
```

在 `<port>` [VSOCK 端口] 上监听并接受 VSOCK 连接。注意，打开此地址通常会阻塞直到客户端连接。  
选项组：`FD`、`SOCKET`、`LISTEN`、`CHILD`、`RETRY`  
有用选项：`fork`、`bind`、`max-children`、`backlog`、`su`、`reuseaddr`、`retry`  
另请参阅：`VSOCK-CONNECT`

### `ABSTRACT-CONNECT:<string>`, `ABSTRACT-LISTEN:<string>`, `ABSTRACT-SENDTO:<string>`, `ABSTRACT-RECVFROM:<string>`, `ABSTRACT-RECV:<string>`, `ABSTRACT-CLIENT:<string>`

```
ABSTRACT-CONNECT:<string>
ABSTRACT-LISTEN:<string>
ABSTRACT-SENDTO:<string>
ABSTRACT-RECVFROM:<string>
ABSTRACT-RECV:<string>
ABSTRACT-CLIENT:<string>
```

`ABSTRACT` 地址与相关 `UNIX` 地址几乎相同，区别在于它们不寻址基于文件系统的套接字，而是寻址备用 UNIX 域地址空间。为实现这一点，套接字地址字符串在内部以 `"\0"` 为前缀。此特性可用（仅？）于 Linux。选项组与相关 `UNIX` 地址相同，除了 `ABSTRACT` 地址不是 `NAMED` 组的成员。  
有用选项：`netns`

## 地址选项

地址选项可应用于地址规范，以影响打开地址的过程以及所得数据通道的属性。

由于技术原因，并非每个选项都能应用于每种地址类型；例如，将套接字选项应用于普通文件会失败。为了在打开阶段尽早捕获大多数无用组合，引入了*选项组*的概念。每个选项属于一个或多个选项组。选项只能用于至少支持其一个选项组的地址类型（但请参见选项 `-g`）。

地址选项具有其值必须符合的数据类型。每个地址选项仅由一个关键字或一个关键字后跟 `=value` 组成，其中 value 必须符合选项类型。某些地址选项会操纵系统调用的参数；例如，选项 `sync` 在使用 `open()` 调用时设置 `O_SYNC` 标志。其他选项会引发系统或库调用；例如，使用选项 `ttl=value` 时会应用 `setsockopt(fd, SOL_IP, IP_TTL, value, sizeof(int))` 调用。还有其他选项会设置数据传输期间使用的 `socat` 内部变量；例如，`crnl` 会导致显式字符转换。少数选项具有更复杂的实现；例如，`su-d`（substuser-delayed）会查询某些用户和组信息，存储它们，并在可能的 `chroot()` 调用之后稍后应用它们。

如果为某个地址提供了多个选项，它们在地址规范中的顺序对执行/应用顺序几乎没有任何影响。相反，`socat` 内置了一个*选项阶段*模型，试图将选项排列成有用的顺序。某些选项存在不同形式（例如 `unlink`、`unlink-early`、`unlink-late`），以控制其执行时间。

如果在同一个地址规范中多次指定同一个选项，且值相同或不同，其效果取决于选项种类。导致类似 `setsockopt()` 函数调用的选项会引起多次调用。对于为所需调用（如 `open()`）设置参数或设置内部标志的选项，最后一次出现的选项值有效。

许多选项的存在性或语义取决于系统。`socat` 通常**不会**尝试模拟缺失的 libc 或内核特性，它只是提供到底层系统的接口。因此，如果某个操作系统缺少某项特性，相关选项在该平台上就不可用。

以下段落仅介绍较常见的地址选项。更全面的参考以及有关规范选项名、别名、选项阶段和平台的信息，请参见文件 `xio.help`。

### FD 选项组

此选项组包含应用于 UN*X 风格文件描述符的选项，无论该描述符是如何生成的。由于当前所有 `socat` 地址类型都基于文件描述符，这些选项可应用于任何地址。
注意：其中一些选项也是另一个选项组的成员，该选项组提供另一种非基于 fd 的机制。对于这些选项，使用哪种机制取决于实际地址类型及其选项组。第二种非基于 fd 的机制优先。

- `cloexec[=<bool>]`  
    使用 `fcntl()` 系统调用将 `FD_CLOEXEC` 标志设置为 `<bool>` 值。若设置，则在 `exec()` 系列函数调用时关闭该文件描述符。`socat` 会在内部为其控制的 fd 处理此标志，因此大多数情况下无需应用此选项。

- `setlk[=<bool>]`  
    尝试使用 `fcntl(fd, F_SETLK, ...)` 系统调用对整个文件设置非强制写锁。如果文件已被锁定，此调用会出错。在 Linux 上，当组的文件权限为 `S`（`g-x,g+s`），且文件系统以 `mand` 选项本地挂载时，该锁为强制锁，即阻止其他进程打开该文件。

- `setlkw[=<bool>]`  
    尝试使用 `fcntl(fd, F_SETLKW, ...)` 系统调用对整个文件设置非强制等待写锁。如果文件已被锁定，此调用会阻塞。有关使此锁成为强制锁的信息，请参见选项 `setlk`。

- `setlk-rd[=<bool>]`  
    尝试使用 `fcntl(fd, F_SETLK, ...)` 系统调用对整个文件设置非强制读锁。如果文件已被写锁定，此调用会出错。有关使此锁成为强制锁的信息，请参见选项 `setlk`。

- `setlkw-rd[=<bool>]`  
    尝试使用 `fcntl(fd, F_SETLKW, ...)` 系统调用对整个文件设置非强制等待读锁。如果文件已被写锁定，此调用会阻塞。有关使此锁成为强制锁的信息，请参见选项 `setlk`。

- `flock-ex[=<bool>]`  
    尝试使用 `flock(fd, LOCK_EX)` 系统调用对文件设置阻塞式独占建议锁。如果文件被另一个进程锁定，`socat` 会挂起在此调用中。

- `flock-ex-nb[=<bool>]`  
    尝试使用 `flock(fd, LOCK_EX|LOCK_NB)` 系统调用对文件设置非阻塞独占建议锁。如果文件已被锁定，此选项会出错。

- `flock-sh[=<bool>]`  
    尝试使用 `flock(fd, LOCK_SH)` 系统调用对文件设置阻塞式共享建议锁。如果文件被另一个进程锁定，`socat` 会挂起在此调用中。

- `flock-sh-nb[=<bool>]`  
    尝试使用 `flock(fd, LOCK_SH|LOCK_NB)` 系统调用对文件设置非阻塞共享建议锁。如果文件已被锁定，此选项会出错。

- `lock[=<bool>]`  
    对文件设置阻塞锁。根据特定平台上的可用性使用 `setlk` 或 `flock` 机制。如果两者都可用，则使用 POSIX 变体（`setlkw`）。

- `user=<user>`  
    设置流的 `<user>`（所有者）。如果地址是 NAMED 选项组的成员，`socat` 会在打开文件或绑定到 UNIX 域套接字后使用 `chown()` 系统调用（存在竞态条件！）。如果没有文件系统条目，`socat` 会使用 `fchown()` 系统调用设置流的所有者。这些调用可能需要 root 权限。

- `user-late=<user>`  
    在打开或连接通道后，使用 `fchown()` 系统调用将 fd 的所有者设置为 `<user>`。这仅对文件系统条目有用。

- `group=<group>`  
    设置流的 `<group>`。如果地址是 NAMED 选项组的成员，`socat` 会在打开文件或绑定到 UNIX 域套接字后使用 `chown()` 系统调用（存在竞态条件！）。如果没有文件系统条目，`socat` 会使用 `fchown()` 系统调用设置流的组。这些调用可能需要组成员资格或 root 权限。

- `group-late=<group>`  
    在打开或连接通道后，使用 `fchown()` 系统调用将 fd 的组设置为 `<group>`。这仅对文件系统条目有用。

- `mode=<mode>`  
    设置流的 `<mode>` [`mode_t`]（权限）。如果地址是 NAMED 选项组的成员并使用 `open()` 或 `creat()` 调用，则模式会随这些调用应用。如果地址是 NAMED 选项组的成员但不使用这些系统调用，`socat` 会在打开文件系统条目或绑定到 UNIX 域套接字后使用 `chmod()` 系统调用（存在竞态条件！）。否则，`socat` 使用 `fchmod()` 设置流的模式，顺便说一句，这可能没有任何效果。这些调用可能需要所有权或 root 权限。注意：此选项只能收紧由进程 umask 隐含的权限。要放宽权限，请参见选项 `umask`。

- `perm-late=<mode>`  
    在打开或连接通道后，使用 `fchmod()` 系统调用将 fd 的权限设置为 `<mode>` [`mode_t`] 值。这仅对文件系统条目有用。

- `append[=<bool>]`  
    始终将数据写入文件的实际末尾。如果地址是 OPEN 选项组的成员，`socat` 会在 `open()` 系统调用中使用 `O_APPEND` 标志（示例）。否则，`socat` 应用 `fcntl(fd, F_SETFL, O_APPEND)` 调用。

- `nonblock[=<bool>]`  
    尝试以非阻塞模式打开或使用文件。其唯一效果是 TCP 地址的 `connect()` 调用不会阻塞，以及为读取而打开命名管道不会阻塞。如果地址是 OPEN 选项组的成员，`socat` 会在 `open()` 系统调用中使用 `O_NONBLOCK` 标志。否则，`socat` 应用 `fcntl(fd, F_SETFL, O_NONBLOCK)` 调用。

- `binary[=<bool>]`  
    以二进制模式打开文件，以避免隐式行终止符转换（Cygwin）。

- `text[=<bool>]`  
    以文本模式打开文件，以强制隐式行终止符转换（Cygwin）。

- `noinherit[=<bool>]`  
    在派生的进程中不保持此文件打开（Cygwin）。

- `cool-write[=<bool>]`  
    当写入因 `EPIPE` 或 `ECONNRESET` 失败时从容处理，并以*notice*级别而非*error*级别记录消息。当 `socat` 用作高容量服务器或代理，且客户端经常中止连接时，这可防止日志文件被无用的错误消息填满。仅将此选项与选项 `fork` 一起使用，否则即使失败，也可能导致 `socat` 以代码 0 退出。此选项已弃用，请考虑改用选项 `children-shutup`。

- `end-close[=<bool>]`  
    将结束连接的方法（取决于地址）改为仅关闭文件描述符。当连接要由其他进程重用或与其他进程共享时，这很有用（示例）。通常，套接字连接会通过 `shutdown(2)` 结束，即使套接字由多个进程共享也会终止它。`close(2)` 将套接字从进程中“解除链接”，但只要还有其他进程的链接，就保持其活动。类似地，当 EXEC 或 SYSTEM 类型的地址结束时，`socat` 通常会显式杀死子进程。使用此选项，它只会关闭文件描述符。

- `shut-none[=<bool>]`  
    将关闭连接写部分的方法（取决于地址）改为不做任何事。

- `shut-down[=<bool>]`  
    将关闭连接写部分的方法（取决于地址）改为 `shutdown(fd, SHUT_WR)`。仅对套接字有用。

- `shut-close[=<bool>]`  
    将关闭连接写部分的方法（取决于地址）改为 `close(fd)`。

- `shut-null[=<bool>]`  
    当一个地址指示 EOF 时，`socat` 会向另一个地址的写通道发送一个零大小数据包，以传递 EOF 条件。这对 UDP 和其他数据报协议有用。已针对 netcat 和带选项 `null-eof` 的 socat 进行过测试。

- `null-eof[=<bool>]`  
    通常 `socat` 会忽略到达数据报套接字的空（零大小负载）数据包，因此它能承受端口扫描。使用此选项，`socat` 会将空数据报包解释为 EOF 指示符（参见 `shut-null`）。

- `ioctl-void=<request>`  
    以 request 值作为第二个参数、`NULL` 作为第三个参数调用 `ioctl()`。此选项允许使用未在 socat 中显式实现的 ioctl。

- `ioctl-int=<request>:<value>`  
    以 request 值作为第二个参数、整数值作为第三个参数调用 `ioctl()`。

- `ioctl-intp=<request>:<value>`  
    以 request 值作为第二个参数、指向整数值的指针作为第三个参数调用 `ioctl()`。

- `ioctl-bin=<request>:<value>`  
    以 request 值作为第二个参数、指向给定数据值的指针作为第三个参数调用 `ioctl()`。此数据必须以 `<dalan>` 形式指定。

- `ioctl-string=<request>:<value>`  
    以 request 值作为第二个参数、指向给定字符串的指针作为第三个参数调用 `ioctl()`。`<dalan>` 形式。

### NAMED 选项组

这些选项作用于文件系统条目。
请注意，对于 UNIX 域客户端地址，这意味着 bind 条目，而不是目标/对等条目。
另见选项 `user`、`group` 和 `mode`。

- `user-early=<user>`  
    在访问文件系统条目之前，使用 `chown()` 系统调用更改其 `<user>`（所有者）。此调用可能需要 root 权限。

- `group-early=<group>`  
    在访问文件系统条目之前，使用 `chown()` 系统调用更改其 `<group>`。此调用可能需要组成员资格或 root 权限。

- `perm-early=<mode>`  
    在访问文件系统条目之前，使用 `chmod()` 系统调用更改其 `<mode>` [`mode_t`]。此调用可能需要所有权或 root 权限。

- `unlink-early[=<bool>]`  
    在打开文件之前，甚至在应用 `user-early` 等之前，解除链接（移除）该文件。

- `unlink[=<bool>]`  
    在访问文件之前，但在 `user-early` 等之后，解除链接（移除）该文件。

- `unlink-late[=<bool>]`  
    在打开文件之后解除链接（移除）该文件，使其在短暂竞态条件后对其他进程不可访问。

- `unlink-close[=<bool>]`  
    控制关闭地址时是否移除地址的文件系统条目。对于命名管道、UNIX 域套接字以及 pty 地址的符号链接，默认是移除（1）；对于创建的文件、打开的文件和通用打开的文件，默认是保留（0）。将此选项设置为 1 会移除条目，0 会保留它。无值表示 1。

### OPEN 选项组

OPEN 组选项允许使用 `open()` 系统调用设置标志。例如，选项 `creat` 设置 `O_CREAT` 标志。当使用的地址不使用 `open()`（例如 `STDIO`）时，则改用 `fcntl(..., F_SETFL, ...)` 调用。
另见选项 `append` 和 `nonblock`。

- `creat[=<bool>]`  
    如果文件不存在则创建它（示例）。

- `dsync[=<bool>]`  
    阻塞 `write()` 调用，直到元信息物理写入介质。

- `excl[=<bool>]`  
    与选项 `creat` 一起使用时，如果文件已存在则出错。

- `largefile[=<bool>]`  
    在 32 位系统上，允许文件大于 2^31 字节。

- `noatime[=<bool>]`  
    设置 `O_NOATIME` 选项，使读取不改变访问时间戳。

- `noctty[=<bool>]`  
    不使此文件成为控制终端。

- `nofollow[=<bool>]`  
    不跟随符号链接。

- `nshare[=<bool>]`  
    不允许与其他进程共享此文件。

- `rshare[=<bool>]`  
    不允许其他进程以写入方式打开此文件。

- `rsync[=<bool>]`  
    阻塞 `write()`，直到元信息物理写入介质。

- `sync[=<bool>]`  
    阻塞 `write()`，直到数据物理写入介质。

- `rdonly[=<bool>]`  
    以只读方式打开文件。

- `wronly[=<bool>]`  
    以只写方式打开文件。

- `trunc[=<bool>]`  
    在打开文件期间将其截断为大小 0。

### REG 和 BLK 选项组

这些选项通常应用于 UN*X 文件描述符，但其语义仅在支持随机访问的文件上才有意义。

- `seek=<offset>`  
    应用 `lseek(fd, <offset>, SEEK_SET)`（或 `lseek64`）系统调用，从而将文件指针绝对定位到 `<offset>` [`off_t` 或 `off64_t`]。请注意，缺失值默认为 1，而不是 0。

- `seek-cur=<offset>`  
    应用 `lseek(fd, <offset>, SEEK_CUR)`（或 `lseek64`）系统调用，从而将文件指针相对于当前位置（通常为 0）定位 `<offset>` [`off_t` 或 `off64_t`] 字节。请注意，缺失值默认为 1，而不是 0。

- `seek-end=<offset>`  
    应用 `lseek(fd, <offset>, SEEK_END)`（或 `lseek64`）系统调用，从而将文件指针相对于文件当前末尾定位 `<offset>` [`off_t` 或 `off64_t`] 字节。请注意，缺失值默认为 1，而不是 0。

- `ftruncate=<offset>`  
    应用 `ftruncate(fd, <offset>)`（如果可用则为 `ftruncate64`）系统调用，从而在位置 `<offset>` [`off_t` 或 `off64_t`] 处截断文件。请注意，缺失值默认为 1，而不是 0。

- 
    ```
    secrm[=<bool>]
    unrm[=<bool>]
    compr[=<bool>]
    fs-sync[=<bool>]
    immutable[=<bool>]
    fs-append[=<bool>]
    nodump[=<bool>]
    fs-noatime[=<bool>]
    journal-data[=<bool>]
    notail[=<bool>]
    dirsync[=<bool>]
    ```
  
    这些选项在支持这些特性的操作系统和文件系统上更改非标准文件属性，例如带有 ext2fs 及其后继、xfs 或 reiserfs 的 Linux。有关这些选项的信息，请参见 `man 1 chattr`。请注意，在创建文件和应用这些选项之间可能存在竞态条件。

### PIPE 选项

这些选项可应用于管道（fifo）。

- `f-setpipe-sz=<int>`

- `setpipe=<int>`  
    设置管道可以缓冲的字节数。写入更多字节时，写入进程可能阻塞。如果在单次 `write()` 中写入更多字节，写入进程会阻塞，并且可能永远无法恢复。

### 通用地址选项

这些选项可应用于所有地址类型。它们会更改某些进程属性，这些属性在打开地址后恢复。

- `chdir=<filename>`

- `cd=<filename>`  
    更改工作目录。打开地址后，主进程会切换回原始工作目录。子进程继承临时设置。

- `umask=<mode>`  
    在打开地址之前，将进程的 umask 设置为 `<mode>` [`mode_t`]。当创建文件系统条目或调用 shell 或程序时很有用。通常该值指定为带前导 `0` 的八进制数。进程的 umask 值由子进程继承。注意：umask 是反转值：使用 `umask=0026` 创建文件会得到权限 `0640`。

### PROCESS 选项组

此组中的选项会更改进程属性，而不仅仅是影响一个数据通道。对于 EXEC 和 SYSTEM 地址，以及带选项 `fork` 的 LISTEN 和 CONNECT 类型地址，这些选项应用于子进程而不是主 `socat` 进程。

- `chroot=<directory>`  
    在处理地址之后，对 `<directory>` 执行 `chroot()` 操作（示例）。此调用可能需要 root 权限。

- `chroot-early=<directory>`  
    在打开地址之前，对 `<directory>` 执行 `chroot()` 操作。此调用可能需要 root 权限。

- `setgid=<group>`  
    在处理地址之后更改进程的主 `<group>`。此调用可能需要 root 权限。请注意，此选项不会放弃其他与组相关的权限。

- `setgid-early=<group>`  
    类似 `setgid`，但在打开地址之前执行。

- `setuid=<user>`  
    在处理地址之后更改进程的 `<user>`（所有者）。此调用可能需要 root 权限。请注意，此选项不会放弃与组相关的权限。请检查选项 `su` 是否更适合你的需求。

- `setuid-early=<user>`  
    类似 `setuid`，但在打开地址之前执行。

- `su=<user>`  
    在处理地址之后更改进程的 `<user>`（所有者）和组（示例）。此调用可能需要 root 权限。

- `su-d=<user>`  
    `substuser-delayed` 的短名称。在处理地址之后更改进程的 `<user>`（所有者）和组（示例）。用户及其组会在可能的 `chroot()` *之前*检索。此调用可能需要 root 权限。

- `setpgid=<pid_t>`  
    使进程成为指定进程组 `<pid_t>` 的成员。如果未给值，或值为 0 或 1，则进程成为新进程组的领导者。

- `setsid`  
    使进程成为新会话的领导者（示例）。

- `netns=<net-namespace-name>`  
    在打开地址之前，尝试切换到指定的网络命名空间。打开地址后，切换回先前的命名空间（TCP 转发器示例，虚拟网络连接示例）。仅限 Linux；此选项需要 root 权限，并且是实验性的。

### READLINE 选项组

这些选项应用于 readline 地址类型。

- `history=<filename>`  
    从 `<filename>` 读取历史记录并向其写入历史记录（示例）。

- `noprompt`  
    自版本 1.4.0 起，socat 默认尝试通过记住输出的最后不完整行来确定提示符，然后将其传递给 readline 调用。使用此选项，socat 不向 readline 传递提示符，因此它从终端的第一列开始行编辑。

- `noecho=<pattern>`  
    为提示符指定一个正则模式，防止后续输入行显示在屏幕上并添加到历史记录中。提示符定义为最后一次换行字符之后、输入字符键入之前输出到 readline 地址的文本。该模式是正则表达式，例如 `"^[Pp]assword:.*$"` 或 `"([Uu]ser:|[Pp]assword:)"`。详情请参见 `regex(7)`。（示例）

- `prompt=<string>`  
    将字符串作为提示符传递给 readline 函数。readline 在浏览历史记录时打印此提示符。如果此字符串与另一个 socat 地址上的交互式程序发出的固定提示符匹配，则可以实现一致的外观和感觉。

### APPLICATION 选项组

此组包含在数据层面工作的选项。注意，这些选项仅适用于 socat 传输的“原始”数据，而不适用于 PROXY 等地址使用的协议数据。

- `cr`  
    在此通道上写入/读取时，将默认行终止字符 NL（`'\n'`，`0x0a`）与 CR（`'\r'`，`0x0d`）相互转换。

- `crnl`  
    在此通道上写入/读取时，将默认行终止字符 NL（`'\n'`，`0x0a`）与 CRNL（`"\r\n"`，`0x0d0a`）相互转换（示例）。注意：socat 会简单剥离所有 CR 字符。

- `ignoreeof`  
    当此通道上出现 EOF 时，`socat` 忽略它并尝试读取更多数据（类似 `tail -f`）（示例）。

- `readbytes=<bytes>`  
    `socat` 从此地址只读取这么多字节（该地址仅为传输提供这么多字节，并在之后假装处于 EOF）。必须大于 0。

- `lockfile=<filename>`  
    如果 lockfile 存在，则以错误退出。如果 lockfile 不存在，则创建它并继续，退出时解除链接 lockfile。

- `waitlock=<filename>`  
    如果 lockfile 存在，则等待直到它消失。当 lockfile 不存在时，创建它并继续，退出时解除链接 lockfile。

- `escape=<int>`  
    指定在输入流上触发 EOF 的字符的数字代码。它对处于 raw 模式的终端很有用（示例）。

### SOCKET 选项组

这些选项适用于各种套接字，例如 IP 或 UNIX 域。大多数通过 `setsockopt()` 调用应用。

- `bind=<sockname>`  
    使用 `bind()` 系统调用将套接字绑定到给定的套接字地址。`<sockname>` 的形式取决于套接字域：IP4 和 IP6 允许形式 `[hostname|hostaddress][:(service|port)]`（示例），VSOCK 允许形式 `[cid][:(port)]`。另见：`unix-bind-tempname`。

- `connect-timeout=<seconds>`  
    在 `<seconds>` [`timeval`] 之后以错误状态中止连接尝试。

- `so-bindtodevice=<interface>`  
    将套接字绑定到给定的 `<interface>`。此选项可能需要 root 权限。

- `broadcast`  
    对于数据报套接字，允许发送到广播地址并接收发往广播地址的数据包。

- `debug`  
    启用套接字调试。

- `dontroute`  
    仅与直接连接的对等方通信，不使用路由器。

- `keepalive`  
    启用套接字上的 keepalive 发送。

- `linger=<seconds>`  
    阻塞 `shutdown()` 或 `close()`，直到数据传输完成或给定超时 [`int`] 到期。

- `oobinline`  
    将带外数据放入输入数据流中。

- `priority=<priority>`  
    为传出数据包设置协议定义的 `<priority>` [`<int>`]。

- `rcvbuf=<bytes>`  
    在 `socket()` 调用之后将接收缓冲区大小设置为 `<bytes>` [`int`]。对于 TCP 套接字，此值对应于套接字的最大窗口大小。

- `rcvbuf-late=<bytes>`  
    当套接字已连接时，将接收缓冲区大小设置为 `<bytes>` [`int`]。对于 TCP 套接字，此值对应于套接字的最大窗口大小。

- `so-rcvtimeo=<time>`, `rcvtimeo=<time>`  
    指定在没有收到数据时 `recv()`、`read()` 等函数超时的时间 [`int`]。注意，在传输阶段，`socat` 仅在 `select()` 报告数据可用时调用这些函数。然而，此选项对于 DTLS 地址在连接协商期间超时很有用。

- `so-sndtimeo=<time>`, `sndtimeo=<time>`  
    类似 `so-rcvtimeo`，但用于 send。未发现使用场景。

- `rcvlowat=<bytes>`  
    指定套接字层将缓冲数据传递给 `socat` 之前接收的最小字节数 [`int`]。

- `reuseaddr[=[0|1]]`  
    允许其他套接字绑定到某个地址，即使其部分（例如本地端口）已被 `socat` 使用。在版本 1.8.0 中，对于 TCP LISTEN 地址会自动设置此套接字选项。如果你更喜欢系统默认值（完全不调用相关的 `setsockopt(...SO_REUSEADDR...)`），请使用形式 `reuseaddr=`。（示例）

- `sndbuf=<bytes>`  
    在 `socket()` 调用之后将发送缓冲区大小设置为 `<bytes>` [`int`]。

- `sndbuf-late=<bytes>`  
    当套接字已连接时，将发送缓冲区大小设置为 `<bytes>` [`int`]。

- `sndlowat=<bytes>`  
    指定发送缓冲区中的最小字节数，直到套接字层将数据发送为 `<bytes>` [`int`]。

- `protocol-family=<string>`, `pf=<string>`  
    `pf` 表示协议族，有时称为通信域或地址族。它强制使用指定的 IP 版本或协议。`<string>` 可以是数字，或类似 `"ip4"`（表示 2）或 `"ip6"`（表示 10）的内容。结果值用作 `socket()` 或 `socketpair()` 调用的第一个参数，以及 `getaddrinfo()` hints 中的 `ai_family` 字段。此选项影响地址解析以及 `bind` 和 `range` 选项所需的语法。

- `socktype=<type>`  
    将套接字类型（指定为 `socket()` 或 `socketpair()` 调用的第二个参数）设置为 `<type>` [`int`]。地址解析不受此选项影响。在 Linux 下，1 表示面向流的套接字，2 表示数据报套接字，3 表示原始套接字，5 表示 seqpacket（保留数据包边界的流）。当你希望保留数据包边界时，数据报很有用。

- `protocol`  
    将套接字协议（指定为 `socket()` 或 `socketpair()` 调用的第三个参数）设置为 `<protocol>` [`int`]。地址解析不受此选项影响。6 表示 TCP，17 表示 UDP。

- `reuseport`  
    设置 `SO_REUSEPORT` 套接字选项。

- `so-timestamp`  
    设置 `SO_TIMESTAMP` 套接字选项。这启用了接收和记录时间戳辅助消息。

- `setsockopt=<level>:<optname>:<optval>`  
    使用给定参数为套接字调用 `setsockopt()`。`level` [`int`] 用作 `setsockopt()` 的第二个参数，并指定层，例如 TCP 的 `SOL_TCP`（Linux 上为 6），或套接字层的 `SOL_SOCKET`（Linux 上为 1）。`optname` [`int`] 是 `setsockopt()` 的第三个参数，告诉要设置哪个套接字选项。对于实际数字，你可能需要查阅系统的相应头文件。对于第 4 和第 5 个 `setsockopt()` 参数，`value` [`dalan`] 指定一个任意字节序列，通过指针传递给函数，并自动派生长度参数。

- `setsockopt-int=<level>:<optname>:<optval>`  
    类似 `setsockopt`，但 `<optval>` 是指向 int 的指针 [`int`]。

- `setsockopt-listen=<level>:<optname>:<optval>`  
    类似 `setsockopt`，但对于 listen 类型地址，它应用于监听套接字而不是已连接套接字。

- `setsockopt-string=<level>:<optname>:<optval>`  
    类似 `setsockopt`，但 `<optval>` 是字符串。此字符串以尾随 null 字符传递给函数，长度参数自动从数据派生。

- `setsockopt-socket=<level>:<optname>:<optval>`  
    类似 `setsockopt`，但在其他操作（`bind()`、`connect()`、`accept()` 等）之前应用于套接字。

- `setsockopt-connected=<level>:<optname>:<optval>`  
    类似 `setsockopt`，但仅在套接字已通过 `connect()` 或 `listen()` 调用连接后应用。

### UNIX 选项组

这些选项应用于基于 UNIX 域的地址。

- `bind-tempname[=/tmp/pre-XXXXXX]`, `unix-bind-tempname[=/tmp/pre-XXXXXX]`  
    绑定到随机路径或随机地址（在抽象命名空间套接字上）。这对于数据报客户端地址（SENDTO 或 CLIENT）很有用，这些地址在从共同父进程 fork 出的子进程中打开，而子进程不能有不同的 bind 选项。在路径中，`X` 会被替换为类似 `tempnam(3)` 的随机字符序列。当未给参数时，`socat` 采用类似 `/tmp/fileXXXXXX` 的默认值。

- `unix-tightsocklen[=(0|1)]`  
    在套接字操作中，传递的套接字地址长度不包含整个 `struct sockaddr_un` 记录，而是（除其他组件外）仅包含文件名或抽象字符串的相关部分。默认值为 1。

### IP4 和 IP6 选项组

这些选项可用于基于 IPv4 和 IPv6 的套接字。

- `tos=<tos>`  
    将传出数据包的 TOS（服务类型）字段设置为 `<tos>` [`byte`]（参见 RFC 791）。

- `ttl=<ttl>`  
    将传出数据包的 TTL（生存时间）字段设置为 `<ttl>` [`byte`]。

- `ip-options=<data>`  
    设置 IP 选项，如源路由。必须以二进制形式给出，推荐格式为前导 `x` 后跟偶数个十六进制数字。此选项可多次使用，数据会追加。例如，要通过某个网关使用松散源路由连接到主机 `10.0.0.1`，请使用该网关作为地址参数，并使用选项 `ip-options=x8307040a000001` 设置松散源路由。IP 选项在 RFC 791 中定义。

- `ip-mtu-discover=<0|1|2>`, `mtudiscover=<0|1|2>`  
    取 0、1、2，分别表示在 IPv4 套接字上从不、希望或总是使用路径 MTU 发现。

- `ip-pktinfo`  
    设置 `IP_PKTINFO` 套接字选项。这启用了接收和记录包含目标地址和接口的辅助消息（Linux）（示例）。

- `ip-recverr`  
    设置 `IP_RECVERR` 套接字选项。这启用了接收和记录包含详细错误信息的辅助消息。

- `ip-recvopts`  
    设置 `IP_RECVOPTS` 套接字选项。这启用了接收和记录 IP 选项辅助消息（Linux、*BSD）。

- `ip-recvtos`  
    设置 `IP_RECVTOS` 套接字选项。这启用了接收和记录 TOS（服务类型）辅助消息（Linux）。

- `ip-recvttl`  
    设置 `IP_RECVTTL` 套接字选项。这启用了接收和记录 TTL（生存时间）辅助消息（Linux、*BSD）。

- `ip-recvdstaddr`  
    设置 `IP_RECVDSTADDR` 套接字选项。这启用了接收和记录包含目标地址的辅助消息（*BSD）（示例）。

- `ip-recvif`  
    设置 `IP_RECVIF` 套接字选项。这启用了接收和记录接口辅助消息（*BSD）（示例）。

- 
    ```
    ip-add-membership=<multicast-address:interface-address>
    ip-add-membership=<multicast-address:interface-name>
    ip-add-membership=<multicast-address:interface-index>
    ip-add-membership=<multicast-address:interface-address:interface-name>
    ip-add-membership=<multicast-address:interface-address:interface-index>
    ```
  
    使套接字成为指定多播组的成员。这仅适用于 IPv4，IPv6 变体请参见 `ipv6-join-group`。该选项接受多播组的 IP 地址以及所需网络接口的信息。最常见的语法是第一种，其他语法仅在提供 `struct mreqn` 的系统（Linux）上可用。活动网络接口的索引可使用工具 `procan` 显示。

- `ip-add-source-membership=<multicast-address:interface-address:source-address>`  
    使套接字成为指定多播组中指定源的成员，即仅传递来自该地址的多播流量。这仅适用于 IPv4，IPv6 变体请参见 `ipv6-join-source-group`。该选项接受多播组的 IP 地址、所需网络接口的 IP 地址以及多播流量的源 IP 地址。

- 
    ```
    ipv6-join-group=<multicast-address:interface-name>
    ipv6-join-group=<multicast-address:interface-index>
    ```
  
    使套接字成为指定多播组的成员。这仅适用于 IPv6，IPv4 变体请参见 `ip-add-membership`。该选项接受多播组的 IP 地址以及所需网络接口的信息。活动网络接口的索引可使用工具 `procan` 显示。

- 
    ```
    ipv6-join-source-group=<multicast-address:interface-name:source-address>
    ipv6-join-source-group=<multicast-address:interface-index:source-address>
    ```
  
    使套接字成为指定多播组中指定源的成员，即仅传递来自该地址的多播流量。这仅适用于 IPv6，IPv4 变体请参见 `ip-add-source-membership`。该选项接受多播组的 IP 地址、所需网络接口的信息以及多播流量的源 IP 地址。活动网络接口的索引可使用工具 `procan` 显示。

- `ip-multicast-if=<hostname>`  
    指定用于多播流量的网络接口的主机名或地址。

- `ip-multicast-loop[=<bool>]`, `mcloop[=<bool>]`  
    指定传出多播流量是否还应回环到接口。

- `ip-multicast-ttl=<byte>`  
    设置用于传出多播流量的 TTL。默认值为 1。

- `ip-transparent`  
    设置 `IP_TRANSPARENT` 套接字选项。此选项可能需要 root 权限。

### 解析器选项

这些选项临时更改主机名解析的行为。形式为 `ai-*` 的选项影响 `getaddrinfo()` 函数的行为，该函数包括基于 `/etc/hosts` 和 NIS 的查找。

形式为 `res-*` 的地址仅影响 DNS 查找，并且仅在结果未缓存在 `nscd` 中时。这些选项可能并非在所有操作系统或 libc 实现上都能工作。

- `ai-addrconfig[=0|1]`

- `addrconfig[=0|1]`  
    设置或取消设置 `AI_ADDRCONFIG` 标志，以防止将名称解析为计算机上不可用的地址族（例如 IPv6）。如果解析器没有从 Socat 地址或默认值获得地址族提示，默认值为 1。

- `ai-passive[=0|1]`

- `passive[=0|1]`  
    为 `getaddrinfo()` 调用设置或取消设置 `AI_PASSIVE` 标志。对于 LISTEN、RECV 和 RECVFROM 类型地址以及使用 `bind` 选项时，默认值为 1。

- `ai-v4mapped[=0|1]`

- `v4mapped[=0|1]`  
    为 `getaddrinfo()` 设置或取消设置 `AI_V4MAPPED` 标志。对于需要 IPv6 地址的 `socat` 地址，这会将 IPv4 地址解析为适当的 IPv6 地址 `[::ffff:*:*]`。对于 IPv6 `socat` 地址，默认值为 1。

- `ai-all[=0|1]`  
    为 `getaddrinfo()` 设置或取消设置 `AI_ALL` 标志。

- 
    ```
    res-debug
    res-aaonly
    res-usevc
    res-primary
    res-igntc
    res-recurse
    res-defnames
    res-stayopen
    res-dnsrch
    ```
  
    这些选项设置相应的解析器（名称解析）选项标志。追加 `"=0"` 可清除默认选项。有关这些选项的更多信息，请参见 `man resolver(5)`。`socat` 在完成地址的打开阶段后恢复旧值，因此这些选项仅对其应用的地址有效。请注意，这些标志仅影响 DNS 解析，而不影响基于 hosts 或 NIS 的名称解析，并且当 `(g)libc` 从 `nscd` 检索结果时它们没有效果。

- `res-retrans=<int>`  
    设置 DNS 解析器的重传时间间隔（基于未记录的特性）。

- `res-retry=<int>`  
    设置 DNS 解析器的重传次数（基于未记录的特性）。

- `res-nsaddr=<ipaddr>[:<port>]`  
    尝试通过将给定的 IPv4 地址写入未记录的 `_res:nsaddr_list[0]` 字段来覆盖从 `/etc/resolv.conf` 加载的名称服务器设置。解析器仍会检查 `/etc/hosts`。请注意，当 glibc 的 `nscd` 运行时，总是首先查询它！

### IP6 选项组

这些选项只能用于基于 IPv6 的套接字。有关可同时应用于 IPv4 和 IPv6 套接字的选项，请参见 IP 选项。

- `ipv6only[=<bool>]`  
    设置 `IPV6_V6ONLY` 套接字选项。如果为 0，TCP 栈还将接受同一端口上使用 IPv4 协议的连接。默认值取决于系统。

- `ipv6-recvdstopts`  
    设置 `IPV6_RECVDSTOPTS` 套接字选项。这启用了接收和记录包含目标选项的辅助消息。

- `ipv6-recvhoplimit`  
    设置 `IPV6_RECVHOPLIMIT` 套接字选项。这启用了接收和记录包含 hoplimit 的辅助消息。

- `ipv6-recvhopopts`  
    设置 `IPV6_RECVHOPOPTS` 套接字选项。这启用了接收和记录包含 hop options 的辅助消息。

- `ipv6-recvpktinfo`  
    设置 `IPV6_RECVPKTINFO` 套接字选项。这启用了接收和记录包含目标地址和接口的辅助消息。

- `ipv6-unicast-hops=link(TYPE_INT)(<int>)`  
    设置 `IPV6_UNICAST_HOPS` 套接字选项。这设置传出单播数据包的跳数限制（TTL）。

- `ipv6-recvrthdr`  
    设置 `IPV6_RECVRTHDR` 套接字选项。这启用了接收和记录包含路由信息的辅助消息。

- `ipv6-tclass`  
    设置 `IPV6_TCLASS` 套接字选项。这设置传出数据包的传输类别。

- `ipv6-recvtclass`  
    设置 `IPV6_RECVTCLASS` 套接字选项。这启用了接收和记录包含传输类别的辅助消息。

- `ipv6-multicast-loop[=<bool>]`, `mcloop6[=<bool>]`  
    指定传出多播流量是否还应回环到接口。

- `ipv6-mtu-discover=<0|1|2>`, `mtudiscover6=<0|1|2>`  
    取 0、1、2，分别表示在 IPv6 套接字上从不、希望或总是使用路径 MTU 发现。

### TCP 选项组

这些选项可应用于 TCP 套接字。它们通过使用适当参数调用 `setsockopt()` 来工作。

- `cork`  
    不发送小于 MSS（最大段大小）的数据包。

- `defer-accept`  
    在监听时，仅当来自对等方的数据到达时才接受连接。

- `keepcnt=<count>`  
    将关闭套接字前的 keepalive 数量设置为 `<count>` [`int`]。

- `keepidle=<seconds>`  
    将发送第一个 keepalive 前的空闲时间设置为 `<seconds>` [`int`]。

- `keepintvl=<seconds>`  
    将两个 keepalive 之间的间隔设置为 `<seconds>` [`int`]。

- `linger2=<seconds>`  
    将套接字保持在 FIN-WAIT-2 状态的时间设置为 `<seconds>` [`int`]。

- `mss=<bytes>`  
    在 `socket()` 调用之后将 MSS（最大段大小）设置为 `<bytes>` [`int`]。此值随后会通过 SYN 或 SYN/ACK 数据包提议给对等方（示例）。

- `mss-late=<bytes>`  
    在连接建立后将套接字的 MSS 设置为 `<bytes>` [`int`]。

- `nodelay`  
    关闭用于测量 RTT（往返时间）的 Nagle 算法。

- `rfc1323`  
    启用 RFC1323 TCP 选项：TCP 窗口缩放、往返时间测量（RTTM）以及防止序列号回绕（PAWS）（AIX）。

- `stdurg`  
    启用符合 RFC1122 的紧急指针处理（AIX）。

- `syncnt=<count>`  
    将连接期间 SYN 最大重传次数设置为 `<count>` [`int`]。

- `md5sig`  
    启用数据包上 MD5 摘要的生成（FreeBSD）。

- `noopt`  
    禁用 TCP 选项的使用（FreeBSD、MacOSX）。

- `nopush`  
    设置 `TCP_NOPUSH` 套接字选项（FreeBSD、MacOSX）。

- `sack-disable`  
    禁用选择性确认特性（OpenBSD）。

- `signature-enable`  
    启用数据包上 MD5 摘要的生成（OpenBSD）。

- `abort-threshold=<milliseconds>`  
    设置已建立连接上等待对等方应答的时间（HP-UX）。

- `conn-abort-threshold=<milliseconds>`  
    设置初始连接期间等待服务器应答的时间（HP-UX）。

- `keepinit`  
    设置 `connect()` 期间等待服务器应答后放弃的时间。值以半秒为单位，默认值为 150（75 秒）（Tru64）。

- `paws`  
    启用“防止序列号回绕”特性（Tru64）。

- `sackena`  
    启用选择性确认（Tru64）。

- `tsoptena`  
    启用允许在现有连接上重新计算 RTT 的时间戳选项（Tru64）。

### UDP 选项组

此选项可应用于 UDP 数据报套接字。

- `udp-ignore-peerport>`  
    地址 `UDP-DATAGRAM` 期望传入响应来自其第二个参数中指定的端口。使用此选项，它接受来自任何端口的数据包。

### UDPLITE 选项组

这些选项可应用于 UDPLITE 地址：

- `udplite-send-cscov`  
    设置计算并发送校验和的字节数（“校验和覆盖范围”）。

- `udplite-recv-cscov`  
    设置检查校验和的字节数（“校验和覆盖范围”）。

### SCTP 选项组

这些选项可应用于 SCTP 流套接字。

- `sctp-nodelay`  
    设置 `SCTP_NODELAY` 套接字选项，禁用 Nagle 算法。

- `sctp-maxseg=<bytes>`  
    将 `SCTP_MAXSEG` 套接字选项设置为 `<bytes>` [`int`]。此值随后会通过 SYN 或 SYN/ACK 数据包提议给对等方。

### DCCP 选项组

这些选项可应用于 DCCP 套接字。

- `dccp-set-ccid=<int>`

- `ccid=<int>`  
    选择所需的拥塞控制机制（CCID）。

### UDP、TCP、SCTP、DCCP 和 UDPLITE 选项组

这里我们发现与网络端口机制相关的选项，因此可用于 UDP、TCP、SCTP、DCCP 和 UDP-Lite 客户端及服务器地址。

- `sourceport=<port>`  
    对于传出（客户端）连接，它使用额外的 `bind()` 调用设置源 `<port>`。对于 TCP 或 UDP 监听地址，如果客户端不使用此 sourceport，socat 会立即关闭连接。UDP-RECV、UDP-RECVFROM、UDP-SENDTO 和 UDP-DATAGRAM 地址在不匹配时会忽略该数据包。（示例）

- `lowport`  
    使用此选项的传出（客户端）连接使用 640 到 1023（含）之间的未使用随机源端口。在 UNIX 类操作系统上，这需要 root 权限，因此表明客户端进程已获本地 root 授权。使用此选项的 TCP 和 UDP 监听地址会在客户端不使用 `<= 1023` 的 sourceport 时立即关闭连接。在某些情况下，此机制可以提供有限授权。

### SOCKS 选项组

使用 SOCKS 类型地址时，可以设置一些 socks 特定选项。

- `socksport=<tcp service>`  
    使用 `<TCP service>` 覆盖 socks 服务器端口的默认 `"socks"` 服务或端口 1080。

- `socksuser=<user>`  
    将 `<user>` [`string`] 发送到 socks 服务器的用户名字段。默认是实际用户名（`$LOGNAME` 或 `$USER`）（示例）。

- `sockspass=<string>`  
    在向 socks5 服务器进行用户名、密码认证时发送给定密码 [`string`]。

### HTTP 选项组

可随 HTTP 类型地址提供的选项。目前唯一实现的 HTTP 地址是 `proxy-connect`。

- `http-version=<string>`  
    更改初始 HTTP 请求中发送给服务器的默认 `"1.0"`。目前它没有其他效果，特别是它不提供任何发送 Host 头的手段。

- `proxyport=<TCP service>`  
    使用 `<TCP service>` 覆盖默认 HTTP 代理端口 8080。

- `ignorecr`  
    HTTP 协议要求使用 CR+NL 作为行终止符。当代理服务器违反此标准时，socat 可能无法理解其应答。此选项指示 socat 将 NL 解释为行终止符，并在应答中忽略 CR。尽管如此，socat 仍向代理发送 CR+NL。

- `proxy-authorization=<username>:<password>`  
    向代理服务器提供“basic”认证。该选项的参数会以 base64 编码形式用于 `Proxy-Authorization: Basic` 头。注意：用户名和密码在本地机器上每个用户的进程列表中可见；用户名和密码会以未加密（base64 编码）形式传输到代理服务器，并可能被嗅探。

- `proxy-authorization-file=<filename>`  
    类似选项 `proxy-authorization`，但凭据从文件读取，因此不会在进程列表中可见。

- `resolve`  
    默认情况下，socat 向代理发送包含目标主机名的 CONNECT 请求。使用此选项，socat 在本地解析主机名并发送 IP 地址。请注意，根据 RFC 2396，仅实现了到 IPv4 地址的名称解析。

### RANGE 选项组

这些选项检查是否应授予连接客户端访问权限。它们可应用于监听和接收网络套接字。tcp-wrappers 选项属于此组。

- `range=<address-range>`  
    接受连接后，测试对等方是否在*范围*内。对于 IPv4 地址，address-range 采用 `address/bits` 形式，例如 `10.0.0.0/8`，或 `address:mask` 形式，例如 `10.0.0.0:255.0.0.0`（示例）；对于 IPv6，形式为 `[ip6-address]/bits`，例如 `[::1]/128`。如果客户端地址不匹配，`socat` 会拒绝连接尝试，发出警告，并继续监听/接收。

- `tcpwrap[=<name>]`  
    使用 Wietse Venema 的 libwrap（tcpd）库确定是否允许客户端连接。配置文件默认是 `/etc/hosts.allow` 和 `/etc/hosts.deny`，更多信息请参见 `"man 5 hosts_access"`。可选的 `<name>`（字符串类型）作为守护进程名传递给包装函数（示例）。如果省略，则传递 socat 调用的基名（`argv[0]`）。如果同时将 `tcpwrap` 和 `range` 选项应用于一个地址，则必须满足两个条件才允许连接。

- `allow-table=<filename>`  
    使用指定文件代替 `/etc/hosts.allow`。

- `deny-table=<filename>`  
    使用指定文件代替 `/etc/hosts.deny`。

- `tcpwrap-etc=<directoryname>`  
    在指定目录中查找 `hosts.allow` 和 `hosts.deny`。会被选项 `hosts-allow` 和 `hosts-deny` 覆盖。

### LISTEN 选项组

特定于监听套接字的选项。

- `backlog=<count>`  
    将通过 `listen()` 系统调用传递的 backlog 值设置为 `<count>` [`int`]。默认值为 5。

- `accept-timeout=<seconds>`  
    在 `<seconds>` [`timeval`] 之后以错误状态结束等待连接。

### CHILD 选项组

LISTEN 和 CONNECT 类型的地址采用 `fork` 选项，以通过子进程处理多个连接。

- `fork`  
    建立连接后，在子进程中处理其通道，并保持父进程尝试产生更多连接，要么通过监听，要么通过循环连接（示例）。`OPENSSL-CONNECT` 和 `OPENSSL-LISTEN` 在实际 fork 子进程的时机上不同：`OPENSSL-LISTEN` 在 SSL 握手*之前* fork，而 `OPENSSL-CONNECT` 在*之后* fork。`retry` 和 `forever` 选项不会由子进程继承。在某些操作系统（例如 FreeBSD）上，此选项不适用于 UDP-LISTEN 地址。

- `max-children=<count>`  
    限制并发子进程数 [`int`]。默认无限制。

- `children-shutup[=1|2|..]`  
    降低子进程产生的日志消息的严重性。例如，值为 1 时，notice 记录为 info（或根据选项 `-dX` 丢弃），error 记录为 warning，但仍会导致子进程终止。此选项旨在减少高容量服务器或代理的日志记录。此选项继承自选项 `cool-write`。

### EXEC 选项组

用于调用程序的地址的选项。

- `path=<string>`  
    使用 `<string>` 覆盖用于搜索程序的 `PATH` 环境变量。此 `$PATH` 值在子进程中也有效。

- `login`  
    为 `execvp()` 调用在 `argv[0]` 前加上 `-`，从而使 shell 表现为登录 shell。

### FORK 选项组

EXEC 或 SYSTEM 地址使用子进程调用程序，并在 `socat` 与程序之间传输数据。进程间通信机制可通过以下选项影响。默认情况下，会创建一个 `socketpair()` 并分配给子进程的 stdin 和 stdout，而 stderr 从 `socat` 进程继承，子进程使用文件描述符 0 和 1 与主 socat 进程通信。

- `nofork`  
    不会为执行程序 fork 子进程，而是直接从实际 socat 实例调用 `execvp()` 或 `system()`。这避免了程序与其对端之间另一个进程的开销，但引入了许多限制：

    - 此选项只能应用于第二个 `socat` 地址。
    - 不能应用于双地址的一部分。
    - 第一个 socat 地址不能是 OPENSSL 或 READLINE。
    - socat 选项 `-b`、`-t`、`-D`、`-l`、`-v`、`-x` 变得无用。
    - 对于两个地址，选项 `ignoreeof`、`cr` 和 `crnl` 变得无用。
    - 对于两个地址，地址特定的 end/shutdown 处理（例如优雅关闭套接字）及相关选项变得无用。
    - 对于第二个地址（带选项 `nofork` 的地址），选项 `append`、`cloexec`、`flock`、`user`、`group`、`mode`、`nonblock`、`perm-late`、`setlk` 和 `setpgid` 不能应用。其中一些仍可用于第一个地址。

- `pipes`  
    创建一对未命名管道用于进程间通信，而不是套接字对。

- `openpty`  
    使用由 `openpty()` 创建的伪终端与子进程建立通信，而不是默认方式（socketpair 或 ptmx）。

- `ptmx`  
    使用通过打开 `/dev/ptmx` 或 `/dev/ptc` 创建的伪终端与子进程建立通信，而不是默认方式（socketpair）。

- `pty`  
    使用伪终端与子进程建立通信，而不是套接字对。使用可用机制创建 pty。如果 `openpty` 和 `ptmx` 都可用，则使用 `ptmx`，因为这是 POSIX 兼容的（示例）。

- `ctty`  
    使 pty 成为子进程的控制 tty（示例）。

- `stderr`  
    通过使 stderr 成为 stdout 的 `dup()`，将子进程的 stderr 定向到其输出通道（示例）。

- `fdin=<fdnum>`  
    将子进程的输入通道分配给它自己的文件描述符 `<fdnum>`，而不是 stdin（0）。从子进程启动的程序必须使用此 fd 从 `socat` 读取数据（示例）。

- `fdout=<fdnum>`  
    将子进程的输出通道分配给它自己的文件描述符 `<fdnum>`，而不是 stdout（1）。从子进程启动的程序必须使用此 fd 向 `socat` 写入数据（示例）。

- `sighup`, `sigint`, `sigquit`  
    使 `socat` 将此类型的信号传递给子进程。如果没有地址具有此选项，socat 会在这些信号上终止。

### SHELL 地址的选项

- `shell=<filename>`  
    使用指定的可执行文件覆盖默认 shell，例如 `/bin/dash`。还会设置 `SHELL` 环境变量。

### TERMIOS 选项组

对于作用于 tty 的地址（例如 `stdio`、`file:/dev/tty`、`exec:...`、`pty`），UN*X termios 机制中定义的终端参数可作为地址选项参数使用。请注意，交互式终端参数的更改在 `socat` 终止后仍然有效，因此之后你可能需要在 shell 中输入 `"reset"` 或 `"stty sane"`。对于带选项 `PTY` 的 EXEC 和 SYSTEM 地址，这些选项由子进程应用于 pty。

- `b0`  
    断开终端。

- `b19200`  
    将串行线路速度设置为 19200 波特。还可以使用其他速率；使用类似 `socat -hh |grep ' b[1-9]'` 的命令查找你的实现支持的所有速度。注意：在某些操作系统上，这些选项可能不可用。请改用 `ispeed` 或 `ospeed`。

- `echo[=<bool>]`  
    启用或禁用本地回显。

- `icanon[=<bool>]`  
    设置或清除规范模式，启用行缓冲和一些特殊字符。

- `raw`  
    设置 raw 模式，从而几乎不处理地传递输入和输出。此选项已过时，请改用选项 `rawer` 或 `cfmakeraw`。

- `rawer`  
    使终端比 raw 选项更 raw。此选项隐式关闭回显。（示例）

- `cfmakeraw`  
    通过调用 `cfmakeraw()` 或模拟此调用来设置 raw 模式。此选项隐式关闭回显。

- `ignbrk[=<bool>]`  
    忽略或解释 BREAK 字符（例如 `^C`）。

- `brkint[=<bool>]`

- `bs0`

- `bs1`

- `bsdly=<0|1>`

- `clocal[=<bool>]`

- 
    ```
    cr0
    cr1
    cr2
    cr3
    ```
  
    分别将回车延迟设置为 0、1、2 或 3。0 表示无延迟，其他值取决于终端。

- `crdly=<0|1|2|3>`

- `cread[=<bool>]`

- `crtscts[=<bool>]`

- 
    ```
    cs5
    cs6
    cs7
    cs8
    ```
  
    分别将字符大小设置为 5、6、7 或 8 位。

- `csize=<0|1|2|3>`

- `cstopb[=<bool>]`  
    设置两个停止位，而不是一个。

- `dsusp=<byte>`  
    设置 VDSUSP 字符的值，该字符挂起当前前台进程并重新激活 shell（除 Linux 外的所有系统）。

- `echoctl[=<bool>]`  
    以 hat 表示法回显控制字符（例如 `^A`）。

- `echoe[=<bool>]`

- `echok[=<bool>]`

- `echoke[=<bool>]`

- `echonl[=<bool>]`

- `echoprt[=<bool>]`

- `eof=<byte>`

- `eol=<byte>`

- `eol2=<byte>`

- `erase=<byte>`

- `discard=<byte>`

- `ff0`

- `ff1`

- `ffdly[=<bool>]`

- `flusho[=<bool>]`

- `hupcl[=<bool>]`

- `icrnl[=<bool>]`

- `iexten[=<bool>]`

- `igncr[=<bool>]`

- `ignpar[=<bool>]`

- `imaxbel[=<bool>]`

- `inlcr[=<bool>]`

- `inpck[=<bool>]`

- `intr=<byte>`

- `isig[=<bool>]`

- `ispeed=<unsigned-int>`  
    设置此线路上传入数据的波特率。另见：`ospeed`、`b19200`。

- `istrip[=<bool>]`

- `iuclc[=<bool>]`

- `ixany[=<bool>]`

- `ixoff[=<bool>]`

- `ixon[=<bool>]`

- `kill=<byte>`

- `lnext=<byte>`

- `min=<byte>`

- `nl0`  
    将换行延迟设置为 0。

- `nl1`

- `nldly[=<bool>]`

- `noflsh[=<bool>]`

- `ocrnl[=<bool>]`

- `ofdel[=<bool>]`

- `ofill[=<bool>]`

- `olcuc[=<bool>]`

- `onlcr[=<bool>]`

- `onlret[=<bool>]`

- `onocr[=<bool>]`

- `opost[=<bool>]`  
    启用或禁用输出处理；例如，将 NL 转换为 CR-NL。

- `ospeed=<unsigned-int>`  
    设置此线路上传出数据的波特率。另见：`ispeed`、`b19200`。

- `parenb[=<bool>]`  
    启用输出奇偶校验生成和输入奇偶校验检查。

- `parmrk[=<bool>]`

- `parodd[=<bool>]`

- `pendin[=<bool>]`

- `quit=<byte>`

- `reprint=<byte>`

- `sane`  
    将终端带到类似有用默认状态的状态。

- `start=<byte>`

- `stop=<byte>`

- `susp=<byte>`

- `swtc=<byte>`

- `tab0`

- `tab1`

- `tab2`

- `tab3`

- `tabdly=<unsigned-int>`

- `time=<byte>`

- `tostop[=<bool>]`

- `vt0`

- `vt1`

- `vtdly[=<bool>]`

- `werase=<byte>`

- `xcase[=<bool>]`

- `xtabs`

- `i-pop-all`  
    使用 UNIX System V STREAMS 时，从栈中移除所有驱动程序。

- `i-push=<string>`  
    使用 UNIX System V STREAMS 时，将具有给定名称（字符串）的驱动程序（模块）压入栈中。例如，为确保 Solaris 上的字符设备支持 termios 等，请使用以下选项：`i-pop-all,i-push=ptem,i-push=ldterm,i-push=ttcompat`。

- `termios-setflags=<word>:<flags>`, `setflags=<word>:<flags>`  
    将 `struct termios` 的某个 `c_*` 标志字设置为给定值。字 0 是 `c_iflag`，字 3 是 `c_lflag`。

### PTY 选项组

这些选项旨在与 pty 地址类型一起使用。

- `link=<filename>`  
    生成一个指向实际伪终端（pty）的符号链接。这可能有助于解决 pty 生成时名称或多或少不可预测、从而难以自动直接访问 socat 生成的 pty 的问题。使用此选项，用户可以在文件层次结构中指定一个“固定”点，以帮助访问实际 pty（示例）。从 `socat` 版本 1.4.3 开始，关闭地址时会移除符号链接（但请参见选项 `unlink-close`）。

- `wait-slave`  
    阻塞打开阶段，直到某个进程打开 pty 的从端。通常，socat 在生成 pty 后继续打开下一个地址或进入传输循环。使用 `wait-slave` 选项，socat 会等待直到某个进程打开 pty 的从端后再继续。此选项仅在操作系统提供 `poll()` 系统调用时有效。并且它依赖于 pty 的未记录行为，因此并非在所有操作系统上都能工作。已在 Linux、FreeBSD、NetBSD 以及带 `openpty` 的 Tru64 上成功测试。

- `pty-interval=<seconds>`  
    当设置了 `wait-slave` 选项时，socat 会定期使用 `poll()` 检查 HUP 条件，以发现 pty 的从端是否已打开。默认轮询间隔为 1 秒。使用 `pty-interval` 选项 [`timeval`] 更改此值。

- `sitout-eio=<timeval>`  
    Linux 中的 login 程序出于安全原因会关闭其 tty/pty 并重新打开它。在此期间，pty 主端在 I/O 操作上会收到 EIO，并可能终止。使用此选项，`socat` 会在指定时间内容忍 EIO。请注意，在此状态下，`socat` 会阻塞两个方向的流量，即使与该通道无关。

- `tiocswinsz=<col>:<row>`, `tiocswinsz=<col>:<row>`  
    设置伪终端的大小。

### OPENSSL 选项组

这些选项应用于 `openssl` 和 `openssl-listen` 地址类型。

- `cipher=<cipherlist>`  
    指定连接可使用的密码列表。有关语法、值和 `<cipherlist>` 默认值的详细信息，请参见 `ciphers` 手册页的 **CIPHER LIST FORMAT** 节。可以给出多个密码字符串，用 `:` 分隔。一些简单的密码字符串：

    `3DES`  
    使用带 triple DES 的密码套件。

    `MD5`  
    使用带 MD5 的密码套件。

    `aNULL`  
    使用不带认证的密码套件。

    `NULL`  
    不使用加密。

    `HIGH`  
    使用“高”强度加密的密码套件。注意，对等方必须支持所选属性，否则协商将失败。

- `method=<ssl-method>`  
    此选项基于已弃用的函数，仅在 `socat` 使用选项 `--with-openssl-method` 构建时可用。请改用选项 `min-proto-version` 和可能的 `max-proto-version`。设置要使用的协议版本。有效字符串（不区分大小写）为：

    `SSL2`  
    选择 SSL 协议版本 2。

    `SSL3`  
    选择 SSL 协议版本 3。

    `SSL23`  
    选择可用的最佳 SSL 或 TLS 协议。

    `TLS1`  
    选择 TLS 协议版本 1。

    `TLS1.1`  
    选择 TLS 协议版本 1.1。

    `TLS1.2`  
    选择 TLS 协议版本 1.2。当未提供此选项时，OpenSSL 与其对等方协商方法。

- `openssl-min-proto-version=<string>`, `min-proto-version=<string>`  
    此选项告诉 OpenSSL 使用此版本或更新的 SSL/TLS 协议版本，并拒绝接受更低/更旧的协议。有效语法为：

    `SSL2`  
    选择 SSL 协议版本 2。

    `SSL3`  
    选择 SSL 协议版本 3。

    `TLS1`

    `TLS1.0`  
    选择 TLS 协议版本 1。

    `TLS1.1`  
    选择 TLS 协议版本 1.1。

    `TLS1.2`  
    选择 TLS 协议版本 1.2。

    `TLS1.3`  
    选择 TLS 协议版本 1.3。

- `openssl-max-proto-version=<string>`, `max-proto-version=<string>`  
    此选项类似 `min-proto-version`，但不允许使用更高协议版本。对测试对等方很有用。

- `verify[=<bool>]`  
    控制对对等方证书的检查。默认值为 1（true）。禁用验证可能会让你的套接字对所有人开放，使加密变得无用！

- `cert=<filename>`  
    指定包含用于认证的证书和私钥的文件。证书必须为 OpenSSL 格式（`*.pem`）。对于 `openssl-listen`，强烈建议使用此选项。除非使用 `cipher aNULL`，否则在未给出证书时会出现 `"no shared ciphers"` 错误。

- `key=<filename>`  
    指定包含私钥的文件。私钥可以在此文件中，也可以在 `cert` 选项给定的文件中。必须证明自己是证书所有者的一方需要私钥。

- `dhparams=<filename>`  
    指定包含 Diffie Hellman 参数的文件。这些参数也可以位于 `cert` 选项给定的文件中，在这种情况下不需要 `dhparams` 选项。

- `cafile=<filename>`  
    指定包含受信任（根）权威证书的文件。文件必须为 PEM 格式，并且应包含一个或多个证书。检查其对等方认证的一方仅信任此文件中的证书。

- `capath=<dirname>`  
    指定包含受信任（根）证书的目录。目录必须包含 PEM 格式的证书及其哈希（参见 OpenSSL 文档）。

- `egd=<filename>`  
    在某些系统上，openssl 需要显式的随机数据源。指定熵收集守护进程（如 egd）提供随机数据的套接字名称，例如 `/dev/egd-pool`。

- `openssl-maxfraglen=<int>`, `maxfraglen=<int>`  
    对于客户端连接，向服务器发出最大片段长度协商请求，以限制服务器将发送给我们的最大片段大小。支持的长度为：512、1024、2048 或 4096。注意，此选项不适用于 `OPENSSL-LISTEN`。

- `openssl-maxsendfrag=<int>`, `maxsendfrag=<int>`  
    限制我们将发送给另一方的最大片段大小。支持的长度范围为：512 - 16384。注意，在 `OPENSSL-LISTEN` 下，最大片段大小可能进一步受到客户端的最大片段长度协商请求限制（如果客户端发出该请求）。

- `pseudo`  
    在 openssl 找不到熵源且无法使用熵收集守护进程的系统上，此选项激活一种提供伪熵的机制。这是通过取当前时间（微秒）作为 libc 伪随机数生成器的初始值来实现的。然后 openssl 被喂以 `random()` 调用的输出。注意：此机制不足以生成安全密钥！

- `compress`  
    启用或禁用连接的压缩。将其设置为 `"none"` 会禁用压缩，设置为 `"auto"` 会让 OpenSSL 选择双方都支持的最佳可用算法。默认是不触碰任何与压缩相关的设置。注意：需要 OpenSSL 0.9.8 或更高版本，并且使用 OpenSSL 0.9.8 禁用压缩会影响该进程中的所有新连接。

- `commonname=<string>`  
    指定对等方证书必须匹配的 commonname。对于 `OPENSSL-CONNECT` 地址，这会覆盖给定的主机名或 IP 目标地址；对于 `OPENSSL-LISTEN`，这会开启对对等方证书 commonname 的检查。仅当选项 `verify` 未禁用且所选密码提供对等方证书时，此选项才有意义。

- `no-sni[=<bool>]`  
    不使用客户端侧服务器名称指示（SNI）特性来选择所需的服务器证书。注意：自 `socat` 版本 1.7.4.0 起，SNI 会自动使用，并使用 commonname 或给定主机名。

- `snihost=<string>`  
    设置客户端侧服务器名称指示（SNI）主机名，使其不同于所寻址的服务器名称或 common name。当服务器证书有多个主机名或通配符名称时，这可能有用，因为 SNI 主机名以明文传递给服务器，可能被窃听；使用此选项可以传输所需证书的模拟名称。

- `fips`  
    如果编译时支持，则启用 FIPS 模式。有关 FIPS 加密实现标准的信息，请参见 [http://oss-institute.org/fips-faq.html](http://oss-institute.org/fips-faq.html)。此模式可能要求相关证书使用启用 FIPS 的 openssl 版本生成。在一个 socat 地址上设置或清除此选项会影响此进程的所有 OpenSSL 地址。

### RETRY 选项组

控制某些系统调用（尤其是连接尝试）重试的选项。

- `retry=<num>`  
    连接或监听尝试中止前的重试次数。默认值为 0，表示仅尝试一次。

- `interval=<timespec>`  
    连续尝试之间的时间（秒，[`timespec`]）。默认值为 1 秒。

- `forever`  
    执行无限次重试尝试。

### INTERFACE 选项组

这些选项可应用于 `INTERFACE` 和 `TUN` 地址。这些地址类型和选项目前仅在 Linux 操作系统上实现。

关于 VLAN 的说明：对于传入数据包，Linux 内核在将数据传递到原始套接字上的用户空间程序之前会剥离 VLAN 标签。需要特殊措施来获取 VLAN 信息，请参见 `packet(7)` 的 `PACKET_AUXDATA`；若要有选择地将标签再次插入数据包，请在需要时使用选项 `retrieve-vlan`。

- `retrieve-vlan`  
    对于传入原始套接字的数据包，检索 VLAN 信息并将其插入数据包以供进一步处理（Linux）。

- `iff-up`  
    将 TUN 网络接口状态设置为 UP。强烈推荐。

- `iff-broadcast`  
    设置 TUN 网络接口的 `BROADCAST` 标志。

- `iff-debug`  
    设置 TUN 网络接口的 `DEBUG` 标志。

- `iff-loopback`  
    设置 TUN 网络接口的 `LOOPBACK` 标志。

- `iff-pointopoint`  
    设置 TUN 设备的 `POINTOPOINT` 标志。

- `iff-notrailers`  
    设置 TUN 设备的 `NOTRAILERS` 标志。

- `iff-running`  
    设置 TUN 设备的 `RUNNING` 标志。

- `iff-noarp`  
    设置 TUN 设备的 `NOARP` 标志。

- `iff-promisc`  
    设置 TUN 设备的 `PROMISC` 标志。

- `iff-allmulti`  
    设置 TUN 设备的 `ALLMULTI` 标志。

- `iff-master`  
    设置 TUN 设备的 `MASTER` 标志。

- `iff-slave`  
    设置 TUN 设备的 `SLAVE` 标志。

- `iff-multicast`  
    设置 TUN 设备的 `MULTICAST` 标志。

- `iff-portsel`  
    设置 TUN 设备的 `PORTSEL` 标志。

- `iff-automedia`  
    设置 TUN 设备的 `AUTOMEDIA` 标志。

- `iff-dynamic`  
    设置 TUN 设备的 `DYNAMIC` 标志。

- `interface-mtu=<num>`（`if-mtu=<num>`）  
    使用 netlink 接口设置接口的 MTU。

### TUN 选项组

控制 Linux TUN/TAP 接口设备地址的选项。

- `tun-device=<device-file>`  
    指示 socat 为 TUN 克隆设备采用另一路径。默认是 `/dev/net/tun`。

- `tun-name=<if-name>`  
    为生成的网络接口指定特定名称，而不是系统生成的名称（`tun0`、`tun1` 等）。

- `tun-type=[tun|tap]`  
    设置 TUN 设备的类型；使用此选项生成 TAP 设备。有关这些类型之间的区别，请参见 Linux 文档。当你尝试在两个 TUN 设备之间建立隧道时，它们的类型应相同。

- `iff-no-pi`  
    设置 `IFF_NO_PI` 标志，控制设备是否在隧道中包含附加数据包信息。当你尝试在两个 TUN 设备之间建立隧道时，这些标志应具有相同的值。

### POSIX-MQ 选项组

可应用于 POSIX-MQ 地址的选项。

- `posixmq-priority=<link(TYPE_UNSIGNED_INT)(unsigned int)>`（`mq-prio`）  
    设置写入队列的消息（数据包）的优先级，或从队列读取的数据包的最小优先级。

- `posixmq-flush`（`mq-flush`）  
    在开始传输之前“消费”（丢弃）队列中当前的所有消息。

- `posixmq-maxmsg=<long>`（`mq-maxmsg`）  
    创建 POSIX 消息队列时设置其 `maxmsg` 参数。注意：此选项仅在队列尚不存在时适用。注意：该值受内核设置 `/proc/sys/fs/mqueue/msg_max` 限制，系统默认值可能低至 10。

- `posixmq-msgsize=<long>`（`mq-msgsize`）  
    创建 POSIX 消息队列时设置其 `msgsize` 参数。注意：此选项仅在队列尚不存在时适用。注意：该值受内核设置 `/proc/sys/fs/mqueue/msgsize_max` 限制。

## 示例

```sh
socat - TCP4:www.domain.org:80
```

在 `STDIO`（`-`）与到主机 `www.domain.org` 端口 `80` 的 `TCP4` 连接之间传输数据。此示例产生类似 `telnet` 或 `netcat` 的交互式连接。`stdin` 终端参数不会改变，因此你可以用 `^D` 关闭中继，或用 `^C` 中止它。

```sh
socat -d -d \
READLINE,history=$HOME/.http_history \
TCP4:www.domain.org:www,crnl
```

这类似上一示例，但你可以以类似 bash 的方式编辑当前行（`READLINE`），并使用历史文件 `.http_history`；`socat` 打印进度消息（`-d -d`）。端口由服务名（`www`）指定，并使用正确的网络行终止字符（`crnl`）而不是 `NL`。

```sh
socat \
TCP4-LISTEN:www \
TCP4:www.domain.org:www
```

安装一个简单的 TCP 端口转发器。使用 `TCP4-LISTEN`，它在本地端口 “www” 上监听，直到有连接到来，接受该连接，然后连接到远程主机（`TCP4`）并开始数据传输。它不会接受第二个连接。

```sh
socat -d -d -lmlocal2 \
TCP4-LISTEN:80,bind=myaddr1,reuseaddr,fork,su=nobody,range=10.0.0.0/8 \
TCP4:www.domain.org:80,bind=myaddr2
```

TCP 端口转发器，每一侧绑定到另一个本地 IP 地址（`bind`）。此示例通过在每个 `accept()` 之后 `fork` 新进程来处理几乎任意数量的并行或连续连接。它通过在 `fork` 后 `su` 到用户 `nobody` 提供一点安全性；它只允许来自私有 `10` 网络（`range`）的连接；由于 `reuseaddr`，它允许在主进程终止后立即重启，即使某些子套接字尚未完全关闭。使用 `-lmlocal2`，`socat` 记录到 `stderr`，直到成功到达接受循环。进一步日志记录定向到 `syslog`，设施为 `local2`。

```sh
socat \
TCP4-LISTEN:5555,fork,tcpwrap=script \
EXEC:/bin/myscript,chroot=/home/sandbox,su-d=sandbox,pty,stderr
```

一个简单的服务器，接受连接（`TCP4-LISTEN`）并为每个连接 `fork` 新子进程；每个子进程充当单个中继。客户端必须匹配 `/etc/hosts.allow` 和 `/etc/hosts.deny` 中守护进程名 “script” 的规则，否则会被拒绝访问（参见 “man 5 hosts_access”）。为了 `EXEC` 程序，子进程 `chroot` 到 `/home/sandbox`，`su` 到用户 `sandbox`，然后启动程序 `/home/sandbox/bin/myscript`。`Socat` 和 `myscript` 通过伪 tty（`pty`）通信；`myscript` 的 `stderr` 重定向到 `stdout`，因此其错误消息通过 `socat` 传输到连接的客户端。

```sh
socat \
EXEC:"mail.sh target@domain.com",fdin=3,fdout=4 \
TCP4:mail.relay.org:25,crnl,bind=alias1.server.org,mss=512
```

`mail.sh` 是随 `socat` 分发的 shell 脚本，实现一个简单的 SMTP 客户端。它被编程为在其 FD `3`（输入）和 `4`（输出）上“说” SMTP。`fdin` 和 `fdout` 选项告诉 `socat` 使用这些 FD 与程序通信。因为 `mail.sh` 继承 `stdin` 和 `stdout`，而 `socat` 不使用它们，所以脚本可以从 `stdin` 读取邮件正文。`Socat` 使 `alias1` 成为你的本地源地址（`bind`），处理正确的网络行终止（`crnl`），并且每个数据包最多发送 `512` 个数据字节（`mss`）。

```sh
socat \
-,escape=0x0f \
/dev/ttyS0,rawer,crnl
```

通过串行线打开交互式连接，例如与调制解调器通话。`rawer` 将控制台和 `ttyS0` 的终端参数设置为实用值，`crnl` 转换为正确的换行字符。`escape` 允许使用字符 `control-O` 终止 `socat` 进程。考虑使用 `READLINE` 代替第一个地址。

```sh
socat \
UNIX-LISTEN:/tmp/.X11-unix/X1,fork \
SOCKS4:host.victim.org:127.0.0.1:6000,socksuser=nobody,sourceport=20
```

使用 `UNIX-LISTEN`，`socat` 打开一个监听 UNIX 域套接字 `/tmp/.X11-unix/X1`。此路径对应于你机器上的本地 XWindow 显示 `:1`，因此接受发往 `DISPLAY=:1` 的 XWindow 客户端连接。`Socat` 然后与 SOCKS4 服务器 `host.victim.org` 通信，该服务器可能由于其静态 IP 过滤器中的 FTP 相关弱点而允许基于源端口 `20` 的连接。`Socat` 假装由 `socksuser nobody` 调用，并请求连接到回环端口 `6000`（只有弱 `sockd` 配置会允许）。因此我们获得与受害者 XWindow 服务器的连接；如果它不需要 MIT cookies 或 Kerberos 身份验证，我们就可以开始工作。请注意一次只能有一个连接，因为 TCP 对于给定的一组地址和端口只能建立一个会话。

```sh
socat -u \
/tmp/readdata,seek-end=0,ignoreeof \
STDIO
```

这是单向数据传输（`-u`）的示例。`Socat` 从文件 `/tmp/readdata`（隐式地址 `GOPEN`）传输数据，从当前末尾开始（`seek-end=0` 让 `socat` 从当前文件末尾开始读取；使用 `seek=0` 或不使用 seek 选项来先读取现有数据），以类似 “tail -f” 的模式（`ignoreeof`）。这个“文件”也可能是监听的 UNIX 域套接字（此时不要使用 seek 选项）。

```sh
(sleep 5; echo PASSWORD; sleep 5; echo ls; sleep 1) | \
socat - \
EXEC:'ssh -l user server',pty,setsid,ctty
```

`EXEC` 一个到 `server` 的 ssh 会话。使用 `pty` 在 `socat` 和 ssh 之间通信，使其成为 ssh 的控制 tty（`ctty`），并让此 pty 成为新进程组的所有者（`setsid`），因此 ssh 接受来自 `socat` 的密码。

```sh
socat -u \
TCP4-LISTEN:3334,reuseaddr,fork \
OPEN:/tmp/in.log,creat,append
```

实现一个简单的基于网络的消息收集器。对于每个连接到端口 `3334` 的客户端，生成新子进程（选项 `fork`）。客户端发送的所有数据都追加到文件 `/tmp/in.log`。如果文件不存在，`socat` 创建它。选项 `reuseaddr` 允许立即重启服务器进程。

```sh
socat \
READLINE,noecho='[Pp]assword:' \
EXEC:'ftp ftp.server.com',pty,setsid,ctty
```

在 `EXEC` 的 ftp 客户端实用程序周围包装命令行历史记录（`READLINE`）。这允许编辑和重用 FTP 命令，以便相对舒适地浏览 ftp 目录层次结构。密码会被回显！需要 `pty` 才能让 ftp 发出提示。尽管如此，密码和 FTP 提示可能会出现一些混乱。

```sh
socat \
PTY,link=$HOME/dev/vmodem0,rawer,wait-slave \
EXEC:'"ssh modemserver.us.org socat - /dev/ttyS0,nonblock,rawer"'
```

在客户端生成伪终端设备（`PTY`），可通过符号链接 `$HOME/dev/vmodem0` 访问。期望串行线或调制解调器的应用程序可以配置为使用 `$HOME/dev/vmodem0`；其流量将通过 ssh 定向到调制解调器服务器，那里另一个 `socat` 实例将其链接到 `/dev/ttyS0`。

```sh
sudo socat --experimental \
TCP4-LISTEN:8000,reuseaddr,fork,netns=namespace1 \
TCP4-CONNECT:server2:8000
```

在给定网络命名空间中创建监听器，接受端口 `8000` 上的 TCP 连接并将它们转发到 `server2`。

```sh
sudo socat --experimental \
TUN:192.168.2.1/24,up \
TUN:192.168.2.2/24,up,netns=namespace2
```

创建两个虚拟网络接口，一个在默认命名空间，另一个在 `namespace2`，并在它们之间转发数据包，充当虚拟网络连接。

```sh
socat \
TCP4-LISTEN:2022,reuseaddr,fork \
PROXY:proxy.local:www.domain.org:22,proxyport=3128,proxyauth=username:s3cr3t
```

启动一个转发器，接受端口 `2022` 上的连接，并使用 `CONNECT` 方法将它们通过位于主机 `proxy.local`、监听端口 `3128`（`proxyport`）的代理守护进程定向，在那里以 “username” 和 “s3cr3t” 进行身份验证（`proxyauth`）。然后 `proxy.local` 应建立到主机 `www.domain.org` 端口 `22` 的连接。

```sh
socat - \
SSL:server:4443,cafile=./server.crt,cert=./client.pem
```

是一个 OpenSSL 客户端，尝试与 SSL 服务器建立安全连接。选项 `cafile` 指定包含信任证书的文件：我们仅当服务器出示这些证书之一并证明其拥有相关私钥时才信任服务器。否则连接终止。通过 `cert` 指定包含客户端证书及相关私钥的文件。当服务器希望客户端身份验证时需要；许多 Internet 服务器不需要。第一个地址（`-`）几乎可以替换为任何其他 `socat` 地址。

```sh
socat \
OPENSSL-LISTEN:4443,reuseaddr,pf=ip4,fork,cert=./server.pem,cafile=./client.crt \
PIPE
```

是一个 OpenSSL 服务器，接受 TCP 连接，出示文件 `server.pem` 中的证书，并强制客户端出示根据 `cafile.crt` 验证的证书。第二个地址（`PIPE`）几乎可以替换为任何其他 `socat` 地址。有关生成和分发 OpenSSL 密钥和证书的说明，请参见额外的 socat 文档 `socat-openssl.txt`。

```sh
echo |
socat -u - \
FILE:/tmp/bigfile,create,largefile,seek=100000000000
```

创建一个 100GB+1B 的稀疏文件；这需要支持此功能的文件系统类型（`ext2`、`ext3`、`ext4`、`reiserfs`、`xfs`；不是 `minix`、`vfat`）。写入 1 字节的操作可能需要很长时间（`reiserfs`：几分钟；`ext2`：“没有”时间），并且生成的文件仅其 inode 就可能消耗一些磁盘空间（`reiserfs`：2MB；`ext2`：16KB）。

```sh
socat \
TCP-L:7777,reuseaddr,fork \
SYSTEM:'filan -i 0 -s >&2',nofork
```

在端口 `7777` 上监听传入 TCP 连接。对于每个接受的连接，调用一个 shell。此 shell 的 `stdin` 和 `stdout` 直接连接到 TCP 套接字（`nofork`）。shell 启动 `filan` 并让其将套接字地址打印到 `stderr`（你的终端窗口）。

```sh
socat \
STDIO,cfmakeraw \
SHELL,pty,setsid,ctty,stderr
```

在当前终端中创建 shell，提供作业控制、历史记录等。

```sh
echo -e "\0\14\0\0\c" |
socat -u - \
FILE:/usr/bin/squid.exe,seek=0x00074420
```

充当原始二进制编辑器：它将 4 个字节 `000 014 000 000` 写入可执行文件 `/usr/bin/squid.exe` 的偏移 `0x00074420` 处（这是 2004 年使 Cygwin 中的 squid 可执行文件在 Windows 下运行的真实补丁）。

```sh
socat - \
TCP:www.blackhat.org:31337,readbytes=1000
```

连接到未知服务并防止被洪水淹没。

```sh
socat -U \
TCP:target:9999,end-close \
TCP-L:8888,reuseaddr,fork
```

将来自端口 `8888` 上不同 TCP 流的数据合并到一个流到 `target:9999`。`end-close` 选项防止由第二个地址 `fork` 出的子进程终止到 `9999` 的共享连接（`close(2)` 只是取消链接 inode，只要父进程存活它就会保持活动；`shutdown(2)` 会主动终止连接）。

```sh
socat \
TCP-LISTEN:10021,reuseaddr,socktype=6,protocol=33,fork PIPE
```

是一个简单的 DCCP 回显服务器。DCCP 现在直接在 `socat` 中提供，但此示例展示如何使用 `socat` 的 TCP 过程并将套接字类型更改为 `SOCK_DCCP=6`（在 Linux 上），将 IP 协议更改为 `IPPROTO_DCCP=33`。

```sh
socat - \
TCP:<server>:10021,reuseaddr,socktype=6,protocol=33,fork
```

是一个简单的 DCCP 客户端。DCCP 现在直接在 `socat` 中提供，但此示例展示如何使用 `socat` 的 TCP 过程，但将套接字类型更改为 `SOCK_DCCP=6`（在 Linux 上），将 IP 协议更改为 `IPPROTO_DCCP=33`。

```sh
socat - \
UDP4-DATAGRAM:192.168.1.0:123,sp=123,broadcast,range=192.168.1.0/24
```

向网络 `192.168.1.0/24` 发送广播并接收那里时间服务器的回复。忽略来自此网络外部主机的 NTP 数据包。

```sh
socat - \
SOCKET-DATAGRAM:2:2:17:x007bxc0a80100x0000000000000000,bind=x007bx00000000x0000000000000000,setsockopt-int=1:6:1,range=x0000xc0a80100x0000000000000000:x0000xffffff00x0000000000000000
```

在语义上等同于上一示例，但所有参数都以通用形式指定。`setsockopt-int` 的值 `6` 是 Linux 中 `SO_BROADCAST` 的值。

```sh
socat - \
IP4-DATAGRAM:255.255.255.255:44,broadcast,range=10.0.0.0/8
```

使用协议 `44` 向本地网络发送广播。仅接受来自私有地址范围的回复。

```sh
socat - \
UDP4-DATAGRAM:224.255.0.1:6666,bind=:6666,ip-add-membership=224.255.0.1:eth0
```

使用 UDP 将数据从 `stdin` 传输到指定多播地址。本地和远程端口都是 `6666`。告诉接口 `eth0` 也接受给定组的多播数据包。本地网络上的多个主机可以运行此命令，因此任何主机发送的所有数据都将被所有其他主机接收。注意有许多可能的失败原因，包括 IP 过滤器、路由问题、操作系统选择错误接口、网桥或配置不良的交换机。

```sh
socat \
UDP:host2:4443 \
TUN:192.168.255.1/24,up
```

与 `host2` 建立虚拟（但非私有！）网络的一侧，其中可能运行类似进程，使用 `UDP-L` 和 tun 地址 `192.168.255.2`。它们可以使用地址 `192.168.255.1` 和 `192.168.255.2` 相互到达。注意通过 TCP 或 SSL 等进行流式传输并不保证保留数据包边界，因此可能导致数据包丢失。

```sh
socat - \
VSOCK-CONNECT:2:1234
```

与主机建立 VSOCK 连接（主机始终可通过众所周知的 `CID=2` 到达），端口 `1234`。

```sh
socat - \
VSOCK-LISTEN:1234
```

在端口 `1234` 上监听 VSOCK 连接。

```sh
socat - \
VSOCK-CONNECT:31:4321,bind:5555
```

与 `CID=31` 的客户机在端口 `1234` 上建立 VSOCK 连接，将本地套接字绑定到端口 `5555`。

```sh
socat \
VSOCK-LISTEN:3333,reuseaddr,fork \
VSOCK-CONNECT:42,3333
```

启动转发器，接受端口 `3333` 上的 VSOCK 连接，并将它们定向到 `CID=42` 的客户机的同一端口。

```sh
socat \
VSOCK-LISTEN:22,reuseaddr,fork \
TCP:localhost:22
```

将来自端口 `22` 的 VSOCK 连接转发到本地 SSH 服务器。在 VM 中运行此命令允许你从主机使用 VSOCK 通过 SSH 连接，如下例所示。

```sh
socat \
TCP4-LISTEN:22222,reuseaddr,fork \
VSOCK-CONNECT:33:22
```

将来自端口 `22222` 的 TCP 连接转发到 `CID=33` 且监听 VSOCK 端口 `22` 的客户机。在主机中运行此命令，如果客户机运行上面的示例，则允许你通过运行 `ssh -p 22222 user@localhost` 使用 SSH 连接。

```sh
socat \
PTY,link=/var/run/ppp,rawer \
INTERFACE:hdlc0
```

绕过 pppd 需要串行设备，因此可能无法在由网络设备表示的同步线上工作的问题。`socat` 创建 `PTY` 以使 pppd 满意，绑定到网络接口 `hdlc0`，并可以在两个设备之间传输数据。然后在设备 `/var/run/ppp` 上使用 pppd。

```sh
socat -u \
STDIO \
POSIXMQ-SEND:/queue1,unlink-early,mq-prio=10
```

将从 `stdio` 读取的数据包（即交互运行时的输入行）写入 POSIX 消息队列，优先级为 `10`。

```sh
socat -u \
POSIXMQ-RECV:/queue1,fork,max-children=3 \
SYSTEM:"worker.sh"
```

从 POSIX 消息队列接收消息（数据包），并对于每条消息 `fork` 一个子进程来读取和处理该消息。同时最多允许 `3` 个子进程。

```sh
socat -T 1 -d -d \
TCP-L:10081,reuseaddr,fork,crlf \
SYSTEM:"echo -e \"\\\"HTTP/1.0 200 OK\\\nDocumentType: text/plain\\\n\\\ndate: \$\(date\)\\\nserver:\$SOCAT_SOCKADDR:\$SOCAT_SOCKPORT\\\nclient: \$SOCAT_PEERADDR:\$SOCAT_PEERPORT\\\n\\\"\"; cat; echo -e \"\\\"\\\n\\\"\""
```

创建一个非常原始的 HTTP 回显服务器：每个连接的 HTTP 客户端都会得到一个有效的 HTTP 回复，其中包含服务器主机所看到的客户端地址和端口信息、主机地址（在多宿主服务器上可能不同）以及原始客户端请求。

```sh
socat -d -d \
UDP4-RECVFROM:9999,so-broadcast,so-timestamp,ip-pktinfo,ip-recverr,ip-recvopts,ip-recvtos,ip-recvttl!!- \
SYSTEM:'export; sleep 1' |
grep SOCAT
```

等待端口 `9999` 上的传入 UDP 数据包，并打印 `socat` 提供的环境变量。在基于 BSD 的系统上，必须将 `ip-pktinfo` 替换为 `ip-recvdstaddr,ip-recvif`。特别值得关注的是 `SOCAT_IP_DSTADDR`：它包含数据包的目标地址，可能是单播、多播或广播地址。

```sh
echo -e "M-SEARCH * HTTP/1.1\nHOST: 239.255.255.250:1900\nMAN: \"ssdp:discover\"\nMX: 4\nST: \"ssdp:all\"\n" |
socat - \
UDP-DATAGRAM:239.255.255.250:1900,crlf
```

向本地网络发送 SSDP（简单服务发现协议）查询，并收集和输出收到的应答。

```sh
systemd-socket-activate -l 1077 --inetd socat ACCEPT:0,fork PIPE
```

`systemd-socket-activate` 是用于测试守护进程 systemd 套接字激活的程序。使用 `--inetd` 时，它等待指定端口上的连接。它不接受连接，而是将监听文件描述符作为 FD `0` 和 `1` 传递。`Socat` 接受等待的连接并开始数据传输。

```sh
sudo socat -u TEXT:"0 $((2**31-1))" /proc/sys/net/ipv4/ping_group_range
```

使用 `sudo` 通过 `socat` 的 `TEXT` 地址将文本写入 `/proc/sys/` 文件，而不是将其通过管道传给 `sudo` 下的 `tee`。

## 诊断

`Socat` 使用日志机制，可按严重性过滤消息。提供的严重性或多或少兼容适当的 `syslog` 优先级。使用一次到四次 `-d` 命令行选项，可以选择发出消息的最低优先级。每条消息包含一个指定消息严重性的单个大写字符（`F`、`E`、`W`、`N`、`I` 或 `D` 之一）。

- FATAL  
    需要无条件立即终止程序的条件。

- ERROR  
    阻止程序正常处理的条件。通常程序终止（参见选项 `-s`）。

- WARNING  
    某些功能未正确工作，或处于无法保证正确进一步处理但可能仍可行的状态。

- NOTICE  
    程序的有趣动作，例如用于以某种服务器模式监督 `socat`。

- INFO  
    描述程序做什么，以及可能为什么发生。允许监视文件描述符的生命周期。

- DEBUG  
    描述程序如何工作、所有系统或库调用及其结果。

日志消息可以写入 `stderr`、文件或 `syslog`。

退出时，如果 `socat` 因 `EOF` 或不活动超时而终止，则状态为 `0`；错误时为正数；致命错误时为负数。

## 文件

- `/usr/bin/socat`
- `/usr/bin/filan`
- `/usr/bin/procan`

## 信号

- `SIGUSR1`  
    导致记录当前传输统计信息。另请参见选项 `--statistics`。

## 环境变量

输入变量将环境信息传递给 `socat`，输出变量由 `socat` 设置，供执行的脚本和程序使用。

在以 “SOCAT” 开头的输出变量中，该前缀实际上会被可执行文件的大写名称或选项 `-lp` 的值替换。

- `SOCAT_DEFAULT_LISTEN_IP`（输入）  
    （值 `4` 或 `6`）设置用于 `listen`、`recv` 和 `recvfrom` 地址的 IP 版本，如果未给出 `pf`（协议族）选项。被 `socat` 选项 `-4` 或 `-6` 覆盖。

- `SOCAT_PREFERRED_RESOLVE_IP`（输入）  
    （值 `0`、`4` 或 `6`）设置当版本未由地址类型、选项 `pf`（协议族）或地址格式指定时，解析目标主机名所使用的 IP 版本。如果名称解析未返回匹配条目，则采用第一个结果（具有不同 IP 版本）。值为 `0` 时，`socat` 始终选择第一条记录及其 IP 版本。

- `SOCAT_MAIN_WAIT`（输入）  
    指定在 `main()` 开始时主进程睡眠的时间（秒）。用于调试。

- `SOCAT_TRANSFER_WAIT`（输入）  
    指定在打开地址之后、进入传输循环之前进程睡眠的时间（秒）。用于调试。

- `SOCAT_FORK_WAIT`（输入）  
    指定成功 `fork()` 后父进程和子进程睡眠的时间（秒）。用于调试。

- `SOCAT_VERSION`（输出）  
    `Socat` 将此变量设置为其版本字符串，例如发布版本为 “1.7.0.0”，临时版本例如 “1.6.0.1+envvar”；可在 `socat` 调用的脚本中使用。

- `SOCAT_PID`（输出）  
    `Socat` 将此变量设置为其进程 id。在 `fork` 地址选项情况下，`SOCAT_PID` 获得子进程 id。为 `exec`、`system` 和 `SHELL` 进行 `fork` 不会改变 `SOCAT_PID`。

- `SOCAT_PPID`（输出）  
    `Socat` 将此变量设置为其进程 id。在 `fork` 情况下，`SOCAT_PPID` 保留主进程的 pid。

- `SOCAT_PEERADDR`（输出）  
    对于被动套接字地址（所有 `LISTEN` 和 `RECVFROM` 地址），此变量设置为描述对等方套接字地址的字符串。不包含端口信息。

- `SOCAT_PEERPORT`（输出）  
    对于适当的被动套接字地址（`TCP`、`UDP` 和 `SCTP` 的 `LISTEN` 和 `RECVFROM`），此变量设置为包含对等方端口号的字符串。

- `SOCAT_SOCKADDR`（输出）  
    对于所有 `LISTEN` 地址，此变量设置为描述本地套接字地址的字符串。不包含端口信息（示例）。

- `SOCAT_SOCKPORT`（输出）  
    对于 `TCP-LISTEN`、`UDP-LISTEN` 和 `SCTP-LISTEN` 地址，此变量设置为本地端口。

- `SOCAT_TIMESTAMP`（输出）  
    对于应用了地址选项 `so-timestamp` 的所有 `RECVFROM` 地址，`socat` 将此变量设置为结果时间戳。

- `SOCAT_IP_OPTIONS`（输出）  
    对于应用了地址选项 `ip-recvopts` 的所有基于 IPv4 的 `RECVFROM` 地址，`socat` 用接收数据包的 IP 选项填充此变量。

- `SOCAT_IP_DSTADDR`（输出）  
    对于应用了地址选项 `ip-recvdstaddr`（BSD）或 `ip-pktinfo`（其他平台）的所有基于 IPv4 的 `RECVFROM` 地址，`socat` 将此变量设置为接收数据包的目标地址。这对于识别广播和多播寻址的数据包特别有用。

- `SOCAT_IP_IF`（输出）  
    对于应用了地址选项 `ip-recvif`（BSD）或 `ip-pktinfo`（其他平台）的所有基于 IPv4 的 `RECVFROM` 地址，`socat` 将此变量设置为接收数据包的接口名称。

- `SOCAT_IP_LOCADDR`（输出）  
    对于应用了地址选项 `ip-pktinfo` 的所有基于 IPv4 的 `RECVFROM` 地址，`socat` 将此变量设置为接收数据包的接口地址。

- `SOCAT_IP_TOS`（输出）  
    对于应用了地址选项 `ip-recvtos` 的所有基于 IPv4 的 `RECVFROM` 地址，`socat` 将此变量设置为接收数据包的 TOS（服务类型）。

- `SOCAT_IP_TTL`（输出）  
    对于应用了地址选项 `ip-recvttl` 的所有基于 IPv4 的 `RECVFROM` 地址，`socat` 将此变量设置为接收数据包的 TTL（生存时间）。

- `SOCAT_IPV6_HOPLIMIT`（输出）  
    对于应用了地址选项 `ipv6-recvhoplimit` 的所有基于 IPv6 的 `RECVFROM` 地址，`socat` 将此变量设置为接收数据包的 hoplimit 值。

- `SOCAT_IPV6_DSTADDR`（输出）  
    对于应用了地址选项 `ipv6-recvpktinfo` 的所有基于 IPv6 的 `RECVFROM` 地址，`socat` 将此变量设置为接收数据包的目标地址。

- `SOCAT_IPV6_TCLASS`（输出）  
    对于应用了地址选项 `ipv6-recvtclass` 的所有基于 IPv6 的 `RECVFROM` 地址，`socat` 将此变量设置为接收数据包的传输类。

- `SOCAT_OPENSSL_X509_ISSUER`（输出）  
    对等证书中的颁发者字段。

- `SOCAT_OPENSSL_X509_SUBJECT`（输出）  
    对等证书中的主题字段。

- `SOCAT_OPENSSL_X509_COMMONNAME`（输出）  
    对等证书主题中的 `commonName` 条目。多个值由 “ // ” 分隔。

- `SOCAT_OPENSSL_X509_*`（输出）  
    对等证书主题中的所有其他条目。

- `SOCAT_OPENSSL_X509V3_DNS`（输出）  
    对等证书扩展中的 DNS 条目 - `subjectAltName` 字段。多个值由 “ // ” 分隔。

- `HOSTNAME`（输入）  
    用于确定日志记录的主机名（参见 `-lh`）。

- `LOGNAME`（输入）  
    如果未给出 `socksuser`，用作 socks 客户端用户名。使用选项 `su` 和 `su-d` 时，`LOGNAME` 设置为给定用户名。

- `USER`（输入）  
    如果未给出 `socksuser` 且 `LOGNAME` 为空，用作 socks 客户端用户名。使用选项 `su` 和 `su-d` 时，`USER` 设置为给定用户名。

- `SHELL`（输出）  
    使用选项 `su` 和 `su-d` 时，`SHELL` 设置为给定用户的登录 shell。

- `PATH`（输出）  
    可以通过 `exec`、`system` 和 `SHELL` 地址的选项 `path` 设置。

- `HOME`（输出）  
    使用选项 `su` 和 `su-d` 时，`HOME` 设置为给定用户的主目录。

## 致谢

以下小组和组织的工作对本项目非常宝贵：

*FSF*（GNU，[http://www.fsf.org/](http://www.fsf.org/)）项目及其自由且可移植的开发软件以及许多其他有用的工具和库。

*Linux 开发者社区*（[http://www.linux.org/](http://www.linux.org/)）提供自由开源操作系统。

*Open Group*（[http://www.unix-systems.org/](http://www.unix-systems.org/)）在 Internet 上免费提供其标准规范。

## 版本

本手册页描述 `socat` 版本 `1.8.1`。

## 缺陷

- 地址不能嵌套，因此单个 `socat` 进程不能例如在 socks 上驱动 ssl。

- 地址选项 `ftruncate` 不带值时使用默认值 `1` 而不是 `0`。

- 详细模式（`-x` 和/或 `-v`）在使用地址选项 `cr` 或 `crnl` 时显示行终止字符不一致：它们在任一方向上显示转换*之后*的数据。

- 数据传输块大小设置（`-b`）在地址 `readline` 下被忽略。

将错误报告发送到 `<socat@dest-unreach.org>`。

## 另请参阅

`nc(1)`、`rinetd(8)`、`openssl(1)`、`stunnel(8)`、`rlwrap(1)`、“setsid(1)”

`Socat` 主页 [http://www.dest-unreach.org/socat/](http://www.dest-unreach.org/socat/)

## 作者

Gerhard Rieger `<rieger@dest-unreach.org>` 及贡献者

## 版权页

本页是 *socat*（多用途中继（SOcket CAT））项目的一部分。项目信息可在 ⟨[http://www.dest-unreach.org/socat/](http://www.dest-unreach.org/socat/)⟩ 找到。目前不知道如何为此手册页报告错误；如果你知道，请发送邮件到 `man-pages@man7.org`。本页获取自 tarball `socat-1.8.1.3.tar.gz`，该 tarball 于 2026-08-04 从 ⟨[http://www.dest-unreach.org/socat/download/](http://www.dest-unreach.org/socat/download/)⟩ 获取。如果你发现此 HTML 版本页面有任何渲染问题，或认为有更好或更新的页面来源，或对本 COLOPHON 中的信息（这*不是*原始手册页的一部分）有更正或改进，请发送邮件到 `man-pages@man7.org`。

`socat(1)`

---

引用本页的页面：“systemd-socket-proxyd(8)”