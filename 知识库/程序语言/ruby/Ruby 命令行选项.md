https://docs.ruby-lang.org/en/master/language/options_md.html

# Ruby 命令行选项

## 关于示例

这里的一些示例使用命令行选项 `-e`，它直接在命令行本身传入要执行的 Ruby 代码：

```console
$ ruby -e 'puts "Hello, World."'
```

这里的一些示例假设文件 `desiderata.txt` 存在：

```console
$ cat desiderata.txt
Go placidly amid the noise and the haste,
and remember what peace there may be in silence.
As far as possible, without surrender,
be on good terms with all persons.
```

## 选项

### `-0`：设置 `$/`（输入记录分隔符）

选项 `-0` 为被调用的 Ruby 程序定义输入记录分隔符 `$/`。

该选项的可选参数必须是八进制数字，每个数字在范围 `0..7` 内；这些数字会加上前缀数字 `0` 以构成一个八进制值。

如果未给出参数，则输入记录分隔符为 `0x00`。

如果给出了参数，它必须紧跟在该选项之后（中间不能有空白或等号字符 `'='`）；参数值：

- `0`：输入记录分隔符为 `''`；参见“特殊行分隔符值”。

- 在范围 `(1..0377)` 内：输入记录分隔符 `$/` 设置为该参数对应的字符值。

- 任何其他八进制值：输入记录分隔符为 `nil`。

示例：

```console
$ ruby -0 -e 'p $/'
"\x00"
ruby -00 -e 'p $/'
""
$ ruby -012 -e 'p $/'
"\n"
$ ruby -015 -e 'p $/'
"\r"
$ ruby -0377 -e 'p $/'
"\xFF"
$ ruby -0400 -e 'p $/'
nil
```

另请参阅：

- 选项 `-a`：将输入行拆分为字段。
- 选项 `-F`：设置输入字段分隔符。
- 选项 `-l`：设置输出记录分隔符；截断行。
- 选项 `-n`：在 `gets` 循环中运行程序。
- 选项 `-p`：`-n`，并打印。

### `-a`：将输入行拆分为字段

选项 `-a` 与选项 `-n` 或 `-p` 之一一起给出时，会将 `$_` 处的字符串按 `$F` 拆分为字符串数组：

```console
$ ruby -an -e 'p $F' desiderata.txt
["Go", "placidly", "amid", "the", "noise", "and", "the", "haste,"]
["and", "remember", "what", "peace", "there", "may", "be", "in", "silence."]
["As", "far", "as", "possible,", "without", "surrender,"]
["be", "on", "good", "terms", "with", "all", "persons."]
```

拆分时，默认记录分隔符为 `$/`，默认字段分隔符为 `$;`。

另请参阅：

- 选项 `-0`：设置 `$/`（输入记录分隔符）。
- 选项 `-F`：设置输入字段分隔符。
- 选项 `-l`：设置输出记录分隔符；截断行。
- 选项 `-n`：在 `gets` 循环中运行程序。
- 选项 `-p`：`-n`，并打印。

### `-c`：检查语法

选项 `-c` 指定应检查指定的 Ruby 程序的语法，但不实际执行它：

```console
$ ruby -e 'puts "Foo"'
Foo
$ ruby -c -e 'puts "Foo"'
Syntax OK
```

### `-C`：设置工作目录

选项 `-C` 的参数为被调用的 Ruby 程序指定工作目录；不会改变当前进程的工作目录：

```console
$ basename `pwd`
ruby
$ ruby -C lib -e 'puts File.basename(Dir.pwd)'
lib
$ basename `pwd`
ruby
```

此选项是可累积的；相对路径从之前的工作目录开始解析。

```console
$ ruby -C / -C usr -e 'puts Dir.pwd'
/usr
```

如果参数不是已存在的目录，将发生致命错误：

```console
$ ruby -C /nonexistent
ruby: Can't chdir to /nonexistent (fatal)
$ ruby -C /dev/null
ruby: Can't chdir to /dev/null (fatal)
```

