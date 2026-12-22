https://manpages.debian.org/unstable/apt/apt-get.8.en.html

# `apt-get` - APT 软件包处理工具——命令行界面

## 概要

```text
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

除非给出 `-h` 或 `--help` 选项，否则必须提供以下命令之一。

- `update`  
    `update` 用于从软件源重新同步软件包索引文件。可用软件包的索引从 `/etc/apt/sources.list` 中指定的位置获取。例如，使用 Debian 归档时，此命令会检索并扫描 `Packages.gz` 文件，以便获得关于新软件包和更新软件包的信息。应在 `upgrade` 或 `dist-upgrade` 之前始终执行 `update`。请注意，由于无法预先知道软件包文件的大小，总体进度计将不准确。

    `update` 命令即使未检测到更改也始终重新生成缓存，从而在一系列可能的缺陷中提供韧性。

- `upgrade`  
    `upgrade` 用于从 `/etc/apt/sources.list` 中枚举的源安装系统上当前已安装的所有软件包的最新版本。当前已安装且有新版本的软件包会被检索并升级；在任何情况下都不会移除当前已安装的软件包，也不会检索并安装尚未安装的软件包。如果当前已安装软件包的新版本在不改变另一个软件包安装状态的情况下无法升级，则这些软件包将保留在当前版本。必须先执行 `update`，以便 `apt-get` 知道有新版本的软件包可用。

    当作为参数提供软件包时，该软件包将在升级操作之前安装。

- `dist-upgrade`  
    `dist-upgrade` 除执行 `upgrade` 的功能外，还智能处理新版本软件包的依赖关系变化；`apt-get` 具有“智能”冲突解决系统，必要时会尝试以牺牲较不重要软件包为代价升级最重要的软件包。因此 `dist-upgrade` 命令可能移除某些软件包。`/etc/apt/sources.list` 文件包含获取所需软件包文件的位置列表。另见 `apt_preferences(5)`，了解覆盖单个软件包通用设置的机制。

    当作为参数提供软件包时，该软件包将在升级操作之前安装。

- `dselect-upgrade`  
    `dselect-upgrade` 与 Debian 传统打包前端 `dselect(1)` 结合使用。`dselect-upgrade` 遵循 `dselect(1)` 对可用软件包 Status 字段所做的更改，并执行实现该状态所需的操作（例如移除旧软件包和安装新软件包）。

- `install`  
    `install` 后跟一个或多个希望安装或升级的软件包。每个软件包都是软件包名称，而不是完全限定的文件名（例如，在 Debian 系统中，提供的参数是 `apt-utils`，而不是 `apt-utils_3.3.9_amd64.deb`）。指定安装的软件包所需的所有软件包也会被检索并安装。`/etc/apt/sources.list` 文件用于定位所需软件包。如果软件包名称后附加连字符（中间没有空格），则已安装的该软件包将被移除。类似地，加号可用于指定要安装的软件包。后两种功能可用于覆盖 `apt-get` 冲突解决系统所做的决定。

    可通过在软件包名称后跟等号和要选择的软件包版本，选择安装特定版本的软件包。这将导致定位并选择该版本进行安装。或者，可通过在软件包名称后跟斜杠和发行版版本或 Archive 名称（`stable`、`testing`、`unstable`）来选择特定发行版。

    两种版本选择机制都可能降级软件包，必须谨慎使用。

    如果希望升级一个或多个已安装软件包而不升级系统上的所有软件包，这也是要使用的目标。与安装所有当前已安装软件包最新版本的 `upgrade` 目标不同，`install` 仅安装指定软件包的最新版本。只需提供希望升级的软件包名称；如果有更新的版本可用，则会下载并安装该版本（及其依赖项，如上所述）。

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

- `build-dep`  
    `build-dep` 使 `apt-get` 安装/移除软件包，以尝试满足源码包的构建依赖。默认情况下，依赖关系以满足本机构建软件包的方式满足。如有需要，可改用 `--host-architecture` 选项指定宿主架构。

    参数被解释为二进制软件包名称或源码包名称。如果要改变这一点，请参阅 `--only-source` 选项。

- `satisfy`  
    `satisfy` 使 `apt-get` 满足给定的依赖字符串。依赖字符串可包含构建配置文件和架构限制列表，如同构建依赖。它们可选地以 `Conflicts: ` 为前缀，以不满足该依赖字符串。可指定多个相同类型的字符串。

    示例：`apt-get satisfy "foo" "Conflicts: bar" "baz (>> 1.0) | bar (= 2.0), moo"`

    不支持旧式运算符 `</>`，请改用 `<=/>=`。

- `check`  
    `check` 是诊断工具；它会更新软件包缓存并检查损坏的依赖关系。

- `download`  
    `download` 将给定二进制软件包下载到当前目录。软件包数据的真实性照常得到保证。

- `clean`  
    `clean` 清除已检索软件包文件的本地仓库。它会从 `/var/cache/apt/archives/` 和 `/var/cache/apt/archives/partial/` 中移除除锁文件之外的所有内容。

- `autoclean`（以及自 1.1 起的 `auto-clean` 别名）  
    与 `clean` 类似，`autoclean` 清除已检索软件包文件的本地仓库。区别在于它仅移除无法再下载且基本无用的软件包文件。这允许长期维护缓存而不会使其失控增长。如果配置选项 `APT::Clean-Installed` 设置为 off，则可防止已安装软件包被擦除。

- `distclean`（以及 `dist-clean` 别名）  
    `distclean` 移除 `/var/lib/apt/lists` 下除 `Release`、`Release.gpg` 和 `InRelease` 之外的所有文件。例如，可用于最终确定分发给用户的镜像。出于安全原因保留发行版文件，以防止各种类型的攻击。

- `autoremove`（以及自 1.1 起的 `auto-remove` 别名）  
    `autoremove` 用于移除为满足其他软件包依赖而自动安装、现在不再需要的软件包。

- `autopurge`  
    与 `autoremove` 类似，但 `autopurge` 还会移除配置文件。这是 `autoremove --purge` 的快捷方式。

- `changelog`  
    `changelog` 尝试下载软件包的变更日志，并通过 `sensible-pager` 显示。默认情况下显示已安装版本的变更日志。但是，可以指定与 `install` 命令相同的选项。

- `indextargets`  
    默认显示 `apt-get update` 将下载的所有数据文件（又称索引目标）信息的 deb822 格式列表。支持 `--format` 选项修改输出格式，也接受默认输出的行来过滤记录。该命令主要用作与 APT 协同工作的外部工具的接口，以获取信息以及已下载文件的文件名，以便它们也能使用这些文件，而不必自行再次下载。详细文档在此省略，可在 `apt-doc` 软件包提供的文件 `/usr/share/doc/apt/acquire-additional-files.md.gz` 中找到。

## 选项

所有命令行选项均可使用配置文件设置；描述中指出了要设置的配置选项。对于布尔选项，可使用类似 `-f-`、`--no-f`、`-f=no` 或其他变体来覆盖配置文件。

- `--no-install-recommends`  
    安装时不将推荐软件包视为依赖项。配置项：`APT::Install-Recommends`。

- `--install-suggests`  
    安装时将建议软件包视为依赖项。配置项：`APT::Install-Suggests`。

- `-d`, `--download-only`  
    仅下载；软件包文件仅被检索，不解包或安装。配置项：`APT::Get::Download-Only`。

- `-f`, `--fix-broken`  
    修复；尝试就地纠正依赖关系损坏的系统。此选项与 `install`/`remove` 一起使用时，可省略任何软件包，以允许 APT 推断可能的解决方案。如果指定了软件包，这些软件包必须完全纠正问题。首次运行 APT 时有时需要此选项；APT 本身不允许系统上存在损坏的软件包依赖关系。系统的依赖结构可能损坏到需要手动干预（通常意味着使用 `dpkg --remove` 消除某些有问题的软件包）。在某些情况下，将此选项与 `-m` 一起使用可能产生错误。配置项：`APT::Get::Fix-Broken`。

- `-m`, `--ignore-missing`, `--fix-missing`  
    忽略缺失的软件包；如果无法检索软件包，或检索后完整性检查失败（软件包文件损坏），则暂缓处理这些软件包并处理结果。在某些情况下，将此选项与 `-f` 一起使用可能产生错误。如果选择了某个软件包进行安装（特别是命令行中提到的软件包）且无法下载，则会静默暂缓该软件包。配置项：`APT::Get::Fix-Missing`。

- `--no-download`  
    禁用下载软件包。最好与 `--ignore-missing` 一起使用，以强制 APT 仅使用已经下载的 `.deb` 文件。配置项：`APT::Get::Download`。

- `-q`, `--quiet`  
    安静；产生适合日志记录的输出，省略进度指示。更多的 `q` 会产生更安静的效果，最多为 2。也可使用 `-q=#` 设置安静级别，覆盖配置文件。注意安静级别 2 隐含 `-y`；绝不应在没有 `-d`、`--print-uris` 或 `-s` 等无操作修饰符的情况下使用 `-qq`，因为 APT 可能决定执行未预期的操作。配置项：`quiet`。

