https://man7.org/linux/man-pages/man1/id.1.html

## 名称

`id` — 打印真实和有效用户 ID 及组 ID

## 概要

```sh
id [OPTION]... [USER]...
```

## 描述

为每个指定的 `USER` 打印用户和组信息，或（省略 `USER` 时）为当前进程打印。

- `-a`  
    忽略，为与其他版本兼容

- `-Z, --context`  
    仅打印进程的安全上下文

- `-g, --group`  
    仅打印有效组 ID

- `-G, --groups`  
    打印所有组 ID

- `-n, --name`  
    为 `-u`、`-g`、`-G` 打印名称而不是数字

- `-r, --real`  
    与 `-u`、`-g`、`-G` 一起使用时，打印真实 ID 而不是有效 ID

- `-u, --user`  
    仅打印有效用户 ID

- `-z, --zero`  
    用 NUL 字符而不是空白分隔条目；默认格式中不允许

- `--help`  
    显示此帮助并退出

- `--version`  
    输出版本信息并退出

没有任何选项时，打印一些有用的标识信息集合。

## 作者

由 Arnold Robbins 和 David MacKenzie 编写。

## 报告缺陷

报告缺陷至：`bug-coreutils@gnu.org`  
GNU coreutils 主页：<https://www.gnu.org/software/coreutils/>  
GNU 软件通用帮助：<https://www.gnu.org/gethelp/>  
报告任何翻译缺陷至 <https://translationproject.org/team/>。

## 版权

Copyright © 2026 Free Software Foundation, Inc. 许可证 GPLv3+：GNU GPL 版本 3 或更高版本 <https://gnu.org/licenses/gpl.html>。  
这是自由软件：你可以自由更改和重新分发它。在法律允许的范围内，不提供任何担保。

## 参见

完整文档 <https://www.gnu.org/software/coreutils/id>，或通过以下方式本地获取：`info '(coreutils) id invocation'`

## 版权页

本页面是 `coreutils`（基本文件、shell 和文本操作工具）项目的一部分。有关项目的信息可在 <http://www.gnu.org/software/coreutils/> 找到。如果对本手册页有缺陷报告，参见 <http://www.gnu.org/software/coreutils/>。本页面来自 2026-08-03 从 <http://ftp.gnu.org/gnu/coreutils/> 获取的压缩包 `coreutils-9.11.tar.xz`。如果你发现本页面的 HTML 版本存在渲染问题，或认为有更好或更新的页面来源，或对本版权页（其*并非*原始手册页的一部分）中的信息有更正或改进，请发送邮件至 `man-pages@man7.org`。

*GNU coreutils 9.11 2026 年 4 月* `ID(1)`