选项与其参数之间的空白可以省略。

### `-d`：将 `$DEBUG` 设置为 `true`

Ruby 程序中（或由其调用）的某些代码可能包含以全局变量 `$DEBUG` 为条件的语句或块（例如 `if $DEBUG`）；这些代码通常会写入 `$stdout` 或 `$stderr`。

`$DEBUG` 的默认值为 `false`；选项 `-d` 将其设置为 `true`：

```console
$ ruby -e 'p $DEBUG'
false
$ ruby -d -e 'p $DEBUG'
true
```

选项 `--debug` 是选项 `-d` 的别名。

### `-e`：执行给定的 Ruby 代码

选项 `-e` 需要一个参数，该参数是要执行的 Ruby 代码；该选项可以给出多次：

```console
$ ruby -e 'puts "Foo"' -e 'puts "Bar"'
Foo
Bar
```

选项与其参数之间的空白可以省略。

该命令可以包含其他选项，但不应包含参数（如果给出了参数，会被忽略）。

### `-E`：设置默认编码

选项 `-E` 需要一个参数，该参数为被调用的 Ruby 程序指定默认外部编码，或同时指定默认外部编码和默认内部编码：

```console
# 未使用选项 -E。
$ ruby -e 'p [Encoding::default_external, Encoding::default_internal]'
[#<Encoding:UTF-8>, nil]
# 使用默认外部编码的选项 -E。
$ ruby -E cesu-8 -e 'p [Encoding::default_external, Encoding::default_internal]'
[#<Encoding:CESU-8>, nil]
# 使用默认外部编码和内部编码的选项 -E。
$ ruby -E utf-8:cesu-8 -e 'p [Encoding::default_external, Encoding::default_internal]'
[#<Encoding:UTF-8>, #<Encoding:CESU-8>]
```

选项与其参数之间的空白可以省略。

另请参阅：

- 选项 `--external-encoding`：设置默认外部编码。
- 选项 `--internal-encoding`：设置默认内部编码。

选项 `--encoding` 是选项 `-E` 的别名。

### `-F`：设置输入字段分隔符

选项 `-F` 与选项 `-a` 一起给出时，指定其参数为用于拆分的输入字段分隔符：

```console
$ ruby -an -Fs -e 'p $F' desiderata.txt
["Go placidly amid the noi", "e and the ha", "te,\n"]
["and remember what peace there may be in ", "ilence.\n"]
["A", " far a", " po", "", "ible, without ", "urrender,\n"]
["be on good term", " with all per", "on", ".\n"]
```

参数可以是正则表达式：

```console
$ ruby -an -F'[.,]\s*' -e 'p $F' desiderata.txt
["Go placidly amid the noise and the haste"]
["and remember what peace there may be in silence"]
["As far as possible", "without surrender"]
["be on good terms with all persons"]
```

参数必须紧跟在该选项之后（中间不能有空白或等号字符 `'='`）。

另请参阅：

- 选项 `-0`：设置 `$/`（输入记录分隔符）。
- 选项 `-a`：将输入行拆分为字段。
- 选项 `-l`：设置输出记录分隔符；截断行。
- 选项 `-n`：在 `gets` 循环中运行程序。
- 选项 `-p`：`-n`，并打印。

### `-h`：打印简短帮助信息

选项 `-h` 打印简短帮助信息，其中包含单连字符选项（例如 `-I`），并基本省略双连字符选项（例如 `--version`）。

参数和其他选项会被忽略。

要获得更长的帮助信息，请使用选项 `--help`。

### `-i`：设置 ARGF 原地模式

选项 `-i` 为被调用的 Ruby 程序设置 ARGF 原地模式；参见 `ARGF#inplace_mode=`：

```console
$ ruby -e 'p ARGF.inplace_mode'
nil
$ ruby -i -e 'p ARGF.inplace_mode'
""
$ ruby -i.bak -e 'p ARGF.inplace_mode'
".bak"
```

### `-I`：添加到 `$LOAD_PATH`

