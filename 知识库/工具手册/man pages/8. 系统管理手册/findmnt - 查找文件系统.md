https://man7.org/linux/man-pages/man8/findmnt.8.html

# `findmnt` - 查找文件系统

## 概要

```sh
findmnt [options]

findmnt [options] device|mountpoint

findmnt [options] [--source] device [--target path|--mountpoint mountpoint]
```

## 描述

`findmnt` 将列出所有已挂载文件系统，或搜索文件系统。`findmnt` 命令能够在 `/etc/fstab`、`/etc/mtab` 或 `/proc/self/mountinfo` 中搜索。如果未给出 `device` 或 `mountpoint`，则显示所有文件系统。

设备可以通过设备名、主:次编号、文件系统标签或 UUID、分区标签或 UUID 指定。请注意，`findmnt` 遵循 “mount(8)” 的行为：如果未指定 `--target`、`--mountpoint` 或 `--source` 选项，设备名可能被解释为挂载点（反之亦然）。

命令行选项 `--target` 接受任意文件或目录，然后 `findmnt` 显示该给定路径对应的文件系统。

该命令默认以树状格式打印所有已挂载文件系统。默认输出可能会发生变化。因此，只要有可能，就应避免在脚本中使用默认输出。在需要稳定输出的环境中，始终通过 `--output columns-list` 显式定义期望的列。

块设备与文件系统之间的关系并不总是一对一。文件系统可能使用多个块设备。这就是 `findmnt` 提供 `SOURCE` 和 `SOURCES`（复数）列的原因。`SOURCES` 列显示所有可能找到相同文件系统 `UUID` 的设备（当使用 `--fstab` 和 `--evaluate` 执行时，则显示在 `fstab` 中指定的另一个标签）。

## 选项

- `-A, --all`  
    禁用所有内置过滤器并打印所有文件系统。

- `-a, --ascii`  
    使用 ASCII 字符进行树状格式化。

- `-b, --bytes`  
    以字节而不是人类可读形式打印大小。
    
    默认情况下，大小以 1024 的幂为单位显示。这些单位的形式缩写（KiB、MiB、GiB、...）进一步缩短为仅首字母：K、M、G、...。

- `-C, --nocanonicalize`  
    完全不对路径进行规范化。此选项影响路径比较以及标签（`LABEL`、`UUID` 等）的求值。

- `-c, --canonicalize`  
    对所有打印的路径进行规范化。

- `-D, --df`  
    模仿 “df(1)” 的输出。此选项等价于 `-o SOURCE,FSTYPE,SIZE,USED,AVAIL,USE%,TARGET`，但排除所有伪文件系统。使用 `--all` 可打印所有文件系统。另请参见 `-I, --dfi` 选项。

- `-d, --direction word`  
    搜索方向，为 `forward` 或 `backward`。

- `-e, --evaluate`  
    将 `SOURCE` 列中的所有标签（`LABEL`、`UUID`、`PARTUUID` 或 `PARTLABEL`）转换为对应的设备名。这是一种不常见的情况，但同一标签可能重复（用于更多设备）。为此，提供了 `SOURCES`（复数）列。此列通过多行单元格显示 `libblkid` 检测到该标签的所有设备。此选项仅对 `fstab` 有意义。

- `-F, --tab-file path`  
    在替代文件中搜索。如果与 `--fstab`、`--mtab` 或 `--kernel` 一起使用，则覆盖默认路径。如果指定多次，则禁用树状输出（参见 `--list` 选项）。

- `-f, --first-only`  
    仅打印第一个匹配的文件系统。

- `-H, --list-columns`  
    列出可通过 `--output` 选项指定的列。可与 `--json` 或 `--raw` 一起使用，以机器可读格式获取列表。

- `--hyperlink[=when]`  
    将路径打印为终端超链接。可选参数 `when` 可以是 `always`、`never` 或 `auto`。如果省略参数，则默认为 `auto`，这意味着仅当输出到终端时才使用超链接。

