https://man7.org/linux/man-pages/man1/dpkg.1.html

# dpkg - Debian 的软件包管理器

## 概要

```sh
dpkg [option...] command
```

## 警告

本手册面向希望比 dpkg --help 提供的信息更详细地了解 dpkg 命令行选项和软件包状态的用户。

它不应被希望了解 dpkg 将如何安装其软件包的软件包维护者使用。关于 dpkg 在安装和删除软件包时做什么的描述尤其不充分。

## 描述

`dpkg` 是一个中等层级的工具，用于安装、构建、删除和管理 Debian 软件包。作为 CLI（命令行界面），`dpkg` 的主要且更友好的前端是 `apt(8)`；作为 TUI（终端用户界面），则是 `aptitude(8)`。`dpkg` 本身完全通过命令行参数控制，这些参数由恰好一个命令和零个或多个选项组成。命令参数告诉 `dpkg` 要做什么，选项则以某种方式控制命令的行为。

`dpkg` 也可以用作 `“dpkg-deb(1)”` 和 `“dpkg-query(1)”` 的前端。受支持命令的列表可在后面的 **命令** 一节中找到。如果遇到任何此类命令，`dpkg` 只会使用传给它的参数运行 `dpkg-deb` 或 `dpkg-query`，但目前不会向它们传递任何特定选项；要使用任何此类选项，需要直接调用后端。

## 软件包信息

`dpkg` 维护一些关于可用软件包的可用信息。这些信息分为三类：**状态**、**选择状态** 和 **标志**。这些值主要用于通过 `dselect` 更改。

### 软件包状态

- `not-installed`  
    软件包未安装在系统上。

- `config-files`  
    系统上仅存在软件包的配置文件或 `postrm` 脚本及其删除所需的数据。

- `half-installed`  
    软件包的安装已开始，但由于某种原因未完成。

- `unpacked`  
    软件包已解包，但尚未配置。

- `half-configured`  
    软件包已解包且配置已开始，但由于某种原因尚未完成。

- `triggers-awaited`  
    软件包正在等待另一个软件包处理触发器。

- `triggers-pending`  
    软件包已被触发。

- `installed`  
    软件包已正确解包并配置。

### 软件包选择状态

- `install`  
    软件包被选择用于安装。

- `hold`  
    标记为 `hold` 的软件包会保持在同一版本，也就是说，除非显式请求这些操作，或通过 `--force-hold` 选项允许自动执行，否则不会对其执行自动的新安装、升级或删除。

- `deinstall`  
    软件包被选择用于卸载（即我们希望删除所有文件，但保留配置文件）。

- `purge`  
    软件包被选择用于清除（即我们希望从系统目录中删除所有内容，甚至包括配置文件）。

- `unknown`  
    软件包选择状态未知。一个同时处于 `not-installed` 状态且带有 `ok` 标志的软件包，将在下一次数据库存储时被遗忘。

### 软件包标志

- `ok`  
    标记为 `ok` 的软件包处于已知状态，但可能需要进一步处理。

- `reinstreq`  
    标记为 `reinstreq` 的软件包已损坏，需要重新安装。除非使用 `--force-remove-reinstreq` 选项强制删除，否则这些软件包无法删除。

## 命令

### `-i, --install package-file...`

```text
-i, --install package-file...
```

安装软件包。如果指定了 `--recursive` 或 `-R` 选项，则 `package-file` 必须改为指向目录。

安装包括以下步骤：

1. 提取新软件包的控制文件。
2. 如果在新安装之前已安装同一软件包的另一个版本，则执行旧软件包的 `prerm` 脚本。
3. 运行软件包提供的 `preinst` 脚本（如果有）。
4. 解包新文件，同时备份旧文件，以便在出现问题时可以恢复。
5. 如果在新安装之前已安装同一软件包的另一个版本，则执行旧软件包的 `postrm` 脚本。注意，该脚本会在新软件包的 `preinst` 脚本之后执行，因为新文件写入与旧文件删除同时进行。
6. 配置软件包。有关如何执行此操作的详细信息，请参见 `--configure`。

### `--unpack package-file...`

```text
--unpack package-file...
```

解包软件包，但不配置它。如果指定了 `--recursive` 或 `-R` 选项，则 `package-file` 必须改为指向目录。

除非指定了 `--no-triggers`，否则将处理 `Pre-Depends` 的触发器。

### `--configure package...|-a|--pending`

```text
--configure package...|-a|--pending
```

配置一个已解包但尚未配置的软件包。如果给出的是 `-a` 或 `--pending` 而不是 `package`，则配置所有已解包但未配置的软件包。

要重新配置一个已经配置过的软件包，请改用 `“dpkg-reconfigure(8)”` 命令（它是 `debconf` 项目的一部分）。

配置包括以下步骤：

1. 解包配置文件，同时备份旧的配置文件，以便在出现问题时可以恢复。
2. 运行软件包提供的 `postinst` 脚本（如果有）。

除非指定了 `--no-triggers`，否则将处理触发器。

### `--triggers-only package...|-a|--pending`

```text
--triggers-only package...|-a|--pending
```

仅处理触发器。所有待处理的触发器都将被处理。如果提供了软件包名称，则仅处理这些软件包的触发器，每个必要时恰好处理一次。使用此选项可能会使软件包处于不正确的 `triggers-awaited` 和 `triggers-pending` 状态。之后可以通过运行 `dpkg --configure --pending` 来修复。

自 dpkg 1.14.17 起支持。

### `-r, --remove package...|-a|--pending`

```text
-r, --remove package...|-a|--pending
```

删除已安装的软件包。这会删除除配置文件以及由 `postrm` 脚本清理的其他数据之外的所有内容；如果之后重新安装该软件包，这可能避免重新配置（配置文件是列在 `DEBIAN/conffiles` 控制文件中的配置文件）。如果没有 `DEBIAN/conffiles` 控制文件也没有 `DEBIAN/postrm` 脚本，则此命令等同于调用 `--purge`。如果给出的是 `-a` 或 `--pending` 而不是软件包名称，则删除所有已解包但在 `/usr/local/var/lib/dpkg/status` 文件中标记为要删除的软件包。

删除软件包包括以下步骤：