选项 `-I` 的参数指定要添加到全局变量 `$LOAD_PATH` 中数组的目录；该选项可以给出多次：

```console
$ pushd /tmp
$ ruby -e 'p $LOAD_PATH.size'
8
$ ruby -I my_lib -I some_lib -e 'p $LOAD_PATH.size'
10
$ ruby -I my_lib -I some_lib -e 'p $LOAD_PATH.take(2)'
["/tmp/my_lib", "/tmp/some_lib"]
$ popd
```

此选项和选项 `-C` 将按命令行中的顺序应用；`-I` 选项的展开受前面的 `-C` 选项影响。

```console
$ ruby -C / -Ilib -C usr -Ilib -e 'puts $:[0, 2]'
/lib
/usr/lib
```

选项与其参数之间的空白可以省略。

### `-l`：设置输出记录分隔符；截断行

选项 `-l` 与选项 `-n` 或 `-p` 一起给出时，通过以下方式修改行尾处理：

- 将全局变量输出记录分隔符 `$\` 设置为输入记录分隔符 `$/` 的当前值；这会影响面向行的输出（例如 `Kernel#puts` 的输出）。
- 对读取的每一行调用 `String#chop!`。

未使用选项 `-l`（未截断）：

```console
$ ruby -n -e 'p $_' desiderata.txt
"Go placidly amid the noise and the haste,\n"
"and remember what peace there may be in silence.\n"
"As far as possible, without surrender,\n"
"be on good terms with all persons.\n"
```

使用选项 `-l`（已截断）：

```console
$ ruby -ln -e 'p $_' desiderata.txt
"Go placidly amid the noise and the haste,"
"and remember what peace there may be in silence."
"As far as possible, without surrender,"
"be on good terms with all persons."
```

另请参阅：

- 选项 `-0`：设置 `$/`（输入记录分隔符）。
- 选项 `-a`：将输入行拆分为字段。
- 选项 `-F`：设置输入字段分隔符。
- 选项 `-n`：在 `gets` 循环中运行程序。
- 选项 `-p`：`-n`，并打印。

### `-n`：在 `gets` 循环中运行程序

选项 `-n` 在 `Kernel#gets` 循环中运行你的程序：

```ruby
while gets
  # 你的 Ruby 代码。
end
```

注意，`gets` 读取下一行并将全局变量 `$_` 设置为最后读取的行：

```console
$ ruby -n -e 'puts $_' desiderata.txt
Go placidly amid the noise and the haste,
and remember what peace there may be in silence.
As far as possible, without surrender,
be on good terms with all persons.
```

另请参阅：

- 选项 `-0`：设置 `$/`（输入记录分隔符）。
- 选项 `-a`：将输入行拆分为字段。
- 选项 `-F`：设置输入字段分隔符。
- 选项 `-l`：设置输出记录分隔符；截断行。
- 选项 `-p`：`-n`，并打印。

### `-p`：`-n`，并打印

选项 `-p` 类似选项 `-n`，但还会打印每一行：

```console
$ ruby -p -e 'puts $_.size' desiderata.txt
42
Go placidly amid the noise and the haste,
49
and remember what peace there may be in silence.
39
As far as possible, without surrender,
35
be on good terms with all persons.
```

另请参阅：

- 选项 `-0`：设置 `$/`（输入记录分隔符）。
- 选项 `-a`：将输入行拆分为字段。
- 选项 `-F`：设置输入字段分隔符。
- 选项 `-l`：设置输出记录分隔符；截断行。
- 选项 `-n`：在 `gets` 循环中运行程序。

### `-r`：要求库

选项 `-r` 的参数指定在执行 Ruby 程序之前要 require 的库；该选项可以给出多次：

```console
$ ruby -e 'p defined?(JSON); p defined?(CSV)'
nil
nil
$ ruby -r csv -r json -e 'p defined?(JSON); p defined?(CSV)'
"constant"
"constant"
```

该库通过 `Kernel#require` 方法加载，加载发生在应用诸如 `-C`、`-I` 以及由 `-s` 指定的“自定义选项”等其他选项之后：