- `-I, --dfi`  
    模仿 “df(1)” 及其 `-i` 选项的输出。此选项等价于 `-o SOURCE,FSTYPE,INO.TOTAL,INO.USED,INO.AVAIL,INO.USE%,TARGET`，但排除所有伪文件系统。使用 `--all` 可打印所有文件系统。

- `-i, --invert`  
    反转匹配的含义。

- `--id number`  
    使用挂载节点 ID 选择文件系统。

- `--uniq-id number`  
    使用挂载节点 64 位 ID 选择文件系统，需与 `--kernel=listmount` 选项一起使用。

- `-J, --json`  
    使用 JSON 输出格式。

- `-k, --kernel[=method]`  
    从内核读取文件系统信息。这是默认输出。格式为树状，仅包含由内核管理的挂载选项（另请参见 `--mtab`）。
    
    可选参数 `method` 仅支持长选项形式（`--kernel`）。短选项形式（`-k`）为向后兼容默认使用 `mountinfo` 方法。支持的方法可以是：
    
    - `mountinfo` - 这是默认方法，从 `/proc/self/mountinfo` 文件读取数据。
    - `listmount` - 这是实验性方法，使用 “listmount(2)” 和 “statmount(2)” 系统调用生成挂载表。输出可能不包含挂载节点的所有细节（例如，目前缺少 `SOURCE`）。

- `-l, --list`  
    使用列表输出格式。如果输出受 `-t`、`-O`、`-S` 或 `-T` 选项限制，且未使用 `--submounts` 选项，或指定了多于一个源文件（`-F` 选项），则自动启用此输出格式。

- `-M, --mountpoint path`  
    显式定义挂载点文件或目录。另请参见 `--target`。

- `-m, --mtab`  
    在 `/etc/mtab` 中搜索。默认输出为列表格式（参见 `--tree`）。输出可能包含用户空间挂载选项。

- `-N, --task tid`  
    使用替代命名空间 `/proc/<tid>/mountinfo`，而不是默认的 `/proc/self/mountinfo`。如果该选项指定多次，则禁用树状输出（参见 `--list` 选项）。另请参见 “unshare(1)” 命令。

- `-n, --noheadings`  
    不打印标题行。

- `-O, --options list`  
    限制打印的文件系统集合。可以在逗号分隔列表中指定多个选项。`-t` 和 `-O` 选项的效果是累积的。它与 `-t` 的不同之处在于每个选项都精确匹配；开头的 `no` 不具有全局含义。`no` 可用于列表中的各个项。可以通过 `+` 前缀禁用 `no` 前缀解释。

- `-o, --output list`  
    定义输出列。参见 `--help` 输出以获取当前支持的列列表。如果未指定 `--list` 或 `--raw` 选项，`TARGET` 列包含树状格式。
    
    如果以 `+list` 格式指定 `list`，则可以扩展默认列列表（例如 `findmnt -o +PROPAGATION`）。

- `--output-all`  
    输出几乎所有可用列。需要 `--poll` 的列不包括在内。

- `-P, --pairs`  
    以 `key="value"` 对的形式生成输出。所有可能不安全的值的字符都会进行十六进制转义（`\x<code>`）。另请参见 `--shell` 选项。
    
    请注意，`SOURCES` 列使用多行单元格。在这些情况下，该列在输出中使用类似数组的格式，例如 `name=("aaa" "bbb" "ccc")`。

- `-p, --poll[=list]`  
    监控 `/proc/self/mountinfo` 文件中的变化。支持的动作有：mount、umount、remount 和 move。可以在逗号分隔列表中指定多个动作。默认监控所有动作。
    
    `--poll` 阻塞的时间可以通过 `--timeout` 或 `--first-only` 选项限制。
    
    标准列始终使用来自 mountinfo 文件的新版信息，但 umount 动作除外，它基于 `findmnt` 缓存的原始信息。轮询模式允许使用额外列：
    
    - `ACTION`  
        mount、umount、move 或 remount 动作名称；此列默认启用
    - `OLD-TARGET`  
        可用于 umount 和 move 动作
    - `OLD-OPTIONS`  
        可用于 umount 和 remount 动作

