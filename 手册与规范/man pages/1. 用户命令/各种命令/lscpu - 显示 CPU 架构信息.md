https://man7.org/linux/man-pages/man1/lscpu.1.html

# `lscpu(1)` — Linux 手册页

## 名称

`lscpu` - 显示 CPU 架构信息

## 概要

```sh
lscpu [options]
```

## 描述

`lscpu` 从 `sysfs`、`/proc/cpuinfo` 以及任何适用的架构特定库（例如 Powerpc 上的 `librtas`）收集 CPU 架构信息。命令输出可以针对解析进行优化，也可以针对人类易读性进行优化。这些信息包括例如 CPU、线程、核心、插槽以及非统一内存访问（NUMA）节点的数量。还有关于 CPU 缓存和缓存共享、家族、型号、bogoMIPS、字节序、步进和微码版本的信息。

终端上的默认输出格式可能会更改，并且可能经过优化以获得更好的可读性。非终端（例如管道）的输出从不受此优化影响，并且始终为 `"Field: data\n"` 格式。例如，使用 `lscpu | less` 查看未经优化的默认输出。

在虚拟化环境中，显示的 CPU 架构信息反映的是客户机操作系统的配置，这通常不同于物理（主机）系统。在支持检索物理拓扑信息的架构上，`lscpu` 还会显示主机系统中物理插槽、芯片、核心的数量。

生成输出表的选项接受一个可选的 `list` 参数。该 `list` 是以逗号分隔的一系列列标签，用于将表限制为仅包含指定的列，并按指定顺序排列。使用 `--help` 查看有效列标签的列表。标签不区分大小写。并非所有架构都支持所有列。如果指定了不支持的列，`lscpu` 会打印该列，但不为其提供任何数据。

缓存大小报告为所有 CPU 的汇总。v2.34 之前的版本报告每核心大小，但由于复杂的 CPU 拓扑以及 CPU 之间共享缓存的方式，这种输出令人困惑。有关缓存的更多详细信息，请参见 `--cache`。自 v2.37 起，`lscpu` 遵循 Linux 内核提供的缓存 ID，并且它并不总是从零开始。

## 选项

- `-a`, `--all`  
    在输出中包含在线和离线 CPU 的行（`-e` 的默认值）。此选项只能与 `-e` 或 `-p` 选项一起指定。

- `-B`, `--bytes`  
    以字节而非人类可读形式打印大小。

    默认情况下，大小以 1024 字节的幂为单位显示。这些单位的正式缩写（`KiB`、`MiB`、`GiB`、...）进一步缩短为仅首字母：`K`、`M`、`G`、...。

- `-b`, `--online`  
    将输出限制为在线 CPU（`-p` 的默认值）。此选项只能与 `-e` 或 `-p` 选项一起指定。

- `-C`, `--caches[=list]`  
    显示 CPU 缓存的详细信息。有关可用信息，请参见 `--list-columns` 输出。

    如果省略 `list` 参数，则命令输出中包含所有有数据可用的列。

    指定 `list` 参数时，选项字符串加等号（`=`）加 `list` 不得包含任何空白。示例：`-C=NAME,ONE-SIZE` 或 `--caches=NAME,ONE-SIZE`。

    如果以 `+list` 格式指定 list，可以扩展默认列列表（例如 `lscpu -C=+ALLOC-POLICY`）。

- `-c`, `--offline`  
    将输出限制为离线 CPU。此选项只能与 `-e` 或 `-p` 选项一起指定。

- `-e`, `--extended[=list]`  
    以人类可读格式显示 CPU 信息。

    如果省略 `list` 参数，则命令输出中包含默认列。默认输出可能会更改。

    指定 `list` 参数时，选项字符串加等号（`=`）加 `list` 不得包含任何空白。示例：`-e=cpu,node` 或 `--extended=cpu,node`。

    如果以 `+list` 格式指定 list，可以扩展默认列列表（例如 `lscpu -e=+MHZ`）。

- `-H`, `--list-columns`  
    列出可通过 `--extended`、`--parse` 和 `--caches` 选项指定的列。可与 `--json` 或 `--raw` 一起使用，以机器可读格式获取列表。

- `--hierarchic[=when]`  
    在摘要输出中使用子节。为向后兼容，默认仅在终端输出时使用子节，在非终端上使用扁平输出。可选参数 `when` 可以是 `never`、`always` 或 `auto`。如果省略 `when` 参数，则默认为 `always`。

- `-J`, `--json`  
    对默认摘要或扩展输出使用 JSON 输出格式（参见 `--extended`）。为向后兼容，对于非终端（例如管道），JSON 输出遵循默认摘要行为，其中缺少子节。另请参见 `--hierarchic`。

- `--output-all`  
    输出所有可用列。此选项必须与 `--extended`、`--parse` 或 `--caches` 之一组合使用。

- `-p`, `--parse[=list]`  
    优化命令输出以便于解析。

    如果省略 `list` 参数，命令输出与早期版本的 `lscpu` 兼容。在此兼容格式中，使用两个逗号分隔 CPU 缓存列。如果未识别任何 CPU 缓存，则省略缓存列。如果使用 `list` 参数，缓存列用冒号（`:`）分隔。

    指定 `list` 参数时，选项字符串加等号（`=`）加 `list` 不得包含任何空白。示例：`-p=cpu,online,mhz` 或 `--parse=cpu,online,mhz`。

    如果以 `+list` 格式指定 list，可以扩展默认列列表（例如 `lscpu -p=+MHZ`）。