选项与其参数之间的空白可以省略。

### `-s`：定义全局变量

选项 `-s` 指定“自定义选项”在被调用的 Ruby 程序中定义全局变量：

- 自定义选项必须出现在程序名*之后*。
- 如果命令行中没有脚本名（使用选项 `-e` 或从 `$stdin` 隐式读取），则自定义选项必须用 `--` 与其他解释器选项分隔。
- 自定义选项必须以单个连字符开头（例如 `-foo`），而不是两个连字符（例如 `--foo`）。
- 全局变量名基于选项名：自定义选项 `-foo` 对应全局变量 `$foo`。
- 如果给出了字符串选项参数，则全局变量的值为该字符串；否则为 `true`。

可以给出多个自定义选项：

```console
$ cat t.rb
p [$foo, $bar]
$ ruby t.rb
[nil, nil]
$ ruby -s t.rb -foo=baz
["baz", nil]
$ ruby -s t.rb -foo
[true, nil]
$ ruby -s t.rb -foo=baz -bar=bat
["baz", "bat"]
```

### `-S`：在 `ENV['PATH']` 中搜索目录

选项 `-S` 指定 Ruby 解释器（如有必要）搜索程序 `PATH` 环境变量中的目录；程序在 shell 的当前工作目录中执行（不一定是在找到程序的目录中）。

此示例将路径 `'tmp/'` 添加到 `PATH` 环境变量：

```console
$ export PATH=/tmp:$PATH
$ echo "puts File.basename(Dir.pwd)" > /tmp/t.rb
$ ruby -S t.rb
ruby
```

### `-v`：打印版本；设置 `$VERBOSE`

选项 `-v` 打印 Ruby 版本并设置全局变量 `$VERBOSE`：

```console
$ ruby -e 'p $VERBOSE'
false
$ ruby -v -e 'p $VERBOSE'
ruby 3.3.0 (2023-12-25 revision 5124f9ac75) [x64-mingw-ucrt]
true
```

### `-w`：`-W1` 的同义词

选项 `-w`（小写字母）等价于选项 `-W1`（大写字母）。

### `-W`：设置警告策略

任何 Ruby 代码都可以通过调用方法 `Kernel#warn` 创建*警告消息*；Ruby 核心和标准库中的方法也可以创建警告消息。此类消息可能打印到 `$stderr`（也可能不打印，取决于某些设置）。

选项 `-W` 通过设置全局变量 `$-W` 的初始值，帮助确定是否写入特定警告消息：

- `-W0`：将 `$-W` 设置为 `0`（静默；无警告）。
- `-W1`：将 `$-W` 设置为 `1`（中等详细程度）。
- `-W2`：将 `$-W` 设置为 `2`（高详细程度）。
- `-W`：与 `-W2` 相同（高详细程度）。
- 未给出选项：与 `-W1` 相同（中等详细程度）。

`$-W` 的值反过来决定哪些警告消息（如果有）将打印到 `$stdout`（参见 `Kernel#warn`）：

```console
$ ruby -W1 -e 'p $foo'
nil
$ ruby -W2 -e 'p $foo'
-e:1: warning: global variable '$foo' not initialized
nil
```

Ruby 代码还可以为某些类别定义警告；以下是已定义类别的默认设置：

```ruby
Warning[:experimental] # => true
Warning[:deprecated]   # => false
Warning[:performance]  # => false
```

它们也可以被设置：

```ruby
Warning[:experimental] = false
Warning[:deprecated]   = true
Warning[:performance]  = true
```

你可以通过在类别名前加上 `no-` 来抑制某个类别：

```console
$ ruby -W:no-experimental -e 'p IO::Buffer.new'
#<IO::Buffer>
```

### `-x`：执行文本中找到的 Ruby 代码

选项 `-x` 执行一个 Ruby 程序，其代码嵌入在其他非代码文本中：

Ruby 代码：