1. 运行 `prerm` 脚本。
2. 删除已安装的文件。
3. 运行 `postrm` 脚本。

除非指定了 `--no-triggers`，否则将处理触发器。

### `-P, --purge package...|-a|--pending`

```text
-P, --purge package...|-a|--pending
```

清除一个已安装或已删除的软件包。这会删除所有内容，包括配置文件以及由 `postrm` 清理的任何其他内容。如果给出的是 `-a` 或 `--pending` 而不是软件包名称，则清除所有已解包或已删除但在 `/usr/local/var/lib/dpkg/status` 文件中标记为要清除的软件包。

**注意**：某些配置文件可能不为 `dpkg` 所知，因为它们是通过配置脚本单独创建和处理的。在这种情况下，`dpkg` 不会自行删除它们，但软件包的 `postrm` 脚本（由 `dpkg` 调用）必须在清除期间负责删除它们。当然，这只适用于系统目录中的文件，而不适用于写入各个用户主目录的配置文件。

清除软件包包括以下步骤：

1. 如果尚未删除软件包，则删除它。有关如何执行此操作的详细信息，请参见 `--remove`。
2. 运行 `postrm` 脚本。

除非指定了 `--no-triggers`，否则将处理触发器。

### `-V, --verify [package-name...]`

```text
-V, --verify [package-name...]
```

通过比较软件包安装的文件信息与存储在 `dpkg` 数据库中的文件元数据信息，验证 `package-name` 的完整性；如果省略，则验证所有软件包。数据库中文件元数据信息的来源是二进制软件包本身。该元数据在安装过程中的软件包解包时收集。

目前执行的唯一功能性检查是根据文件数据库中存储的值对文件内容进行 md5sum 验证。只有当数据库包含该文件的 md5sum 时才会检查。要检查数据库中是否有任何缺失的元数据，可以使用 `--audit` 命令。这仅是完整性检查，不应被视为任何形式的安全验证。

输出格式可通过 `--verify-format` 选项选择，默认使用 `rpm` 格式，但将来可能会改变，因此解析此命令输出的程序应明确说明它们期望的格式。

自 dpkg 1.17.2 起支持。

### `-C, --audit [package-name...]`

```text
-C, --audit [package-name...]
```

对 `package-name` 执行数据库健全性和一致性检查；如果省略，则检查所有软件包（自 dpkg 1.17.10 起按软件包检查）。例如，搜索系统中仅部分安装的软件包，或缺少、错误或过时控制数据或文件的软件包。`dpkg` 将建议如何处理它们以修复。

### `--update-avail [Packages-file]`, `--merge-avail [Packages-file]`

```text
--update-avail [Packages-file]
--merge-avail [Packages-file]
```

更新 `dpkg` 和 `dselect` 关于哪些软件包可用的认知。使用 `--merge-avail` 命令时，旧信息会与 `Packages-file` 中的信息合并。使用 `--update-avail` 命令时，旧信息会被 `Packages-file` 中的信息替换。Debian 分发的 `Packages-file` 简单命名为 «`Packages`»。如果缺少 `Packages-file` 参数或将其命名为 «`-`»，则将从标准输入读取（自 dpkg 1.17.7 起）。`dpkg` 将其可用软件包记录保存在 `/usr/local/var/lib/dpkg/available` 中。

一个更简单的单次命令来获取和更新 `available` 文件是 `dselect update`。注意，如果你不使用 `dselect` 而使用基于 APT 的前端，此文件大多无用：APT 有自己的系统来跟踪可用软件包。

### `-A, --record-avail package-file...`

```text
-A, --record-avail package-file...
```

使用软件包 `package-file` 中的信息更新 `dpkg` 和 `dselect` 关于哪些软件包可用的认知。如果指定了 `--recursive` 或 `-R` 选项，则 `package-file` 必须改为指向目录。

### `--forget-old-unavail`

现在已**过时**且为空操作，因为 `dpkg` 会自动遗忘未安装的不可用软件包，但仅限那些不包含用户信息（如软件包选择）的软件包。

自 dpkg 1.15.4 起过时。

### `--clear-avail`

删除关于哪些软件包可用的现有信息。

### `--get-selections [package-name-pattern...]`

```text
--get-selections [package-name-pattern...]
```

获取软件包选择列表，并将其写入标准输出。没有模式时，未安装且状态既不是 `deinstall` 也不是 `purge` 的软件包（即那些之前已被清除的软件包）将不会显示。

### `--set-selections`

使用从标准输入读取的文件设置软件包选择。该文件应采用 “`package state`” 格式，其中 state 是 `install`、`hold`、`deinstall` 或 `purge` 之一。也允许空行和以 ‘`#`’ 开头的注释行。

为了使此命令有用，`available` 文件需要是最新的，否则未知软件包将被忽略并给出警告。有关更多信息，请参见 `--update-avail` 和 `--merge-avail` 命令。

### `--clear-selections`

将每个非必要软件包的请求状态设置为 deinstall。这旨在紧接在 `--set-selections` 之前使用，以卸载任何不在传给 `--set-selections` 的列表中的软件包。

自 dpkg 1.13.18 起支持。

### `--yet-to-unpack`

搜索已选择安装但由于某种原因仍未安装的软件包。

**注意**：此命令同时使用 available 文件和软件包选择。

### `--predep-package`

打印一个软件包，该软件包是一个或多个相关预依赖的目标，且自身没有未满足的预依赖。

如果存在这样的软件包，则将其作为 Packages 文件条目输出，可以按需处理。

**注意**：此命令同时使用 available 文件和软件包选择。

打印软件包时返回 0，没有合适软件包可用时返回 1，出错时返回 2。

### `--add-architecture architecture`

```text
--add-architecture architecture
```

将 `architecture` 添加到无需使用 `--force-architecture` 即可安装软件包的架构列表中。`dpkg` 构建所针对的架构（即 `--print-architecture` 的输出）始终在该列表中。

自 dpkg 1.16.2 起支持。

### `--remove-architecture architecture`

```text
--remove-architecture architecture
```

