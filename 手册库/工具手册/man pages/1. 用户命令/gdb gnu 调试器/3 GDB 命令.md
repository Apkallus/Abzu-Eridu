https://sourceware.org/gdb/current/onlinedocs/gdb#Commands

## 3 `GDB` 命令

你可以把 `GDB` 命令缩写为命令名的前几个字母，前提是该缩写无歧义；还可以只输入 `RET` 来重复某些 `GDB` 命令。你也可以使用 `TAB` 键让 `GDB` 补全命令中某个单词的剩余部分（如果存在多个可能项，则显示可用选项）。

- “命令语法”  
    如何向 `GDB` 给出命令

- “命令设置”  
    如何更改命令的默认行为

- “补全”  
    命令补全

- “文件名参数”  
    作为命令参数的文件名

- “命令选项”  
    命令选项

- “帮助”  
    如何向 `GDB` 请求帮助

### 3.1 命令语法

`GDB` 命令是单行输入，长度没有限制。它以命令名开头，后面跟参数，参数含义取决于命令名。例如，命令 `step` 接受一个参数，表示单步执行的次数，如 `step 5`。你也可以不带参数使用 `step` 命令。有些命令不允许任何参数。

`GDB` 命令名通常可以截断，前提是该缩写无歧义。其他可能的命令缩写会在各命令的文档中列出。某些情况下，甚至允许有歧义的缩写；例如，`s` 被特别定义为等价于 `step`，尽管还有其他命令名以 `s` 开头。你可以把缩写作为 `help` 命令的参数来测试它们。

向 `GDB` 输入空行（只按 `RET`）表示重复上一条命令。某些命令（例如 `run`）不会以这种方式重复；这些命令如果无意中重复可能引起麻烦，而且你也不太可能想重复它们。用户定义命令可以禁用此功能；参见 `dont-repeat`。

`list` 和 `x` 命令在用 `RET` 重复时，会构造新参数，而不是完全按输入原样重复。这便于扫描源代码或内存。

`GDB` 还可以以另一种方式使用 `RET`：对冗长输出进行分页，类似常见实用程序 `more`（参见 “屏幕大小”）。由于在这种情况下很容易多按一次 `RET`，`GDB` 会在任何产生此类显示的命令之后禁用命令重复。

从 `#` 到行尾的任何文本都是注释；它不起作用。这主要用于命令文件（参见 “命令文件”）。

`Ctrl-o` 绑定可用于重复复杂的命令序列。此命令像 `RET` 一样接受当前行，然后从历史记录中取出相对于当前行的下一行进行编辑。

### 3.2 命令设置

许多命令会根据命令特定的变量或设置改变行为。这些设置可以用 `set` 子命令更改。例如，`print` 命令（参见 “检查数据”）会根据可用 `set print elements NUMBER-OF-ELEMENTS` 和 `set print array-indexes` 等命令更改的设置，以不同方式打印数组。

你可以在 `GDB` 启动时加载的 gdbinit 文件中按偏好更改这些设置。参见 “启动”。

这些设置也可以在调试会话期间交互式更改。例如，要更改打印数组元素的上限，可以这样做：

```gdb
(gdb) set print elements 10
(gdb) print some_array
$1 = {0, 10, 20, 30, 40, 50, 60, 70, 80, 90...}
```

上面的 `set print elements 10` 命令将打印元素数量从默认的 200 改为 10。如果你只打算让这个 10 的限制用于打印 `some_array`，那么必须用 `set print elements 200` 将限制恢复为 200。

有些命令允许用命令选项覆盖设置。例如，`print` 命令支持许多选项，可覆盖由 `set print` 子命令设置的相关全局打印设置。参见 “打印选项”。上面的示例可以重写为：

```gdb
(gdb) print -elements 10 -- some_array
$1 = {0, 10, 20, 30, 40, 50, 60, 70, 80, 90...}
```

或者，你可以使用 `with` 命令临时更改设置，持续时间为一次命令调用。

