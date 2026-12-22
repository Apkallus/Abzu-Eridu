# `apt-get` - APT 软件包处理工具——命令行界面

https://manpages.debian.org/unstable/apt/apt-get.8.en.html

## 概要

```sh
apt-get [-sqdyfmubV]
    [-o=config_string]
    [-c=config_file]
    [-t=target_release]
    [-a=architecture]
    {update | upgrade | dselect-upgrade | dist-upgrade |
    install pkg [{=pkg_version_number | /target_release}]... |
    remove pkg... | purge pkg... |
    source pkg [{=pkg_version_number | /target_release}]... |
    build-dep pkg [{=pkg_version_number | /target_release}]... |
    download pkg [{=pkg_version_number | /target_release}]... |
    check | clean | autoclean | autoremove | {-v | --version} |
    {-h | --help}}
```

## 描述

`apt-get` 是用于处理软件包的命令行工具，可视为使用 APT 库的其他工具的用户“后端”。存在若干“前端”接口，例如 `aptitude(8)`、`synaptic(8)` 和 `wajig(1)`。

命令：

- `update`  
    `update` 用于从软件源重新同步软件包索引文件。可用软件包的索引从 `/etc/apt/sources.list` 中指定的位置获取。应在 `upgrade` 或 `dist-upgrade` 之前始终执行 `update`。

    `update` 命令即使未检测到更改也始终重新生成缓存，从而在一系列可能的缺陷中提供韧性。

- `upgrade`  
    `upgrade` 用于从 `/etc/apt/sources.list` 中枚举的源安装系统上当前已安装的所有软件包的最新版本。当前已安装且有新版本的软件包会被检索并升级；在任何情况下都不会移除当前已安装的软件包，也不会检索并安装尚未安装的软件包。如果当前已安装软件包的新版本在不改变另一个软件包安装状态的情况下无法升级，则这些软件包将保留在当前版本。必须先执行 `update`，以便 `apt-get` 知道有新版本的软件包可用。

    当作为参数提供软件包时，该软件包将在升级操作之前安装。

- `install`  
    `install` 后跟一个或多个希望安装或升级的软件包。每个软件包都是软件包名称，而不是完全限定的文件名（例如，在 Debian 系统中，提供的参数是 `apt-utils`，而不是 `apt-utils_3.3.9_amd64.deb`）。指定安装的软件包所需的所有软件包也会被检索并安装。`/etc/apt/sources.list` 文件用于定位所需软件包。如果软件包名称后附加连字符（中间没有空格），则已安装的该软件包将被移除。类似地，加号可用于指定要安装的软件包。后两种功能可用于覆盖 `apt-get` 冲突解决系统所做的决定。
    > 注意，当前可使用本地路径的文件名安装 `install ./foo.deb`

    可通过在软件包名称后跟等号和要选择的软件包版本，选择安装特定版本的软件包。这将导致定位并选择该版本进行安装。或者，可通过在软件包名称后跟斜杠和发行版版本或 Archive 名称（`stable`、`testing`、`unstable`）来选择特定发行版。

    最后，`apt_preferences(5)` 机制允许为单个软件包创建替代安装策略。

    如果没有任何软件包匹配给定表达式，且表达式包含 `.`、`?` 或 `*` 之一，则假定它是 POSIX 正则表达式，并将其应用于数据库中的所有软件包名称。然后安装（或移除）任何匹配项。注意匹配是按子串进行的，因此 `lo.*` 会匹配 `how-lo` 和 `lowest`。如果不希望如此，请用 `^` 或 `$` 字符锚定正则表达式，或创建更具体的正则表达式。

    在 APT 2.0 中，回退到正则表达式已弃用；在 `apt(8)` 中已移除（锚定表达式除外），并将在未来版本中从 `apt-get(8)` 移除。请改用 `apt-patterns(7)`。

- `reinstall`  
    `reinstall` 是 `install --reinstall` 的别名。

- `remove`  
    `remove` 与 `install` 相同，但移除软件包而不是安装。注意，移除软件包会将其配置文件保留在系统上。如果软件包名称后附加加号（中间没有空格），则安装该软件包而不是移除。

- `purge`  
    `purge` 与 `remove` 相同，但会移除并清除软件包（其配置文件也会被删除）。

- `source`  
    `source` 使 `apt-get` 获取源码包。APT 会检查可用软件包以决定获取哪个源码包。然后，如果可能，它会查找并下载该源码包的最新可用版本到当前目录，同时遵循默认发行版（通过 `APT::Default-Release` 选项、`-t` 选项或按软件包的 `pkg/release` 语法设置）。

    参数被解释为二进制软件包名称和源码包名称。如果要改变这一点，请参阅 `--only-source` 选项。

    源码包通过 `sources.list(5)` 文件中的 `deb-src` 行与二进制软件包分开跟踪。这意味着需要为每个希望获取源码的仓库添加这样一行；否则可能会得到错误的（太旧/太新）源码版本，或者根本没有。

    如果指定了 `--compile` 选项，则使用 `dpkg-buildpackage` 将软件包编译为二进制 `.deb`，架构由 `--host-architecture` 选项定义。如果指定了 `--download-only`，则不会解包源码包。

    可通过在源码名称后附加等号和要获取的版本，检索特定源码版本，类似于软件包文件使用的机制。这可以精确匹配源码包名称和版本，并隐式启用 `APT::Get::Only-Source` 选项。

    注意，源码包不会像二进制软件包那样安装并记录在 `dpkg` 数据库中；它们只是像源码 tarball 一样下载到当前目录。
