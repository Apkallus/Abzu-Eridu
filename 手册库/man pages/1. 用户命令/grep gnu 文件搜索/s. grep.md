[单页](https://www.gnu.org/software/grep/manual/grep.html)

[分页](https://www.gnu.org/software/grep/manual/html_node/index.html)

[man7](https://www.man7.org/linux/man-pages/man1/grep.1.html)

# grep

```sh
# 查找头文件定义的常量
grep -r --include='*.h' SOCK_STREAM /usr/include/
```

## 待拆分

`grep` 在每个`FILE`中搜索模式。  
在第一个形式中（如果没有 -e 或 -f 选项），第一个操作数模式是由换行符分隔的一个或多个模式，grep 会打印出与模式匹配的每一行。

此外，还提供了两个变体程序 egrep 和 fgrep。egrep 等同于 grep -E。fgrep 等同于 grep -F。直接以 egrep 或 fgrep 的形式调用已被弃用，但提供这些选项是为了允许依赖它们的旧应用程序无需修改即可运行。

参数

- `-E, --extended-regexp` 
	将模式解释为扩展正则表达式。
- `-P, --perl-regexp`
	将模式解释为 perl 正则表达式。
	- `(?<=foo)`
		匹配 foo 但不包含在结果中
- `-m NUM, --max-count=NUM`
	在读取 NUM 行匹配内容后停止读取文件。
- `-o, --only-matching`
	仅打印匹配（非空）的行部分，每个这样的部分单独输出在一行上。

匹配控制：
- `-v, --invert-match`  
	反转匹配的意义，选择不匹配的行。(-v 由 POSIX 指定。)
- `-i, --ignore-case`
    忽略模式和输入数据中的大小写差异，使仅在大小写上不同的字符能够匹配。

General Output Control:
- `-q, --quiet, --silent` 安静模式；不将任何内容写入标准输出。如果找到任何匹配项，即使检测到错误，也会立即以零状态退出。另请参阅 -s 或 --no-messages 选项。  
	可用来在脚本的条件表达式中根据返回值判断是否找到。


## 2 调用 grep

`grep` 命令行的通用概要为

```sh
grep [option]... [patterns] [file]...
```

`option` 参数可以为零个或多个，`file` 参数也可以为零个或多个。`patterns` 参数包含一个或多个模式，模式之间用换行符分隔；当通过 `-e patterns` 或 `-f file` 选项给出模式时，省略该参数。通常在 shell 命令中使用 `grep` 时，`patterns` 应加引号。

### 2.1 命令行选项

#### 2.1.3 通用输出控制

- `-c`, `--count`  
  抑制正常输出；改为打印每个输入文件的匹配行数。使用 `-v`（`--invert-match`）选项时，统计不匹配的行。（`-c` 由 POSIX 规定。）

- `--color[=WHEN]`, `--colour[=WHEN]`  
  用转义序列包围匹配的非空字符串、匹配行、上下文行、文件名、行号、字节偏移量和分隔符（用于字段和上下文行组），以便在终端上以彩色显示它们。

  `WHEN` 为 `always` 时使用颜色，为 `never` 时不使用颜色，为 `auto` 时如果标准输出关联到终端设备且 `TERM` 环境变量的值表明终端支持颜色，则使用颜色。单独的 `--color` 被视为 `--color=auto`；如果未给出 `--color` 选项，默认值为 `--color=never`。
  > 设置 `auto` 到 `.bashrc`

#### 2.1.4 输出行前缀控制

当要输出多个前缀字段时，顺序始终是文件名、行号、字节偏移量，无论这些选项的指定顺序如何。

- `-n`, `--line-number`  
  为每行输出加上其输入文件内从 1 开始的行号前缀。（`-n` 由 POSIX 规定。）

#### 2.1.5 上下文行控制

*上下文行*是匹配行附近的非匹配行。仅当使用以下选项之一时才会输出它们。无论这些选项如何设置，`grep` 都不会多次输出任何给定行。如果指定 `-o`（`--only-matching`）选项，这些选项无效，并在使用时给出警告。

- `-A num`, `--after-context=num`  
  在匹配行之后打印 `num` 行尾随上下文。

- `-B num`, `--before-context=num`  
  在匹配行之前打印 `num` 行前导上下文。

- `-C num`, `-num`, `--context=num`  
  打印 `num` 行前导和尾随输出上下文。

#### 2.1.6 文件和目录选择

- `-a`, `--text`  
  将二进制文件当作文本处理；这等价于 `--binary-files=text` 选项。

- `--include=glob`  
  仅搜索名称匹配 `glob` 的文件，使用 `--exclude` 下所述的通配符匹配。如果给出的 `--include` 和 `--exclude` 选项相互矛盾，则以最后一个匹配的选项为准。如果没有 `--include` 或 `--exclude` 选项匹配，则除非第一个此类选项是 `--include`，否则文件会被包含。

- `-r`, `--recursive`  
  对于每个目录操作数，递归读取并处理该目录中的所有文件。跟随命令行上的符号链接，但跳过递归遇到的符号链接。注意，如果未给出文件操作数，`grep` 会搜索工作目录。这与 `--directories=recurse` 选项相同。

- `-R`, `--dereference-recursive`  
  对于每个目录操作数，递归读取并处理该目录中的所有文件，跟随所有符号链接。

### 2.4 grep 程序

`grep` 在指定的输入文件中搜索包含与给定模式匹配的文本的行。默认情况下，`grep` 打印匹配的行。名为 `-` 的文件表示标准输入。如果未指定输入，在给出指定递归的命令行选项时，`grep` 搜索工作目录 `.`；否则，`grep` 搜索标准输入。`grep` 有四个主要变体，由以下选项控制。

- `-G`, `--basic-regexp`  
  将模式解释为基本正则表达式（BRE）。这是默认行为。

- `-E`, `--extended-regexp`  
  将模式解释为扩展正则表达式（ERE）。（`-E` 由 POSIX 规定。）

- `-F`, `--fixed-strings`  
  将模式解释为固定字符串，而不是正则表达式。（`-F` 由 POSIX 规定。）
  > 非正则搜索模式几乎无性能提升，不添加

- `-P`, `--perl-regexp`  
  将模式解释为 Perl 兼容正则表达式（PCRE）。