- 
    ```gdb
    with setting [value] [-- command]
    w setting [value] [-- command]
    ```

    在 `command` 执行期间，临时将 `setting` 设置为 `value`。

    `setting` 是任何可以用 `set` 子命令更改的设置。`value` 是在运行 `command` 时赋给 `setting` 的值。

    如果未提供 `command`，则重复最后执行的命令。

    如果提供了 `command`，它必须前面有双破折号（`--`）分隔符。这是必需的，因为某些设置接受自由格式参数，例如表达式或文件名。

    例如，命令

    ```gdb
    (gdb) with print array on -- print some_array
    ```

    等价于以下 3 条命令：

    ```gdb
    (gdb) set print array on
    (gdb) print some_array
    (gdb) set print array off
    ```

    当你想在运行用户定义命令、或 Python 或 Guile 中定义的命令时覆盖某个设置，`with` 命令特别有用。参见 “扩展 `GDB`”。

    ```gdb
    (gdb) with print pretty on -- my_complex_command
    ```

    要针对同一命令更改多个设置，可以嵌套 `with` 命令。例如，`with language ada -- with print elements 10` 临时将语言更改为 Ada，并设置数组和字符串的打印元素限制为 10。

### 3.3 命令补全

如果只有一种可能，`GDB` 可以为你补全命令中某个单词的剩余部分；它还可以随时显示命令中下一个单词的有效可能性。这适用于 `GDB` 命令、`GDB` 子命令、命令选项以及程序中的符号名。

每当你想让 `GDB` 补全单词的剩余部分时，按 `TAB` 键。如果只有一种可能，`GDB` 会补全该单词，并等待你完成命令（或按 `RET` 输入）。例如，如果你输入

```gdb
(gdb) info bre<TAB>
```

`GDB` 会补全单词 `breakpoints` 的剩余部分，因为这是唯一以 `bre` 开头的 `info` 子命令：

```gdb
(gdb) info breakpoints
```

此时你可以按 `RET` 运行 `info breakpoints` 命令，或者如果 `breakpoints` 看起来不像你预期的命令，可以退格并输入其他内容。（如果你一开始就确定想要 `info breakpoints`，不妨在 `info bre` 之后直接按 `RET`，利用命令缩写而不是命令补全。）

如果按 `TAB` 时下一个单词有多种可能，`GDB` 会响铃。你可以补充更多字符再试，或者再按一次 `TAB`；`GDB` 会显示该单词的所有可能补全。例如，你可能想在名称以 `make_` 开头的子程序上设置断点，但输入 `b make_<TAB>` 时 `GDB` 只是响铃。再次按 `TAB` 会显示程序中所有以这些字符开头的函数名，例如：

```gdb
(gdb) b make_<TAB>
```

`GDB` 响铃；再次按 `TAB` 可看到：

```log
make_a_section_from_file     make_environ
make_abs_section             make_function_type
make_blockvector             make_pointer_type
make_cleanup                 make_reference_type
make_command                 make_symbol_completion_list
(gdb) b make_
```

显示可用可能性后，`GDB` 会复制你的部分输入（示例中为 `b make_`），以便你完成命令。

如果你尝试补全的命令期望后面跟关键字或数字，那么 `NUMBER` 会显示在可用补全中，例如：

```gdb
(gdb) print -elements <TAB><TAB>
NUMBER     unlimited
(gdb) print -elements 
```

这里，该选项期望一个数字（例如 `100`），而不是字面量 `NUMBER`。此类元语法参数总是大写显示。

如果你只想先看到备选列表，可以按 `M-?` 而不是按两次 `TAB`。`M-?` 表示 `META ?`。你可以按住键盘上指定为 `META` 的键（如果有）同时输入 `?`，或者输入 `ESC` 后跟 `?`。

如果可能补全的数量很大，`GDB` 会打印它已收集的列表，并显示一条消息，表明列表可能被截断。

```gdb
(gdb) b m<TAB><TAB>
main
<... 其余可能的补全 ...>
*** 列表可能被截断，已达到 max-completions。***
(gdb) b m
```

此行为可通过以下命令控制：

- 
    ```gdb
    set max-completions limit
    set max-completions unlimited
    ```

    设置补全候选的最大数量。`GDB` 收集到这么多候选后就会停止寻找更多补全。这在补全函数名等内容时很有用，因为收集所有可能候选可能很耗时。默认值为 `200`。值为零会禁用 tab 补全。注意，设置无限制或非常大的限制会使补全变慢。

- `show max-completions`  
    显示 `GDB` 在补全期间将收集并显示的最大候选数量。

有时你需要的字符串逻辑上是一个“单词”，但可能包含括号或其他 `GDB` 通常排除在其单词概念之外的字符。为了让单词补全在这种情况下工作，你可以在 `GDB` 命令中用 `'`（单引号）将单词括起来。