- `--pseudo`  
    仅打印伪文件系统。

- `-Q, --filter expr`  
    仅打印满足 `expr` 指定条件的文件系统。
    
    此功能为实验性。另请参见 “scols-filter(5)”。例如，包含可用空间超过 50% 的 xfs：
    
    ```sh
    findmnt -Q 'INO.USED < INO.AVAIL && FSTYPE == "xfs"'
    ```

- `-R, --submounts`  
    递归打印所选文件系统的所有子挂载。由 `-t`、`-O`、`-S`、`-T` 和 `--direction` 选项定义的限制不会应用于子挂载。所有子挂载始终按树状顺序打印。该选项默认启用树状输出格式。此选项对 `--mtab` 或 `--fstab` 无效。

- `-r, --raw`  
    使用原始输出格式。所有可能不安全的字符都会进行十六进制转义（`\x<code>`）。
    
    请注意，`SOURCES` 列使用多行单元格。在这些情况下，该列可能在同一行产生更多字符串。

- `--real`  
    仅打印真实文件系统。

- `-S, --source spec`  
    显式定义挂载源。支持的规格有 `device`、`maj:min`、`LABEL=label`、`UUID=uuid`、`PARTLABEL=label` 和 `PARTUUID=uuid`。

- `-s, --fstab`  
    在 `/etc/fstab` 中搜索。输出为列表格式（参见 `--list`）。

- `--shadowed`  
    仅打印被另一个文件系统覆盖挂载的文件系统。

- `-T, --target path`  
    定义挂载目标。如果 `path` 不是挂载点文件或目录，则 `findmnt` 按相反顺序检查 `path` 元素以获取挂载点（此功能仅在搜索内核文件时支持，`--fstab` 不支持）。当不希望检查 `path` 元素且 `path` 是严格指定的挂载点时，建议使用 `--mountpoint` 选项。
    
    `path` 始终只位于一个文件系统上，因此 `--target` 始终最多返回一个文件系统条目。同一挂载点的覆盖挂载条目会被跳过。

- `-t, --types list`  
    限制打印的文件系统集合。可以在逗号分隔列表中指定多个类型。文件系统类型列表可以以 `no` 为前缀，以指定不应采取任何操作的文件系统类型。更多细节参见 “mount(8)”。

- `--tree`  
    如果可能，启用树状输出。对于缺少子父关系的表（例如 `fstab`），该选项会被静默忽略。

- `-U, --uniq`  
    忽略具有重复挂载目标的文件系统，从而有效跳过覆盖挂载的挂载点。

- `-u, --notruncate`  
    不截断列中的文本。默认不截断 `TARGET`、`SOURCE`、`UUID`、`LABEL`、`PARTUUID`、`PARTLABEL` 列。此选项还会禁用所有其他列中的文本截断。

- `-v, --nofsroot`  
    对于绑定挂载或 btrfs 子卷，不在 `SOURCE` 列中打印 `[/dir]`。

- `--verbose`  
    强制 `findmnt` 打印更多信息（目前仅用于 `--verify`）。

- `--vfs-all`  
    与 `VFS-OPTIONS` 列一起使用时，打印所有 VFS（与文件系统无关）标志。此选项设计用于审计目的，也会列出通常不列出的默认 VFS 内核挂载选项。

- `-w, --timeout milliseconds`  
    指定 `--poll` 阻塞的时间上限，单位为毫秒。

- `-x, --verify`  
    检查挂载表内容。默认为验证 `/etc/fstab` 的可解析性和可用性。也可以与 `--tab-file` 一起使用。可以指定源（设备）或目标（挂载点）以过滤挂载表。`--verbose` 选项强制 `findmnt` 打印更多细节。

