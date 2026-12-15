https://www.man7.org/linux/man-pages/man1/ltrace.1.html

# `ltrace(1)` — Linux 手册页

## 名称

`ltrace` - 库调用跟踪器

## 概要

```text
ltrace [-e filter|-L] [-l|--library=library_pattern] [-x filter]
       [-S] [-b|--no-signals] [-i] [-w|--where=nr] [-r|-t|-tt|-ttt] [-T]
       [[-F|--config] pathlist] [-A maxelts] [-s strsize] [-d|--max-depth
       maxdepth] [-C|--demangle] [-a|--align column] [-n|--indent nr]
       [-o|--output filename] [-D|--debug mask] [-u username] [-f] [-p
       pid] [[--] command [arg ...]]

ltrace -c [-e filter|-L] [-l|--library=library_pattern] [-x
filter] [-S] [-o|--output filename] [-f] [-p pid] [[--] command
[arg ...]]

ltrace -V|--version

ltrace -h|--help
```

## 描述

`ltrace` 是一个程序，它简单地运行指定的 `command` 直到其退出。它截获并记录被执行进程调用的动态库调用，以及该进程接收到的信号。它还可以截获并打印程序执行的系统调用。

其用法与 “strace(1)” 非常相似。

`ltrace` 显示被调用函数和系统调用的参数。为了确定每个函数有哪些参数，它需要函数原型的外部声明。这些声明存储在称为“原型库”的文件中——关于这些文件的语法细节，见 `ltrace.conf(5)`。要了解 `ltrace` 如何查找原型库，请参见“原型库发现”一节。

## 选项

- `-a`, `--align` `column`  
    将返回值对齐到特定 `column`（默认列为屏幕宽度的 `5/8`）。

- `-A` `maxelts`  
    在用一个省略号（`"..."`）抑制其余元素之前，要打印的数组元素最大数量。

- `-b`, `--no-signals`  
    禁用打印被跟踪进程接收到的信号。

- `-c`  
    统计每个库调用的时间和调用次数，并在程序退出时报告摘要。

- `-C`, `--demangle`  
    将低层符号名解码（反修饰）为用户级名称。除了去除系统使用的任何前导下划线前缀外，这还使 C++ 函数名可读。

- `-d`, `--max-depth` `maxdepth`  
    在用省略号（`"..."`）抑制其余内容之前，递归结构指针展开的最大深度。

- `-D`, `--debug` `mask`  
    显示 `ltrace` 自身的调试输出。`mask` 是一个数字，描述应显示哪些调试消息。使用 `-Dh` 选项可查看哪些值可用，但请注意，目前唯一可靠的调试掩码是 `77`，它会显示所有调试消息。

- `-e` `filter`  
    一个限定表达式，用于修改要跟踪哪些库调用（即通过 `PLT` 槽进行的调用，通常是从主二进制文件到库的调用，或库间调用）。用法示例和语法说明见下文“过滤器规范”和“过滤器表达式”两节。如果命令行中出现多个 `-e` 选项，则跟踪匹配其中任一选项的库调用。如果未给出 `-e`，则假定 `@MAIN` 为默认值。

- `-f`  
    跟踪当前被跟踪进程因 `fork(2)` 或 `clone(2)` 系统调用而创建的子进程。新进程会被立即附加。

- `-F`, `--config` `pathlist`  
    包含一个以冒号分隔的路径列表。如果路径指向目录，则在搜索原型库时会考虑该目录（见“原型库发现”一节）。如果指向文件，则该文件会被隐式导入到所有已加载的原型库中。

- `-h`, `--help`  
    显示 `ltrace` 选项摘要并退出。

- `-i`  
    打印库调用发生时的指令指针。

