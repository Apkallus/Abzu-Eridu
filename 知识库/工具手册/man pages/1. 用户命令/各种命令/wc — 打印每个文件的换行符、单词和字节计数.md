https://www.man7.org/linux/man-pages/man1/wc.1.html

# `wc` — 打印每个文件的换行符、单词和字节计数

## 概要

```sh
wc [OPTION]... [FILE]...
wc [OPTION]... --files0-from=F
```

## 描述

打印每个 `FILE` 的换行符、单词和字节计数；如果指定了多个 `FILE`，还会打印一行总计。单词是由空白字符或输入开头/结尾分隔的非空非空白字符序列。

没有 `FILE`，或 `FILE` 为 `-` 时，读取标准输入。

以下选项可用于选择打印哪些计数，始终按以下顺序：换行符、单词、字符、字节、最大行长度。

- `-c, --bytes`  
    打印字节计数

- `-m, --chars`  
    打印字符计数

- `-l, --lines`  
    打印换行符计数

- `--debug`  
    指示使用了哪种行计数加速方式

- `--files0-from=F`  
    从文件 `F` 中以 NUL 结尾的名称所指定的文件读取输入；如果 `F` 为 `-`，则从标准输入读取名称

- `-L, --max-line-length`  
    打印最大显示宽度

- `-w, --words`  
    打印单词计数

- `--total=WHEN`  
    何时打印包含总计的行；`WHEN` 可以是：`auto`、`always`、`only`、`never`

- `--help`  
    显示此帮助并退出

- `--version`  
    输出版本信息并退出

## 作者

由 Paul Rubin 和 David MacKenzie 编写。

## 报告缺陷

将缺陷报告发送至：bug-coreutils@gnu.org  
GNU coreutils 主页：<https://www.gnu.org/software/coreutils/>  
使用 GNU 软件的通用帮助：<https://www.gnu.org/gethelp/>  
将任何翻译缺陷报告至 <https://translationproject.org/team/>

## 版权

Copyright © 2026 Free Software Foundation, Inc. 许可证 GPLv3+：GNU GPL 第 3 版或更高版本 <https://gnu.org/licenses/gpl.html>。  
这是自由软件：你可以自由更改和再分发它。  
在法律允许的范围内，不提供任何担保。

## 另请参阅

完整文档 <https://www.gnu.org/software/coreutils/wc>  
或通过以下方式在本地获取：`info '(coreutils) wc invocation'`

## 版本说明

本页是 *coreutils*（基本文件、shell 和文本操作工具）项目的一部分。有关该项目的信息，请参见 <http://www.gnu.org/software/coreutils/>。如果你对本手册页有缺陷报告，请参见 <http://www.gnu.org/software/coreutils/>。本页取自 2026-08-03 获取的 tarball coreutils-9.11.tar.xz，其来源为 <http://ftp.gnu.org/gnu/coreutils/>。如果你发现本页面的 HTML 版本存在任何渲染问题，或者你认为有更好或更及时的页面来源，或者你对本版本说明中的信息（该说明*并非*原始手册页的一部分）有更正或改进，请发送邮件至 man-pages@man7.org

```txt
GNU coreutils 9.11              April 2026                          WC(1)
```