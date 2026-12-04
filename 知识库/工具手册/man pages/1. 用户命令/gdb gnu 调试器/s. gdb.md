[官网文档](https://www.sourceware.org/gdb/documentation/)
- [单页版](https://sourceware.org/gdb/current/onlinedocs/gdb)
- [分页版](https://sourceware.org/gdb/current/onlinedocs/gdb.html/)
- [内部版](https://sourceware.org/gdb/wiki/Internals)

# GDB

## 待拆分

### 调试器

#### gdb - 调试机器码进程

https://pwn.college/computing-101/debugging-refresher/

```sh
[-help] [-nx] [-q] [-batch] [-cd=dir] [-f] [-b bps] [-tty=dev] [-s symfile] [-e prog] [-se prog] [-c core] [-x cmds] [-d dir] [prog[core|procID]]
```

GDB 可以做四种主要的事情（以及其他支持这些事情的事情）来帮助你捕捉正在发生的错误：
- 启动你的程序，指定任何可能影响其行为的东西。
- 使你的程序在指定条件下停止。
- 当你的程序停止时，检查发生了什么。
- 修改你的程序，以便你可以通过纠正一个错误的效果来实验，并继续学习另一个错误。

对于 python 这样的解释型语言，gdb 调试的是解释器：
`gdb --args /usr/bin/python3 -I ./python程序`

当程序设置suid位时默认启用地址空间随机化功能。

参数：
- `-x 脚本` 从脚本处读取gdb命令，用于复杂调试
- `--args` 启动带参数的命令
- `-quiet`
	`-q`
	不要打印介绍和版权信息。这些信息在批处理模式下也被抑制。
- `--pid=进程ID`
	将GDB附加到一个已经运行的程序，该程序的进程ID为pid

**子命令**
```sh
(gdb) help stepi
```
输入子命令之后按下回车即可重复此命令，而无需重复输入。

1. `gdb 命令地址`：启动gdb来调试命令
2. `run`（`r`）：从头运行程序，到断点或结束暂停
	- `run 参数1 参数2`：向程序提供参数
- `start`：在main()函数的第一行停止执行来开始调试程序。
	- `start 参数1 参数2`：向程序提供参数
- `break *函数名`（`b`）：在函数入口设置断点
	- `break *函数名 + 50` 在函数入口的偏移量处设置断点
- `hbreak` 硬件断点，在地址固定时确保设置断点而不会出现 `break` 的未加载错误 
- `tbreak` 创建临时断点
- `watch/rwatch/awatch` 对内存的写/读/全停
- `del break 1`：删除断点1
- `catch syscall 系统调用名` 在“系统调用”发生时自动中断（设置一种特殊的断点）。
	- `catch syscall read` 每次程序执行 read 系统调用，gdb 都会停下来。
- `continue`：继续执行直至遇到断点
- `info register`或缩写`info reg`：查看所有寄存器信息
	- `info break` 查看断点信息
	- `info registers cr4` 查看控制寄存器
		- `SMEP` 内核态不能执行用户态页
		- `SMAP` 内核态默认不能随意读写用户态页
- `layout regs`: 启用 gdb 的 TUI 模式，显示所有寄存器内容及附近指令
- `print $rax`（`p`）：查看特定寄存器信息
	- `p/[x] $rsp`拥有多种格式，需查表
	- `p/a *(long *) $rsp`将寄存器rsp的值作为长指针并解引用再按地址格式打印
- `x/5i $rip` 查看寄存器rip地址处的5条汇编指令
	- `x/[x] $rip`拥有多种格式，需查表
	注，x之后即为地址，无需转换并解引用，可直接使用地址。
- `disassemble 函数名`（`disass`）：查看函数的汇编代码
- `stepi <n>` （`si <n>`）单步执行一条指令，可选`n`指令步数
- `nexti <n>` （ `ni <n>`）单步执行一条指令，但会跳过函数调用，可选`n`指令步数
- ``display/<n><u><f>`  每次程序停止时自动显示表达式的值  
	- `display/8i $rip` 会持续显示后续 8 条指令
	- `display/4gx $rsp` 会持续显示栈上前 4 个值
		- 使用负数显示之前的值
	- `display/x $rdi` 持续显示寄存器 rdi 的16进制值
	- `undisplay 1` 或 `delete display 1` 删除自动显示项目
	- `disable display 1` 与 `enable display 1` 禁用与启用显示项目
- `finish` 执行完成当前函数
- `$变量`使用变量，包括寄存器变量与保存的打印值变量
- `set $变量 = $rdi`创建并设置自定义变量
	- 也可以修改目标程序的状态。例如：
		- `set $rdi = 0` 可将 $rdi 清零
		- `set *((uint64_t *) $rsp) = 0x1234` 可将栈顶第一个值设为 0x1234  
		- `set *((uint16_t *) 0x31337000) = 0x1337` 可将地址 0x31337000 处的 2 字节设为 0x1337
		例如：`set {uint64_t}($rbp-0x8) = 0x...` 设置金丝雀
	- `set args 参数` 设置参数
	- `set environment` 设置环境（如，库打桩）
	- `set breakpoint pending on` 全局自动设置无法解析符号的断点（断点到库的`__libc_start_main` 后取参数rdi自动进入main）
- `q`退出
- `record` 录制功能
	- `rsi` 启用录制功能后可回退（然而回退时的寄存器状态可能不准确）
	- `record stop` 停止录制
- `bt` 查看函数调用关系
- `(gdb) attach 进程PID`
	将GDB附加到一个已经运行的程序，该程序的进程ID为pid

shell
- `shell 命令`
	运行 shell 命令

fork 子进程调试：
- `set follow-fork-mode child` fork 进入子进程
- `set detach-on-fork off` 不丢掉父进程，可在必要时切回去
- 或丢失 `display` 设置内容，但实际上成功停在断点

线程：
- `thread <编号>`
	切换线程

使用参数化命令 `x/<n><u><f> <address>` 来检查内存内容。此格式中：
- `<u>` 表示显示的单位大小
- `<f>` 表示显示的格式  
- `<n>` 表示要显示的元素数量

有效的单位大小包括：`b`（1 字节）、`h`（2 字节）、`w`（4 字节）和 `g`（8 字节）。有效的格式包括：`d`（十进制）、`x`（十六进制）、`s`（字符串）和 `i`（指令）。地址可以通过寄存器名、符号名或绝对地址指定。此外，在指定地址时还可以使用数学表达式。

例，从rsp保存的地址读取十六进制的八字节整数：
`p/x *(long *) $rsp`
等效于
`x/gx $rsp`

查看符号表信息：使用 `&符号` 得到符号地址
```sh
(gdb) p &d
$1 = (<data variable, no debug info> *) 0x5f0921165140 <d>
(gdb) x/128bx &d
0x5f0921165140 <d>:     0x08    0x26    0x7b    0x68    0x6e    0x43    0x76    0x31
```

查看结构信息：
```sh
p *(struct task_struct*)$rdi
p ((struct task_struct*)$rdi)->pid
p ((struct task_struct*)$rdi)->comm
```

汇编语法查看指令，可通过命令 `set disassembly-flavor intel` 设置。

`info`命令：
- `info proc mappings` 
	查看进程内存映射
- `info threads`
	查看线程信息
- `info files`
	查看当前加载的可执行文件及调试符号
- `info frame`
	查看当前栈帧信息
- `info auxv`
	运行时的环境与能力“提示位”

**脚本**

你可以将命令写入某个文件（例如 `x.gdb`），然后使用 `-x <脚本路径>` 参数启动 gdb。该文件将在 gdb 启动后执行所有命令。

或者，你可以使用 `-ex '<命令>'` 执行单个命令，并通过多个 `-ex` 参数传递多个命令。

最后，你可以将某些命令放入 `~/.gdbinit` 中，使其在任何 gdb 会话中自动执行（建议将 `set disassembly-flavor intel` 放入该文件）。

`commands` 给“最近设置的断点”绑定一段 gdb 自动执行的脚本。
`end`结束 `commands` 脚本块
```
commands
	代码块
	continue
end
```

**.gdbinit**
```
# 设置 gef 插件
source /opt/gef/gef.py
# 使用 intel 风格语法
set disassembly-flavor intel
# pwntool 关闭地址随机后的固定起始地址，使用静态分析工具得到的地址偏移即可设置断点
set $base = 0x0000555555554000

define hookpost-start
    display/3i $rip
    display/3gx $rsp
end
```

`set pagination off` 关闭分页
`set confirm off` 关闭确认

保存输出内容到日志文件：
`set print elements 0` 关闭显示的元素数目限制
`set logging file gdb_log_output.txt` 设置日志文件
`set logging on` 日志记录开始
`set logging off` 日志记录停止
退出gdb后得到此日志文件

导出内存范围的二进制内容到文件：
`dump binary memory out.bin 起始地址 结束地址`
- 使用 `info files` 获取 `.rodata`或`.data`等字段（根据起始地址查看所属字段） 的末尾作为结束地址
- 示例：`(gdb) dump binary memory out.bin (char*)&d (char*)&d + 128` 导出符号表内容

创建gdb脚本后的使用：
- 在gdb内 `source 脚本名.gdb`，也可将此命令放入 `.gdbinit`
	- `source /opt/pt-dump.py` 导入页表功能，使用 `pt` 查看页表
- 在命令行启动gdb `gdb 文件 -x 脚本名.gdb`


为了在 .gdbinit 里自动化，一种常见做法是用 hook，在“程序已经开始运行”之后再下 display，例如：

用 `hookpost-start` 或 `hookpost-run` 在你敲 `start` / `run` 之后自动执行一些命令；
在这个 hook 里再下 `display/3i $rip`（那时寄存器已经存在了）。

使用函数：
- `p (long long) lseek64(3, 0, 0)`
	将 fd 3 的偏移设置到开头

##### gdb 插件 gef

`source /opt/gef/gef.py`

似乎无法用于堆查看，或需使用 pwndbg

- `nb 名称 断点位置`  
	命名断点
- `$_base()`  
	返回当前模块（或指定地址所属内存段）的基地址。
	- 在处理 PIE 程序时，可直接用 `p $_base() + 0x1234` 这样的方式访问绝对地址
- `got`  
	查看当前进程的 GOT 状态。该命令会列出 GOT 中的函数及其当前地址（是否已解析）。
	- 可指定函数名进行过滤，例如 `got printf`
- `tele/deref [-h] [-r REFERENCE] [-l LENGTH] [address]`  
	从起始地址递归打印内存引用信息

- `xinfo 地址`
	显示地址详细信息

- `grep 字符串`
	搜索字符串
- `ptype 符号`  查看类型
	- `ptype/ox {}` 查看结构与偏移
- `p{}`
	以自定义结构体打印数据

##### gdb 插件 pwndbg

`source /opt/pwndbg/gdbinit.py`

- `telescope [-h] [-r] [-f] [-i] [address] [count]`
	显示一个范围的内存引用，忽略空值。可快速定位可能有趣的地址，而无需手动查看所有值

##### gdb 插件 pt-dump

额外查看内核地址

- `pt -has 地址`
	查看地址信息

##### gdb 插件 libslub

查看内核对象堆的 slab 分配状态/空闲链表/对象内容

- `sbcache -n kmalloc-cg-512 --show-lockless-freelist --object-only`
	显示空闲链表

- `sbobject -n kmalloc-cg-512`
	显示对象池元数据与当前使用状态

- `sbobject -n kmalloc-cg-512 -c8 地址`
	显示对象所处 slab 状态

- `sbobject -n kmalloc-cg-512 -c8 地址 -x`
	显示对象数据

## 2 进入和退出 GDB


启动 `GDB` 最常见的方式是带一个参数，指定可执行程序：

```sh
gdb program
```

或同时指定可执行程序和核心文件来启动：

```sh
gdb program core
```

或者，如果你想调试一个正在运行的进程，可以把进程 ID 作为第二个参数指定，或使用选项 `-p`：

```sh
gdb program 1234
gdb -p 1234
```

这会将 `GDB` 附加到进程 `1234`。使用选项 `-p` 时可以省略 `program` 文件名。


`gdb` 参数传递：使用 `--args` 或 `--no-escape-args` 把可执行文件之后的任何参数传递给 inferior。这些选项会停止 gdb 的选项处理。

```sh
gdb --args gcc -O2 -c foo.c
```

这会让 `gdb` 调试 `gcc`，并把 `gcc` 的命令行参数（参见 “参数”）设置为 `-O2 -c foo.c`。

指定 `--silent`（或 `-q`/`--quiet`）来运行 `gdb`，而不打印描述 `GDB` 无担保声明的前置材料：

```sh
gdb --silent
```

### 2.1 调用 GDB

#### 2.1.4 初始化文件

##### 2.1.4.3 主目录初始化文件

##### 2.1.4.4 本地目录初始化文件

### 2.2 退出 `GDB`

- 
    ```
    quit [expression]
    exit [expression]
    q
    ```
    
    要退出 `GDB`，请使用 `quit` 命令（缩写为 `q`）、`exit` 命令，或输入文件结束字符（通常是 `Ctrl-d`）。如果你不提供 `expression`，`GDB` 将正常终止；否则它将使用 `expression` 的结果作为错误码终止。

中断（通常是 `Ctrl-c`）不会退出 `GDB`，而是终止任何正在进行的 `GDB` 命令的动作，并返回到 `GDB` 命令级别。任何时候输入中断字符都是安全的，因为 `GDB` 不允许它在其不安全的时候生效。

如果你一直使用 `GDB` 控制附加的进程或设备，可以使用 `detach` 命令释放它（参见 “调试已在运行的进程”）。

## 3 `GDB` 命令

可把 `GDB` 命令缩写为命令名的前几个字母，前提是该缩写无歧义；还可以只输入 `RET` 来重复某些 `GDB` 命令。可使用 `TAB` 键让 `GDB` 补全命令中某个单词的剩余部分（如果存在多个可能项，则显示可用选项）。


## 4 在 `GDB` 下运行程序

### 4.2 启动程序

- `starti`  
    ​`starti` 命令等价于在程序执行的第一条指令处设置临时断点，然后调用 `run` 命令。对于包含展开阶段的程序，`starti` 命令会在展开阶段开始时停止执行。