- `-s`, `--simulate`, `--just-print`, `--dry-run`, `--recon`, `--no-act`  
    无操作；根据当前系统状态模拟将发生的事件，但不实际更改系统。锁定将被禁用（`Debug::NoLocking`），因此 `apt-get` 运行时系统状态可能发生变化。模拟也可由非 root 用户执行，但这些用户可能没有读取所有 apt 配置的权限，从而扭曲模拟。默认情况下，非 root 用户也会显示表达此警告的通知（`APT::Get::Show-User-Simulation-Note`）。配置项：`APT::Get::Simulate`。

    模拟运行会打印一系列行，每行代表一个 `dpkg` 操作：配置（Conf）、移除（Remv）或解包（Inst）。方括号表示损坏的软件包，空方括号表示无关紧要的损坏（罕见）。

- `-y`, `--yes`, `--assume-yes`  
    自动对提示回答“是”；假定所有提示的回答为“是”，并以非交互方式运行。如果发生不良情况，例如更改被保持的软件包、尝试安装未认证的软件包或移除必要软件包，则 `apt-get` 将中止。配置项：`APT::Get::Assume-Yes`。

- `--assume-no`  
    自动对所有提示回答“否”。配置项：`APT::Get::Assume-No`。

- `--no-show-upgraded`  
    不显示所有将要升级的软件包列表。配置项：`APT::Get::Show-Upgraded`。

