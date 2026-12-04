https://sourceware.org/gdb/current/onlinedocs/gdb.html/Sample-Session.html

## 1 一个 `GDB` 示例会话

你可以在闲暇时阅读本手册，了解 `GDB` 的全部内容。不过，少量命令就足以开始使用该调试器。本章将演示这些命令。

`GNU` `m4`（一个通用宏处理器）的某个早期版本存在以下缺陷：有时，当我们把它的引号字符串从默认值改掉后，用于在一个宏定义中捕获另一个宏定义的那些命令就会停止工作。在下面这个简短的 `m4` 会话中，我们定义一个宏 `foo`，它展开为 `0000`；然后使用 `m4` 内置的 `defn` 把 `bar` 定义为同样的东西。然而，当我们将开引号字符串改为 `<QUOTE>`、闭引号字符串改为 `<UNQUOTE>` 后，同样的过程却无法定义新的同义词 `baz`：

```console
$ cd gnu/m4
$ ./m4
define(foo,0000)

foo
0000
define(bar,defn(‘foo’))

bar
0000
changequote(<QUOTE>,<UNQUOTE>)

define(baz,defn(<QUOTE>foo<UNQUOTE>))
baz
Ctrl-d
m4: End of input: 0: fatal error: EOF in string
```

让我们使用 `GDB` 看看发生了什么。

```console
$ gdb m4
GDB is free software and you are welcome to distribute copies
 of it under certain conditions; type "show copying" to see
 the conditions.
There is absolutely no warranty for GDB; type "show warranty"
 for details.

GDB 19.0.50.20261203-git, Copyright 1999 Free Software Foundation, Inc...
(gdb)
```

`GDB` 只读取足够的符号数据，以便知道在需要时到哪里查找其余数据；因此，第一个提示符很快就出现了。现在我们告诉 `GDB` 使用比通常更窄的显示宽度，以便示例能放进本手册中。

```gdb
(gdb) set width 70
```

我们需要看看 `m4` 内置的 `changequote` 是如何工作的。查看源代码后，我们知道相关的子程序是 `m4_changequote`，因此用 `GDB` 的 `break` 命令在那里设置一个断点。

```gdb
(gdb) break m4_changequote
Breakpoint 1 at 0x62f4: file builtin.c, line 879.
```

使用 `run` 命令，我们让 `m4` 在 `GDB` 控制下运行；只要控制流没有到达 `m4_changequote` 子程序，程序就会照常运行：

```gdb
(gdb) run
Starting program: /work/Editorial/gdb/gnu/m4/m4
define(foo,0000)

foo
0000
```

为了触发断点，我们调用 `changequote`。`GDB` 会暂停 `m4` 的执行，并显示有关其停止位置上下文的信息。

```
changequote(<QUOTE>,<UNQUOTE>)

Breakpoint 1, m4_changequote (argc=3, argv=0x33c70)
    at builtin.c:879
879         if (bad_argc(TOKEN_DATA_TEXT(argv[0]),argc,1,3))
```

现在我们使用命令 `n`（`next`）将执行推进到当前函数的下一行。

```gdb
(gdb) n
882         set_quotes((argc >= 2) ? TOKEN_DATA_TEXT(argv[1])\
 : nil,
```

`set_quotes` 看起来是个有希望的子程序。我们可以使用命令 `s`（`step`）而不是 `next` 进入它。`step` 会转到任意子程序中将要执行的下一行，因此它会步入 `set_quotes`。

```gdb
(gdb) s
set_quotes (lq=0x34c78 "<QUOTE>", rq=0x34c88 "<UNQUOTE>")
    at input.c:530
530         if (lquote != def_lquote)
```

用于显示 `m4` 当前暂停所在子程序（及其参数）的显示内容称为栈帧显示。它给出栈的摘要。我们可以使用 `backtrace` 命令（也可以拼写为 `bt`）来查看我们在整个栈中的位置：`backtrace` 命令会为每个活动子程序显示一个栈帧。

```gdb
(gdb) bt
#0  set_quotes (lq=0x34c78 "<QUOTE>", rq=0x34c88 "<UNQUOTE>")
    at input.c:530
#1  0x6344 in m4_changequote (argc=3, argv=0x33c70)
    at builtin.c:882
#2  0x8174 in expand_macro (sym=0x33320) at macro.c:242
#3  0x7a88 in expand_token (obs=0x0, t=209696, td=0xf7fffa30)
    at macro.c:71
#4  0x79dc in expand_input () at macro.c:40
#5  0x2930 in main (argc=0, argv=0xf7fffb20) at m4.c:195
```

我们再单步执行几行，看看会发生什么。前两次我们可以使用 `s`；接下来的两次我们使用 `n`，以避免落入 `xstrdup` 子程序。

```gdb
(gdb) s
0x3b5c  532         if (rquote != def_rquote)
(gdb) s
0x3b80  535         lquote = (lq == nil || *lq == '\0') ?  \
def_lquote : xstrdup(lq);
(gdb) n
536         rquote = (rq == nil || *rq == '\0') ? def_rquote\
 : xstrdup(rq);
(gdb) n
538         len_lquote = strlen(rquote);
```

最后显示的那一行看起来有点奇怪；我们可以检查变量 `lquote` 和 `rquote`，看看它们是否确实是我们指定的新左右引号。我们使用命令 `p`（`print`）查看它们的值。

```gdb
(gdb) p lquote
$1 = 0x35d40 "<QUOTE>"
(gdb) p rquote
$2 = 0x35d50 "<UNQUOTE>"
```

`lquote` 和 `rquote` 确实就是新的左右引号。为了查看一些上下文，我们可以使用 `l`（`list`）命令显示当前行周围的十行源代码。

```gdb
(gdb) l
533             xfree(rquote);
534

535         lquote = (lq == nil || *lq == '\0') ? def_lquote\
 : xstrdup (lq);
536         rquote = (rq == nil || *rq == '\0') ? def_rquote\
 : xstrdup (rq);
537

538         len_lquote = strlen(rquote);
539         len_rquote = strlen(lquote);
540     }
541

542     void
```

让我们单步越过设置 `len_lquote` 和 `len_rquote` 的那两行，然后检查这些变量的值。

```gdb
(gdb) n
539         len_rquote = strlen(lquote);
(gdb) n
540     }
(gdb) p len_lquote
$3 = 9
(gdb) p len_rquote
$4 = 7
```

如果 `len_lquote` 和 `len_rquote` 分别表示 `lquote` 和 `rquote` 的长度，那这肯定看起来不对。我们可以使用 `p` 命令把它们设置为更好的值，因为该命令可以打印任何表达式的值——而且该表达式可以包含子程序调用和赋值。

```gdb
(gdb) p len_lquote=strlen(lquote)
$5 = 7
(gdb) p len_rquote=strlen(rquote)
$6 = 9
```

这足以修复将新引号与 `m4` 内置的 `defn` 一起使用的问题吗？我们可以用 `c`（`continue`）命令让 `m4` 继续执行，然后尝试最初引起麻烦的示例：

```gdb
(gdb) c
Continuing.

define(baz,defn(<QUOTE>foo<UNQUOTE>))

baz
0000
```

成功了！新引号现在和默认引号一样正常工作。问题似乎只是定义错误长度的两个笔误。我们通过给它输入 `EOF` 来让 `m4` 退出：

```
Ctrl-d
Program exited normally.
```

消息 `Program exited normally.` 来自 `GDB`；它表示 `m4` 已完成执行。我们可以用 `GDB` 的 `quit` 命令结束 `GDB` 会话。

```gdb
(gdb) quit
```