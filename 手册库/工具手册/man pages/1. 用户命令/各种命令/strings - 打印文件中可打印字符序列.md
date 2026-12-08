https://man7.org/linux/man-pages/man1/strings.1.html

## 名称

`strings` - 打印文件中可打印字符序列

## 概要

```sh
strings [-afovV] [-min-len]
        [-n min-len] [--bytes=min-len]
        [-t radix] [--radix=radix]
        [-e encoding] [--encoding=encoding]
        [-U method] [--unicode=method]
        [-] [--all] [--print-file-name]
        [-T bfdname] [--target=bfdname]
        [-w] [--include-all-whitespace]
        [-s] [--output-separator sep_string]
        [--help] [--version] file...
```

## 描述

对于给定的每个 `file`，GNU `strings` 打印至少 4 个字符长（或下方选项给定的长度）且后跟不可打印字符的可打印字符序列。

取决于 `strings` 程序的配置方式，它默认显示在每个文件中能找到的所有可打印序列，或者只显示位于可加载、已初始化数据段中的序列。如果文件类型无法识别，或者 `strings` 从标准输入读取，则它始终显示能找到的所有可打印序列。

为向后兼容，任何出现在仅含 `-` 的命令行选项之后的文件也将被完整扫描，无论是否存在任何 `-d` 选项。

`strings` 主要用于确定非文本文件的内容。

## 选项

- `-a`, `--all`, `-`  
    扫描整个文件，无论它包含哪些段，也无论这些段是否被加载或初始化。通常这是默认行为，但 `strings` 可以配置为以 `-d` 为默认。

    `-` 选项与位置有关，强制 `strings` 对命令行中 `-` 之后提到的任何文件执行完整扫描，即使已指定 `-d` 选项。

- `-d`, `--data`  
    仅打印文件中已初始化、已加载数据段中的字符串。这可能会减少输出中的垃圾内容，但也会让 `strings` 程序暴露于用于扫描和加载段的 BFD 库中可能存在的任何安全缺陷。`strings` 可以配置为将此选项作为默认行为。在这种情况下，可以使用 `-a` 选项来避免使用 BFD 库，而只是打印文件中找到的所有字符串。

- `-f`, `--print-file-name`  
    在每个字符串之前打印文件名。

- `--help`  
    在标准输出上打印程序用法摘要并退出。

- `-min-len`, `-n min-len`, `--bytes=min-len`  
    打印至少 `min-len` 个字符长的可显示字符序列。如果未指定，则使用默认最小长度 4。可显示字符与不可显示字符之间的区别取决于 `-e` 和 `-U` 选项的设置。序列总是在控制字符（如换行符和回车符）处终止，但不包括制表符。

- `-o`  
    类似 `-t o`。某些其他版本的 `strings` 中，`-o` 的行为类似 `-t d`。由于无法同时兼容两种方式，我们只选择了一种。

- `-t radix`, `--radix=radix`  
    在每个字符串之前打印文件内的偏移量。单字符参数指定偏移量的进制——`o` 表示八进制，`x` 表示十六进制，`d` 表示十进制。

- `-e encoding`, `--encoding=encoding`  
    选择要查找的字符串的字符编码。`encoding` 的可能值有：`s` = 单 7 位字节字符（默认），`S` = 单 8 位字节字符，`b` = 16 位大端序，`l` = 16 位小端序，`B` = 32 位大端序，`L` = 32 位小端序。适用于查找宽字符字符串。（`l` 和 `b` 适用于例如 Unicode UTF-16/UCS-2 编码。）

- `-U [d|i|l|e|x|h]`, `--unicode=[default|invalid|locale|escape|hex|highlight]`  
    控制字符串中 UTF-8 编码多字节字符的显示。默认（`--unicode=default`）不对它们做特殊处理，而是依赖 `--encoding` 选项的设置。此选项的其他值会自动启用 `--encoding=S`。

    `--unicode=invalid` 选项将它们视为非图形字符，因此不属于有效字符串的一部分。其余所有选项都将它们视为有效的字符串字符。

    `--unicode=locale` 选项以当前区域设置显示它们，该设置可能支持也可能不支持 UTF-8 编码。`--unicode=hex` 选项将它们显示为用 `<>` 字符括起来的十六进制字节序列。`--unicode=escape` 选项将它们显示为转义序列（`\uxxxx`），`--unicode=highlight` 选项将它们显示为以红色高亮的转义序列（如果输出设备支持）。着色旨在引起对可能并非预期之处出现的 Unicode 序列的注意。

- `-T bfdname`, `--target=bfdname`  
    指定不同于系统默认格式的目标代码格式。

- `-v`, `-V`, `--version`  
    在标准输出上打印程序版本号并退出。

- `-w`, `--include-all-whitespace`  
    默认情况下，制表符和空格字符包含在显示的字符串中，但其他空白字符（如换行符和回车符）则不包含。`-w` 选项改变这一点，使所有空白字符都被视为字符串的一部分。

- `-s`, `--output-separator`  
    默认情况下，输出字符串以换行符分隔。此选项允许你提供任意字符串作为输出记录分隔符。与 `--include-all-whitespace` 一起使用时很有用，因为字符串内部可能包含换行符。

- `@file`  
    从 `file` 读取命令行选项。读取的选项会插入到原 `@file` 选项的位置。如果 `file` 不存在或无法读取，则该选项将被按字面处理，而不会被移除。

    `file` 中的选项以空白分隔。可以通过用单引号或双引号将整个选项括起来，从而在选项中包含空白字符。任何字符（包括反斜杠）都可以通过在其前面加上反斜杠来包含。`file` 本身可以包含额外的 `@file` 选项；任何此类选项都将被递归处理。

## 另请参见

`ar(1)`、`nm(1)`、`objdump(1)`、`ranlib(1)`、`readelf(1)` 以及 `binutils` 的 Info 条目。

## 版权

版权所有 (c) 1991-2026 Free Software Foundation, Inc.

允许根据自由软件基金会发布的 GNU 自由文档许可证 1.3 版或任何更高版本的条款复制、分发和/或修改本文档；不包含不变章节，不包含前封面文本，也不包含后封面文本。许可证副本包含在标题为“GNU 自由文档许可证”的章节中。

## 版权页说明

此页面是 `binutils`（一组用于处理可执行二进制文件的工具）项目的一部分。项目信息可在 <http://www.gnu.org/software/binutils/> 找到。如果你对本手册页有缺陷报告，请参见 <http://sourceware.org/bugzilla/enter_bug.cgi?product=binutils>。此页面取自 2026-08-03 从 <https://ftp.gnu.org/gnu/binutils/> 获取的压缩包 `binutils-with-gold-2.46.1.tar.gz`。如果你发现此 HTML 版本页面存在渲染问题，或认为有更好或更新版本的页面来源，或对本 COLOPHON 中的信息（该信息*不是*原始手册页的一部分）有更正或改进，请发送邮件至 `man-pages@man7.org`

`binutils-2.46.1` 2026-08-03 `STRINGS(1)`