- `-V`, `--verbose-versions`  
    显示已升级和已安装软件包的完整版本。配置项：`APT::Get::Show-Versions`。

- `--no-list-columns`  
    显示软件包列表时不将其排列成列。默认情况下，软件包列表以 `ls` 命令的风格打印。配置项：`APT::Get::List-Columns`。

- `--comment`  
    将给定值添加到 `history.log` 中的 `Comment:` 字段。配置项：`APT::History::Comment`。

- `-a`, `--host-architecture`  
    此选项控制 `apt-get source --compile` 为哪些架构构建软件包，以及如何满足交叉构建依赖。默认未设置，这意味着宿主架构与构建架构相同（由 `APT::Architecture` 定义）。配置项：`APT::Get::Host-Architecture`。

- `-P`, `--build-profiles`  
    此选项控制 `apt-get source --compile` 构建源码包时激活的构建配置文件，以及如何满足构建依赖。默认不激活任何构建配置文件。可通过逗号连接多个构建配置文件以同时激活多个。配置项：`APT::Build-Profiles`。

- `-b`, `--compile`, `--build`  
    下载源码包后编译它们。配置项：`APT::Get::Compile`。

- `--ignore-hold`  
    忽略软件包保持；这会使 `apt-get` 忽略放置在软件包上的保持。与 `dist-upgrade` 一起使用可覆盖大量不希望的保持。配置项：`APT::Ignore-Hold`。

- `--with-new-pkgs`  
    与 `upgrade` 一起使用时允许安装新软件包。如果已安装软件包的更新需要安装新依赖项，这很有用。`upgrade` 不会暂缓该软件包，而是升级该软件包并安装新依赖项。注意，带此选项的 `upgrade` 绝不会移除软件包，只允许添加新软件包。配置项：`APT::Get::Upgrade-Allow-New`。

- `--no-upgrade`  
    不升级软件包；与 `install` 一起使用时，`no-upgrade` 将阻止命令行中的软件包在已安装时被升级。配置项：`APT::Get::Upgrade`。