一个可能需要这样做的情况是：输入涉及带模板参数的 `C++` 符号名的表达式。这是因为在补全表达式时，`GDB` 会把 `<` 字符视为单词分隔符，假定它是小于比较运算符（参见 “C 和 `C++` 运算符”）。

例如，当你想用 `print` 或 `call` 命令交互式调用 `C++` 模板函数时，可能需要区分你指的是为 `int` 特化的 `name` 版本 `name<int>()`，还是为 `float` 特化的版本 `name<float>()`。在这种情况下使用单词补全功能时，请在函数名开头输入单引号 `'`。这会提醒 `GDB`：当你按 `TAB` 或 `M-?` 请求单词补全时，它可能需要考虑比平常更多的信息：

```gdb
(gdb) p 'func<M-?
func<int>()    func<float>()
(gdb) p 'func<
```

然而，在设置断点时（参见 “位置说明”），通常不需要在函数名前输入引号，因为 `GDB` 知道你希望在函数上设置断点：

```gdb
(gdb) b func<M-?
func<int>()    func<float>()
(gdb) b func<
```

即使输入 `C++` 重载函数名（同一函数的多个定义，按参数类型区分）也是如此。例如，当你想设置断点时，不需要区分你指的是接受 `int` 参数的 `name` 版本 `name(int)`，还是接受 `float` 参数的版本 `name(float)`。

```gdb
(gdb) b bubble(M-?
bubble(int)    bubble(double)
(gdb) b bubble(douM-?
bubble(double)
```

关于其他需要引用的场景，参见 “引用名称”。

关于重载函数的更多信息，参见 “`C++` 表达式”。你可以使用命令 `set overload-resolution off` 禁用重载解析；参见 “`GDB` 的 `C++` 特性”。

在补全表达式中对结构体字段进行查找时，`GDB` 还会尝试[^3]将补全限制为左侧类型中可用的字段名：

```gdb
(gdb) p gdb_stdout.M-?
magic                to_fputs             to_rewind
to_data              to_isatty            to_write
to_delete            to_put               to_write_async_safe
to_flush             to_read
```

这是因为 `gdb_stdout` 是类型为 `struct ui_file` 的变量，该类型在 `GDB` 源代码中定义如下：

```c
struct ui_file
{
   int *magic;
   ui_file_flush_ftype *to_flush;
   ui_file_write_ftype *to_write;
   ui_file_write_async_safe_ftype *to_write_async_safe;
   ui_file_fputs_ftype *to_fputs;
   ui_file_read_ftype *to_read;
   ui_file_delete_ftype *to_delete;
   ui_file_isatty_ftype *to_isatty;
   ui_file_rewind_ftype *to_rewind;
   ui_file_put_ftype *to_put;
   void *to_data;
}
```

### 3.4 文件名作为命令参数

将文件名（或目录名）作为参数传递给命令时，如果文件名参数不包含任何空白、双引号或单引号，那么对于所有命令，文件名都可以写成简单字符串，例如：

```gdb
(gdb) file /path/to/some/file
```

如果文件名确实包含空白、双引号或单引号，那么 `GDB` 有两种格式化这些文件名的方法；使用哪种格式取决于正在使用哪个命令。

大多数 `GDB` 命令不要求也不支持引用和转义。这些命令会把命令名之后、非命令选项的任何文本（参见 “命令选项”）当作文件名，即使文件名包含空白或引号字符。在以下示例中，用户正在将 `/path/that contains/two spaces/` 添加到自动加载安全路径（参见 `add-auto-load-safe-path`）：

```gdb
(gdb) add-auto-load-safe-path /path/that contains/two spaces/
```

少数命令要求包含空白或引号字符的文件名要么加引号，要么用反斜杠转义特殊字符。支持这种风格的命令在手册中会如此标记；任何未标记为接受文件名参数引用和转义的命令，都不接受这种文件名参数风格。

例如，要用 `file` 命令（参见 “指定文件的命令”）加载文件 `/path/with spaces/to/a file`，可以用反斜杠转义空白字符：

```gdb
(gdb) file /path/with\ spaces/to/a\ file
```

或者，整个文件名可以用单引号或双引号括起来，此时不需要反斜杠，例如：

```gdb
(gdb) symbol-file "/path/with spaces/to/a file"
(gdb) exec-file '/path/with spaces/to/a file'
```