从无需使用 `--force-architecture` 即可安装软件包的架构列表中移除 `architecture`。如果该架构当前正在数据库中使用，则操作将被拒绝，除非指定了 `--force-architecture`。`dpkg` 构建所针对的架构（即 `--print-architecture` 的输出）永远不能从该列表中移除。

自 dpkg 1.16.2 起支持。

### `--print-architecture`

打印 `dpkg` 安装软件包的架构（例如 “i386”）。

### `--print-foreign-architectures`

打印 `dpkg` 配置为允许安装软件包的额外架构的换行分隔列表。

自 dpkg 1.16.2 起支持。

### `--assert-help`

提供关于 `--assert-`*feature* 选项的帮助。

自 dpkg 1.21.0 起支持。

### `--assert-feature`

```text
--assert-feature
```

断言 `dpkg` 支持请求的特性。如果特性完全支持则返回 0；如果特性已知但 `dpkg` 尚不能提供支持则返回 1；如果特性未知则返回 2。当前可断言的特性列表如下：

- `support-predepends`  
    支持 `Pre-Depends` 字段，自 dpkg 1.1.0 起。

- `working-epoch`  
    支持版本字符串中的 epoch，自 dpkg 1.4.0.7 起。

- `long-filenames`  
    支持 `“deb(5)”` 归档中的长文件名，自 dpkg 1.4.1.17 起。

- `multi-conrep`  
    支持多个 `Conflicts` 和 `Replaces`，自 dpkg 1.4.1.19 起。

- `multi-arch`  
    支持 multi-arch 字段和语义，自 dpkg 1.16.2 起。

- `versioned-provides`  
    支持带版本的 `Provides`，自 dpkg 1.17.11 起。

- `protected-field`  
    支持 `Protected` 字段，自 dpkg 1.20.1 起。

### `--validate-thing string`

```text
--validate-thing string
```

验证 `thing string` 具有正确的语法。如果 `string` 有效则返回 0；如果 `string` 无效但可能在宽松上下文中被接受则返回 1；如果 `string` 无效则返回 2。当前可验证的 `thing` 列表如下：

自 dpkg 1.18.16 起支持。

- `pkgname`  
    验证给定的软件包名称。

    自 dpkg 1.18.16 起支持。

- `trigname`  
    验证给定的触发器名称。

    自 dpkg 1.18.16 起支持。

- `archname`  
    验证给定的架构名称。

    自 dpkg 1.18.16 起支持。

- `version`  
    验证给定的版本。

    自 dpkg 1.18.16 起支持。

### `--compare-versions ver1 op ver2`

```text
--compare-versions ver1 op ver2
```

比较版本号，其中 `op` 是二元运算符。如果指定条件满足，`dpkg` 返回真（`0`），否则返回假（`1`）。运算符有两组，它们对空的 `ver1` 或 `ver2` 的处理方式不同。以下运算符将空版本视为早于任何版本：`lt` `le` `eq` `ne` `ge` `gt`。以下运算符将空版本视为晚于任何版本：`lt-nl` `le-nl` `ge-nl` `gt-nl`。以下运算符仅为与控制文件语法兼容而提供：`<` `<<` `<=` `=` `>=` `>>` `>`。`<` 和 `>` 运算符已过时，且由于语义混乱**不应**使用。举例来说：`0.1 < 0.1` 求值为真。

### `-?, --help`

显示简要帮助消息。

### `--force-help`

提供关于 `--force-`*thing* 选项的帮助。

### `-Dh, --debug=help`

提供关于调试选项的帮助。

### `--version`

显示 `dpkg` 版本信息。

与 `--robot` 一起使用时，输出将是程序版本号，采用点分数字格式，且没有换行。

### dpkg-deb 命令

有关以下命令以及 `dpkg` 前端未暴露的其他命令和选项的更多信息，请参见 `“dpkg-deb(1)”`。

#### `-b, --build directory [archive|directory]`

```text
-b, --build directory [archive|directory]
```

构建一个 deb 软件包。

#### `-c, --contents archive`

```text
-c, --contents archive
```

列出 deb 软件包的内容。

#### `-e, --control archive [directory]`

```text
-e, --control archive [directory]
```

从软件包中提取控制信息。

#### `-x, --extract archive directory`

```text
-x, --extract archive directory
```

提取软件包中包含的文件。

#### `-X, --vextract archive directory`

```text
-X, --vextract archive directory
```

提取并显示软件包中包含的文件名。

#### `-f, --field archive [control-field...]`

```text
-f, --field archive [control-field...]
```

显示软件包的控制字段。

#### `--ctrl-tarfile archive`

```text
--ctrl-tarfile archive
```

输出 Debian 软件包中包含的控制 tar 文件。

#### `--fsys-tarfile archive`

```text
--fsys-tarfile archive
```

输出 Debian 软件包中包含的文件系统 tar 文件。

#### `-I, --info archive [control-file...]`

```text
-I, --info archive [control-file...]
```

显示关于软件包的信息。

### dpkg-query 命令

有关以下命令以及 `dpkg` 前端未暴露的其他命令和选项的更多信息，请参见 `“dpkg-query(1)”`。

#### `-l, --list package-name-pattern...`

```text
-l, --list package-name-pattern...
```

列出匹配给定模式的软件包。

#### `-s, --status package-name...`

```text
-s, --status package-name...
```

报告指定软件包的状态。

#### `-L, --listfiles package-name...`

```text
-L, --listfiles package-name...
```

列出从 `package-name` 安装到系统中的文件。

#### `-S, --search filename-search-pattern...`

```text
-S, --search filename-search-pattern...
```

从已安装的软件包中搜索文件名。

#### `-p, --print-avail package-name...`

```text
-p, --print-avail package-name...
```

显示关于 `package-name` 的详细信息，信息可在 `/usr/local/var/lib/dpkg/available` 中找到。基于 APT 的前端用户应改用 `apt show package-name`。

## 选项

所有选项都可以在命令行以及 `dpkg` 配置文件 `/usr/local/etc/dpkg/dpkg.cfg` 或配置目录 `/usr/local/etc/dpkg/dpkg.cfg.d/` 中的片段文件（名称匹配此 shell 模式 `'[0-9a-zA-Z_-]*'`）中指定。配置文件中的每一行要么是一个选项（与命令行选项完全相同，但没有前导连字符），要么是注释（如果它以 ‘`#`’ 开头）。