- `--only-upgrade`  
    不安装新软件包；与 `install` 一起使用时，`only-upgrade` 仅安装已安装软件包的升级，并忽略安装新软件包的请求。配置项：`APT::Get::Only-Upgrade`。

- `--allow-downgrades`  
    这是一个危险选项，会使 apt 在执行降级时不经提示继续。除非在非常特殊的情况下，否则不应使用。使用它可能破坏系统！配置项：`APT::Get::allow-downgrades`。在 APT 1.1 中引入。

- `--allow-remove-essential`  
    强制回答是；这是一个危险选项，会使 apt 在移除必要软件包时不经提示继续。除非在非常特殊的情况下，否则不应使用。使用它可能破坏系统！配置项：`APT::Get::allow-remove-essential`。在 APT 1.1 中引入。

- `--allow-change-held-packages`  
    强制回答是；这是一个危险选项，会使 apt 在更改被保持的软件包时不经提示继续。除非在非常特殊的情况下，否则不应使用。使用它可能破坏系统！配置项：`APT::Get::allow-change-held-packages`。在 APT 1.1 中引入。

- `--force-yes`  
    强制回答是；这是一个危险选项，会使 apt 在执行可能有害的操作时不经提示继续。除非在非常特殊的情况下，否则不应使用。使用 `force-yes` 可能破坏系统！配置项：`APT::Get::force-yes`。此选项已弃用，并在 1.1 中由 `--allow-unauthenticated`、`--allow-downgrades`、`--allow-remove-essential`、`--allow-change-held-packages` 取代。

- `--print-uris`  
    不获取要安装的文件，而是打印其 URI。每个 URI 将包含路径、目标文件名、大小和预期 MD5 哈希。注意，要写入的文件名不一定与远程站点上的文件名匹配！这也适用于 `source` 和 `update` 命令。与 `update` 命令一起使用时，不包含 MD5 和大小，用户需自行解压任何压缩文件。配置项：`APT::Get::Print-URIs`。

- `--purge`  
    对任何将被移除的内容使用 purge 而不是 remove。计划清除的软件包旁边会显示星号（`*`）。`remove --purge` 等同于 `purge` 命令。配置项：`APT::Get::Purge`。

- `--reinstall`  
    重新安装已安装且为最新版本的软件包。配置项：`APT::Get::ReInstall`。

- `--list-cleanup`  
    此选项默认开启；使用 `--no-list-cleanup` 关闭。开启时，`apt-get` 会自动管理 `/var/lib/apt/lists` 的内容，以确保擦除过时文件。关闭它的唯一理由是频繁更改源列表。配置项：`APT::Get::List-Cleanup`。

- `-S`, `--snapshot`  
    此选项控制为源条目中启用了 `Snapshot:` 的归档选择哪个快照。例如，`-S 20220102T030405Z` 选择 2022 年 1 月 2 日 03:04:05 UTC 的快照。配置项：`APT::Snapshot`；另见 `sources.list(5)` 手册页。

- `-t`, `--target-release`, `--default-release`  
    此选项控制策略引擎的默认输入；它使用指定的发行版字符串在优先级 990 创建默认 pin。这会覆盖 `/etc/apt/preferences` 中的通用设置。具体固定的软件包不受此选项值影响。简而言之，此选项让你简单控制从哪个发行版获取软件包。一些常见示例可能是 `-t '2.1*'`、`-t unstable` 或 `-t sid`。配置项：`APT::Default-Release`；另见 `apt_preferences(5)` 手册页。

- `--trivial-only`  
    仅执行“琐碎”的操作。逻辑上可认为与 `--assume-yes` 相关；`--assume-yes` 会对任何提示回答是，而 `--trivial-only` 会回答否。配置项：`APT::Get::Trivial-Only`。

- `--mark-auto`  
    成功安装后，将所有新安装的软件包标记为自动安装，这将导致当没有更多手动安装的软件包依赖此软件包时，每个软件包都会被移除。这等同于对所有已安装软件包运行 `apt-mark auto`。配置项：`APT::Get::Mark-Auto`。

- `--no-remove`  
    如果要移除任何软件包，`apt-get` 会立即中止而不提示。配置项：`APT::Get::Remove`。