- `-l`, `--library` `library_pattern`  
    仅显示对由匹配 `library_pattern` 的库所实现函数的调用。这相当于为 `library_pattern` 指定的库中实现的每个符号都指定一个 `-e`。可使用此选项的多个实例指定多个库模式。`library_pattern` 的用法示例和语法说明见下文“过滤器规范”和“过滤器表达式”两节。

    注意，虽然此选项选择可能指向所选库的调用，但并不能保证调用不会因 `LD_PRELOAD` 或依赖顺序等原因被定向到别处。如果要确保给定库中的符号确实被调用，请改用 `-x @library_pattern`。

- `-L`  
    当未给出 `-e` 选项时，不要假定默认行为为 `@MAIN`。实际上，这意味着不会跟踪库调用。

- `-n`, `--indent` `nr`  
    按调用嵌套的每一层，将跟踪输出缩进 `nr` 个空格。使用此选项可使程序流程可视化易于跟随。它也会无用地缩进那些永不返回的函数，例如 C++ 运行时中用于抛出异常的辅助函数。

- `-o`, `--output` `filename`  
    将跟踪输出写入文件 `filename`，而不是写入 `stderr`。

- `-p` `pid`  
    附加到进程 ID 为 `pid` 的进程并开始跟踪。此选项可与传递要执行的命令一起使用。通过传递多个 `-p` 选项，可以附加到多个进程。

- `-r`  
    为跟踪的每一行打印相对时间戳。这会记录连续行开始之间的时间差。

- `-s` `strsize`  
    指定要打印的最大字符串大小（默认值为 `32`）。

- `-S`  
    显示系统调用以及库调用。

- `-t`  
    为跟踪的每一行添加一天中的时间前缀。

- `-tt`  
    如果给出两次，打印的时间将包括微秒。

- `-ttt`  
    如果给出三次，打印的时间将包括微秒，并且前导部分将打印为自纪元以来的秒数。

- `-T`  
    显示每次调用内部花费的时间。这会记录每次调用开始与结束之间的时间差。

- `-u` `username`  
    使用 `username` 的用户 ID、组 ID 和补充组运行命令。此选项仅在以 `root` 运行时有用，并可正确执行 `setuid` 和/或 `setgid` 二进制文件。

- `-w`, `--where` `nr`  
    为每个被跟踪函数显示 `nr` 个栈帧的回溯。此选项仅在编译时启用了 `elfutils` 或 `libunwind` 支持时才启用。

- `-x` `filter`  
    一个限定表达式，用于修改要跟踪哪些符号表入口点（这些通常是对库或主二进制文件内部的调用，不过由 `-e` 跟踪的 `PLT` 调用也会落在入口点上）。用法示例和语法说明见下文“过滤器规范”和“过滤器表达式”两节。如果命令行中出现多个 `-x` 选项，则跟踪匹配其中任一选项的符号。如果未给出 `-x`，则不跟踪任何入口点。

- `-V`, `--version`  
    显示 `ltrace` 的版本号并退出。

## 过滤器规范

过滤器通过 `-l`、`-e` 和 `-x` 选项指定。简而言之，它们表示：

`-x` 表示“显示哪些调用这些符号（包括本地调用）”

`-e` 表示“显示哪些调用这些符号（仅库间调用）”

`-l` 表示“显示哪些调用进入此库”

假设我有一个库，其头文件为 `tstlib.h`：

```c
void func_f_lib(void);
void func_g_lib(void);
```

其实现为 `tstlib.c`：

```c
#include "tstlib.h"
void func_f_lib(void)
{
    func_g_lib();
}
void func_g_lib(void)
{
}
```

假设我有一个使用此库的可执行文件，定义如下 `tst.c`：

```c
#include "tstlib.h"
void func_f_main(void)
{
}
void main(void)
{
    func_f_main();
    func_f_lib();
}
```

如果链接时不使用 `-Bsymbolic`，内部 `func_g_lib()` 调用会像外部调用一样使用 `PLT`，因此 `ltrace` 输出：

```console
$ ltrace -x 'func*' -L ./tst
func_f_main()                             = <void>
func_f_lib@tstlib.so( <unfinished ...>
func_g_lib@tstlib.so()                    = <void>
<... func_f_lib resumed> )                = <void>
+++ exited (status 163) +++
```