### `--abort-after=number`

```text
--abort-after=number
```

更改 `dpkg` 在多少个错误后中止。默认值为 50。

### `-B, --auto-deconfigure`

当删除一个软件包时，可能存在另一个已安装的软件包依赖于被删除的软件包。指定此选项将导致自动取消配置依赖于被删除软件包的那个软件包。

### `-Doctal, --debug=octal`

```text
-Doctal, --debug=octal
```

开启调试。`octal` 由下面列表中的所需值按位或运算形成（注意这些值在未来的版本中可能会改变）。`-Dh` 或 `--debug=help` 显示这些调试值。

编号，描述

- `1`  
    通常有帮助的进度信息

- `2`  
    维护者脚本的调用和状态

- `10`  
    每个已处理文件的输出

- `100`  
    每个已处理文件的大量输出

- `20`  
    每个配置文件的输出

- `200`  
    每个配置文件的大量输出

- `40`  
    依赖关系和冲突

- `400`  
    大量依赖/冲突输出

- `10000`  
    触发器激活和处理

- `20000`  
    关于触发器的大量输出

- `40000`  
    关于触发器的过量输出

- `1000`  
    关于例如 `dpkg/info` 目录的大量废话

- `2000`  
    疯狂的废话量

### `--force-things`, `--no-force-things`, `--refuse-things`

```text
--force-things
--no-force-things, --refuse-things
```

强制或拒绝（`no-force` 和 `refuse` 含义相同）执行某些操作。`things` 是下面指定的逗号分隔列表。`--force-help` 显示描述它们的消息。带 (*) 标记的项默认强制。

> **警告**：这些选项主要 intended 仅供专家使用。在未完全理解其效果的情况下使用它们可能会破坏整个系统。

- `all`  
    打开（或关闭）所有强制选项。

- `downgrade`(*)  
    安装软件包，即使已安装较新版本。

    > **警告**：目前 `dpkg` 在降级时不会进行任何依赖检查，因此如果降级破坏了其他软件包的依赖关系，它不会警告你。这可能产生严重的副作用，降级基本系统组件甚至可能使整个系统不可用。请谨慎使用。

- `configure-any`  
    同时配置当前软件包所依赖的任何已解包但未配置的软件包。

- `hold`  
    允许自动安装、升级或删除软件包，即使它们被标记为 “hold”。

    > **注意**：当显式请求这些操作时，“hold” 软件包选择状态始终会被忽略。

- `remove-reinstreq`  
    删除软件包，即使它已损坏并标记为需要重新安装。例如，这可能导致软件包的部分内容保留在系统上，随后会被 `dpkg` 遗忘。

- `remove-protected`  
    删除软件包，即使它被视为受保护。受保护的软件包主要包含重要的系统启动基础设施，或用于自定义系统本地元软件包。删除它们可能导致整个系统无法启动或失去运行所需的功能，因此请谨慎使用。

    自 dpkg 1.20.1 起支持。

- `remove-essential`  
    删除软件包，即使它被视为必要。必要软件包主要包含打包系统、系统总体运行或启动期间所需的基本 Unix 命令（尽管后者应改为受保护的软件包）。删除它们可能导致整个系统停止工作，因此请谨慎使用。

- `depends`  
    将所有依赖问题转为警告。这会影响 `Pre-Depends` 和 `Depends` 字段。

- `depends-version`  
    检查依赖关系时不关心版本。这会影响 `Pre-Depends` 和 `Depends` 字段。

- `breaks`  
    安装，即使这会破坏另一个软件包。这会影响 `Breaks` 字段。

    自 dpkg 1.14.6 起支持。

- `conflicts`  
    安装，即使它与另一个软件包冲突。这很危险，因为通常会导致覆盖某些文件。这会影响 `Conflicts` 字段。

- `confmiss`  
    始终安装缺失的配置文件而不提示。这很危险，因为这意味着不保留对文件所做的更改（删除）。

- `confnew`  
    如果配置文件已被修改且软件包中的版本确实发生了变化，则始终安装新版本而不提示，除非同时指定了 `--force-confdef`，此时优先执行默认操作。

- `confold`  
    如果配置文件已被修改且软件包中的版本确实发生了变化，则始终保留旧版本而不提示，除非同时指定了 `--force-confdef`，此时优先执行默认操作。

- `confdef`  
    如果配置文件已被修改且软件包中的版本确实发生了变化，则始终选择默认操作而不提示。如果没有默认操作，它将停下来询问用户，除非同时给出 `--force-confnew` 或 `--force-confold`，此时将使用该选项决定最终操作。

- `confask`  
    如果配置文件已被修改，则始终提议用软件包中的版本替换它，即使软件包中的版本没有变化。如果同时给出 `--force-confnew`、`--force-confold` 或 `--force-confdef` 中的任何一个，则将使用它来决定最终操作。

    自 dpkg 1.15.8 起支持。

- `overwrite`  
    用一个软件包的文件覆盖另一个软件包的文件。

- `overwrite-dir`  
    用一个软件包的文件覆盖另一个软件包的目录。

- `overwrite-diverted`  
    用未转移版本覆盖已转移的文件。

- `statoverride-add`  
    添加现有 stat override 时覆盖它。

    自 dpkg 1.19.5 起支持。

- `statoverride-remove`  
    删除缺失的 stat override 时忽略它。

    自 dpkg 1.19.5 起支持。

- `security-mac`(*)  
    将文件安装到文件系统时，使用平台特定的基于强制访问控制（MAC）的安全机制。在 Linux 系统上，该实现使用 SELinux。

    自 dpkg 1.19.5 起支持。

- `unsafe-io`  
    解包时不执行安全的 I/O 操作。目前这意味着在文件重命名之前不执行文件系统同步；已知这会在某些文件系统上导致显著的性能下降，不幸的是，正是这些文件系统由于行为不可靠而首先需要安全 I/O，因为在系统突然崩溃时会产生零长度文件。

    > *注意*：对于 ext4，这个主要问题，考虑改用挂载选项 `nodelalloc`，它将同时修复性能下降和数据安全问题；后者通过使文件系统在任何软件在原子重命名前不执行同步的情况下，在系统突然崩溃时不产生零长度文件。

    > **警告**：使用此选项可能会以丢失数据为代价提高性能，请谨慎使用。

    自 dpkg 1.15.8.6 起支持。

