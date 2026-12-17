https://www.man7.org/linux/man-pages/man8/lsblk.8.html

# `lsblk(8)` — Linux 手册页

## 名称

`lsblk` - 列出块设备

## 概要

```
lsblk [options] [device...]
```

## 描述

`lsblk` 列出所有可用或指定块设备的信息。`lsblk` 命令读取 `sysfs` 文件系统和 `udev db` 以收集信息。如果 `udev db` 不可用，或 `lsblk` 编译时未包含 udev 支持，则它会尝试从块设备读取 `LABEL`、`UUID` 和文件系统类型。在这种情况下需要 root 权限。

默认情况下，命令以树状格式打印所有块设备（RAM 磁盘除外）。同一设备如果与其他设备相关，可以在树中重复出现。对于更复杂的设置，建议使用 `--merge` 选项以收集设备组并描述复杂的 N:M 关系。

树状输出（或 JSON 输出中的 `children[]` 数组）仅在输出中包含 `NAME` 列或使用 `--tree` 命令行选项时启用。另请参阅 `--nodeps` 和 `--list` 以控制树形格式。

默认输出以及 `--fs` 和 `--topology` 等选项的默认输出可能会发生变化。因此，尽可能避免在脚本中使用默认输出。在需要稳定输出的环境中，始终使用 `--output columns-list` 和 `--list` 显式定义预期列。

使用 `lsblk --list-columns` 获取所有可用列的列表。

请注意，`lsblk` 可能在 `udev` 尚未拥有最近添加或修改设备的全部信息时执行。在这种情况下，建议在 `lsblk` 之前使用 `udevadm settle` 与 udev 同步。

块设备与文件系统之间的关系并不总是一对一。文件系统可能使用更多块设备，或者同一文件系统可能通过更多路径访问。这就是 `lsblk` 提供 `MOUNTPOINT` 和 `MOUNTPOINTS`（复数）列的原因。`MOUNTPOINT` 列仅显示一个挂载点（通常是文件系统的最后一个挂载实例），而 `MOUNTPOINTS` 列通过多行单元格显示与设备关联的所有挂载点。

## 选项

- `-A`, `--noempty`  
    不打印空设备。

- `-a`, `--all`  
    禁用所有内置过滤器，并列出所有空设备和 RAM 磁盘设备。

- `-b`, `--bytes`  
    以字节而非人类可读形式打印大小。

    默认情况下，大小以 1024 字节的幂为单位显示。这些单位的正式缩写（`KiB`、`MiB`、`GiB` 等）进一步缩短为仅首字母：`K`、`M`、`G` 等。

- `-H`, `--list-columns`  
    列出可与 `--output` 选项一起指定的列。可与 `--json` 或 `--raw` 一起使用，以机器可读格式获取列表。

- `-D`, `--discard`  
    打印每个设备的丢弃能力（`TRIM`、`UNMAP`）信息。

- `-d`, `--nodeps`  
    不打印持有设备或从属设备。例如，`lsblk --nodeps /dev/sda` 仅打印 `sda` 设备的信息。

- `-E`, `--dedup column`  
    使用 `column` 作为去重键对输出树进行去重。如果该键对设备不可用，或者设备是分区且父级整盘设备提供相同的键，则始终打印该设备。

    常见用例是对系统多路径设备进行输出去重，例如使用 `-E WWN`。

- `-e`, `--exclude list`  
    排除由逗号分隔的主设备号 `list` 指定的设备。请注意，如果未指定 `--all`，则默认排除 RAM 磁盘（`major=1`）。过滤器仅应用于顶层设备。对于设备层级不明显的 `--list` 输出格式，这可能会令人困惑。

- `-f`, `--fs`  
    输出文件系统信息。此选项等效于 `-o NAME,FSTYPE,FSVER,LABEL,UUID,FSAVAIL,FSUSE%,MOUNTPOINTS`。关于文件系统和 RAID 的权威信息由 `blkid(8)` 命令提供。

- `--hyperlink[=when]`  
    将路径打印为终端超链接。可选参数 `when` 可以是 `always`、`never` 或 `auto`。如果省略参数，则默认为 `auto`，这意味着仅当输出到终端时才使用超链接。

- `-I`, `--include list`  
    包含由逗号分隔的主设备号 `list` 指定的设备。过滤器仅应用于顶层设备。对于设备层级不明显的 `--list` 输出格式，这可能会令人困惑。

- `-i`, `--ascii`  
    使用 ASCII 字符进行树形格式排版。

- `-J`, `--json`  
    使用 JSON 输出格式。强烈建议使用 `--output`，并在必要时使用 `--tree`。请注意，仅当使用 `NAME` 列或 `--tree` 时才使用 `children[]`。

- `-l`, `--list`  
    以列表形式生成输出。输出不提供设备之间的关系信息；自版本 2.34 起，如果未指定 `--pairs` 或 `--raw`，则每个设备仅打印一次（可解析输出保持向后兼容方式）。