- `--auto-remove`, `--autoremove`  
    如果命令是 `install` 或 `remove`，则此选项的作用类似于运行 `autoremove` 命令，移除未使用的依赖软件包。配置项：`APT::Get::AutomaticRemove`。

- `--only-source`  
    仅对 `source` 和 `build-dep` 命令有意义。指示给定的源码名称不通过二进制表映射。这意味着如果指定此选项，这些命令将仅接受源码包名称作为参数，而不是接受二进制软件包名称并查找相应的源码包。配置项：`APT::Get::Only-Source`。

- `--diff-only`, `--dsc-only`, `--tar-only`  
    仅下载源码归档的 diff、dsc 或 tar 文件。配置项：`APT::Get::Diff-Only`、`APT::Get::Dsc-Only` 和 `APT::Get::Tar-Only`。

- `--arch-only`  
    仅处理依赖架构的构建依赖。配置项：`APT::Get::Arch-Only`。

- `--indep-only`  
    仅处理不依赖架构的构建依赖。配置项：`APT::Get::Indep-Only`。

- `--arch-only --indep-only`  
    仅处理既不依赖架构也不独立于架构的构建依赖；即前两个选项的交集。

- `--allow-unauthenticated`  
    忽略软件包是否无法认证，并且不对此提示。这在处理本地仓库时可能有用，但如果用户本身没有以其他方式确保数据真实性，则存在巨大安全风险。对于 `sources.list(5)` 条目，通常应优先使用 `Trusted` 选项，而不是此全局覆盖。配置项：`APT::Get::AllowUnauthenticated`。

- `--allow-insecure-repositories`  
    允许 `update` 命令从已配置的源获取无法验证的数据。否则，对于没有有效密码学签名的仓库，APT 会在 `update` 命令处失败。有关概念和影响的详细信息，另见 `apt-secure(8)`。配置项：`Acquire::AllowInsecureRepositories`。

- `--allow-releaseinfo-change`  
    允许 `update` 命令继续从更改了仓库中包含的发行版信息的仓库下载数据，例如指示新的主版本。对于此类仓库，APT 会在 `update` 命令处失败，直到确认更改，以确保用户为更改做好准备。有关概念和配置的详细信息，另见 `apt-secure(8)`。

    存在专用选项（`--allow-releaseinfo-change-`*`field`*），允许仅对某些字段进行更改，例如 `origin`、`label`、`codename`、`suite`、`version` 和 `defaultpin`。另见 `apt_preferences(5)`。配置项：`Acquire::AllowReleaseInfoChange`。

- `--show-progress`  
    在安装、升级或移除软件包时，在终端窗口中显示用户友好的进度信息。有关此数据的机器可解析版本，见 apt 文档目录中的 `README.progress-reporting`。配置项：`Dpkg::Progress` 和 `Dpkg::Progress-Fancy`。

- `--with-source` `filename`  
    将给定文件添加为元数据源。可重复以添加多个文件。有关更多详细信息，见 `apt-cache(8)` 中的 `--with-source` 描述。

- `-e` `any`, `--error-on=` `any`  
    如果发生任何错误，即使是一次性错误，也使 `update` 命令失败。

- `-U`, `--update`  
    在指定命令之前运行 `update` 命令。支持安装、移除或升级软件包的命令，例如 `install`、`remove`、`safe-upgrade`、`full-upgrade`。这可确保命令始终安装最新版本，或与 `--snapshot` 选项结合使用以确保运行 `install` 时快照存在。

    注意：由于技术限制，锁是为每个阶段单独获取的，因此 `install` 可能在成功执行 `update` 后无法获取锁。在解决此问题之前，这只是 `apt update && apt install` 的语法糖。

- `-h`, `--help`  
    显示简短用法摘要。

- `-v`, `--version`  
    显示程序版本。

- `--audit`  
    显示审计（和通知）消息。这会覆盖安静选项，但仅针对通知消息，而非进度消息。

- `-c`, `--config-file`  
    配置文件；指定要使用的配置文件。程序将先读取默认配置文件，然后读取此配置文件。如果需要在解析默认配置文件之前设置配置设置，请使用 `APT_CONFIG` 环境变量指定文件。语法信息见 `apt.conf(5)`。