- `script-chrootless`  
    运行维护者脚本时，即使软件包不支持此操作模式，也不 `“chroot(2)”` 进入 `instdir`。

    > **警告**：这可能破坏你的宿主系统，请极其谨慎使用。

    自 dpkg 1.18.5 起支持。

- `architecture`  
    即使软件包架构错误或没有架构也处理。

- `bad-version`  
    即使软件包版本错误也处理。

    自 dpkg 1.16.1 起支持。

- `bad-path`  
    `PATH` 缺少重要程序，因此可能出现问题。

- `not-root`  
    即使不是 root 也尝试（卸载）安装。

- `bad-verify`  
    即使软件包未通过真实性检查也安装。

### `--ignore-depends=package,...`

```text
--ignore-depends=package,...
```

忽略指定软件包的依赖检查（实际上会执行检查，但只会给出关于冲突的警告，其他什么也不做）。这会影响 `Pre-Depends`、`Depends` 和 `Breaks` 字段。

### `--no-act`, `--dry-run`, `--simulate`

```text
--no-act
--dry-run
--simulate
```

执行所有应该执行的操作，但不写入任何更改。这用于查看指定命令会发生什么，而不实际修改任何内容。

确保在命令参数之前给出 `--no-act`，否则可能会得到不理想的结果（例如，`dpkg --purge foo --no-act` 会先清除软件包 “foo”，然后尝试清除软件包 ”--no-act”，即使你可能期望它实际上什么都不做）。

### `-R, --recursive`

递归处理指定目录及其所有子目录中找到的匹配模式 `*.deb` 的所有常规文件。这可以与 `-i`、`-A`、`--install`、`--unpack` 和 `--record-avail` 命令一起使用。

### `-G`

如果已安装同一软件包的较新版本，则不安装该软件包。这是 `--refuse-downgrade` 的别名。

### `--admindir=directory`

```text
--admindir=directory
```

将管理目录设置为 `directory`。此目录包含许多文件，提供关于已安装或未安装软件包状态等信息。如果未设置 `DPKG_ADMINDIR`，则默认为 «`/usr/local/var/lib/dpkg`»。

### `--instdir=directory`

```text
--instdir=directory
```

设置安装目录，它指的是要安装软件包的目录。`instdir` 也是在运行软件包安装脚本之前传递给 `“chroot(2)”` 的目录，这意味着脚本将 `instdir` 视为根目录。如果未设置 `DPKG_ROOT`，则默认为 «`/`»（自 dpkg 1.21.10 起）。

### `--root=directory`

```text
--root=directory
```

将根目录设置为 `directory`，如果未设置 `DPKG_ROOT`，则将安装目录设置为 «`directory`»，并将管理目录设置为 «`directory`/usr/local/var/lib/dpkg»（自 dpkg 1.21.10 起）。

### `-O, --selected-only`

仅处理选择用于安装的软件包。实际标记由 `dselect` 或 `dpkg` 在处理软件包时完成。例如，当删除一个软件包时，它会被标记为选择卸载。

### `-E, --skip-same-version`

如果已安装同一版本和架构的软件包，则不安装该软件包。

自 dpkg 1.21.10 起，架构也会被考虑在内，这使得可以交叉升级软件包，或安装具有相同版本但不同架构的额外可共存实例。

### `--pre-invoke=command`, `--post-invoke=command`

```text
--pre-invoke=command
--post-invoke=command
```

设置一个调用钩子 `command`，在 `dpkg` 针对 `unpack`、`configure`、`install`、`triggers-only`、`remove` 和 `purge` 操作（自 dpkg 1.15.4 起）以及 `add-architecture` 和 `remove-architecture` 操作（自 dpkg 1.17.19 起）运行之前或之后通过 “sh -c” 运行。此选项可以多次指定。选项指定的顺序会被保留，配置文件中的选项优先。环境变量 `DPKG_HOOK_ACTION` 会为钩子设置为当前 `dpkg` 操作。

当指定 `--no-act` 时，或以非 root 身份运行且未指定 `--force-not-root` 时，不会执行调用钩子。

**注意**：前端每次调用可能会多次调用 `dpkg`，这可能导致钩子运行次数超出预期。

自 dpkg 1.15.4 起支持。

### `--path-exclude=glob-pattern`, `--path-include=glob-pattern`

```text
--path-exclude=glob-pattern
--path-include=glob-pattern
```

将 `glob-pattern` 设置为路径过滤器，在安装期间通过排除或重新包含匹配指定模式的先前已排除路径。

> **警告**：请考虑到，根据被排除的路径，你可能会完全破坏系统，请谨慎使用。