可以通过用反斜杠转义，在带引号的文件名中包含引号字符。例如，在双引号括起来的文件名中，双引号字符应使用反斜杠转义，但单引号字符不应转义。在单引号括起来的字符串中，单引号字符需要转义，但双引号字符不需要。字面反斜杠字符也可以通过用反斜杠转义来包含。

### 3.5 命令选项

有些命令接受以短横线开头的选项。例如 `print -pretty`。与命令名类似，你可以把 `GDB` 选项缩写为选项名的前几个字母，前提是该缩写无歧义；也可以使用 `TAB` 键让 `GDB` 补全选项中某个单词的剩余部分（如果存在多个可能项，则显示可用选项）。

有些命令把原始输入作为参数。例如，`print` 命令处理 `GDB` 支持的任何语言中的任意表达式。对于此类命令，因为原始输入可能以短横线开头，而该短横线会与选项或其缩写混淆，例如 `print -p`（是 `print -pretty` 的缩写，还是打印负的 `p`？），所以如果你指定任何命令选项，就必须使用双破折号（`--`）分隔符来表示选项结束。

有些选项被描述为接受一个参数，该参数可以是 `on` 或 `off`。这些称为*布尔选项*。与布尔设置命令类似——`on` 和 `off` 是典型值，但 `1`、`yes` 和 `enable` 中的任何一个也可用作“真”值，`0`、`no` 和 `disable` 中的任何一个也可用作“假”值。你也可以省略“真”值，因为默认隐含该值。

例如，以下命令等价：

```gdb
(gdb) print -object on -pretty off -element unlimited -- *myptr
(gdb) p -o -p 0 -e u -- *myptr
```

你可以通过在命令名后对 `-` 进行补全来发现某些命令接受的选项集。例如：

```gdb
(gdb) print -<TAB><TAB>
-address         -max-depth               -object          -static-members
-array           -memory-tag-violations   -pretty          -symbol
-array-indexes   -nibbles                 -raw-values      -union
-elements        -null-stop               -repeats         -vtbl
```

补全有时会提示某个选项期望哪种参数。例如：

```gdb
(gdb) print -elements <TAB><TAB>
NUMBER     unlimited
```

这里，该选项期望一个数字（例如 `100`），而不是字面量 `NUMBER`。此类元语法参数总是大写显示。

（关于使用 `print` 命令的更多内容，参见 “检查数据”。）

### 3.6 获取帮助

你始终可以使用 `help` 命令向 `GDB` 本身询问其命令的信息。

- `help`, `h`  
    可以不带参数使用 `help`（缩写为 `h`）来显示命名命令类别的简短列表：

    ```gdb
    (gdb) help
    命令类别列表：

    aliases -- 其他命令的用户定义别名
    breakpoints -- 使程序在特定点停止
    data -- 检查数据
    files -- 指定和检查文件
    internals -- 维护命令
    obscure -- 晦涩特性
    running -- 运行程序
    stack -- 检查栈
    status -- 状态查询
    support -- 支持设施
    tracepoints -- 在不停止程序的情况下跟踪程序执行
    user-defined -- 用户定义命令

    输入 "help" 后跟类别名可列出该类别中的命令。
    输入 "help" 后跟命令名可获取完整文档。
    如果命令名缩写无歧义，则允许使用缩写。
    (gdb)
    ```

- `help class`  
    使用某个通用帮助类别作为参数，可以获取该类别中各个命令的列表。如果命令有别名，别名会在命令名之后给出，以逗号分隔。如果别名有默认参数，别名的完整定义会在第一行之后给出。例如，以下是类别 `status` 的帮助显示：

    ```gdb
    (gdb) help status
    状态查询。

    命令列表：

    info, inf, i -- 用于显示被调试程序相关信息的通用命令
    info address, iamain  -- 描述符号 SYM 存储在何处。
      alias iamain = info address main
    info all-registers -- 列出所选栈帧的所有寄存器及其内容。
    ...
    show, info set -- 用于显示调试器相关信息的通用命令

    输入 "help" 后跟命令名可获取完整文档。
    如果命令名缩写无歧义，则允许使用缩写。
    (gdb)
    ```

- `help command`  
    以命令名作为 `help` 参数时，`GDB` 会显示一段关于如何使用该命令的简短说明。如果该命令有一个或多个别名，`GDB` 会先显示一行，包含命令名及其所有别名，以逗号分隔。这一行之后会给出所有具有默认参数的别名的完整定义。请求某个别名的帮助时，会显示被别名命令的文档。

    用户定义的别名可以选择使用 `document` 命令（参见 `document`）编写文档。这样 `GDB` 会认为该别名与被别名命令不同：该别名不会列在被别名命令的帮助输出中，请求该别名的帮助时会显示为该别名提供的文档，而不是被别名命令的文档。