- `-o`, `--option`  
    设置配置选项；这将设置任意配置选项。语法为 `-o Foo::Bar=bar`。`-o` 和 `--option` 可多次使用以设置不同选项。

- `--cli-version`  
    请求特定的 CLI 版本。这是一个接受 `MAJOR.MINOR` 版本的模式。可以省略 `MINOR` 版本，此时将使用支持的最新次版本级别。

    版本轨道如下所示：版本 `3.2` 有等效版本 `0.32`、`1.22` 和 `2.12`，为其指定主版本实现新功能。

    特殊情况是 `X.9` 版本模式：`2.9` 之后是 `3.0`，但 `2.10` 直接跟在 `2.8` 之后；因为我们使用奇数版本号作为开发系列（`2.9` 是 `3.0` 开发系列）。

    此功能在 APT 3.1.10 中引入，取代了二进制特定的配置。对于较旧的二进制文件，可以使用 `APT::Version` 达到类似效果，例如使用 `-o APT::Version=2` 使 `apt(8)` 表现得像 2.x 系列。

    默认值是 `apt(8)` 的当前 APT 版本，对于经典命令则为 `0.(10 * major + minor)`。`0.X` 系列已软弃用，其他命令将来会滚动到 2.x 系列。

- `--no-color`, `--color`  
    打开或关闭颜色。在支持的终端上，`apt(8)` 默认开启颜色，也可使用 `NO_COLOR` 或 `APT_NO_COLOR` 环境变量禁用，或通过 `APT::Color` 配置选项和作用域进一步配置，相关信息见 `apt.conf(5)`。

## 文件

- `/etc/apt/sources.list`  
    获取软件包的位置。配置项：`Dir::Etc::SourceList`。

- `/etc/apt/sources.list.d/`  
    获取软件包位置的片段文件。配置项：`Dir::Etc::SourceParts`。

- `/etc/apt/apt.conf`  
    APT 配置文件。配置项：`Dir::Etc::Main`。

- `/etc/apt/apt.conf.d/`  
    APT 配置文件片段。配置项：`Dir::Etc::Parts`。

- `/etc/apt/preferences`  
    版本首选项文件。在此指定“固定”，即优先从单独源或发行版的不同版本获取某些软件包。配置项：`Dir::Etc::Preferences`。

- `/etc/apt/preferences.d/`  
    版本首选项的片段文件。配置项：`Dir::Etc::PreferencesParts`。

- `/var/cache/apt/archives/`  
    已检索软件包文件的存储区域。配置项：`Dir::Cache::Archives`。

- `/var/cache/apt/archives/partial/`  
    传输中的软件包文件的存储区域。配置项：`Dir::Cache::Archives`（将隐式追加 `partial`）。

- `/var/lib/apt/lists/`  
    `sources.list(5)` 中指定的每个软件包资源的状态信息存储区域。配置项：`Dir::State::Lists`。

- `/var/lib/apt/lists/partial/`  
    传输中的状态信息存储区域。配置项：`Dir::State::Lists`（将隐式追加 `partial`）。

## 另见

`apt-cache(8)`、`apt-cdrom(8)`、`dpkg(1)`、`sources.list(5)`、`apt.conf(5)`、`apt-patterns(7)`、`apt-config(8)`、`apt-secure(8)`、`/usr/share/doc/apt-doc/` 中的 APT 用户指南、`apt_preferences(5)`、APT Howto。

## 诊断

`apt-get` 正常操作时返回 0，出错时返回十进制 100。

## 缺陷

APT 缺陷页面[^1]。如果希望报告 APT 中的缺陷，请参阅 `/usr/share/doc/debian/bug-reporting.txt` 或 `reportbug(1)` 命令。

## 作者

- Jason Gunthorpe
- APT team

## 备注

[^1]: APT 缺陷页面：<https://bugs.debian.org/src:apt>

- 源文件  
    `apt-get.8.en.gz`（来自 [apt 3.3.9](http://snapshot.debian.org/package/apt/3.3.9/)）

- 源文件最后更新  
    `2026-12-04T13:59:33Z`

- 转换为 HTML  
    `2026-12-18T03:14:33Z`