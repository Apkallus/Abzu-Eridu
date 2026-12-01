[gnu 内置索引](https://sourceware.org/binutils/docs/)

[官网文档](https://sourceware.org/binutils/docs/as/index.html)

[man7](https://man7.org/linux/man-pages/man1/as.1.html)

# as

```sh
# 信息泄露
# 作为输入源文件
as /flag
# 作为命令行选项文件
as @/flag
```

选项

- `@file`  
    从文件读取命令行选项。

- `-a[cdghlmns]`
	以多种方式开启列表

```asm
.section .rodata
    .incbin "/flag"
    .byte 0
```
- 切到 `.rodata` 只读数据段，读取文件为字节并在末尾添加 `\00` 后使用 `strings` 提取字符串

## 7 汇编器伪指令

### 7.50 `.incbin "file"[,skip[,count]]`

`incbin` 伪指令将 `file` 原样包含到当前位置。你可以使用 `-I` 命令行选项控制搜索路径（参见“Command-Line Options”）。`file` 周围需要引号。

`skip` 参数从 `file` 开头跳过若干字节。`count` 参数指示要读取的最大字节数。注意，数据不以任何方式对齐，因此用户有责任确保在 `incbin` 伪指令前后提供适当的对齐。

### 7.51 `.include "file"`

该伪指令提供了一种在源程序的指定位置包含支持文件的方法。来自 `file` 的代码会像跟在 `.include` 之后一样被汇编；当到达包含文件的末尾时，继续汇编原始文件。你可以使用 `-I` 命令行选项控制搜索路径（参见“Command-Line Options”）。`file` 周围需要引号。

## 9 机器相关特性

### 9.16

##### 9.16.3

###### 9.16.3.1 AT&T 语法与 Intel 语法

汇编器语法：

- `.intel_syntax` 选择 Intel 模式
- `.att_syntax` 切换回通常的 AT&T 模式

这两个指示符中的任意一个都可以带有可选参数 `prefix` 或 `noprefix`，用于指定寄存器是否需要 `%` 前缀。

几乎所有 80386 文档都使用 Intel 语法。