- `-r`, `--raw`  
    以原始格式生成输出。此选项仅适用于 `--extended`、`--parse` 和 `--caches` 输出。

- `-s`, `--sysroot` `directory`  
    收集不同于发出 `lscpu` 命令的实例的 Linux 实例的 CPU 数据。指定的 `directory` 是要检查的 Linux 实例的系统根。

- `-x`, `--hex`  
    对 CPU 集使用十六进制掩码（例如 `ff`）。默认以列表格式打印集合（例如 `0,1`）。注意在版本 2.30 之前，掩码以 `0x` 前缀打印。

- `-y`, `--physical`  
    为所有具有拓扑元素（核心、插槽等）的列显示物理 ID。与由 `lscpu` 分配的逻辑 ID 不同，物理 ID 是由内核提供的平台特定值。物理 ID 不一定唯一，也可能不按顺序排列。如果内核无法检索某个元素的物理 ID，`lscpu` 会打印短横线（`-`）字符。

    CPU 逻辑编号不受此选项影响。

- `--arm-id[=list]`  
    打印已知 ARM 核心实现者及其人类可读名称的列表。

    如果给出参数，则打印给定实现者的各个核心 ID 及其名称的列表。

- `--arm-model` `id`  
    打印此特定核心型号的名称。这需要同时传递 `--arm-id=id` 以指示实现者 ID。

- `--annotate[=when]`  
    给每个列标题名称添加注释。此类注释可由支持此功能的终端显示为工具提示。可选参数 `when` 可以是 `always`、`never` 或 `auto`。如果省略该参数，则默认为 `auto`，这意味着仅当输出到终端时才使用注释。

- `-h`, `--help`  
    显示帮助文本并退出。

- `-V`, `--version`  
    显示版本并退出。

## 环境变量

- `LSCPU_CACHES_COLUMNS=`  
    指定要打印的输出列的逗号分隔列表。可以使用 `-C` 选项的所有列。

- `LSCPU_COLUMNS=`  
    指定要打印的输出列的逗号分隔列表。可以使用 `--list-columns` 为 `-e` 和 `-p` 选项列出的所有列。

- `LSCPU_DEBUG=all`  
    启用 lscpu 调试输出。

- `LIBSMARTCOLS_DEBUG=all`  
    启用 libsmartcols 调试输出。

- `LIBSMARTCOLS_DEBUG_PADDING=on`  
    使用可见的填充字符。

- `LIBSMARTCOLS_JSON=compact|lines`  
    在使用 `--json` 时控制 JSON 输出格式。支持的值为 `compact`（以最少空白输出 JSON）和 `lines`（JSON Lines 格式，每行一个 JSON 对象）。如果未设置或设置为任何其他值，则使用美化打印的 JSON。

- `ULPATH_DEBUG=all`  
    启用路径调试输出。

## 列

可使用 `--list-columns` 选项查看有效列标签列表。

## 备注

默认输出可能会更改。因此，应尽可能避免在脚本中使用默认输出。

## 缺陷

CPU 型号的基本概览基于启发式方法，考虑了 CPU 型号名称和实现者 ID 等差异。在某些（不寻常的）情况下，CPU 可能在标志或 BogoMIPS 上有所不同，但这些差异在 lscpu 概览中被忽略。

有时在 Xen Dom0 中内核报告错误数据。

在虚拟硬件上，每插槽核心数等可能错误。

## 作者

Cai Qian `<qcai@redhat.com>`、Karel Zak `<kzak@redhat.com>`、Heiko Carstens `<heiko.carstens@de.ibm.com>`、Christian Goeschel Ndjomouo `<cgoesc2@wgu.edu>`

## 另见

`chcpu(8)`

## 报告缺陷

有关缺陷报告，请使用问题跟踪器 <https://github.com/util-linux/util-linux/issues>。

## 可用性

`lscpu` 命令是 util-linux 包的一部分，可从 Linux 内核归档 <https://www.kernel.org/pub/linux/utils/util-linux/> 下载。本页是 *util-linux*（一个 Linux 实用工具的杂项集合）项目的一部分。有关该项目的信息，可在 <https://www.kernel.org/pub/linux/utils/util-linux/> 找到。如果您对本手册页有缺陷报告，请发送至 util-linux@vger.kernel.org。本页于 2026-08-04 从项目的上游 Git 仓库 <git://git.kernel.org/pub/scm/utils/util-linux/util-linux.git> 获取。（当时，仓库中找到的最近提交日期为 2026-08-03。）如果您发现本页 HTML 版本存在任何渲染问题，或认为有更好或更新的页面来源，或对 COLOPHON 中的信息（该信息*不*属于原始手册页的一部分）有更正或改进，请发送邮件至 man-pages@man7.org。

## 版本信息

util-linux 2.43.devel-739-eee2e 2026-05-24 LSCPU(1)