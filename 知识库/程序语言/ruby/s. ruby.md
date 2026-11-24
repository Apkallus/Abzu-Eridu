[官网文档](https://docs.ruby-lang.org/en/master/)

## 命令行选项

https://docs.ruby-lang.org/en/master/language/options_md.html

> suid 下，部分选项被禁用

```log
ruby: no -e allowed while running setuid (SecurityError)
```

### 关于示例

这里的一些示例使用命令行选项 `-e`，它直接在命令行本身传入要执行的 Ruby 代码：

```console
$ ruby -e 'puts "Hello, World."'
```

### 选项

#### `-e`：执行给定的 Ruby 代码

选项 `-e` 需要一个参数，该参数是要执行的 Ruby 代码；该选项可以给出多次：

```console
$ ruby -e 'puts "Foo"' -e 'puts "Bar"'
Foo
Bar
```

选项与其参数之间的空白可以省略。

该命令可以包含其他选项，但不应包含参数（如果给出了参数，会被忽略）。


