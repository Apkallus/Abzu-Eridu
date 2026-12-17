https://manpages.debian.org/unstable/software-properties-common/add-apt-repository.1.en.html

# add-apt-repository

## 名称

`add-apt-repository` - 将仓库添加到 `/etc/apt/sources.list` 或 `/etc/apt/sources.list.d`，或移除现有仓库

## 概要

```sh
add-apt-repository [OPTIONS] [LINE]
```

## 描述

`add-apt-repository` 是一个脚本，它将外部 APT 仓库添加到 `/etc/apt/sources.list` 或 `/etc/apt/sources.list.d/` 中的文件，或移除已存在的仓库。

## 选项

请注意，`--list`、`--ppa`、`--cloud`、`--uri`、`--sourceslist` 和 `LINE` 参数互斥；只能指定其中一个（或不指定）。

- `-h, --help`  
    显示帮助消息并退出。

- `-d, --debug`  
    将调试信息打印到命令行。

- `-r, --remove`  
    移除指定仓库。

    此操作首先禁用（注释掉）匹配的行，然后，如果 `sources.list.d/` 下任何被修改的文件仅包含空行和注释行，则将其移除。

    请注意，当与 `--enable-source` 和/或 `--component` 参数一起使用时，此操作的行为有所不同。如果未使用这两个参数中的任何一个，则此操作会移除指定仓库，包括任何 `deb-src` 行和所有组件。如果使用 `--enable-source`，则仅禁用 `deb-src` 行。如果使用 `--component`，则仅移除指定组件，并且仅当没有组件剩余时才移除仓库。

    如果同时将 `--enable-source` 和 `--component` 与 `--remove` 一起使用，则这些操作分别执行：从 `deb` 和 `deb-src` 行中移除指定组件，并禁用 `deb-src` 行。

- `-y, --yes`  
    对所有询问假定回答“是”。

- `-n, --no-update`  
    添加仓库后，不更新软件包缓存。

- `-l, --login`  
    登录 Launchpad（仅私有 PPA 需要）。

- `-s, --enable-source`  
    允许从仓库下载源码包。

    此操作会为该仓库添加并启用 `deb-src` 行。

    如果此参数不带任何仓库使用，它将启用所有当前已存在但已禁用的源码仓库（`deb-src`）条目，这些条目具有对应的已启用二进制仓库（`deb`）条目。

    如果此参数不带任何仓库使用两次，它还将为所有现有二进制仓库（`deb`）条目添加缺失的源码仓库条目。

- `-c, --component`  
    指定仓库应使用哪些组件。

    如果未指定，默认为 `main`。可多次使用以指定多个组件。

    如果此参数不带任何仓库使用，它将把组件添加到所有当前现有（已启用）仓库，但仅当这些仓库列在主 `sources.list` 文件中时。

- `-p, --pocket`  
    要使用的 pocket。

    默认为无，等同于 `release` pocket。

    如果此参数不带任何仓库使用，它将把 pocket 添加到所有当前现有仓库，但仅当这些仓库列在主 `sources.list` 文件中。它将使用当前为 `release` pocket 配置的组件；如果当前未配置，则使用 `main` 和 `restricted` 组件。

- `--dry-run`  
    显示将执行的操作，但不做任何更改。

- `-L, --list`  
    列出当前配置的仓库。

    此操作仅列出已启用的仓库；不会显示已禁用的仓库行。

    默认情况下，仅显示二进制（`deb`）仓库。如果还使用了 `--enable-source`，则还会显示源码（`deb-src`）仓库。

- `-P, --ppa`  
    添加 Ubuntu Launchpad 个人软件包档案（PPA）。

    必须采用 `ppa:USER/PPA`、`USER/PPA` 或 `USER` 格式。

    `USER` 参数应为拥有该 PPA 的 Launchpad 团队或个人。`PPA` 参数应为 PPA 名称；如果未提供，默认为 `ppa`。

    PPA 的 GPG 公钥也将被下载并添加到 apt 的密钥环。

    要添加私有 PPA，还必须使用 `--login` 参数，当然您还必须已订阅该私有 PPA。

- `-C, --cloud`  
    添加 Ubuntu Cloud Archive。

    必须采用 `cloud-archive:CANAME`、`uca:CANAME` 或 `CANAME` 格式。

    `CANAME` 参数应为 Cloud Archive 名称。`CANAME` 参数可选地带 pocket 后缀，即 `-updates` 或 `-proposed`。如果未指定，pocket 默认为 `-updates`。

- `-U, --uri`  
    添加一个以单个 URI 指定的档案库。

    如果检测到提供的 URI 是 PPA，则将像使用 `--ppa` 参数一样操作。

- `-S, --sourceslist`  
    添加一个以单行 `sources.list` 格式的完整源条目行指定的档案库。

    这必须遵循 `sources.list` 手册页中描述的 `ONE-LINE-STYLE` 格式。

    如果检测到提供的 URI 是 PPA，则将像使用 `--ppa` 参数一样操作。

## `LINE`

`LINE` 是用于指定要添加/移除的仓库的已弃用方法，仅为向后兼容而提供。它可以以任何受支持的格式指定：`sources.list` 行、纯 URI、PPA 快捷方式或 cloud-archive 快捷方式。也可以指定为一个或多个有效组件。脚本将尝试检测所提供的格式。

不建议这样做，因为自动检测预期使用哪种行格式可能存在歧义，但较旧的脚本可能仍使用这种方法指定仓库。

`LINE` 的一个特殊情况是提供值 `-`，此时将从标准输入读取 `LINE`。

## 示例

```sh
add-apt-repository -P ppa:user/repository
add-apt-repository -P user/repository
add-apt-repository -C cloud-archive:queens
add-apt-repository -C uca:queens
add-apt-repository -C queens
add-apt-repository -S 'deb http://myserver/path/to/repo stable main'
add-apt-repository -S deb http://myserver/path/to/repo stable main
add-apt-repository -U http://myserver/path/to/repo -c main
add-apt-repository -U https://packages.medibuntu.org -c free -c non-free
add-apt-repository -U http://extras.ubuntu.com/ubuntu
add-apt-repository -s
add-apt-repository -L
add-apt-repository -s -r
add-apt-repository -c universe
add-apt-repository -r -c multiverse
```

## 已弃用示例

```sh
add-apt-repository deb http://myserver/path/to/repo stable main
add-apt-repository http://myserver/path/to/repo main
add-apt-repository https://packages.medibuntu.org free non-free
add-apt-repository http://extras.ubuntu.com/ubuntu
add-apt-repository multiverse
```

## 另请参阅

`sources.list(5)`、`apt-get(8)`

## 版权

此手册页由 Chow Loong Jin <hyperair@gmail.com> 为 Debian 系统编写（但可被其他人使用）。允许在自由软件基金会发布的 GNU 通用公共许可证（GNU General Public License）第 2 版或任何更高版本的条款下复制、分发和/或修改本文档。

在 Debian 系统上，GNU 通用公共许可证的完整文本可在 `/usr/share/common-licenses` 中找到。

源文件：`add-apt-repository.1.en.gz`（来自 [software-properties-common 0.111-1](http://snapshot.debian.org/package/software-properties/0.111-1/)）

源最后更新：2025-04-14T20:26:10Z

转换为 HTML：2026-10-13T21:08:38Z