```console
$ ltrace -e 'func*' ./tst
tst->func_f_lib( <unfinished ...>
tstlib.so->func_g_lib()                   = <void>
<... func_f_lib resumed> )                = <void>
+++ exited (status 163) +++
```

```console
$ ltrace -l tstlib.so ./tst
tst->func_f_lib( <unfinished ...>
tstlib.so->func_g_lib()                   = <void>
<... func_f_lib resumed> )                = <void>
+++ exited (status 163) +++
```

相比之下，如果链接时使用 `-Bsymbolic`，则内部 `func_g_lib()` 调用会绕过 `PLT`，`ltrace` 输出：

```console
$ ltrace -x 'func*' -L ./tst
func_f_main() = <void>
func_f_lib@tstlib.so( <unfinished ...>
func_g_lib@tstlib.so()                    = <void>
<... func_f_lib resumed> )                = <void>
+++ exited (status 163) +++
```

```console
$ ltrace -e 'func*' ./tst
tst->func_f_lib()                         = <void>
+++ exited (status 163) +++
```

```console
$ ltrace -l tstlib.so ./tst
tst->func_f_lib()                         = <void>
+++ exited (status 163) +++
```

## 过滤器表达式

过滤器表达式是一串基于 glob 或 regexp 的规则，用于从进程使用的库中挑选要跟踪的符号。大部分内容很直观，因此举例来说，以下表达式会跟踪对 `malloc` 和 `free` 的调用，但不跟踪由 `libc` 完成的那些调用：

`-e malloc+free-@libc.so*`

这读作：跟踪 `malloc` 和 `free`，但不要跟踪任何来自 `libc` 的内容。半形式化地说，上述示例的语法大致如下：

`{[+-][symbol_pattern][@library_pattern]}`

`symbol_pattern` 用于匹配符号名，`library_pattern` 用于匹配库 `SONAME`。两者都隐式为 glob，但也可以是正则表达式（见下文）。glob 语法支持元字符 `*` 和 `?` 以及字符类，类似于基本 `bash` glob 所支持的。`^` 和 `$` 分别被识别为给定名称的开头和结尾。

`symbol_pattern` 和 `library_pattern` 都必须匹配整个名称。如果你只想匹配名称的一部分，请根据情况用一两个 `*` 将其包围。例外是，如果完全未提及模式，则相当于对应模式为 `*`。（因此 `malloc` 实际上是 `malloc@*`，而 `@libc.*` 实际上是 `*@libc.*`。）

对于没有显式 `SONAME` 的库，取 basename 作为 `SONAME`。这同样适用于主二进制文件：`/bin/echo` 的隐式 `SONAME` 为 `echo`。除此之外，特殊库模式 `MAIN` 总是匹配主二进制文件中的符号，而从不匹配实际 `SONAME` 为 `MAIN` 的库（要匹配后者，请使用例如 `^MAIN` 或 `[M]AIN`）。

如果符号或库模式被斜杠包围（`/like this/`），则它被视为正则表达式。作为简写，不必写 `/x/@/y/`，可以写 `/x@y/`。

如果库模式以斜杠开头，则它不是 `SONAME` 表达式，而是路径表达式，并与库路径名匹配。

第一条规则可以没有符号，此时假定为 `+`。另一方面，如果第一条规则带有 `-` 符号，则相当于在它前面还有一条 `@` 规则，其效果是跟踪给定规则的补集。

上述规则用于构造被跟踪符号的集合。每个候选符号都会依次通过上述规则链。最初，符号是*未标记*的。如果它匹配 `+` 规则，则变为*已标记*；如果匹配 `-` 规则，则再次变为*未标记*。如果应用所有规则后符号为*已标记*，则它将被跟踪。

## 原型库发现

当一个库被映射到被跟踪进程的地址空间时，`ltrace` 需要知道该库实现的函数的原型是什么。对于 `ltrace` 而言，原型实际上比单纯的类型签名要多一点：它还包括各个参数和返回值的格式化。这些原型存储在称为原型库的文件中。