glob 模式使用与 shell 中相同的通配符，其中 ‘*’ 匹配任何字符序列，包括空字符串以及 ‘/’。例如，«`/usr/*/READ*`» 匹配 «`/usr/share/doc/package/README`»。像往常一样，‘?’ 匹配任何单个字符（同样包括 ‘/’）。而 ‘[’ 开始一个字符类，其中可以包含字符列表、范围和补集。有关 globbing 的详细信息，请参见 `“glob(7)”`。**注意**：当前实现可能会重新包含比所需更多的目录和符号链接，特别是当存在更具体的重新包含时，这是为了稳妥并避免可能的解包失败；未来的工作可能会修复此问题。

这可用于删除除某些特定路径之外的所有路径；一个典型情况是：

```sh
--path-exclude=/usr/share/doc/*
--path-include=/usr/share/doc/*/copyright
```

以删除除版权文件之外的所有文档文件。

这两个选项可以多次指定，并且可以相互交错。两者都按给定顺序处理，最后匹配文件名的规则做出决定。

过滤器在解包二进制软件包时应用，因此只知道当前正在过滤的对象类型（例如普通文件或目录），而无法看到接下来会出现什么对象。由于这些过滤器有副作用（与 `“find(1)”` 过滤器相反），排除恰好是目录对象（如 `/usr/share/doc`）的精确路径名不会产生预期结果，并且只会排除该路径名（如果代码认为需要，可能会自动重新包含）。该目录中包含的任何后续文件将无法解包。

> **提示**：确保 glob 没有被你的 shell 展开。

自 dpkg 1.15.8 起支持。

### `--verify-format format-name`

```text
--verify-format format-name
```

设置 `--verify` 命令的输出格式。

目前唯一支持的输出格式是 `rpm`，它由每个未通过任何检查的路径一行组成。这些行的格式如下：

```text
missing   [c] pathname [(error-message)]
?M5?????? [c] pathname
```

前 9 个字符用于报告检查结果：当文件不存在或其元数据无法获取时，为字面量 `missing`；或者为以下特殊字符之一，用于报告每项检查的结果：

- `?`  
    表示无法执行检查（缺少支持、文件权限等）。

- `.`  
    表示检查通过。

- `A-Za-z0-9`  
    表示特定检查失败。当前支持以下位置和字母数字字符：

    - `1` `?`  
        这些检查当前不受支持，将始终为 `?`。

    - `2` `M`  
        文件模式检查失败。由于目前不跟踪路径名元数据，此检查只能通过一种非常简单的启发式方法对具有已知摘要的路径名进行部分模拟；这意味着它们应该是常规文件，如果文件系统上的路径名不是常规文件，则检查将失败。由于没有足够的信息可用，此检查目前永远不会成功。

        自 dpkg 1.21.0 起支持。

    - `3` `5`  
        摘要检查失败，这意味着文件内容已更改。这仅是完整性检查，不应被视为任何形式的安全验证。

    - `4-9` `?`  
        这些检查当前不受支持，将始终为 `?`。

该行后跟一个空格和一个属性字符。支持以下属性字符：

- `c`  
    路径名是配置文件。

最后再跟一个空格和路径名。

如果条目是 `missing` 类型，且文件实际上不在文件系统上，则该行后跟一个空格和括在括号中的错误消息。

自 dpkg 1.17.2 起支持。

### `--status-fd n`

```text
--status-fd n
```

将机器可读的软件包状态和进度信息发送到文件描述符 `n`。此选项可以多次指定。信息通常每行一条记录，采用以下形式之一：

- `status: package: status`  
    软件包状态已更改；`status` 与状态文件中的相同。

- `status: package : error : extended-error-message`  
    发生错误。`extended-error-message` 中任何可能的换行符在输出前将转换为空格。

- `status: file : conffile-prompt : 'real-old' 'real-new' useredited distedited`  
    用户正在被询问一个配置文件问题。

- `processing: stage: package`  
    在处理阶段开始之前发送。`stage` 是 `upgrade`、`install`（两者都在解包前发送）、`configure`、`trigproc`、`disappear`、`remove`、`purge` 之一。

### `--status-logger=command`

```text
--status-logger=command
```

将机器可读的软件包状态和进度信息发送到 shell `command` 的标准输入，通过 “sh -c” 运行。此选项可以多次指定。使用的输出格式与 `--status-fd` 中相同。

当指定 `--no-act` 时，或以非 root 身份运行且未指定 `--force-not-root` 时，不会执行状态记录器。

自 dpkg 1.16.0 起支持。

### `--log=filename`

```text
--log=filename
```

将状态更改更新和操作记录到 `filename`，而不是默认的 `/usr/local/var/log/dpkg.log`。如果多次给出此选项，则使用最后一个文件名。日志消息格式如下：

- `YYYY-MM-DD HH:MM:SS startup type command`  
    对于每次 dpkg 调用，其中 `type` 为 `archives`（`command` 为 `unpack` 或 `install`）或 `packages`（`command` 为 `configure`、`triggers-only`、`remove` 或 `purge`）。

- `YYYY-MM-DD HH:MM:SS status state pkg installed-version`  
    用于状态更改更新。

- `YYYY-MM-DD HH:MM:SS action pkg installed-version available-version`  
    用于操作为 `install`、`upgrade`、`configure`、`trigproc`、`disappear`、`remove` 或 `purge` 的操作。

- `YYYY-MM-DD HH:MM:SS conffile filename decision`  
    用于配置文件更改，其中 `decision` 为 `install` 或 `keep`。

### `--robot`

使用机器可读的输出格式。这为需要解析某些命令输出的程序提供接口，这些命令否则不会输出机器可读格式。不会使用本地化，并且输出会被修改以便于解析。

目前唯一支持的命令是 `--version`。

### `--no-pager`

显示信息时禁用任何分页器。

自 dpkg 1.19.2 起支持。

### `--no-debsig`

不尝试验证软件包签名。

### `--no-triggers`

本次运行不运行任何触发器，但仍会记录激活。如果与 `--configure package` 或 `--triggers-only package` 一起使用，则即使只需要运行触发器，指定软件包的 postinst 仍将运行。使用此选项可能会使软件包处于不正确的 `triggers-awaited` 和 `triggers-pending` 状态。之后可以通过运行 `dpkg --configure --pending` 来修复。

自 dpkg 1.14.17 起支持。

### `--triggers`

取消之前的 `--no-triggers`。

自 dpkg 1.14.17 起支持。

## 退出状态

- `0`  
    请求的命令成功执行。或者检查或断言命令返回真。

- `1`  
    检查或断言命令返回假。

- `2`  
    由于无效的命令行用法，或与系统交互（例如访问数据库、内存分配等）导致致命或不可恢复错误。

## 环境

### 外部环境

- `PATH`  
    此变量预期在环境中定义，并指向系统路径，在那里可以找到若干必需的程序。如果未设置或找不到程序，`dpkg` 将中止。

- `HOME`  
    如果设置，`dpkg` 将把它用作读取用户特定配置文件的目录。

- `TMPDIR`  
    如果设置，`dpkg` 将把它用作创建临时文件和目录的目录。

- `SHELL`  
    `dpkg` 在启动新的交互式 shell 时，或通过 shell 生成命令时将执行的程序。

- 
    ```
    PAGER
    DPKG_PAGER
    ```
    运行分页器时 `dpkg` 将执行的程序，该程序将使用 «`$SHELL -c`» 执行，例如在显示配置文件差异时。如果未设置 `SHELL`，则改用 «`sh`»。

    当 `DPKG_PAGER` 非空时，它会覆盖 `PAGER` 环境变量。如果 `DPKG_PAGER` 或 `PAGER` 指向的程序都不存在，则将按顺序尝试以下程序（自 dpkg 1.22.12 起）：默认分页器 `less`，然后是 `“less(1)”`、`“more(1)”`，最后是 `“cat(1)”`。

    `cat` 值很特殊，它等同于完全禁用分页。

    自 dpkg 1.19.2 起支持 `DPKG_PAGER`。

- `DPKG_COLORS`  
    设置颜色模式。当前接受的值有：`auto`（默认）、`always` 和 `never`。

    自 dpkg 1.18.5 起支持。

- `DPKG_NLS`  
    如果设置，将用于决定是否激活本机语言支持，也称为国际化（i18n）支持。接受的值有：`0` 和 `1`（默认）。

    自 dpkg 1.22.7 起支持。

- `DPKG_DEBUG`  
    从八进制值设置调试掩码。当前接受的标志在 `--debug` 选项中描述。

    自 dpkg 1.21.10 起支持。

- `DPKG_FORCE`  
    设置强制标志。当此变量存在时，不会应用内置的强制默认值。如果变量存在但为空，则所有强制标志将被禁用。

    自 dpkg 1.19.5 起支持。

- `DPKG_ROOT`  
    如果设置且未指定 `--instdir` 或 `--root` 选项，则将用作文件系统根目录。

    自 dpkg 1.21.10 起支持。

- `DPKG_ADMINDIR`  
    如果设置且未指定 `--admindir` 或 `--root` 选项，则将用作 `dpkg` 管理目录。

    自 dpkg 1.20.0 起支持。

- `DPKG_FRONTEND_LOCKED`  
    由软件包管理器前端设置，以通知 dpkg 它不应获取前端锁。

    自 dpkg 1.19.1 起支持。

- `DPKG_PATH_PASSWD`  
    设置系统 `passwd` 文件的路径名。此路径相对于 `--root` 目录。默认值为 `/etc/passwd`。

    自 dpkg 1.22.16 起支持。

- `DPKG_PATH_GROUP`  
    设置系统 `group` 文件的路径名。此路径相对于 `--root` 目录。默认值为 `/etc/group`。

    自 dpkg 1.22.16 起支持。

### 内部环境

- `LESS`  
    如果尚未设置，`dpkg` 在生成分页器时将其定义为 “`-FRSXMQ`”。要更改默认行为，可以将此变量预设为其他值，包括空字符串，或者将 `PAGER` 或 `DPKG_PAGER` 变量设置为使用 «`-+`» 禁用特定选项，例如 `DPKG_PAGER="less -+F"`。

    自 dpkg 1.19.2 起支持。

- `DPKG_ROOT`  
    由 `dpkg` 在维护者脚本环境中定义，以指示要操作的安装。该值 intended 被前置到维护者脚本操作的任何路径。在正常操作期间，此变量为空。当将软件包安装到不同的 `instdir` 时，`dpkg` 通常使用 `“chroot(2)”` 调用维护者脚本并保持此变量为空；但如果指定了 `--force-script-chrootless`，则跳过 `“chroot(2)”` 调用，并将此变量设置为 `instdir`（它将非空）。

    自 dpkg 1.18.5 起支持。

- `DPKG_ADMINDIR`  
    由 `dpkg` 在维护者脚本环境中定义，以指示要使用的 `dpkg` 管理目录。此变量始终设置为当前 `--admindir` 值。

    自 dpkg 1.16.0 起支持。

- `DPKG_FORCE`  
    由 `dpkg` 在子进程环境中定义为所有当前启用的强制选项名称，以逗号分隔。

    自 dpkg 1.19.5 起支持。

- `DPKG_SHELL_REASON`  
    由 `dpkg` 在因配置文件提示而生成以检查情况的 shell 中定义。当前有效值：`conffile-prompt`。

    自 dpkg 1.15.6 起支持。

- `DPKG_CONFFILE_OLD`  
    由 `dpkg` 在因配置文件提示而生成以检查情况的 shell 中定义。包含旧配置文件的路径。

    自 dpkg 1.15.6 起支持。

- `DPKG_CONFFILE_NEW`  
    由 `dpkg` 在因配置文件提示而生成以检查情况的 shell 中定义。包含新配置文件的路径。

    自 dpkg 1.15.6 起支持。

- `DPKG_HOOK_ACTION`  
    由 `dpkg` 在执行钩子操作时生成的 shell 中定义。包含当前 `dpkg` 操作。

    自 dpkg 1.15.4 起支持。

- `DPKG_RUNNING_VERSION`  
    由 `dpkg` 在维护者脚本环境中定义为当前正在运行的 `dpkg` 实例的版本。

    自 dpkg 1.14.17 起支持。

- `DPKG_MAINTSCRIPT_PACKAGE`  
    由 `dpkg` 在维护者脚本环境中定义为正在处理的（非架构限定的）软件包名称。

    自 dpkg 1.14.17 起支持。

- `DPKG_MAINTSCRIPT_PACKAGE_REFCOUNT`  
    由 `dpkg` 在维护者脚本环境中定义为软件包引用计数，即状态大于 `not-installed` 的软件包实例数量。

    自 dpkg 1.17.2 起支持。

- `DPKG_MAINTSCRIPT_ARCH`  
    由 `dpkg` 在维护者脚本环境中定义为软件包构建所针对的架构。

    自 dpkg 1.15.4 起支持。

- `DPKG_MAINTSCRIPT_NAME`  
    由 `dpkg` 在维护者脚本环境中定义为正在运行的脚本名称，为 `preinst`、`postinst`、`prerm` 或 `postrm` 之一。

    自 dpkg 1.15.7 起支持。

- `DPKG_MAINTSCRIPT_DEBUG`  
    由 `dpkg` 在维护者脚本环境中定义为一个值（‘`0`’ 或 ‘`1`’），表示是否已为维护者脚本请求调试（使用 `--debug` 选项）。

    自 dpkg 1.18.4 起支持。

## 文件

- `/usr/local/etc/dpkg/dpkg.cfg.d/[0-9a-zA-Z_-]*`  
    配置片段文件。

    自 dpkg 1.15.4 起支持。

- `/usr/local/etc/dpkg/dpkg.cfg`  
    包含默认选项的配置文件。

- `/usr/local/var/log/dpkg.log`  
    默认日志文件（参见 `/usr/local/etc/dpkg/dpkg.cfg` 和选项 `--log`）。

下面列出的其他文件位于其默认目录中，有关如何更改这些文件位置的信息，请参见选项 `--admindir`。

- `/usr/local/var/lib/dpkg/available`  
    可用软件包列表。

- `/usr/local/var/lib/dpkg/status`  
    可用软件包的状态。此文件包含关于软件包是否标记为删除、是否已安装等信息。有关更多信息，请参见 “软件包信息” 一节。

    状态文件每天备份在 `/usr/local/var/backups` 中。如果由于文件系统问题导致文件丢失或损坏，这可能有用。

二进制软件包的格式和内容在 `“deb(5)”` 中描述。

### 文件系统文件名

在解包和配置期间，`dpkg` 使用各种文件名进行备份和回滚。以下是这些文件名在软件包安装期间如何使用的简化说明。

- `*.dpkg-new`  
    在解包期间，`dpkg` 将新的文件系统对象提取到 `pathname.dpkg-new`（已存在的目录或指向目录的符号链接除外，它们会被跳过）；完成此操作并在执行旧对象备份后，这些对象会被重命名为 `pathname`。

- `*.dpkg-tmp`  
    在解包期间，`dpkg` 在提取新对象后将旧文件系统对象备份到 `pathname.dpkg-tmp`。这些备份通过以下方式执行：对目录进行重命名（但仅当它们切换文件类型时）、对符号链接进行新的符号链接复制，或对任何其他文件系统对象进行硬链接；但配置文件除外，因为它们会在稍后阶段处理，所以不会备份。

    在需要回滚的情况下，这些备份用于恢复对象的先前内容。安装完成后，它们会被自动删除。

- `*.dpkg-old`  
    在配置期间，当安装新版本时，`dpkg` 可以将先前修改过的配置文件备份到 `pathname.dpkg-old`。

- `*.dpkg-dist`  
    在配置期间，当保留旧版本时，`dpkg` 可以将新的未修改配置文件备份到 `pathname.dpkg-dist`。

## 安全

任何需要对数据库或文件系统进行写访问的操作都被视为特权操作，可能允许 root 提权。这些操作绝不能委托给不受信任的用户，也不能在不受信任的软件包上执行，因为这可能允许对系统进行 root 访问。

某些操作（例如软件包验证）可能需要 root 权限才能访问文件系统上由于权限受限而原本无法访问的文件，但在其他情况下应正常工作，并在这些情况下产生适当的消息。

查询操作绝不应需要 root，通过某些 gain-root 命令将其执行委托给非特权用户可能会带来安全隐患（例如权限提升），例如当工具自动调用分页器时。

另请参见 `“dpkg-deb(1)”` 和 `“dpkg-split(1)”` 手册页的 **安全** 一节。

## 缺陷

`--no-act` 通常提供的信息比可能有所帮助的要少。

## 示例

要列出与编辑器 `vi(1)` 相关的已安装软件包（注意 `dpkg-query` 默认不再加载 `available` 文件，应改用 `dpkg-query --load-avail` 选项）：

```sh
dpkg -l '*vi*'
```

要查看两个软件包在 `/usr/local/var/lib/dpkg/available` 中的条目：

```sh
dpkg --print-avail vim neovim | less
```

要自己搜索软件包列表：

```sh
dpkg --print-avail | less
```

要删除已安装的 neovim 软件包：

```sh
dpkg -r neovim
```

要安装软件包，首先需要在归档或媒体光盘中找到它。当使用基于 pool 结构的归档时，知道归档区域和软件包名称就足以推断路径名：

```sh
dpkg -i /media/bdrom/pool/main/v/vim/vim_9.0.2018-1_amd64.deb
```

要制作软件包选择状态的本地副本：

```sh
dpkg --get-selections >myselections
```

你可以将此文件传输到另一台计算机，并在那里使用你选择的软件包管理器前端更新 `available` 文件后（有关更多详细信息，请参见 <https://wiki.debian.org/Teams/Dpkg/FAQ#set-selections>），例如：

```sh
apt-cache dumpavail | dpkg --merge-avail
```

你可以使用以下命令安装它：

```sh
dpkg --clear-selections
dpkg --set-selections <myselections
```

注意，这实际上不会安装或删除任何东西，而只是设置所请求软件包的选择状态。你需要其他应用程序来实际下载并安装所请求的软件包。例如，运行 `apt-get dselect-upgrade`。

通常，你会发现 `“dselect(1)”` 提供了更方便的方式来修改软件包选择状态。

## 附加功能

通过安装以下任何软件包可以获得附加功能：`apt`、`aptitude` 和 `debsig-verify`。

## 另见

`aptitude(8)`、`apt(8)`、`“dselect(1)”`、`“dpkg-deb(1)”`、`“dpkg-query(1)”`、`“deb(5)”`、`“deb-control(5)”`、`“dpkg.cfg(5)”` 和 `dpkg-reconfigure(8)`。

## 作者

请参见 `/usr/local/share/doc/dpkg/THANKS` 以获取为 `dpkg` 做出贡献的人员列表。

## 版本说明

本页是 `dpkg`（Debian 软件包管理器）项目的一部分。有关该项目的信息可在 <https://wiki.debian.org/Teams/Dpkg/> 找到。如果你对本手册页有错误报告，请参见 <http://bugs.debian.org/cgi-bin/pkgreport.cgi?src=dpkg>。本页于 2026-08-03 从项目的上游 Git 仓库 `git clone https://git.dpkg.org/git/dpkg/dpkg.git` 获取。（当时，仓库中找到的最新提交日期为 2026-08-01。）如果你发现本页 HTML 版本存在任何渲染问题，或认为有更好或更最新的页面来源，或对本版本说明中的信息有更正或改进（该说明**不是**原始手册页的一部分），请发送邮件至 man-pages@man7.org。

```text
1.23.7-216-gff7e9               2026-03-07                        dpkg(1)
```