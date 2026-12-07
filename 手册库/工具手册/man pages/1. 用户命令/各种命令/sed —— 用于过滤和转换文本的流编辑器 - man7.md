https://man7.org/linux/man-pages/man1/sed.1.html

# `sed` —— 用于过滤和转换文本的流编辑器

## 概要

```sh
sed [-V] [--version] [--help] [-n] [--quiet] [--silent]
    [-l N] [--line-length=N] [-u] [--unbuffered]
    [-E] [-r] [--regexp-extended]
    [-e script] [--expression=script]
    [-f script-file] [--file=script-file]
    [script-if-no-other-script]
    [file...]
```

## 描述

`sed` 是一个流编辑器。流编辑器用于对输入流（文件或来自管道的输入）执行基本的文本转换。虽然在某些方面类似于允许脚本化编辑的编辑器（例如 `ed`），但 `sed` 仅对输入进行一次遍历，因此更高效。然而，`sed` 在管道中过滤文本的能力使其与其他类型的编辑器尤为不同。

- `-n`, `--quiet`, `--silent`  
    抑制模式空间的自动打印

- `--debug`  
    标注程序执行

- `-e script`, `--expression=script`  
    将脚本添加到要执行的命令中

- `-f script-file`, `--file=script-file`  
    将 `script-file` 的内容添加到要执行的命令中

- `--follow-symlinks`  
    就地处理时跟随符号链接

- `-i[SUFFIX]`, `--in-place[=SUFFIX]`  
    就地编辑文件（如果提供 `SUFFIX` 则创建备份）

- `-l N`, `--line-length=N`  
    指定 `l` 命令所需的换行长度

- `--posix`  
    禁用所有 GNU 扩展。

- `-E`, `-r`, `--regexp-extended`  
    在脚本中使用扩展正则表达式（为了可移植性，请使用 POSIX `-E`）。

- `-s`, `--separate`  
    将文件视为相互独立，而不是一个连续的长流。

- `--sandbox`  
    在沙盒模式下运行（禁用 `e`/`r`/`w` 命令）。

- `-u`, `--unbuffered`  
    从输入文件加载最少量的数据，并更频繁地刷新输出缓冲区

- `-z`, `--null-data`  
    用 NUL 字符分隔行

- `--help`  
    显示此帮助并退出

- `--version`  
    输出版本信息并退出

如果未给出 `-e`、`--expression`、`-f` 或 `--file` 选项，则第一个非选项参数被当作要解释的 `sed` 脚本。其余所有参数都是输入文件的名称；如果未指定输入文件，则读取标准输入。

GNU sed 主页：<https://www.gnu.org/software/sed/>。使用 GNU 软件的常规帮助：<https://www.gnu.org/gethelp/>。将错误报告通过电子邮件发送至：<bug-sed@gnu.org>。

## 命令概要

这只是 `sed` 命令的简要概要，供已经了解 `sed` 的人作为提醒；更完整的描述必须查阅其他文档（例如 Texinfo 文档）。

### 零地址“命令”

#### `: label`

``` 
: label
```

`b` 和 `t` 命令的标签。

#### `#comment`

``` 
#comment
```

注释一直延伸到下一个换行符（或 `-e` 脚本片段的末尾）。

#### `}`

`{ }` 块的右花括号。

### 零地址或单地址命令

#### `=`

打印当前行号。

#### `a \`

``` 
a \
text
```

追加 `text`，其中每个内嵌换行前都有一个反斜杠。

#### `i \`

``` 
i \
text
```

插入 `text`，其中每个内嵌换行前都有一个反斜杠。

#### `q [exit-code]`

``` 
q [exit-code]
```

立即退出 `sed` 脚本，不再处理任何输入，但如果未禁用自动打印，则当前模式空间将被打印。退出码参数是 GNU 扩展。

#### `Q [exit-code]`

``` 
Q [exit-code]
```

立即退出 `sed` 脚本，不再处理任何输入。这是 GNU 扩展。

#### `r filename`

``` 
r filename
```

追加从 `filename` 读取的文本。

#### `R filename`

``` 
R filename
```

追加从 `filename` 读取的一行。每次调用该命令都会从文件中读取一行。这是 GNU 扩展。

### 接受地址范围的命令

#### `{`

开始一个命令块（以 `}` 结束）。

#### `b label`

``` 
b label
```

分支到 `label`；如果省略 `label`，则分支到脚本末尾。

#### `c \`

``` 
c \
text
```

用 `text` 替换选中的行，其中每个内嵌换行前都有一个反斜杠。

#### `d`

删除模式空间。开始下一个循环。

#### `D`

如果模式空间不包含换行符，则像执行了 `d` 命令一样开始一个正常的新循环。否则，删除模式空间中直到第一个换行符之前的文本，并用所得的模式空间重新开始循环，而不读取新的输入行。

#### `h`, `H`

``` 
h
H
```

将模式空间复制/追加到保持空间。

#### `g`, `G`

``` 
g
G
```

将保持空间复制/追加到模式空间。

#### `l`

以“视觉上无歧义”的形式列出当前行。

#### `l width`

``` 
l width
```

以“视觉上无歧义”的形式列出当前行，并在 `width` 个字符处换行。这是 GNU 扩展。

#### `n`, `N`

``` 
n
N
```

读取下一行输入并将其追加到模式空间。

#### `p`

打印当前模式空间。

#### `P`

打印当前模式空间中直到第一个内嵌换行符之前的内容。

#### `s/regexp/replacement/`

``` 
s/regexp/replacement/
```

尝试将 `regexp` 与模式空间匹配。如果成功，则用 `replacement` 替换匹配的部分。`replacement` 可以包含特殊字符 `&`，用于引用模式空间中匹配的部分，还可以包含特殊转义 `\1` 到 `\9`，用于引用 `regexp` 中相应的匹配子表达式。

