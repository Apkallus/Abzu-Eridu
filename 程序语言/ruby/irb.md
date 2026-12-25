https://ruby.github.io/irb/

# IRB

[![Gem Version](https://badge.fury.io/rb/irb.svg)](https://badge.fury.io/rb/irb) [![build](https://github.com/ruby/irb/actions/workflows/test.yml/badge.svg)](https://github.com/ruby/irb/actions/workflows/test.yml)

## 概述

IRB 代表“Interactive Ruby”，是一个从标准输入读取 Ruby 表达式并交互式执行的工具。在 shell 中运行 `irb` 命令即可启动该解释器。

IRB 提供类似 shell 的界面，支持用户与 Ruby 解释器交互。它作为一个*读取-求值-打印循环*（[REPL](https://en.wikipedia.org/wiki/Read%E2%80%93eval%E2%80%93print_loop)）运行，它会：

- **读取**你输入的每个字符。你可以修改 IRB 上下文来改变输入的工作方式。参见“输入”。
- **求值**每次读取到语法完整的片段时执行代码。
- **打印**求值后的结果。你可以修改 IRB 上下文来改变输出的工作方式。参见“输出”。

## 安装

> **注意**
>
> IRB 是 Ruby 的默认 gem，因此通常不需要单独安装。但是，如果你使用 Ruby 2.6 或更高版本，并希望升级/安装特定版本的 IRB，请按照以下步骤操作。

要使用 `bundler` 安装它，请将以下行添加到应用程序的 Gemfile 中：

```ruby
gem 'irb'
```

然后执行：

```console
$ bundle
```

或者直接安装：

```console
$ gem install irb
```

## 用法

> **注意**
>
> 我们正在努力在 IRB 中匹配 Pry 的各种强大功能。在 “COMPARED_WITH_PRY.md” 中跟踪我们的进展或寻找贡献想法。

### 启动 IRB

你可以在终端中输入 `irb` 来启动一个新的 IRB 会话。在会话中，你可以求值 Ruby 表达式或原型化小型 Ruby 脚本。输入在语法完整时执行。

```console
$ irb
irb(main):001> 1 + 2
=> 3
irb(main):002* class Foo
irb(main):003*   def foo
irb(main):004*     puts 1
irb(main):005*   end
irb(main):006> end
=> :foo
irb(main):007> Foo.new.foo
1
=> nil
```

### `binding.irb` 断点

如果你使用 Ruby 2.5 或更高版本，可以在程序中使用 `binding.irb` 作为断点。一旦 `binding.irb` 被求值，就会以周围上下文启动一个新的 IRB 会话：

```console
$ ruby test.rb

From: test.rb @ line 2 :

    1: def greet(word)
 => 2:   binding.irb
    3:   puts "Hello #{word}"
    4: end
    5:
    6: greet("World")

irb(main):001> word
=> "World"
irb(main):002> exit
Hello World
```

### 调试

你可以使用 `debug.gem` 将 IRB 用作调试控制台，方法如下：

- 在 `binding.irb` 中，使用 `debug` 命令启动 `irb:rdbg` 会话，从而访问所有 `debug.gem` 命令。
- 使用 `RUBY_DEBUG_IRB_CONSOLE=1` 环境变量使 `debug.gem` 使用 IRB 作为调试控制台。

要了解更多关于使用 IRB 调试的信息，请参见“使用 IRB 调试”。

## 启动

启动时，IRB 会：

1. 解释（作为 Ruby 代码）“配置文件”的内容（如果给出）。
2. 根据“哈希 IRB.conf”和默认值构造初始会话上下文；哈希内容可能已受到“命令行选项”以及配置文件中直接赋值的影响。
3. 将上下文赋值给变量 `conf`。
4. 将命令行参数赋值给变量 `ARGV`。
5. 打印提示符。
6. 将“初始化脚本”的内容放入 IRB shell，就像用户输入的命令一样。

## 命令行

在命令行上，所有选项都位于所有参数之前；第一个不被识别为选项的项被视为参数，其后的所有项也是如此。

### 命令行选项

许多命令行选项会影响哈希 `IRB.conf` 中的条目，进而影响 IRB 会话的初始配置。

选项的详细信息在下面相关小节中描述。IRB 命令行选项的简要列表可以在[帮助消息](https://raw.githubusercontent.com/ruby/irb/master/lib/irb/lc/help-message)中看到，如果你使用命令行选项 `--help`，也会显示该列表。

如果你对某个特定选项感兴趣，请查阅“索引”。

### 命令行参数

命令行参数以数组 `ARGV` 传递给 IRB：

```console
$ irb --noscript Foo Bar Baz
irb(main):001> ARGV
=> ["Foo", "Bar", "Baz"]
irb(main):002> exit
$
```

命令行选项 `--` 使其后的所有内容都被视为参数，即使它们看起来像选项：

```console
$ irb --noscript -- --noscript -- Foo Bar Baz
irb(main):001> ARGV
=> ["--noscript", "--", "Foo", "Bar", "Baz"]
irb(main):002> exit
$
```

## 命令

IRB 中提供以下命令。使用 `help` 命令查看可用命令列表。

```txt
帮助
  help           列出所有可用命令。使用 `help <command>` 获取特定命令的信息。

IRB
  context        显示当前配置。
  exit           退出当前 irb 会话。
  exit!          退出当前进程。
  irb_load       加载一个 Ruby 文件。
  irb_require    要求（require）一个 Ruby 文件。
  source         在当前会话中加载给定文件。
  irb_info       显示关于 IRB 的信息。
  history        显示输入历史。`-g [query]` 或 `-G [query]` 允许你过滤输出。
  disable_irb    禁用 binding.irb。

工作区
  cwws           显示当前工作区。
  chws           将当前工作区更改为某个对象。
  workspaces     显示工作区。
  pushws         将对象推入工作区栈。
  popws          从工作区栈中弹出一个工作区。
  cd             进入给定对象或离开当前上下文。

多 irb（已弃用）
  irb            启动子 IRB。
  jobs           当前会话列表。
  fg             切换到给定编号的会话。
  kill           杀死给定编号的会话。

调试
  debug          启动 debug.gem 的调试器。
  break          启动 debug.gem 的调试器并运行其 `break` 命令。
  catch          启动 debug.gem 的调试器并运行其 `catch` 命令。
  next           启动 debug.gem 的调试器并运行其 `next` 命令。
  delete         启动 debug.gem 的调试器并运行其 `delete` 命令。
  step           启动 debug.gem 的调试器并运行其 `step` 命令。
  continue       启动 debug.gem 的调试器并运行其 `continue` 命令。
  finish         启动 debug.gem 的调试器并运行其 `finish` 命令。
  backtrace      启动 debug.gem 的调试器并运行其 `backtrace` 命令。
  info           启动 debug.gem 的调试器并运行其 `info` 命令。

杂项
  edit           打开文件或源代码位置。
  measure        `measure` 启用测量处理时间的模式。`measure :off` 禁用它。
  copy           将表达式输出复制到剪贴板

上下文
  show_doc       使用 RI 查找文档。
  ls             显示方法、常量和变量。
  show_source    显示给定方法、类/模块或常量的源代码。
  whereami       再次显示 binding.irb 周围的源代码。

辅助方法
  conf           返回当前 IRB 上下文。

别名
  $              `show_source` 的别名
  @              `whereami` 的别名
```

## 配置 IRB

更多详情请参见“配置”。

## 输入

本节介绍允许你改变 IRB 输入工作方式的特性；另请参见“输出”。

### 输入命令历史

默认情况下，IRB 在名为 `.irb_history` 的文件中存储最多 1000 条输入命令的历史记录。如果找到“配置文件”，历史文件将位于同一目录中，否则位于 `~/` 中。

新的 IRB 会话会创建历史文件（如果不存在），并追加到文件（如果存在）。

你可以通过向配置文件添加以下内容来更改文件路径：`IRB.conf[:HISTORY_FILE] = *filepath*`，其中 *filepath* 是字符串文件路径。

在会话期间，方法 `conf.history_file` 返回文件路径，方法 `conf.history_file = *new_filepath*` 将历史记录复制到 *new_filepath* 处的文件，该文件成为会话的历史文件。

你可以通过向配置文件添加以下内容来更改保存的命令数量：`IRB.conf[:SAVE_HISTORY] = *n*`，其中 *n* 是以下之一：

- 正整数：要保存的命令数量。
- 负整数：保存所有命令。
- 零或 `nil`：不保存任何命令。

在会话期间，你可以使用方法 `conf.save_history` 或 `conf.save_history=` 来检索或更改计数。

### 命令别名

默认情况下，IRB 定义了几个命令别名：

```console
irb(main):001> conf.command_aliases
=> {:"$"=>:show_source, :"@"=>:whereami}
```

你可以在配置文件中使用以下内容更改初始别名：

```ruby
IRB.conf[:COMMAND_ALIASES] = {foo: :show_source, bar: :whereami}
```

你可以随时使用配置方法 `conf.command_aliases=` 替换当前别名；因为 `conf.command_aliases` 是一个哈希，你可以修改它。

### 文件结束符

默认情况下，`IRB.conf[:IGNORE_EOF]` 为 `false`，这意味着输入文件结束字符 `Ctrl-D` 会导致会话退出。

你可以通过向配置文件添加 `IRB.conf[:IGNORE_EOF] = true` 来反转该行为。

在会话期间，方法 `conf.ignore_eof?` 返回该设置，方法 `conf.ignore_eof = *boolean*` 设置它。

### SIGINT

默认情况下，`IRB.conf[:IGNORE_SIGINT]` 为 `true`，这意味着输入中断字符 `Ctrl-C` 不会导致会话退出。

你可以通过向配置文件添加 `IRB.conf[:IGNORE_SIGINT] = false` 来反转该行为。

在会话期间，方法 `conf.ignore_sigint?` 返回该设置，方法 `conf.ignore_sigint = *boolean*` 设置它。

### 自动补全

默认情况下，IRB 启用[自动补全](https://en.wikipedia.org/wiki/Autocomplete#In_command-line_interpreter)：

要循环浏览补全建议，请使用 Tab 键（Shift-Tab 反向）。

你可以通过以下任一方式禁用它：

- 向配置文件添加 `IRB.conf[:USE_AUTOCOMPLETE] = false`。
- 给出命令行选项 `--noautocomplete`（`--autocomplete` 是默认值）。

如果启用了自动补全，方法 `conf.use_autocomplete?` 返回 `true`，否则返回 `false`。

该设置可能无法在会话期间更改。

### 基于类型的补全

IRB 的默认补全 `IRB::RegexpCompletor` 使用正则表达式。IRB 提供了一种实验性的补全 `IRB::TypeCompletor`，它使用类型分析。

#### 如何启用 IRB::TypeCompletor

使用以下命令安装 [ruby/repl_type_completor](https://github.com/ruby/repl_type_completor/)：

```console
$ gem install repl_type_completor
```

或者将以下行添加到项目的 Gemfile 中。

```ruby
gem 'irb'
gem 'repl_type_completor', group: [:development, :test]
```

现在你可以通过以下方式使用基于类型的补全：

- 使用 `--type-completor` 选项运行 IRB

```console
$ irb --type-completor
```

- 或者将此行写入 IRB 的 rc 文件（例如 `~/.irbrc`）

```ruby
IRB.conf[:COMPLETOR] = :type # 默认为 :regexp
```

- 或者设置环境变量 `IRB_COMPLETOR`

```ruby
ENV['IRB_COMPLETOR'] = 'type'
IRB.start
```

要检查是否已启用，请在 IRB 中输入 `irb_info` 并查看 `Completion` 部分。

```console
irb(main):001> irb_info
...
# 已启用
Completion: Autocomplete, ReplTypeCompletor: 0.1.0, Prism: 0.18.0, RBS: 3.3.0
# 未启用
Completion: Autocomplete, RegexpCompletor
...
```

如果当前目录中有 `sig/` 目录或 `rbs_collection.lock.yaml`，IRB 将加载它。

#### 相对于默认 IRB::RegexpCompletor 的优势

如果类型信息可用，`IRB::TypeCompletor` 可以自动补全链式方法、块参数等。以下是一些 `IRB::RegexpCompletor` 无法补全的示例。

```console
irb(main):001> 'Ruby'.upcase.chars.s # Array 方法（sample、select、shift、size）
```

```console
irb(main):001> 10.times.map(&:to_s).each do |s|
irb(main):002>   s.up # String 方法（upcase、upcase!、upto）
```

```console
irb(main):001> class User < ApplicationRecord
irb(main):002>   def foo
irb(main):003>     sa # save, save!
```

作为权衡，补全计算比 `IRB::RegexpCompletor` 花费更多时间。

#### 与 Steep 补全的区别

与 Steep 相比，`IRB::TypeCompletor` 有一些差异和限制。

```ruby
[0, 'a'].sample.
# Steep 补全 Integer 方法和 String 方法的交集
# IRB::TypeCompletor 同时补全 Integer 和 String 方法
```

某些功能（如类型收窄）未实现。

```ruby
def f(arg = [0, 'a'].sample)
  if arg.is_a?(String)
    arg. # 同时补全 Integer 和 String 方法
```

与其他静态类型检查器不同，`IRB::TypeCompletor` 使用运行时信息来提供更好的补全。

```console
irb(main):001> a = [1]
=> [1]
irb(main):002> a.first. # 补全 Integer 方法
```

### 自动缩进

默认情况下，IRB 会自动缩进代码行以显示结构（例如，它会缩进块的内容）。

当前设置由配置方法 `conf.auto_indent_mode` 返回。

默认初始设置为 `true`：

```console
irb(main):001> conf.auto_indent_mode
=> true
irb(main):002* Dir.entries('.').select do |entry|
irb(main):003*   entry.start_with?('R')
irb(main):004> end
=> ["README.md", "Rakefile"]
```

你可以在配置文件中使用以下内容更改初始设置：

```ruby
IRB.conf[:AUTO_INDENT] = false
```

请注意，*当前*设置*可能无法*在 IRB 会话中更改。

### 输入方法

IRB 输入方法决定如何读取命令输入；默认情况下，会话的输入方法是 IRB::RelineInputMethod，除非 TERM 环境变量为 'dumb'，在这种情况下使用最简单的输入方法。

你可以通过以下方式设置输入方法：

- 向配置文件添加：
  - `IRB.conf[:USE_SINGLELINE] = true` 或 `IRB.conf[:USE_MULTILINE] = false` 将输入方法设置为 IRB::ReadlineInputMethod。
  - `IRB.conf[:USE_SINGLELINE] = false` 或 `IRB.conf[:USE_MULTILINE] = true` 将输入方法设置为 IRB::RelineInputMethod。
- 给出命令行选项：
  - `--singleline` 或 `--nomultiline` 将输入方法设置为 IRB::ReadlineInputMethod。
  - `--nosingleline` 或 `--multiline` 将输入方法设置为 IRB::RelineInputMethod。
  - `--nosingleline` 与 `--nomultiline` 一起将输入设置为 IRB::StdioInputMethod。

方法 `conf.use_multiline?` 及其同义词 `conf.use_reline` 返回：

- 如果给出了选项 `--multiline`，返回 `true`。
- 如果给出了选项 `--nomultiline`，返回 `false`。
- 如果两者都未给出，返回 `nil`。

方法 `conf.use_singleline?` 及其同义词 `conf.use_readline` 返回：

- 如果给出了选项 `--singleline`，返回 `true`。
- 如果给出了选项 `--nosingleline`，返回 `false`。
- 如果两者都未给出，返回 `nil`。

## 输出

本节介绍允许你改变 IRB 输出工作方式的特性；另请参见“输入”。

### 返回值打印（回显）

默认情况下，IRB 会打印（回显）所有输入命令返回的值。

你可以通过以下方式更改初始行为并抑制所有回显：

- 向配置文件添加：`IRB.conf[:ECHO] = false`。（此条目的默认值为 `nil`，含义与 `true` 相同。）
- 给出命令行选项 `--noecho`。（默认是 `--echo`。）

在会话期间，你可以使用配置方法 `conf.echo=`（设置为 `true` 或 `false`）更改当前设置。

如上所述，默认情况下 IRB 会打印所有输入命令返回的值；但 IRB 对赋值语句返回的值提供特殊处理，这些值可能：

- 截断打印（以适应单行输出），这是默认行为；会添加省略号（`...` 以表示截断）：

```console
irb(main):001> x = 'abc' * 100
> "abcabcabcabcabcabcabcabcabcabcabcabcabcabcabcabcabcabcabcabcabcabcabcabcabc..."
```

- 完整打印（无论长度如何）。
- 抑制（完全不打印）。

你可以通过以下方式更改初始行为：

- 向配置文件添加：`IRB.conf[:ECHO_ON_ASSIGNMENT] = false`。（此条目的默认值为 `nil`，含义与 `:truncate` 相同。）
- 给出命令行选项 `--noecho-on-assignment` 或 `--echo-on-assignment`。（默认是 `--truncate-echo-on-assignment`。）

在会话期间，你可以使用配置方法 `conf.echo_on_assignment=`（设置为 `true`、`false` 或 `:truncate`）更改当前设置。

默认情况下，IRB 通过调用方法 `inspect` 来格式化返回的值。

你可以通过以下方式更改初始行为：

- 向配置文件添加：`IRB.conf[:INSPECT_MODE] = false`。（此条目的默认值为 `true`。）
- 给出命令行选项 `--noinspect`。（默认是 `--inspect`。）

在会话期间，你可以使用方法 `conf.inspect_mode=` 更改设置。

### 多行输出

默认情况下，IRB 会在多行响应前添加一个换行符。

你可以通过向配置文件添加以下内容来更改初始默认值：

```ruby
IRB.conf[:NEWLINE_BEFORE_MULTILINE_OUTPUT] = false
```

在会话期间，你可以使用方法 `conf.newline_before_multiline_output?` 和 `conf.newline_before_multiline_output=` 检索或设置该值。

示例：

```console
irb(main):001> conf.inspect_mode = false
=> false
irb(main):002> "foo\nbar"
=>
foo
bar
irb(main):003> conf.newline_before_multiline_output = false
=> false
irb(main):004> "foo\nbar"
=> foo
bar
```

### 求值历史

默认情况下，IRB 不保存求值（返回值）的历史记录，相关方法 `conf.eval_history`、`_` 和 `__` 未定义。

你可以开启该历史记录并设置要存储的最大求值数量：

- 在配置文件中：添加 `IRB.conf[:EVAL_HISTORY] = *n*`。（以下示例假设我们添加了 `IRB.conf[:EVAL_HISTORY] = 5`。）
- 在会话中（随时）：`conf.eval_history = *n*`。

如果 `n` 为零，则存储所有求值历史。

执行上述任一操作会：

- 设置求值历史的最大大小；定义方法 `conf.eval_history`，它返回求值历史的最大大小 `n`：

```console
irb(main):001> conf.eval_history = 5
=> 5
irb(main):002> conf.eval_history
=> 5
```

- 定义变量 `_`，它包含最近的求值结果，如果没有则为 `nil`；与方法 `conf.last_value` 相同：

```console
irb(main):003> _
=> 5
irb(main):004> :foo
=> :foo
irb(main):005> :bar
=> :bar
irb(main):006> _
=> :bar
irb(main):007> _
=> :bar
```

- 定义变量 `__`：
  - 单独的 `__`：包含所有求值历史：

```console
irb(main):008> :foo
=> :foo
irb(main):009> :bar
=> :bar
irb(main):010> :baz
=> :baz
irb(main):011> :bat
=> :bat
irb(main):012> :bam
=> :bam
irb(main):013> __
=>
9 :bar
10 :baz
11 :bat
12 :bam
13 ...self-history...
```

注意，当求值是单行时，显示方式不同。

- `__[m]`：
  - 正的 `m`：包含给定行号的求值结果，如果该行号不在求值历史中则为 `nil`：

```console
irb(main):015> __[12]
=> :bam
irb(main):016> __[1]
=> nil
```

  - 负的 `m`：包含倒数第 `m` 个求值结果，如果该求值不在历史中则为 `nil`：

```console
irb(main):017> __[-3]
=> :bam
irb(main):018> __[-13]
=> nil
```

  - 零 `m`：包含 `nil`：

```console
irb(main):019> __[0]
=> nil
```

### 初始化脚本

默认情况下，第一个命令行参数（在任何选项之后）是 Ruby 初始化脚本的路径。

IRB 读取初始化脚本并将其内容放入 IRB shell，就像用户输入的命令一样。

命令行选项 `--noscript` 使第一个命令行参数被视为普通参数（而不是初始化脚本）；`--script` 是默认值。

## 使用 IRB 调试

从版本 1.8.0 开始，IRB 提供了与 `debug.gem` 的强大集成，提供类似于 `pry-byebug` 的调试体验。

在遇到 `binding.irb` 断点后，你可以使用 `debug` 命令激活调试器。或者，如果当前作用域中已经定义了 `debug` 方法，你可以调用 `irb_debug`。

```console
From: test.rb @ line 3 :

    1:
    2: def greet(word)
 => 3:   binding.irb
    4:   puts "Hello #{word}"
    5: end
    6:
    7: greet("World")

irb(main):001> debug
irb:rdbg(main):002>
```

激活后，提示符的头部从 `irb` 变为 `irb:rdbg`，使你能够使用 `debug.gem` 的任何[命令](https://github.com/ruby/debug#debug-command-on-the-debug-console)：

```console
irb:rdbg(main):002> info # 使用 info 命令查看可用变量
%self = main
_ = nil
word = "World"
irb:rdbg(main):003> next # 使用 next 命令移动到下一行
[1, 7] in test.rb
     1|
     2| def greet(word)
     3|   binding.irb
=>   4|   puts "Hello #{word}"
     5| end
     6|
     7| greet("World")
=>#0    Object#greet(word="World") at test.rb:4
  #1    <main> at test.rb:7
irb:rdbg(main):004>
```

同时，你仍然可以访问 IRB 的命令，例如 `show_source`：

```console
irb:rdbg(main):004> show_source greet

From: test.rb:2

def greet(word)
  binding.irb
  puts "Hello #{word}"
end
```

### 更多关于 `debug.gem` 的信息

`debug.gem` 提供了许多简单 REPL 无法提供的先进调试功能，包括：

- 单步调试
- 帧导航
- 使用命令设置断点
- 线程控制
- ……以及更多

要了解这些功能，请参阅 `debug.gem` 的[命令列表](https://github.com/ruby/debug#debug-command-on-the-debug-console)。

在 `irb:rdbg` 会话中，`help` 命令还会显示 `debug.gem` 的所有命令。

### 相对于 `debug.gem` 控制台的优势

此集成相对于 `debug.gem` 的原生控制台提供了几个好处：

1. 访问方便的 IRB 命令，如 `show_source` 或 `show_doc`。
2. 支持多行输入。
3. 符号快捷键，如 `@`（`whereami`）和 `$`（`show_source`）。
4. 自动补全。
5. 可自定义的提示符。

但是，有一些限制需要注意：

1. `binding.irb` 不支持像 [binding.break](https://github.com/ruby/debug#bindingbreak-method) 那样的 `pre` 和 `do` 参数。
2. 由于 IRB [目前不支持远程连接](https://github.com/ruby/irb/issues/672)，它无法与 `debug.gem` 的远程调试功能一起使用。
3. 不支持通过下划线 `_` 访问上一个返回值。

## 编码

命令行选项 `-E *ex*[:*in*]` 设置初始外部（ex）和内部（in）编码。

命令行选项 `-U` 将两者都设置为 UTF-8。

## 贡献

更多信息请参见 [CONTRIBUTING.md](https://github.com/ruby/irb/blob/master/CONTRIBUTING.md)。

## 扩展 IRB

IRB `v1.13.0` 及更高版本允许用户/库通过官方 API 扩展其功能。

更多信息请访问 “EXTEND_IRB.md”。

## 许可证

该 gem 以开源形式提供，遵循 [2-Clause BSD License](https://opensource.org/licenses/BSD-2-Clause) 的条款。