- 
    ```gdb
    apropos [-v] regexp
    ```

    `apropos` 命令会在所有 `GDB` 命令和别名及其文档中搜索 `args` 中指定的正则表达式。它会打印所有找到的匹配项。可选标志 `-v` 表示 `verbose`，指示输出匹配命令的完整文档，并高亮文档中匹配 `regexp` 的部分。例如：

    ```gdb
    apropos alias
    ```

    结果为：

    ```log
    alias -- 定义一个新命令，它是现有命令的别名
    aliases -- 其他命令的用户定义别名
    ```

    而

    ```gdb
    apropos -v cut.*thread apply
    ```

    会产生以下输出；如果启用了样式，其中 `cut for 'thread apply` 会被高亮。

    ```log
    taas -- 对所有线程应用命令（忽略错误和空输出）。
    用法：taas COMMAND
    'thread apply all -s COMMAND' 的快捷方式

    tfaas -- 对所有线程的所有帧应用命令（忽略错误和空输出）。
    用法：tfaas COMMAND
    'thread apply all -s frame apply all -s COMMAND' 的快捷方式
    ```

- 
    ```gdb
    complete args
    ```

    `complete args` 命令列出命令开头所有可能的补全。使用 `args` 指定你希望补全的命令开头。例如：

    ```gdb
    complete i
    ```

    结果为：

    ```log
    if
    ignore
    info
    inspect
    ```

    这是供 `GNU Emacs` 使用的。

除了 `help`，你还可以使用 `GDB` 命令 `info` 和 `show` 查询程序状态或 `GDB` 本身的状态。每个命令都支持许多查询主题；本手册会在适当上下文中逐一介绍它们。命令、变量和函数索引中 `info` 和 `show` 下的条目指向所有子命令。参见 “命令和变量索引”。

- `info`  
    此命令（缩写为 `i`）用于描述程序状态。例如，可以用 `info args` 显示传递给函数的参数，用 `info registers` 列出当前使用的寄存器，或用 `info breakpoints` 列出已设置的断点。可以用 `help info` 获取 `info` 子命令的完整列表。

- `set`  
    你可以用 `set` 将表达式的结果赋给环境变量。例如，可以用 `set prompt $` 将 `GDB` 提示符设置为 `$` 符号。

- `show`  
    与 `info` 相反，`show` 用于描述 `GDB` 本身的状态。你可以使用相关命令 `set` 更改大多数可以用 `show` 显示的内容；例如，可以用 `set radix` 控制显示使用哪种数制，或用 `show radix` 简单查询当前使用哪种数制。

    要显示所有可设置参数及其当前值，可以不带参数使用 `show`；也可以使用 `info set`。两个命令产生相同的显示。

以下是一些杂项 `show` 子命令，它们都因缺少对应的 `set` 命令而特殊：

- `show version`  
    显示正在运行的 `GDB` 版本。你应在 `GDB` 缺陷报告中包含此信息。如果站点使用多个 `GDB` 版本，你可能需要确定正在运行哪个版本；随着 `GDB` 演进，会引入新命令，旧命令可能消失。此外，许多系统供应商发布 `GDB` 的变体版本，`GNU`/Linux 发行版中也有 `GDB` 的变体版本。版本号与启动 `GDB` 时宣布的版本号相同。

- `show copying`, `info copying`  
    显示关于复制 `GDB` 许可的信息。

- `show warranty`, `info warranty`  
    显示 `GNU` “NO WARRANTY” 声明，或者如果你的 `GDB` 版本附带担保，则显示担保信息。

- `show configuration`  
    显示关于 `GDB` 构建时配置方式的详细信息。这会显示传递给 `configure` 脚本的可选参数，以及 `configure` 自动检测到的配置参数。在报告 `GDB` 缺陷（参见 “`GDB` 缺陷”）时，务必在报告中包含此信息。

    此命令还会显示 `GDB` 正在使用的 `Readline` 库版本号。版本号之后会出现 `(system)`，表示 `GDB` 正在使用系统共享的 `Readline` 库；或出现 `(internal)`，表示 `GDB` 正在使用静态链接的 `Readline` 库版本。