库被映射后，`ltrace` 会找出其 `SONAME`。然后它会查找名为 `SONAME.conf` 的文件——例如，`libc.so.6` 的原型库会位于名为 `libc.so.6.conf` 的文件中。找到此类文件后（关于 `ltrace` 在哪里查找这些文件的更多信息见下文），`ltrace` 会读取其中存储的所有原型。当命中符号表入口点（例如由 `-x` 跟踪的那些）时，会在与命中发生所在库对应的原型库中查找原型。当命中库调用（例如由 `-e` 和 `-l` 跟踪的那些）时，会在为给定进程加载的所有原型库中查找原型。这是必要的，因为库调用是在调用者库的 `PLT` 表中被跟踪的，但原型是在被调用者库中描述的。

如果库没有 `SONAME`，则改为考虑库文件的 basename。对于主程序二进制文件，也同样考虑 basename（例如，`/bin/echo` 的原型库会称为 `echo.conf`）。如果找不到与 soname 对应的名称（例如 `libc.so.6.conf`），并且所考虑的模块是共享库，`ltrace` 还会尝试部分匹配。`ltrace` 会逐个剪掉句点后的部分并重试搜索，直到找到原型库，或只剩下 `X.so`。因此会考虑 `libc.so.conf`，但不会考虑 `libc.conf`。

查找原型库时，`ltrace` 可能会查看多个目录。在 Linux 上，这些目录是 `$XDG_CONFIG_HOME/ltrace`、`$HOME/.ltrace`、`$XDG_CONFIG_DIRS` 中每个 `X` 对应的 `X/ltrace`，以及 `/usr/share/ltrace`。如果环境变量 `XDG_CONFIG_HOME` 未定义，`ltrace` 会改为查看 `$HOME/.config/ltrace`。

还有一种加载旧式配置文件的机制。如果 `$HOME/.ltrace.conf` 存在，它会被导入到每个已加载的原型库中。`/etc/ltrace.conf` 同理。如果两者都存在，则两者都会被导入，并且会先查阅 `$HOME/.ltrace.conf`，再查阅 `/etc/ltrace.conf`。

如果 `-F` 包含任何目录，则这些目录会以上述系统目录为优先进行搜索，顺序与它们在 `-F` 中提到的顺序相同。`-F` 中传递的任何文件都会类似上述旧式配置文件被导入，并且先于它们。

关于 `ltrace` 原型库文件的语法细节，见 `ltrace.conf(5)`。

## 缺陷

它拥有 “strace(1)” 中所述的大部分缺陷。

它只能在 Linux 和某些架构上工作。

如果你想报告缺陷，请向邮件列表（`ltrace-devel@lists.alioth.debian.org`）发送消息，或者如果你使用的是 Debian GNU/Linux 发行版，请使用 `reportbug(1)` 程序。

## 文件

- `/etc/ltrace.conf`  
    系统配置文件。

- `~/.ltrace.conf`  
    个人配置文件，覆盖 `/etc/ltrace.conf`。

## 作者

- Juan Cespedes `<cespedes@debian.org>`
- Petr Machata `<pmachata@redhat.com>`

## 另见

“ltrace.conf(5)”、 “strace(1)”、 “ptrace(2)”

## 版本说明

本页是 `ltrace`（库调用跟踪器）项目的一部分。项目信息可在 ⟨<http://ltrace.org/>⟩ 找到。如果对本手册页有错误报告，见 ⟨<http://ltrace.org/>⟩。本页于 2026-12-13 从项目上游 `Git` 仓库 ⟨<https://gitlab.com/cespedes/ltrace.git>⟩ 获取。（当时仓库中找到的最新提交日期为 2026-08-25。）如果你发现此 `HTML` 版本页面有渲染问题，或认为有更好或更更新的页面来源，或对本 `COLOPHON` 中的信息（该信息*不*属于原始手册页）有更正或改进，请发送邮件至 `man-pages@man7.org`。

2013 年 1 月 `LTRACE(1)`