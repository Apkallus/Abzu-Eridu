https://man7.org/linux/man-pages/man1/df.1.html

# `df` - 报告文件系统空间使用情况

## SYNOPSIS

```sh
df [OPTION]... [FILE]...
```

## DESCRIPTION

本手册页记录 GNU 版本的 `df`。`df` 显示包含每个文件名参数的文件系统上可用的空间量。如果未给出文件名，则显示所有当前已挂载文件系统上的可用空间。默认以 1K 块显示空间，除非设置了环境变量 `POSIXLY_CORRECT`，此时使用 512 字节块。

如果某个参数是包含已挂载文件系统的设备节点的绝对文件名，则 `df` 显示该文件系统上的可用空间，而不是包含该设备节点的文件系统上的可用空间。此版本的 `df` 无法显示未挂载文件系统上的可用空间，因为在大多数类型的系统上，这样做需要不可移植的文件系统结构内部知识。

## OPTIONS

显示每个 FILE 所在文件系统的信息，默认显示所有文件系统。

长选项的必需参数对短选项同样是必需的。

- `-a, --all`  
  包括伪文件系统、重复文件系统和不可访问的文件系统

- `-B, --block-size=SIZE`  
  在打印前按 SIZE 缩放大小；参见下面的 SIZE 格式；例如，`-BM` 以 1,048,576 字节为单位打印大小

- `-h, --human-readable`  
  以 1024 的幂打印大小（例如 `1023M`）

- `-H, --si`  
  以 1000 的幂打印大小（例如 `1.1G`）

- `-i, --inodes`  
  列出 inode 信息而不是块使用情况

- `-k`  
  类似 `--block-size=1K`

- `-l, --local`  
  将列出限制为本地文件系统

- `--no-sync`  
  在获取使用信息前不调用 sync（默认）

- `--output[=FIELD_LIST]`  
  使用 FIELD_LIST 定义的输出格式，若省略 FIELD_LIST 则打印所有字段

- `-P, --portability`  
  使用 POSIX 输出格式

- `--sync`  
  在获取使用信息前调用 sync

- `--total`  
  省略所有对可用空间不重要的条目，并生成总计

- `-t, --type=TYPE`  
  将列出限制为 TYPE 类型的文件系统

- `-T, --print-type`  
  打印文件系统类型

- `-x, --exclude-type=TYPE`  
  将列出限制为不是 TYPE 类型的文件系统

- `-v`  
  （忽略）

- `--help`  
  显示此帮助并退出

- `--version`  
  输出版本信息并退出

显示值以第一个可用 SIZE 为单位，来自 `--block-size`，以及 `DF_BLOCK_SIZE`、`BLOCK_SIZE` 和 `BLOCKSIZE` 环境变量。否则单位默认为 1024 字节（如果设置了 `POSIXLY_CORRECT` 则为 512）。

SIZE 参数是整数和可选单位（例如：`10K` 是 10*1024）。单位有 K、M、G、T、P、E、Z、Y、R、Q（1024 的幂）或 KB、MB、...（1000 的幂）。也可以使用二进制前缀：KiB=K、MiB=M 等。

FIELD_LIST 是逗号分隔的要包含的列列表。有效字段名为：`source`、`fstype`、`itotal`、`iused`、`iavail`、`ipcent`、`size`、`used`、`avail`、`pcent`、`file` 和 `target`（见 info 页）。

## AUTHOR

作者：Torbjorn Granlund、David MacKenzie 和 Paul Eggert。

## REPORTING BUGS

报告 bug 至：`bug-coreutils@gnu.org`  
GNU coreutils 主页：<https://www.gnu.org/software/coreutils/>  
使用 GNU 软件的一般帮助：<https://www.gnu.org/gethelp/>  
报告任何翻译 bug 至 <https://translationproject.org/team/>

## COPYRIGHT

版权所有 © 2026 Free Software Foundation, Inc. 许可证 GPLv3+：GNU GPL 版本 3 或更高版本 <https://gnu.org/licenses/gpl.html>。这是自由软件：你可以自由更改和重新分发它。在法律允许的范围内，不提供任何担保。

## SEE ALSO

完整文档 <https://www.gnu.org/software/coreutils/df>  
或通过本地：`info '(coreutils) df invocation'`

## COLOPHON

此页面是 *coreutils*（基本文件、shell 和文本操作实用程序）项目的一部分。项目信息可在 ⟨<http://www.gnu.org/software/coreutils/>⟩ 找到。如果你对本手册页有 bug 报告，请参见 ⟨<http://www.gnu.org/software/coreutils/>⟩。此页面取自 `coreutils-9.11.tar.xz` tarball，该 tarball 于 2026-08-03 从 ⟨<http://ftp.gnu.org/gnu/coreutils/>⟩ 获取。如果你发现此 HTML 版本页面存在任何渲染问题，或认为有更好或更新的页面来源，或对 COLOPHON 中的信息（该信息*不是*原始手册页的一部分）有更正或改进，请发送邮件至 `man-pages@man7.org`

```
GNU coreutils 9.11              April 2026                          DF(1)
```