- `-M`, `--merge`  
    将子树的父级分组，以为 RAID 和多路径设备提供更可读的输出。需要树状输出。

- `-m`, `--perms`  
    输出设备所有者、组和模式信息。此选项等效于 `-o NAME,SIZE,OWNER,GROUP,MODE`。

- `-N`, `--nvme`  
    仅输出 NVMe 设备的信息。

- `-v`, `--virtio`  
    仅输出 virtio 设备的信息。

- `-n`, `--noheadings`  
    不打印标题行。

- `-o`, `--output list`  
    指定要打印的输出列。使用 `--list-columns` 获取所有受支持列的列表。这些列可能影响树状输出。默认对 `NAME` 列使用树形（另请参阅 `--tree`）。

    如果以 `+list` 格式指定 `list`（例如 `lsblk -o +UUID`），则默认列列表可以扩展。

- `-O`, `--output-all`  
    输出所有可用列。

- `-P`, `--pairs`  
    以 `key="value"` 对的形式生成输出。输出行仍按依赖关系排序。所有可能不安全的字符值均以十六进制转义（`\x<code>`）。另请参阅选项 `--shell`。

- `-p`, `--paths`  
    打印完整设备路径。

- `-Q`, `--filter expression`  
    仅打印满足 `expression` 指定条件的设备。过滤器在 `lsblk` 收集所有输出列数据之前进行评估。仅从系统检索表达式惰性求值所需的数据。与通常由 `grep(1)` 等工具进行的后过滤相比，这种方法可以提高性能。

    此功能为实验性。另请参阅 `scols-filter(5)`。

    例如，要排除 `sda` 和 `sdb` 但打印其他所有内容（`!~` 是负正则表达式匹配运算符）：

    ```sh
    lsblk --filter 'NAME !~ "sd[ab]"'
    ```

- `--highlight expression`  
    为匹配 `expression` 的行着色。

    此功能为实验性。另请参阅 `scols-filter(5)`。

- `--ct name[:parameter[:function]]`  
    定义自定义计数器。自定义计数器在标准输出之后打印。`name` 是计数器的自定义名称，可选 `parameter` 是用于计数器的列名，可选 `function` 指定聚合函数。支持的函数有：`count`、`min`、`max`、`sum`。默认函数是 `count`。如果未指定 `parameter`，则计数器统计行数。

    此功能为实验性。另请参阅 `--ct-filter`。

    例如，`--ct MyCounter:SIZE:sum` 报告 `SIZE` 值的总和。要报告 SATA 磁盘数量，可以使用：

    ```sh
    lsblk --ct-filter 'TYPE=="disk" && TRAN=="sata"' \
          --ct "Number of SATA devices"
    ```

- `--ct-filter expression`  
    为下一个计数器定义限制。

    此功能为实验性。另请参阅 `--ct` 和 `scols-filter(5)`。

    例如，按设备类型聚合大小：

    ```sh
    lsblk --ct-filter 'TYPE=="part"' --ct Partitions:SIZE:sum \
          --ct-filter 'TYPE=="disk"' --ct WholeDisks:SIZE:sum
    ```

- `-r`, `--raw`  
    以原始格式生成输出。输出行仍按依赖关系排序。所有可能不安全的字符在 `NAME`、`KNAME`、`LABEL`、`PARTLABEL` 和 `MOUNTPOINT` 列中以十六进制转义（`\x<code>`）。

- `-S`, `--scsi`  
    仅输出 SCSI 设备的信息。忽略所有分区、从属设备和持有设备。

- `-s`, `--inverse`  
    以逆序打印依赖关系。如果请求 `--list` 输出，则行仍按依赖关系排序。

- `-T`, `--tree[=column]`  
    强制使用树状输出格式。如果指定 `column`，则在指定列中打印树。默认是 `NAME` 列。

- `-t`, `--topology`  
    输出块设备拓扑信息。此选项等效于：

    `-o NAME,ALIGNMENT,MIN-IO,OPT-IO,PHY-SEC,LOG-SEC,ROTA,SCHED,RQ-SIZE,RA,WSAME`。

- `-w`, `--width number`  
    指定输出宽度为字符数。默认是终端列数；如果不在终端上执行，则默认输出宽度完全不受限制。此选项还强制 `lsblk` 假定不允许终端控制字符和不安全字符。预期用例例如当 `lsblk` 由 `watch(1)` 命令使用时。

- `-x`, `--sort column`  
    按 `column` 对输出行排序。此选项默认启用 `--list` 输出格式。可以使用 `--tree` 选项强制树状输出，此时树分支按 `column` 排序。

- `-y`, `--shell`  
    列名将被修改为仅包含 shell 变量标识符允许的字符，例如使用 `MIN_IO` 和 `FSUSE_PCT` 代替 `MIN-IO` 和 `FSUSE%`。例如，这可与 `--pairs` 一起使用。请注意，此功能在版本 2.37 中已对 `--pairs` 自动启用，但由于兼容性问题，现在需要通过 `--shell` 请求此行为。

- `-z`, `--zoned`  
    打印每个设备的区域相关信息。