- 在第一个以 `'#!` 开头并包含字符串 `'ruby'` 的行之后开始。
- 在以下任一情况之前结束：
  - 文件结束。
  - 由 `'__END__'` 构成的行。
  - 字符 `Ctrl-D` 或 `Ctrl-Z`。

示例：

```console
$ cat t.txt
Leading garbage.
#!ruby
puts File.basename(Dir.pwd)
__END__
Trailing garbage.

$ ruby -x t.txt
ruby
```

可选参数指定要找到文本文件的目录；Ruby 代码在该目录中执行：

```console
$ cp t.txt /tmp/
$ ruby -x/tmp t.txt
tmp
$
```

如果给出了参数，它必须紧跟在该选项之后（中间不能有空白或等号字符 `'='`）。

### `--backtrace-limit`：设置回溯限制

选项 `--backtrace-limit` 设置回溯中显示的条目数量限制。

参见 `Thread::Backtrace.limit`。

### `--copyright`：打印 Ruby 版权

选项 `--copyright` 打印版权消息：

```console
$ ruby --copyright
ruby - Copyright (C) 1993-2024 Yukihiro Matsumoto
```

### `--debug`：`-d` 的别名

选项 `--debug` 是选项 `-d` 的别名。

### `--disable`：禁用特性

选项 `--disable` 指定要禁用的特性；参数是要禁用的特性的逗号分隔列表：

```sh
ruby --disable=gems,rubyopt t.rb
```

支持的禁用的特性：

- `gems`：Rubygems（默认：启用）。
- `did_you_mean`：[`did_you_mean`](https://github.com/ruby/did_you_mean)（默认：启用）。
- `rubyopt`：`RUBYOPT` 环境变量（默认：启用）。
- `frozen-string-literal`：冻结所有字符串字面量（默认：禁用）。
- `jit`：JIT 编译器（默认：禁用）。

另请参阅选项 `--enable`。

### `--dump`：转储项目

选项 `--dump` 指定要转储的项目；参数是项目的逗号分隔列表。

某些参数值会使命令表现得如同给出了另一个选项：

- `--dump=copyright`：同选项 `--copyright`。
- `--dump=help`：同选项 `--help`。
- `--dump=syntax`：同选项 `-c`。
- `--dump=usage`：同选项 `-h`。
- `--dump=version`：同选项 `--version`。

其他参数值和示例请参见选项 `--dump`。

### `--enable`：启用特性

选项 `--enable` 指定要启用的特性；参数是要启用的特性的逗号分隔列表。

```sh
ruby --enable=gems,rubyopt t.rb
```

关于这些特性，请参见选项 `--disable`。

### `--encoding`：`-E` 的别名。

选项 `--encoding` 是选项 `-E` 的别名。

### `--external-encoding`：设置默认外部编码

选项 `--external-encoding` 为被调用的 Ruby 程序设置默认外部编码；关于 `encoding` 的值，参见“编码：名称和别名”。

```console
$ ruby -e 'puts Encoding::default_external'
UTF-8
$ ruby --external-encoding=cesu-8 -e 'puts Encoding::default_external'
CESU-8
```

### `--help`：打印帮助信息

选项 `--help` 打印长帮助信息。

参数和其他选项会被忽略。

要获得更短的帮助信息，请使用选项 `-h`。

### `--internal-encoding`：设置默认内部编码

选项 `--internal-encoding` 为被调用的 Ruby 程序设置默认内部编码；关于 `encoding` 的值，参见“编码：名称和别名”。

```console
$ ruby -e 'puts Encoding::default_internal.nil?'
true
$ ruby --internal-encoding=cesu-8 -e 'puts Encoding::default_internal'
CESU-8
```

### `--jit`

选项 `--jit` 是选项 `--yjit` 的别名，后者启用 YJIT；其他 YJIT 选项请参见“YJIT 文档”。

### `--verbose`：设置 `$VERBOSE`

选项 `--verbose` 将全局变量 `$VERBOSE` 设置为 `true`，并禁用来自 `$stdin` 的输入。

### `--version`：打印 Ruby 版本

选项 `--version` 打印 Ruby 解释器的版本，然后退出。