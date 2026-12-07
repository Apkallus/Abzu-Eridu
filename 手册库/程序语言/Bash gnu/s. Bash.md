[gun 官网文档](https://www.gnu.org/software/bash/manual/html_node/index.html)

- [索引](https://www.gnu.org/software/bash/manual/html_node/Indexes.html)

社区教程
- https://bash.cyberciti.biz/guide/Main_Page

## 3. 基本 Shell 特性

### 3.2.5 复合命令

https://www.gnu.org/software/bash/manual/html_node/Compound-Commands.html

复合命令是 `shell` 编程语言中的构造。每个构造以保留字或控制操作符开始，并以相应的保留字或操作符结束。

在大多数情况下，复合命令描述中的命令列表可以用一个或多个换行符与命令的其余部分分隔，并且可以用换行符代替分号。

```sh
# 间隔 0.1s，逐行打印 ascii 艺术
## 方式1：管道符传递标准输入
# cat <<END | while read LINE; do echo "$LINE"; sleep 0.1; done 
## 方式2：此处文档作为重定向符，放置在复合语句之后
while read LINE; do echo "$LINE"; sleep 0.1; done <<END
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢠⣶⡄
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣠⡿⣿⡃
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣰⢿⣻⠇⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣰⣿⣿⠋⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣤⣶⣳⡽⠇⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⠏⢻⣿⡇⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡰⠃⡴⠋⠉⠁⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⠞⢠⡞⠁⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡰⢃⣴⠏⠁⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⠎⣠⣾⠃⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢀⡔⢃⣴⠏⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡠⠊⣰⠟⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣠⠞⣠⡾⠃⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣠⠞⣡⡾⠋⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⠀⠀⣠⠞⣡⡾⠋⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⠀⠀⣠⠞⣡⡾⠋⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⠀⠀⠀⡠⢊⣠⠞⠉⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠀⠀⢀⡴⣊⡴⠛⠁⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀
⠠⠶⠥⠾⠋⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀

END
# https://emojicombos.com/katana
```

#### 3.2.5.1 循环结构

使用 `break` 和 `continue` 内建命令（参见 [Bourne Shell 内建命令]）来控制循环执行。

##### `while`

`while` 命令的语法为：

```bash
while test-commands; do consequent-commands; done
```

只要 `test-commands` 的退出状态为零，就执行 `consequent-commands`。

##### `for`

`for` 命令的语法为：

```bash
for name [ [in words ...] ; ] do commands; done
```

展开 `words`（参见 [Shell 扩展]），然后对结果列表中的每个单词执行一次 `commands`，并将 `name` 绑定到当前单词。如果未出现 `in words`，则 `for` 命令会对每个已设置的位置参数执行一次 `commands`，就像指定了 `in "$@"` 一样（参见 [特殊参数]）。

示例

```sh
# 间隔 0.1s 每次打印一个 `.`，共 10次
# 展开 words 序列 {1..10}，但仅用来控制循环次数，name 与 word 未被使用
for i in {1..10}
do
    echo -n "."
    sleep 0.1
done
```

#### 3.2.5.2 条件结构

##### `[[…]]`

表达式可以使用以下运算符组合，按优先级递减顺序列出：

- `( expression )`  
  返回 `expression` 的值。这可用于覆盖运算符的正常优先级。
- `! expression`  
  如果 `expression` 为假，则为真。
- `expression1 && expression2`  
  如果 `expression1` 和 `expression2` 都为真，则为真。
- `expression1 || expression2`  
  如果 `expression1` 或 `expression2` 为真，则为真。



### 3.4 Shell 参数

https://www.gnu.org/software/bash/manual/html_node/Shell-Parameters.html

*参数*是存储值的实体。


#### 3.4.1 位置参数

https://www.gnu.org/software/bash/manual/html_node/Positional-Parameters.html

`位置参数`是由一个或多个数字表示的参数，但不包括单个数字 `0`。位置参数在 shell 被调用时从 shell 的参数赋值，并且可以使用 `set` 内置命令重新赋值。位置参数 `N` 可以引用为 `${N}`，或者当 `N` 由单个数字组成时引用为 `$N`。

当展开由多于一个数字组成的位置参数时，必须将其括在花括号中。如果没有花括号，`$` 后的数字只能指前九个位置参数之一（`$1`-`$9`）或特殊参数 `$0`）。

> 当参数为空时，引用的都空，而非异常 `$IFS$9`

#### 3.4.2 特殊参数

https://www.gnu.org/software/bash/manual/html_node/Special-Parameters.html

- `0`  
    （`$0`）展开为 shell 或 shell 脚本的名称。

- `?`  
    （`$?`）展开为最近执行命令的退出状态。

### 3.5.3 Shell 参数扩展

https://www.gnu.org/software/bash/manual/html_node/Shell-Parameter-Expansion.html

`$` 字符会引入参数扩展、命令替换或算术扩展。要扩展的参数名或符号可以括在花括号中；花括号是可选的，但用于保护要扩展的变量，避免紧随其后的字符被解释为名称的一部分。例如，如果第一个位置参数的值为 `a`，则 `${11}` 扩展为第十一个位置参数的值，而 `$11` 扩展为 `a1`。


- `${#parameter}` —— 字符串长度或参数个数  
  替换为 `parameter` 值的字符长度。
  - 如果 `parameter` 是 `*` 或 `@`，替换的值是位置参数的个数。
  - 如果 `parameter` 是以 `*` 或 `@` 作下标的数组名，替换的值是数组中的元素个数。
  - 如果 `parameter` 是以负数作下标的索引数组名，该数字相对于 `parameter` 的最大索引加一解释，因此负索引从数组末尾往回计数，索引 `-1` 引用最后一个元素。


### 3.6 重定向

https://www.gnu.org/software/bash/manual/html_node/Redirections.html

在命令执行之前，可以使用由 shell 解释的特殊记法对其输入和输出进行重定向。
> 重定向为 bash 语法

```sh
# 复合命令，无效语句
<<END while read LINE; do echo "$LINE"; sleep 0.1; done 
END

# 复合命令，有效语句
while read LINE; do echo "$LINE"; sleep 0.1; done <<END
END
```

> `exec {d}</` 重定向根目录，将自动分配的 fd 保存到变量 `$d`

在以下描述中，如果省略文件描述符编号，并且重定向运算符的第一个字符是 `<`，则该重定向指标准输入（文件描述符 0）。如果重定向运算符的第一个字符是 `>`，则该重定向指标准输出（文件描述符 1）。
> 默认重定向描述符出处

当在重定向中使用时，Bash 会特殊处理几个文件名，如下表所述。如果运行 Bash 的操作系统提供这些特殊文件，Bash 会使用它们；否则 Bash 会在内部模拟它们，行为如下所述。
> 操作系统或提供，但不提供时 bash 尝试模拟
> 作为“可选功能”，从而可被关闭。不一定启用，见“10.8 可选特性”小节

- `/dev/fd/fd`  
  如果 `fd` 是有效整数，则复制文件描述符 `fd`。

- `/dev/stdin`  
  复制文件描述符 0。

- `/dev/stdout`  
  复制文件描述符 1。

- `/dev/stderr`  
  复制文件描述符 2。

- `/dev/tcp/host/port` 🥷  
  如果 `host` 是有效主机名或 Internet 地址，且 `port` 是整数端口号或服务名，Bash 会尝试打开相应的 TCP 套接字。
  > 无网络工具带外

- `/dev/udp/host/port`  
  如果 `host` 是有效主机名或 Internet 地址，且 `port` 是整数端口号或服务名，Bash 会尝试打开相应的 UDP 套接字。

#### 3.6.1 重定向输入

重定向输入会打开名称由 `word` 扩展结果得到的文件，用于在文件描述符 `n` 上读取；如果未指定 `n`，则在标准输入（文件描述符 0）上读取。
> 即
> - `命令 < 文件` 命令读取文件内容
> - `< 文件 命令` 标准输入读取文件内容后，传递到命令

#### 3.6.2 重定向输出

重定向输出会打开名称由 `word` 扩展结果得到的文件，用于在文件描述符 `n` 上写入；如果未指定 `n`，则在标准输出（文件描述符 1）上写入。如果文件不存在，则创建它；如果文件已存在，则将其截断为零长度。

重定向输出的一般格式为：

```bash
[n]>[|]word
```

- 如果重定向运算符是 `>`，并且 `set` 内建命令的 `noclobber` 选项已启用，那么当 `word` 扩展结果所命名的文件存在且是常规文件时，重定向失败。

- 如果重定向运算符是 `>|`，或者重定向运算符是 `>` 且 `set` 内建命令的 `noclobber` 选项未启用，则即使 `word` 命名的文件存在，Bash 也会尝试重定向。
    > 即，此时 `>` 将重定向的数据覆盖写入文件。如果指定的文件不存在，则创建。  
    > - 权限为 `rw-rw-rw-` (`0666`)

```sh
if ! 命令 >/dev/null 2>&1; then
```
- 将命令的标准输出重定向到黑洞丢弃，将标准错误重定向到标准输出（当前为黑洞丢弃）
- 使用命令的返回状态码进行判断


#### 3.6.6 Here 文档 —— 使用定界符标记的无引号字符串

这种类型的重定向指示 shell 从当前源读取输入，直到读取到仅包含 `delimiter` 的一行（没有尾随空白）。在此之前的全部行随后成为某个命令的标准输入（如果指定了 `n`，则为文件描述符 `n`）。

Here 文档的格式为：

```bash
[n]<<[-]word
        here-document
delimiter
```

```sh
命令 << 自定义结束符
	文档内容
自定义结束符
```

示例

```sh
cat <<END | while read LINE; do echo "$LINE"; sleep 0.1; done
END

while read LINE; do echo "$LINE"; sleep 0.1; done <<END
END
```

#### 3.6.7 Here 字符串

Here 文档的一种变体，格式为：

```bash
[n]<<< word
```

```sh
# 末尾包含换行符
命令 <<< '字符串'
``` 

#### 3.6.8 复制文件描述符

重定向运算符

```bash
[n]<&word
```

用于复制输入文件描述符。如果未指定 `n`，则使用标准输入（文件描述符 0）。

运算符

```bash
[n]>&word
```

类似地用于复制输出文件描述符。如果未指定 `n`，则使用标准输出（文件描述符 1）。

```sh
# fd2 复制 fd1 的输出文件描述符，此时 fd2 与 fd1 指向相同文件
2>&1
```

#### 3.6.10 打开用于读写的文件描述符

重定向运算符

```bash
[n]<>word
```

打开名称由 `word` 扩展结果得到的文件，用于在文件描述符 `n` 上读写；如果未指定 `n`，则在文件描述符 0 上读写。如果文件不存在，则创建它。（`n` 得到 `word` 的读写文件描述符）

## 4. Shell 内建命令

### 4.1 Bourne Shell 内建命令

https://www.gnu.org/software/bash/manual/html_node/Bourne-Shell-Builtins.html


#### eval

```sh
eval [arguments]
```

`arguments` 会用空格分隔并拼接成一条命令。Bash 随后读取并执行该命令，并将其退出状态作为 `eval` 的退出状态返回。如果没有参数或只有空参数，返回状态为零。

#### exec

```sh
exec [-cl] [-a name] [command [arguments]]
```

- 如果提供 `command`，它会替换 shell，而不创建新进程。`command` 不能是 shell 内建命令或函数。

- `arguments` 成为 `command` 的参数。

- 如果提供 `-l` 选项，shell 会在传递给 `command` 的第零个参数开头放置一个短横线。这就是 `login` 程序所做的。

- `-c` 选项使 `command` 在空环境中执行。

- 如果提供 `-a`，shell 将 `name` 作为第零个参数传递给 `command`。

如果由于某种原因无法执行 `command`，非交互式 shell 会退出，除非启用 `execfail` shell 选项。在这种情况下，它返回非零状态。如果文件无法执行，交互式 shell 返回非零状态。如果 `exec` 失败，子 shell 无条件退出。

如果未指定 `command`，可以使用重定向影响当前 shell 环境。如果没有重定向错误，返回状态为零；否则返回状态非零。

#### exit

```sh
exit [n]
```

退出 shell，并向 shell 的父进程返回状态 `n`。如果省略 `n`，退出状态为最后执行命令的退出状态。shell 终止前会执行 `EXIT` 上的任何 trap。

#### export

```sh
export [-fn] [-p] [name[=value]]
```

将每个 `name` 标记为要传递给后续执行命令的环境。如果提供 `-f` 选项，`name` 指 shell 函数；否则名称指 shell 变量。

`-n` 选项表示取消导出每个名称：不再将其标记为导出。如果未提供 `name`，或仅提供 `-p` 选项，`export` 会在标准输出上显示所有已导出变量的名称列表。同时使用 `-p` 和 `-f` 会显示已导出的函数。`-p` 选项以可重用为输入的格式显示输出。

`export` 允许在导出或取消导出变量的同时，通过在变量名后跟 `=value` 来设置变量的值。这会在修改导出属性的同时将变量值设置为 `value`。

返回状态为零，除非提供无效选项、某个名称不是有效 shell 变量名，或 `-f` 与不是 shell 函数的名称一起提供。

#### test, `[`

```sh
test expr
```

计算条件表达式 `expr` 并返回状态 0（真）或 1（假）。每个运算符和操作数必须是单独参数。表达式由 [Bash 条件表达式] 中描述的基本项组成。

表达式可使用以下运算符组合，按优先级递减列出。求值取决于参数数量；见下文。当有五个或更多参数时，`test` 使用运算符优先级。

- `! expr`  
  如果 `expr` 为假，则为真。
- `( expr )`  
  返回 `expr` 的值。可用于覆盖正常运算符优先级。
- `expr1 -a expr2`  
  如果 `expr1` 和 `expr2` 都为真，则为真。
- `expr1 -o expr2`  
  如果 `expr1` 或 `expr2` 为真，则为真。

### 4.2 Bash 内建命令

## 5. Shell 变量

### 5.1 Bourne Shell 变量

https://www.gnu.org/software/bash/manual/html_node/Bourne-Shell-Variables.html

Bash 以与 Bourne shell 相同的方式使用某些 shell 变量。在某些情况下，Bash 会为变量分配默认值。

- `CDPATH`  
    以冒号分隔的目录列表，用作 `cd` 内建命令的搜索路径。

- `HOME`  
    当前用户的主目录；`cd` 内建命令的默认值。该变量的值也用于波浪号展开（见“波浪号展开”）。

- `IFS`  
    用于分隔字段的字符列表；当 shell 在展开过程中拆分单词时，以及 `read` 内建命令将行拆分为单词时使用。有关单词拆分的说明，请参阅“单词拆分”。
    > 常见的替代空格混淆变量 
    - `${IFS}`
    - `$IFS$9`

- `PATH`  
    以冒号分隔的目录列表，shell 在其中查找命令。`PATH` 值中的零长度（空）目录名表示当前目录。空目录名可能表现为两个相邻冒号，或开头或结尾的冒号。默认路径取决于系统，由安装 `bash` 的管理员设置。常见值为 `"/usr/local/bin:/usr/local/sbin:/usr/bin:/usr/sbin:/bin:/sbin"`。
    > 命令目录

- `PS1`  
    主提示符字符串。默认值为 `\s-\v\$ `。关于显示 `PS1` 前展开的转义序列完整列表，请参阅“控制提示符”。
    > 即，终端的提示字符串 `hacker@dojo:~$`

## 6. bash 功能

### 6.1 调用 Bash

https://www.gnu.org/software/bash/manual/html_node/Special-Parameters.html

```sh
bash [long-opt] [-ir] [-abefhkmnptuvxdBCDHP] [-o option]
    [-O shopt_option] [argument ...]
bash [long-opt] [-abefhkmnptuvxdBCDHP] [-o option]
    [-O shopt_option] -c string [argument ...]
bash [long-opt] -s [-abefhkmnptuvxdBCDHP] [-o option]
    [-O shopt_option] [argument ...]
```

还有一些单字符选项可以在调用时提供，但 `set` 内建命令不支持这些选项。

- `-c`  
    从第一个非选项参数 `command_string` 读取并执行命令，然后退出。如果 `command_string` 之后还有参数，则第一个参数赋值给 `$0`，其余参数赋值给位置参数。对 `$0` 的赋值设置 shell 的名称，该名称用于警告和错误消息。

- `-i`  
    强制 shell 以交互方式运行。交互式 shell 在“交互式 Shell”中描述。

- `-r`  
    使 shell 成为受限 shell（参见“受限 Shell”）。

- `-s`  
    如果存在此选项，或者在选项处理之后没有剩余参数，则 Bash 从标准输入读取命令。此选项允许在调用交互式 shell 时或通过管道读取输入时设置位置参数。
    > 将残留设置为参数，并不尝试执行

### 6.4 Bash 条件表达式

条件表达式由 `[[` 复合命令（参见 [条件结构]）以及 `test` 和 `[` 内建命令（参见 [Bourne Shell 内建命令]）使用。

除非另有说明，操作文件的初等表达式遵循符号链接，并操作链接目标，而不是链接本身。

- `-a file`  
    若 `file` 存在则为真。

- `-d file`  
    若 `file` 存在且为目录则为真。

- `-h file`  
    若 `file` 存在且为符号链接则为真。
    > 查看是否为符号链接

## 10. 安装 Bash

### 10.8 可选特性

Bash 的 `configure` 有许多 `--enable-feature` 选项，其中 `feature` 表示 Bash 的可选部分。还有若干 `--with-package` 选项，其中 `package` 类似于 `bash-malloc` 或 `afs`。要关闭默认使用的某个包，请使用 `--without-package`。要配置 Bash 不启用默认启用的某项特性，请使用 `--disable-feature`。

以下是 Bash `configure` 可识别的 `--enable-` 和 `--with-` 选项的列表。

- `--enable-dev-fd-stat-broken`  
    如果对 `/dev/fd/N` 调用 `stat` 返回的结果与对文件描述符 `N` 调用 `fstat` 返回的结果不同，请提供此选项以启用变通方案。这会影响测试文件属性的条件命令。

- `--enable-net-redirections`  
    这会启用重定向中使用 `/dev/tcp/host/port` 和 `/dev/udp/host/port` 形式文件名时的特殊处理（参见“重定向”）。
    > bash 重定向设备作为可选功能，而可被关闭