#### `t label`

``` 
t label
```

如果自上次读取输入行以来，并且自上次执行 `t` 或 `T` 命令以来，某个 `s///` 已成功完成替换，则分支到 `label`；如果省略 `label`，则分支到脚本末尾。

#### `T label`

``` 
T label
```

如果自上次读取输入行以来，并且自上次执行 `t` 或 `T` 命令以来，没有任何 `s///` 成功完成替换，则分支到 `label`；如果省略 `label`，则分支到脚本末尾。这是 GNU 扩展。

#### `w filename`

``` 
w filename
```

将当前模式空间写入 `filename`。

#### `W filename`

``` 
W filename
```

将当前模式空间的第一行写入 `filename`。这是 GNU 扩展。

#### `x`

交换保持空间和模式空间的内容。

#### `y/source/dest/`

``` 
y/source/dest/
```

将模式空间中出现在 `source` 中的字符音译为 `dest` 中对应的字符。

### 地址

`sed` 命令可以在没有地址的情况下给出，此时命令将对所有输入行执行；也可以带一个地址，此时命令仅对与该地址匹配的输入行执行；或者带两个地址，此时命令将对从第一个地址开始并持续到第二个地址的包含范围匹配的所有输入行执行。关于地址范围有三点需要注意：语法是 `addr1,addr2`（即地址用逗号分隔）；`addr1` 匹配的行将始终被接受，即使 `addr2` 选择了更早的行；并且如果 `addr2` 是 `regexp`，则不会针对 `addr1` 匹配的那一行进行测试。

在地址（或地址范围）之后、命令之前，可以插入 `!`，表示仅当地址（或地址范围）**不**匹配时才执行该命令。

支持以下地址类型：

- `number`  
    仅匹配指定的行号 `number`（除非在命令行上指定 `-s` 选项，否则行号会跨文件累积递增）。

- `first~step`  
    从第 `first` 行开始，每隔 `step` 行匹配一次。例如，`sed -n 1~2p` 将打印输入流中所有奇数行，而地址 `2~5` 将从第二行开始，每第五行匹配一次。`first` 可以为零；在这种情况下，`sed` 的行为就像它等于 `step` 一样。（这是一个扩展。）

- `$`  
    匹配最后一行。

- `/regexp/`  
    匹配与正则表达式 `regexp` 匹配的行。匹配在当前模式空间上执行，而模式空间可以通过诸如 `s///` 之类的命令修改。

- `\c regexp c`  
    匹配与正则表达式 `regexp` 匹配的行。`c` 可以是任意字符。

- `0,addr2`  
    以“已匹配第一个地址”状态开始，直到找到 `addr2`。这类似于 `1,addr2`，不同之处在于，如果 `addr2` 匹配输入的第一行，则 `0,addr2` 形式将处于其范围的末尾，而 `1,addr2` 形式仍将处于其范围的开始。仅当 `addr2` 是正则表达式时，此形式才有效。

- `addr1,+N`  
    将匹配 `addr1` 以及 `addr1` 之后的 `N` 行。

- `addr1,~N`  
    将匹配 `addr1` 以及 `addr1` 之后的行，直到下一个输入行号是 `N` 的倍数的行。

## 正则表达式

POSIX.2 BRE *应该* 被支持，但由于性能问题，它们并未得到完全支持。正则表达式中的 `\n` 序列匹配换行符，`\a`、`\t` 和其他序列也类似。`-E` 选项改为使用扩展正则表达式；GNU sed 多年来一直支持它，现在已纳入 POSIX。

## 缺陷

将错误报告通过电子邮件发送至 `bug-sed@gnu.org`。另外，如果可能，请在报告正文中包含 `sed --version` 的输出。

## 作者

由 Jay Fenlason、Tom Lord、Ken Pizzini、Paolo Bonzini、Jim Meyering 和 Assaf Gordon 编写。

此 `sed` 程序在构建时包含 SELinux 支持。此系统已启用 SELinux。

GNU sed 主页：<https://www.gnu.org/software/sed/>。使用 GNU 软件的常规帮助：<https://www.gnu.org/gethelp/>。将错误报告通过电子邮件发送至：<bug-sed@gnu.org>。

## 版权

版权所有 © 2026 Free Software Foundation, Inc. 许可证 GPLv3+：GNU GPL 版本 3 或更高版本 <https://gnu.org/licenses/gpl.html>。这是自由软件：你可以自由修改和再分发它。在法律允许的范围内，不提供任何担保。

## 另见

`awk(1)`、`ed(1)`、“grep(1)”、“tr(1)”、`perlre(1)`、`sed.info`、各种关于 `sed` 的书籍、`sed` FAQ（<http://sed.sf.net/grabbag/tutorials/sedfaq.txt>）、<http://sed.sf.net/grabbag/>。

`sed` 的完整文档以 Texinfo 手册形式维护。如果 `info` 和 `sed` 程序已正确安装在你的系统上，那么命令

```sh
info sed
```

应能让你访问完整手册。

## 附记

本页是 `sed`（面向流的编辑器）项目的一部分。项目信息可在 ⟨<http://www.gnu.org/software/sed/>⟩ 找到。如果你对本手册页有错误报告，请发送至 `bug-sed@gnu.org`。本页取自 2026-08-04 从 ⟨<https://www.gnu.org/software/sed/>⟩ 获取的 tarball `sed-4.10.tar.gz`。如果你发现此 HTML 版本页面存在渲染问题，或认为有更好或更新的页面来源，或对本 COLOPHON 中的信息（其*并非*原始手册页的一部分）有更正或改进，请发送邮件至 `man-pages@man7.org`。

``` 
GNU sed 4.10                    April 2026                         SED(1)
```