https://www.gnu.org/software/coreutils/manual/html_node/tac-invocation.html

### 3.2 `tac`：反向连接并写出文件

`tac` 将每个 *file*（`-` 表示标准输入），或在未给出文件时标准输入，复制到标准输出，并分别反转其中的记录（默认按行）。概要：

```sh
tac [option]... [file]...
```

*记录*由字符串实例分隔（默认为换行符）。默认情况下，此分隔符字符串附加在其在文件中所跟随记录的末尾。

该程序接受以下选项。另请参见“通用选项”。

- `-b`, `--before`  
    分隔符附加在其在文件中所先于记录的开头。

- `-r`, `--regex`  
    将分隔符字符串视为正则表达式。

- `-s separator`, `--separator=separator`  
    使用 `separator` 作为记录分隔符，而不是换行符。注意空 `separator` 会被视为零字节。即输入和输出项以 ASCII NUL 分隔。

在区分文本文件和二进制文件的系统（如 MS-DOS）上，`tac` 以二进制模式读写。

不可定位的输入会被缓冲到 `$TMPDIR`；如果未设置 `TMPDIR` 环境变量或该位置不可用，则默认使用 `/tmp`。

退出状态为零表示成功，非零值表示失败。

示例：

```sh
# 逐字符反转文件。
tac -r -s 'x\|[^x]'
```