- `--sysroot directory`  
    为不同于发出 `lsblk` 命令的实例的 Linux 实例收集数据。指定目录是要检查的 Linux 实例的系统根。目标目录中的真实设备节点可以替换为具有 udev 属性的文本文件。

- `--properties-by list`  
    此选项指定 `lsblk` 用于收集文件系统和分区表信息的方法。`list` 是以逗号分隔的方法名称列表。默认设置为 `"file,udev,blkid"`。支持的方法有：

    - `udev`  
        从 udev DB 读取数据。如果不成功，则继续下一种探测方法。

    - `blkid`  
        使用 libblkid 直接从设备读取数据。如果不成功，则继续下一种探测方法。

    - `file`  
        从文件读取数据。此方法仅在指定 `--sysroot` 选项时使用。如果使用此方法，则始终停止探测。

    - `none`  
        不进行探测。此方法始终停止探测。

- `--annotate[=when]`  
    为每个列标题名称添加注解。支持此功能的终端可以将此类注解显示为工具提示。可选参数 `when` 可以是 `always`、`never` 或 `auto`。如果省略参数，则默认为 `auto`，这意味着仅当输出到终端时才使用注解。

- `-h`, `--help`  
    显示帮助文本并退出。

- `-V`, `--version`  
    显示版本并退出。

## 退出状态

- `0`  
    成功

- `1`  
    失败

- `32`  
    未找到任何指定设备

- `64`  
    找到部分指定设备，部分未找到

## 颜色

输出着色由 `terminal-colors.d(5)` 功能实现。可以通过空文件禁用隐式着色：

`/etc/terminal-colors.d/lsblk.disable`

用于 `lsblk` 命令，或通过以下文件对所有工具禁用：

`/etc/terminal-colors.d/disable`

自版本 2.41 起，还支持 `$NO_COLOR` 环境变量以禁用输出着色，除非命令行选项显式启用。

用户特定的 `$XDG_CONFIG_HOME/terminal-colors.d` 或 `$HOME/.config/terminal-colors.d` 会覆盖全局设置。

请注意，输出着色可能默认启用，在这种情况下 `terminal-colors.d` 目录不必存在。

## 环境

- `LIBBLKID_DEBUG=all`  
    启用 libblkid 调试输出。

- `LIBMOUNT_DEBUG=all`  
    启用 libmount 调试输出。

- `LIBSMARTCOLS_DEBUG=all`  
    启用 libsmartcols 调试输出。

- `LIBSMARTCOLS_DEBUG_PADDING=on`  
    使用可见的填充字符。

- `LIBSMARTCOLS_JSON=pretty|compact|lines`  
    在使用 `--json` 时控制 JSON 输出格式。支持的值为：`pretty` 表示美化打印的 JSON，`compact` 表示具有最少空白的 JSON 输出，`lines` 表示 JSON Lines 格式（每行一个 JSON 对象）。如果未设置或设置为任何其他值，则使用美化打印的 JSON。

- `LSBLK_COLUMNS=`  
    指定要打印的输出列的逗号分隔列表。可以使用 `--list-columns` 列出的所有列。

- `LSBLK_DEBUG=all`  
    启用 lsblk 调试输出。

- `ULPATH_DEBUG=all`  
    启用路径调试输出。

## 备注

对于分区，某些信息（例如队列属性）继承自父设备。

`lsblk` 命令需要能够通过主:次设备号查找每个块设备，这是通过使用 `/sys/dev/block` 完成的。此 sysfs 块目录出现在内核 2.6.27（2008 年 10 月）中。如果使用足够新的内核时出现问题，请检查内核构建时是否启用了 `CONFIG_SYSFS`。

## 作者

`Milan Broz <gmazyland@gmail.com>`，`Karel Zak <kzak@redhat.com>`

## 另请参阅

`blkid(8)`、`findmnt(8)`、`ls(1)`、`scols-filter(5)`

## 报告缺陷

如需报告缺陷，请使用问题跟踪器 <https://github.com/util-linux/util-linux/issues>。

## 可用性

`lsblk` 命令是 util-linux 包的一部分，可从 Linux Kernel Archive <https://www.kernel.org/pub/linux/utils/util-linux/> 下载。本页属于 `util-linux`（Linux 实用程序的随机集合）项目。有关项目的信息，请访问 <https://www.kernel.org/pub/linux/utils/util-linux/>。如果对本手册页有缺陷报告，请发送至 `util-linux@vger.kernel.org`。本页获取自项目的上游 Git 仓库 <git://git.kernel.org/pub/scm/utils/util-linux/util-linux.git>，日期为 2026-12-13。（当时在仓库中找到的最近提交日期为 2026-12-08。）如果您发现本页 HTML 版本存在任何渲染问题，或认为存在更好或更新的页面来源，或对 `COLOPHON`（不属于原始手册页）中的信息有更正或改进，请发送邮件至 `man-pages@man7.org`。

```
util-linux 2.43.devel-1493-b... 2026-05-24                       LSBLK(8)
```