- `-y, --shell`  
    列名将被修改为仅包含 shell 变量标识符允许的字符。例如，这可与 `--pairs` 一起使用。请注意，此功能在 2.37 版中已对 `--pairs` 自动启用，但由于兼容性问题，现在需要通过 `--shell` 请求此行为。

- `-h, --help`  
    显示帮助文本并退出。

- `-V, --version`  
    显示版本并退出。

## 退出状态

如果有内容要显示，则退出值为 `0`；任何错误时为 `1`（例如，根据用户的过滤条件未找到文件系统，或设备路径或挂载点不存在）。

## 环境

- `LIBMOUNT_DEBUG=all`  
    启用 libmount 调试输出。

- `LIBMOUNT_FSTAB=<path>`  
    覆盖 `fstab` 文件的默认位置。

- `LIBMOUNT_MTAB=<path>`  
    覆盖 `mtab` 文件的默认位置。

- `LIBSMARTCOLS_DEBUG=all`  
    启用 libsmartcols 调试输出。

- `LIBSMARTCOLS_DEBUG_PADDING=on`  
    使用可见的填充字符。

- `LIBSMARTCOLS_JSON=compact|lines`  
    控制使用 `--json` 时的 JSON 输出格式。支持的值为 `compact`（最小空白 JSON 输出）和 `lines`（JSON Lines 格式，每行一个 JSON 对象）。如果未设置或设置为任何其他值，则使用美化打印的 JSON。

## 示例

- `findmnt --fstab -t nfs`  
    打印 `/etc/fstab` 中定义的所有 NFS 文件系统。

- `findmnt --fstab /mnt/foo`  
    打印所有挂载点目录为 `/mnt/foo` 的 `/etc/fstab` 文件系统。它还会打印 `/mnt/foo` 作为源的绑定挂载。

- `findmnt --fstab --target /mnt/foo`  
    打印所有挂载点目录为 `/mnt/foo` 的 `/etc/fstab` 文件系统。

- `findmnt --fstab --evaluate`  
    打印所有 `/etc/fstab` 文件系统，并将 `LABEL=` 和 `UUID=` 标签转换为真实设备名。

- `findmnt -n --raw --evaluate --output=target LABEL=/boot`  
    仅打印标签为 `/boot` 的文件系统所挂载的挂载点。

- `findmnt --poll --mountpoint /mnt/foo`  
    监控 `/mnt/foo` 上的 mount、unmount、remount 和 move。

- `findmnt --poll=umount --first-only --mountpoint /mnt/foo`  
    等待 `/mnt/foo` 卸载。

- `findmnt --poll=remount -t ext3 -O ro`  
    监控所有 ext3 文件系统重新挂载为只读模式。

## 作者

`Karel Zak <kzak@redhat.com>`

## 另请参见

“fstab(5)”、“mount(8)”、“scols-filter(5)”

## 报告缺陷

缺陷报告请使用问题跟踪器 <https://github.com/util-linux/util-linux/issues>。

## 可用性

`findmnt` 命令是 util-linux 软件包的一部分，可从 Linux Kernel Archive <https://www.kernel.org/pub/linux/utils/util-linux/> 下载。本页面是 *util-linux*（Linux 实用程序的随机集合）项目的一部分。项目信息可在 ⟨https://www.kernel.org/pub/linux/utils/util-linux/⟩ 找到。如果你对本手册页有缺陷报告，请发送至 `util-linux@vger.kernel.org`。本页面于 2026-08-04 从项目的上游 Git 仓库 ⟨git://git.kernel.org/pub/scm/utils/util-linux/util-linux.git⟩ 获取。（当时，仓库中找到的最近提交日期为 2026-08-03。）如果你发现此 HTML 版本页面存在任何渲染问题，或认为有更好或更新的页面来源，或对 COLOPHON 中的信息（该信息*不是*原始手册页的一部分）有更正或改进，请发送邮件至 `man-pages@man7.org`。

```
util-linux 2.43.devel-1062-f... 2026-08-03                     FINDMNT(8)
```