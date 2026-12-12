
https://www.man7.org/linux/man-pages/man1/mktemp.1.html

## 名称

`mktemp` - 创建临时文件或目录

## 概要

```sh
mktemp [OPTION]... [TEMPLATE]
```

## 描述

安全地创建临时文件或目录，并打印其名称。`TEMPLATE` 必须在其最后一个组成部分中至少包含 3 个连续 `X`。如果未指定 `TEMPLATE`，则使用 `tmp.XXXXXXXXXX`，并隐含 `--tmpdir`。创建的文件权限为 `u+rw`，目录权限为 `u+rwx`，再减去 `umask` 限制。

- `-d, --directory`  
    创建目录，而不是文件

- `-u, --dry-run`  
    不创建任何内容；仅打印名称（不安全）

- `-q, --quiet`  
    抑制有关文件/目录创建失败的诊断信息

- `--suffix=SUFF`  
    将 `SUFF` 追加到 `TEMPLATE`；`SUFF` 不得包含斜杠。如果 `TEMPLATE` 不以 `X` 结尾，则隐含此选项

- `-p DIR, --tmpdir[=DIR]`  
    相对于 `DIR` 解释 `TEMPLATE`；如果未指定 `DIR`，则使用 `$TMPDIR`（如果已设置），否则使用 `/tmp`。使用此选项时，`TEMPLATE` 不得为绝对名称；与 `-t` 不同，`TEMPLATE` 可以包含斜杠，但 `mktemp` 仅创建最后一个组成部分

- `-t`  
    将 `TEMPLATE` 解释为单个文件名组成部分，相对于某个目录：`$TMPDIR`（如果已设置）；否则为通过 `-p` 指定的目录；否则为 `/tmp` [已弃用]

- `--help`  
    显示此帮助并退出

- `--version`  
    输出版本信息并退出

## 作者

由 Jim Meyering 和 Eric Blake 编写。

## 报告缺陷

报告缺陷至：`bug-coreutils@gnu.org`  
GNU coreutils 主页：<https://www.gnu.org/software/coreutils/>  
使用 GNU 软件的通用帮助：<https://www.gnu.org/gethelp/>  
报告任何翻译缺陷至 <https://translationproject.org/team/>

## 版权

版权所有 © 2026 Free Software Foundation, Inc. 许可证 `GPLv3+`：GNU GPL 版本 3 或更高版本 <https://gnu.org/licenses/gpl.html>。  
本软件为自由软件：你可以自由更改和重新分发它。  
在法律允许的范围内，不提供任何担保。

## 另请参见

`mkstemp(3)`、`mkdtemp(3)`、`mktemp(3)`

完整文档：<https://www.gnu.org/software/coreutils/mktemp>，或可通过本地命令 `info '(coreutils) mktemp invocation'` 获取。

## 版权页说明

此页面是 *coreutils*（基本文件、shell 和文本操作实用工具）项目的一部分。项目信息可在 <http://www.gnu.org/software/coreutils/> 找到。如果你对本手册页有缺陷报告，请参见 <http://www.gnu.org/software/coreutils/>。此页面取自 2026-08-03 从 <http://ftp.gnu.org/gnu/coreutils/> 获取的压缩包 `coreutils-9.11.tar.xz`。如果你发现此 HTML 版本页面存在渲染问题，或认为有更好或更新版本的页面来源，或对本 COLOPHON 中的信息（该信息 *不是* 原始手册页的一部分）有更正或改进，请发送邮件至 `man-pages@man7.org`

`GNU coreutils 9.11` 2026 年 4 月 `MKTEMP(1)`