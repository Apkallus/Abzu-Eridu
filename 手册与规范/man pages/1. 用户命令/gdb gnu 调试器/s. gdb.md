[官网文档](https://www.sourceware.org/gdb/documentation/)
- [单页版](https://sourceware.org/gdb/current/onlinedocs/gdb)
	- [指令索引](https://sourceware.org/gdb/current/onlinedocs/gdb.html/Command-and-Variable-Index.html#Command-and-Variable-Index)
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

GDB 可做四种主要的事情（以及其他支持这些事情的事情）来帮助你捕捉正在发生的错误：
- 启动你的程序，指定任何可能影响其行为的东西。
- 使你的程序在指定条件下停止。
- 当你的程序停止时，检查发生了什么。
- 修改你的程序，以便通过纠正一个错误的效果来实验，并继续学习另一个错误。

对于 python 这样的解释型语言，gdb 调试的是解释器：
`gdb --args /usr/bin/python3 -I ./python程序`

当程序设置suid位时默认启用地址空间随机化功能。

参数：
- `-x 脚本` 从脚本处读取gdb命令，用于复杂调试

- `--pid=进程ID`
	将GDB附加到一个已经运行的程序，该程序的进程ID为pid

**子命令**
```sh
(gdb) help stepi
```


- `hbreak` 硬件断点，在地址固定时确保设置断点而不会出现 `break` 的未加载错误 
- `tbreak` 创建临时断点
- `watch/rwatch/awatch` 对内存的写/读/全停
- `del break 1`：删除断点1
- `catch syscall 系统调用名` 在“系统调用”发生时自动中断（设置一种特殊的断点）。
	- `catch syscall read` 每次程序执行 read 系统调用，gdb 都会停下来。
- `info break` 查看断点信息
- `info registers cr4` 查看控制寄存器
	- `SMEP` 内核态不能执行用户态页
	- `SMAP` 内核态默认不能随意读写用户态页
- `layout regs`: 启用 gdb 的 TUI 模式，显示所有寄存器内容及附近指令


- ``display/<n><u><f>`  每次程序停止时自动显示表达式的值  
	- `display/8i $rip` 会持续显示后续 8 条指令
	- `display/4gx $rsp` 会持续显示栈上前 4 个值
		- 使用负数显示之前的值
	- `display/x $rdi` 持续显示寄存器 rdi 的16进制值

- `set args 参数` 设置参数
- `set environment` 设置环境（如，库打桩）
- `set breakpoint pending on` 全局自动设置无法解析符号的断点（断点到库的`__libc_start_main` 后取参数rdi自动进入main）
- `q`退出
- `record` 录制功能
	- `rsi` 启用录制功能后可回退（然而回退时的寄存器状态可能不准确）
	- `record stop` 停止录制
- `bt` 查看函数调用关系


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

将命令写入某个文件（例如 `x.gdb`），然后使用 `-x <脚本路径>` 参数启动 gdb。该文件将在 gdb 启动后执行所有命令。

或者，使用 `-ex '<命令>'` 执行单个命令，并通过多个 `-ex` 参数传递多个命令。

`commands` 给“最近设置的断点”绑定一段 gdb 自动执行的脚本。
`end`结束 `commands` 脚本块
```
commands
	代码块
	continue
end
```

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

## 速查

输入子命令之后按下回车即可重复此命令，而无需重复输入。

### 运行

```gdb
# 运行程序，直到断点
run
r

# 将给程序的参数指定为 run 命令的参数
run 参数

# 使用 shell 传递参数
run < /path/to/input
```

```gdb
# 传递程序参数，并在主过程开头处停止
start 参数
```


```gdb
# 运行并在程序执行的第一条指令处停止
starti
```

### 移动


```gdb
# 单步执行指令，进入函数
stepi
stepi arg
si

# 在当前层级单步执行指令，不进入函数
nexti
nexti arg
ni
```

```gdb
# 从当前层级函数继续执行，直到返回到主调函数
finish
```

### 断点

```gdb
# 在内存地址设置断点
break *数字

# 在函数入口设置断点
break *函数名

# 在函数入口的偏移量处设置断点
break *函数名 + 50

# 删除与禁用
delete [breakpoints] [list…]
disable [breakpoints] [list…]
```

```gdb
# 从断点恢复执行
continue [ignore-count]

# 在选择位置 continue（可用来跳过断点后的一段代码）
jump locspec
jump *main + 50
```

### 打印信息

强制类型转换时
- `*(unsigned long *)` 作为内置类型
- `*(uint64_t *)` 作为外部符号表，需导入文件

#### 指令

```gdb
# 将地址范围显示为机器指令

# 默认打印当前位置函数
disassemble

# 从 [start, end) 的地址
disassemble start,end`  

# 从 [start, start+length) 的地址
disassemble start,+length`  
        
# 打印混合的源代码+反汇编
disassemble /m
disassemble /s

# 以十六进制和符号形式打印
disassemble /r
disassemble /b
```

```gdb
# 将地址显示为机器指令
# 按照指令数量打印
x/10i $rip
```

#### 表达式与寄存器

```gdb
# 打印表达式
print [[options] --] expr

# 以选定格式打印表达式
print [[options] --] /f expr

# 打印寄存器 $rid 中的值
print $rdi

# 将寄存器 $rsp 的值作为长指针 -> 解引用 -> 按地址格式打印
p/a *(long *) $rsp 
```

> 在表达式中，可将机器寄存器内容作为名称以 `$` 开头的变量来引用。


```gdb
# 打印所有非特殊寄存器的名称和值
info registers
```  

#### 内存

```gdb
# 使用可选参数打印作为地址的表达式对应的内存
x/nfu addr
x addr

# n 内存数量

# f 显示格式 `x`、`d`、`u`、`o`、`t`、`a`、`c`、`f`、`s`、`i`、`m`
# 通常使用十六进制默认值 `x` 、地址 `a`、机器指令 `i`、字符串 `s`

# 获取栈偏移保存的指针
x/a $rsp+16
# 打印一批跳转表指针
x/256a 0x1337000

# 读取字符串
x/s <address>

# 栈偏移 -> 强制类型转换并解引用为指针 -> 读取字符串
x/s *(unsigned long *)($rsp + 16)

# u 单位大小 b h w g
# 通常打印8字节

```

#### 符号

gdb 的符号显示有限，通常使用查看二进制符号的程序 `nm` `readelf` 

```gdb
# 打印所有已定义函数的名称和数据类型。
info functions [-q] 

# 打印所有非局部变量的名称和数据类型
info variables [-q]
```

### 执行

#### 更改变量

```gdb
# 赋值后打印
print expr

# 仅赋值，添加 `var` 子句以确保 set 命令作为表达式
set var expr

# 创建并设置自定义变量
set $变量 = $rdi

# 设置寄存器
set $rax = 0

# 将栈顶第一个值设为 0x1234  
set *((uint64_t *) $rsp) = 0x1234

# 将地址 0x31337000 处的 2 字节设为 0x1337
set *((uint16_t *) 0x31337000) = 0x1337

# 设置金丝雀
set {uint64_t}($rbp-0x8) = 0x...
```

#### 调用函数

```gdb
# 无 void
call (类型)函数名(参数)

# 显示 void
print (类型)函数名(参数)
```

### 杂项

```gdb
# 启动 gdb 时不打印描述 
--silent
-q
--quiet
```

```gdb
# 退出，或输入文件结束字符（`Ctrl-d`）
quit [expression]
exit [expression]
q

# 中断（`Ctrl-c`）不会退出 `GDB`，而返回到 `GDB` 命令级别。

# 释放`GDB` 控制附加的进程或设备
detach
```

```asm
# 协作端点，程序设置软调试断点指令
int
```

## 配置文件

主目录 - 早期初始化 `.config/gdb/gdbearlyinit`

```
# 静默启动
set startup-quietly on

# intel 语法
set disassembly-flavor intel

# 关闭分页
set pagination off

# 以缩进格式打印结构，每行一个成员
set print pretty on

# 关闭开头的调试信息自动下载确认
set debuginfod enabled off
```

主目录 - 初始化 `.config/gdb/gdbinit`

```
# 使用原始 gdb 时，设置自定义初始化打印命令。在 gef 中被自动忽略
define init_display
    # 隐藏所有 display 后，设置初始化显示
    disable display
    display/3i $rip
end

# 在启动命令执行后，设置初始打印命令
define hookpost-run
    init_display
end

define hookpost-start
    init_display
end

define hookpost-starti
    init_display
end

# 加载 gef 扩展
source /home/hacker/.config/gdb/gef.py
```
- 在启动命令执行后，再设置自动显示
    - gdb 命令脚本使用类似 hook，或命令行，或 gdb 内手动导入
- 避免多次执行时的叠加显示：使用无交互确认的隐藏 `disable`，而非需交互确认的移除 `delete`、`undisplay`

```gdb
# gdb 默认关闭地址随机化，于是基址通常为动态 0x0000555555554000 或静态 0x7ffff...
# 将代基址设置为 gdb 变量，之后应用静态偏移

# 查看基址
info proc map

# 设置到变量
set $base = 0x0000555555554000

# 应用偏移
break *($base + 静态偏移)
```

### 脚本

```
# 重定向文件作为输入
run < /dev/null

# 断点设置
break *main+695
commands
    # 跳过非聚焦函数调用
    # set $rip = main + 695
    # 或修改内存，或寄存器
    set *(long long int *)($rbp-0x10) = *(long long int *)($rbp-0x18)
    continue
end
continue
```
- 直接跳过函数执行（`rip`），但此时状态未设置，仅限验证型函数或之后手动设置状态
- 在无需修改二进制文件的情况下，修改调用时的参数（fd）到受控的参数调试
- 构思后设置假想值（内存或寄存器），快速查看效果，而非构造完全利用脚本后再执行查看结果

## 扩展

功能
- 逐步执行时打印当前环境：寄存器值、前后指令、栈
- 追踪指针引用：字符串指针、地址
    - 不同段的指针使用颜色高亮区分

- 查看堆信息

缺陷
- 输出整页追踪信息导致程序输出位于之前
    - 向上滚动页面
    - 输出重定向到 FIFO，在另一个终端 cat FIFO。分离追踪与信息

### gef

[文档](https://hugsy.github.io/gef/)
[github](https://github.com/hugsy/gef)

安装
1. 下载 [py 文件](https://github.com/hugsy/gef/blob/main/gef.py)
2. 使用 `source` 导入，设置绝对路径到 `gdbinit` 配置文件

### pwndbg

[文档](https://pwndbg.re/stable/)
[github](https://github.com/pwndbg/pwndbg/)

## 2 进入和退出 GDB


启动 `GDB` 最常见的方式是带一个参数，指定可执行程序：

```sh
gdb program
```

或同时指定可执行程序和核心文件来启动：

```sh
gdb program core
```

或者，如果你想调试一个正在运行的进程，可把进程 ID 作为第二个参数指定，或使用选项 `-p`：

```sh
gdb program 1234
gdb -p 1234
```

这会将 `GDB` 附加到进程 `1234`。使用选项 `-p` 时可省略 `program` 文件名。


`gdb` 参数传递：使用 `--args` 或 `--no-escape-args` 把可执行文件之后的任何参数传递给 inferior。这些选项会停止 gdb 的选项处理。

```sh
gdb --args gcc -O2 -c foo.c
```

这会让 `gdb` 调试 `gcc`，并把 `gcc` 的命令行参数（参见 “参数”）设置为 `-O2 -c foo.c`。

指定 `--silent`（或 `-q`/`--quiet`）来运行 `gdb`，而不打印描述

```sh
gdb --silent
```

### 2.1 调用 GDB

#### 2.1.1 选择文件

- `-core file`, `-c file`  
    使用文件 `file` 作为要检查的核心转储。

- `-command file`, `-x file`  
    从文件 `file` 执行命令。该文件的内容会完全按照 `source` 命令的方式求值。参见 “命令文件”。

- `-eval-command command`, `-ex command`  
    执行单条 `GDB` 命令。

    此选项可以多次使用，以调用多条命令。也可以按需要与 `-command` 交错使用。

    ```sh
    gdb -ex 'target sim' -ex 'load' \
       -x setbreakpoints -ex 'run' a.out
    ```


#### 2.1.2 选择模式

可用各种替代模式运行 `GDB`——例如批处理模式或安静模式。

- `-nx`, `-n`  
    不执行在任何初始化文件中找到的命令（参见 “初始化文件”）。

- `-quiet`, `-silent`, `-q`  
    “安静”。不打印介绍和版权消息。这些消息在批处理模式下也会被抑制。

    这也可以通过 `set startup-quietly on` 启用。默认是 `off`。使用 `show startup-quietly` 查看当前设置。将 `set startup-quietly on` 放入你的早期初始化文件（参见 “初始化文件”），以便未来的 `GDB` 会话安静启动。

#### 2.1.4 初始化文件

在启动期间（参见 “启动”），`GDB` 会从几个初始化文件执行命令。这些初始化文件使用与*命令文件*相同的语法（参见 “命令文件”），并由 `GDB` 以相同方式处理。
> `#` 为注释

*早期初始化*文件在 `GDB` 初始化过程中非常早的时候加载，在解释器（参见 “解释器”）初始化之前，以及在默认目标（参见 “目标”）初始化之前。早期初始化文件中只应放置 `set` 或 `source` 命令，并且只能使用那些控制 `GDB` 如何启动的 `set` 命令。

可以放入早期初始化文件的命令将在本手册中如此记录。任何未记录为适合早期初始化文件的命令都应改为放入一般初始化文件。
> 通常不使用早期初始化

相比之下，*一般初始化*文件处理得更晚，在 `GDB` 完成其自身内部初始化过程之后，这些文件中可以使用任何有效命令。

##### 2.1.4.1 主目录早期初始化文件

`GDB` 最初在用户主目录[^1]中查找早期初始化文件。`GDB` 会在主目录中搜索多个位置，这些位置按顺序搜索，`GDB` 会加载它找到的第一个文件，后续位置将不再检查。

在非 `macOS` 主机上，搜索的位置是：

- 如果定义了环境变量 `XDG_CONFIG_HOME`，则为其指向目录中的文件 `gdb/gdbearlyinit`。

- 如果定义了环境变量 `HOME`，则为其指向目录中的文件 `.config/gdb/gdbearlyinit`。

- 如果定义了环境变量 `HOME`，则为其指向目录中的文件 `.gdbearlyinit`。

相比之下，在 `macOS` 主机上，搜索的位置是：

- 如果定义了环境变量 `HOME`，则为其指向目录中的文件 `Library/Preferences/gdb/gdbearlyinit`。
- 如果定义了环境变量 `HOME`，则为其指向目录中的文件 `.gdbearlyinit`。

##### 2.1.4.3 主目录初始化文件

加载系统范围初始化文件后，`GDB` 会在用户主目录[^2]中查找初始化文件。`GDB` 会在主目录中搜索多个位置，这些位置按顺序搜索，`GDB` 会加载它找到的第一个文件，后续位置将不再检查。
> 通常在此设置语法风格等

在非 `Apple` 主机上，搜索的位置是：

- `$XDG_CONFIG_HOME/gdb/gdbinit`
- `$HOME/.config/gdb/gdbinit`
- `$HOME/.gdbinit`

而在 `Apple` 主机上，搜索的位置是：

- `$HOME/Library/Preferences/gdb/gdbinit`
- `$HOME/.gdbinit`

### 2.2 退出 `GDB`

- 
    ```
    quit [expression]
    exit [expression]
    q
    ```
    
    要退出 `GDB`，请使用 `quit` 命令（缩写为 `q`）、`exit` 命令，或输入文件结束字符（通常是 `Ctrl-d`）。如果你不提供 `expression`，`GDB` 将正常终止；否则它将使用 `expression` 的结果作为错误码终止。

中断（通常是 `Ctrl-c`）不会退出 `GDB`，而是终止任何正在进行的 `GDB` 命令的动作，并返回到 `GDB` 命令级别。任何时候输入中断字符都是安全的，因为 `GDB` 不允许它在其不安全的时候生效。

如果你一直使用 `GDB` 控制附加的进程或设备，可使用 `detach` 命令释放它（参见 “调试已在运行的进程”）。

## 3 `GDB` 命令

可把 `GDB` 命令缩写为命令名的前几个字母，前提是该缩写无歧义；还可只输入 `RET` 来重复某些 `GDB` 命令。可使用 `TAB` 键让 `GDB` 补全命令中某个单词的剩余部分（如果存在多个可能项，则显示可用选项）。


- `set`  
    用 `set` 将表达式的结果赋给环境变量。例如，可以用 `set prompt $` 将 `GDB` 提示符设置为 `$` 符号。

### 3.1 命令语法

从 `#` 到行尾的任何文本都是注释；它不起作用。这主要用于命令文件（参见 “命令文件”）。

## 4 在 `GDB` 下运行程序

### 4.2 启动程序

- 
    ```gdb
    run
    r
    ```
    使用 `run` 命令在 `GDB` 下启动程序。你必须先通过 `GDB` 的参数（参见“进入和退出 `GDB`”）指定程序名，或使用 `file` 或 `exec-file` 命令（参见“指定文件的命令”）。

	- 参数   
		将给程序的参数指定为 `run` 命令的参数。如果目标上有可用的 shell，则使用 shell 传递参数，因此可使用常规约定（例如通配符展开或变量替换）来描述参数。

- `start`  
    根据所用语言启动程序执行并在主过程开头停止。​主过程的名字因语言而异。在 C 或 `C++` 中，主过程名始终是 `main`，但 Ada 等其他语言不要求主过程有特定名称。

    `start` 命令等价于在主过程开头设置临时断点，然后调用 `run` 命令。

    有些程序包含一个*展开*阶段，在调用主过程之前执行一些启动代码。这取决于编写程序所用的语言。例如在 `C++` 中，静态和全局对象的构造函数在调用 `main` 之前执行。因此调试器可能在到达主过程之前停止。不过，临时断点会保留下来以停止执行。

    将给程序的参数指定为 `start` 命令的参数。这些参数会原样传给底层的 `run` 命令。注意，如果在后续调用 `start` 或 `run` 时未提供参数，将重用相同的参数。

    有时需要在展开阶段调试程序。在这些情况下，使用 `start` 命令会使程序停止得太晚，因为程序已经完成了展开阶段。在这种情况下，要么在运行程序之前在你的展开代码中插入断点，要么使用 `starti` 命令。

- `starti`  
    ​`starti` 命令等价于在程序执行的第一条指令处设置临时断点，然后调用 `run` 命令。对于包含展开阶段的程序，`starti` 命令会在展开阶段开始时停止执行。

- 
    ```gdb
    set disable-randomization
    set disable-randomization on
    ```
    此选项（在 `GDB` 中默认启用）将关闭所启动程序的虚拟地址空间的本机随机化。此选项对于多次调试会话有用，可使执行更可重现，并使内存地址在调试会话之间可重用。

### 4.7 调试已在运行的进程

- `attach process-id`  
    此命令附加到一个正在运行的进程——一个在 `GDB` 之外启动的进程。（`info files` 显示活动目标。）该命令以进程 ID 作为参数。查找 Unix 进程 `process-id` 的常用方法是使用 `ps` 实用程序，或使用 `jobs -l` shell 命令。

    执行该命令后，如果再按 `RET`，`attach` 不会重复。

要使用 `attach`，必须有权向该进程发送信号。

当你使用 `attach` 时，调试器首先在当前工作目录中查找进程中运行的程序，然后（如果未找到程序）使用源文件搜索路径（参见“指定源目录”）。你也可以使用 `file` 命令加载程序。参见“指定文件的命令”。

## 5 停止与继续

### 5.1 断点、观察点与捕获点

*断点*使程序在到达程序中某个特定点时停止。对于每个断点，可添加条件，以更精细地控制程序是否停止。可使用 `break` 命令及其变体设置断点（参见“设置断点”），通过行号、函数名或程序中的确切地址指定程序应停止的位置。

在某些系统上，可在可执行文件运行之前就在共享库中设置断点。

GDB 支持*源代码跟踪断点*，当源代码在重新编译之间发生变化时，它会自动调整断点位置。使用 `set breakpoint source-tracking enabled on` 启用后，按文件和行号设置的断点会捕获以断点行为中心的一小段周围源代码行。

*观察点*是一种特殊断点，当表达式的值发生变化时使程序停止。表达式可以是变量值，也可以是由运算符组合的一个或多个变量值，例如 `a + b`。这有时称为*数据断点*。你必须使用不同的命令设置观察点（参见“设置观察点”），但除此之外，可像管理其他断点一样管理观察点：使用相同命令启用、禁用和删除断点与观察点。

可安排在 GDB 每次停在断点时自动显示程序中的值。参见“自动显示”。

*捕获点*是另一种特殊断点，当某种事件发生时使程序停止，例如抛出 C++ 异常或加载库。与观察点一样，你使用不同的命令设置捕获点（参见“设置捕获点”），但除此之外，可像管理其他断点一样管理捕获点。（要在程序收到信号时停止，使用 `handle` 命令；参见“信号”。）

GDB 在你创建每个断点、观察点或捕获点时为其分配一个编号；这些编号是从 1 开始的连续整数。在许多控制断点各种特性的命令中，你使用断点编号来说明要更改哪个断点。每个断点可以被*启用*或*禁用*；如果禁用，它在你再次启用之前对程序没有影响。

某些 GDB 命令接受以空格分隔的断点列表进行操作。列表元素可以是单个断点编号，如 `5`，或此类编号的范围，如 `5-7`。当向命令提供断点列表时，会操作该列表中的所有断点。


#### 5.1.1 设置断点

使用 `break` 命令（缩写 `b`）设置断点。调试器便利变量 `$bpnum` 记录你最近设置的断点编号：

```gdb
(gdb) b main
Breakpoint 1 at 0x11c6: file zeoes.c, line 24.
(gdb) p $bpnum
$1 = 1
```

- `break`  
    不带任何参数调用时，`break` 在下一条将执行的指令处设置断点（参见“检查栈”）。


#### 5.1.3 设置捕获点

你可以使用*捕获点*使调试器在某些类型的程序事件发生时停止，例如 C++ 异常或共享库加载。使用 `catch` 命令设置捕获点。

- `catch event`  
    当 `event` 发生时停止。`event` 可以是以下任意一种：

    - `throw [regexp]`
    - `rethrow [regexp]`
    - `catch [regexp]`

        C++ 异常的抛出、重新抛出或捕获。

        如果给定 `regexp`，则只捕获类型匹配该正则表达式的异常。


#### 5.1.7 断点命令列表

可为任何断点（或观察点、捕获点）提供一系列命令，以便程序因该断点停止时执行。例如，你可能想打印某些表达式的值，或启用其他断点。

- 
    ```gdb
    commands [list…]
    … command-list …
    end
    ```
    
    为给定断点指定命令列表。命令本身出现在后续行中。输入仅包含 `end` 的一行以终止命令。
    
    要从断点移除所有命令，输入 `commands` 并立即跟上 `end`；即不给出任何命令。
    
    不带参数时，`commands` 指最后设置的断点、观察点或捕获点（不是最近遇到的断点）。如果最近的断点是用单个命令设置的，则 `commands` 将应用于该命令设置的所有断点。这适用于 `rbreak` 设置的断点，也适用于单个 `break` 命令创建多个断点的情况（参见“歧义表达式”）。


如果命令列表中指定的第一条命令是 `silent`，则不会打印通常的断点停止消息。这对于要打印特定消息然后继续的断点可能很理想。如果其余命令都不打印任何内容，你看到的就是没有到达断点的迹象。`silent` 仅在断点命令列表开头有意义。

`echo`、`output` 和 `printf` 命令允许你打印精确控制的输出，在静默断点中通常很有用。参见“控制输出的命令”。

### 5.2 继续与单步

- 
    ```gdb
    continue [ignore-count]
    c [ignore-count]
    fg [ignore-count]
    ```
    
    在程序最后停止的地址恢复程序执行；该地址处设置的任何断点都会被绕过。可选参数 `ignore-count` 允许你指定进一步忽略此位置断点的次数；其效果类似于 `ignore`（参见“断点条件”）。
    
    参数 `ignore-count` 仅在程序因断点而停止时有意义。在其他时候，`continue` 的参数会被忽略。
    
    同义词 `c` 和 `fg`（代表*前台*，因为被调试程序被视为前台程序）纯粹为方便而提供，行为与 `continue` 完全相同。

- `finish`  
    继续运行，直到所选栈帧中的函数返回后不久。打印返回值（如果有）。此命令可缩写为 `fin`。
    
    与 `return` 命令对比（参见“从函数返回”）。

要在不同位置恢复执行，可使用 `return`（参见“从函数返回”）返回到调用函数；或使用 `jump`（参见“在不同地址继续”）转到程序中的任意位置。

- 
    ```gdb
    stepi
    stepi arg
    si
    ```
    
    执行一条机器指令，然后停止并返回调试器。
    
    按机器指令单步时，通常有用的是执行 `display/i $pc`。这使 GDB 在程序每次停止时自动显示下一条要执行的指令。参见“自动显示”。
    
    参数是重复计数，如同 `step`。

- 
    ```gdb
    nexti
    nexti arg
    ni
    ```
    
    执行一条机器指令，但如果它是函数调用，则继续执行直到函数返回。
    
    参数是重复计数，如同 `next`。


## 6 反向运行程序

在调试程序时，发现自己走得太远、某个感兴趣的事件已经发生，这并不罕见。如果目标环境支持，`GDB` 可以允许你通过反向运行程序来“倒回”程序。


### `reverse-stepi [count]`

```text
reverse-stepi [count]
```

反向执行一条机器指令。

## 7 记录被调试进程的执行并重放

在某些平台上，`GDB` 提供一个特殊的*进程记录和重放*目标，它可以记录进程执行的日志，并稍后使用前向和反向执行命令重放该日志。


### `record` `method`

```gdb
record method
```

此命令启动进程记录和重放目标。记录方法可作为参数指定。不带参数时，命令使用 `full` 记录方法。以下记录方法可用：

- `full`  
    使用 `GDB` 的软件记录和重放实现进行完整的记录/重放记录。此方法允许重放和反向执行。


### `record stop`

```gdb
record stop
```

停止进程记录和重放目标。

## 9 检查源文件

### 9.6 源代码与机器码

使用 `info line` 命令将源代码行映射到程序地址（反之亦然），使用 `disassemble` 命令将地址范围显示为机器指令。使用 `set disassemble-next-line` 命令设置执行停止时是否反汇编下一源代码行。在 GNU Emacs 模式下运行时，`info line` 命令会使箭头指向指定行。此外，`info line` 会以符号形式和十六进制打印地址。

- 
    ```gdb
    disassemble
    disassemble /m
    disassemble /s
    disassemble /r
    disassemble /b
    ```
    
    此专用命令将一段内存转储为机器指令。它还可通过指定 `/m` 或 `/s` 修饰符打印混合的源代码+反汇编，并通过指定 `/r` 或 `/b` 修饰符以十六进制和符号形式打印原始指令。

    默认内存范围是所选帧程序计数器周围的函数。此命令的单个参数是程序计数器值；GDB 转储该值周围的函数。当给出两个参数时，它们应以逗号分隔，逗号两边可以有空白。参数指定要转储的地址范围，采用以下两种形式之一：
    
    - `start,end`  
        从 `start`（含）到 `end`（不含）的地址
    
    - `start,+length`  
        从 `start`（含）到 `start+length`（不含）的地址
    
    当指定 2 个参数时，还会打印函数名（因为给定范围内可能有多个函数）。
    
    参数可以是任何产生数值的表达式，例如 `0x32c4`、`&main+10` 或 `$pc - 8`。
    
    如果要反汇编的内存范围包含当前程序计数器，则该位置的指令会以 `=>` 标记显示。

- `set disassembly-flavor instruction-set`  
    选择通过 `disassemble` 或 `x/i` 命令反汇编程序时使用的指令集。
    > 总是设置反汇编语法风格为 intel
    
    Intel x86 系列可设置为 `intel` 或 `att`（默认）

## 10 检查数据

在程序中检查数据的常用方式是使用 `print` 命令（缩写为 `p`），或其同义词 `inspect`。它会求值并打印程序所用语言中某个表达式的值（参见“在不同语言中使用 GDB”）。它也可使用基于 Python 的美化打印器来打印该表达式（参见“美化打印”）。


- 
    ```gdb
    print [[options] --] expr
    print [[options] --] /f expr
    ```
    
    `expr` 是表达式（源语言中）。默认情况下，`expr` 的值会按其数据类型合适的格式打印；通过指定 `/f` 来选择不同的格式，其中 `f` 是表示格式的字母；参见“输出格式”。

- 
    ```gdb
    print [options]
    print [options] /f
    ```
    
    如果省略 `expr`，`GDB` 会再次显示最后一个值（来自值历史；参见“值历史”）。这允许你方便地以另一种格式检查同一个值。

### 10.1 表达式

`print` 和许多其他 `GDB` 命令接受表达式并计算其值。编程语言定义的任何常量、变量或运算符，在 `GDB` 表达式中都有效。这包括条件表达式、函数调用、强制类型转换和字符串常量。它还包括预处理器宏，前提是编译程序时包含了此信息；参见“编译”。

`GDB` 支持用户输入表达式中的数组常量。语法为 `{element, element…}`。例如，可使用命令 `print {1, 2, 3}` 创建一个包含三个整数的数组。如果将数组传给函数或将其赋给程序变量，`GDB` 会将数组复制到目标程序中由 `malloc` 分配的内存中。

由于 C 语言非常普遍，本手册示例中展示的大多数表达式都是 C 语言表达式。关于如何在其他语言中使用表达式，参见“在不同语言中使用 GDB”。

所有语言都支持强制类型转换，不仅 C 语言，因为将数字转换为指针以便检查内存中该地址处的结构非常有用。

### 10.6 检查内存

使用命令 `x`（表示“examine”）以多种格式检查内存，而不受程序数据类型的影响。

- 
    ```gdb
    x/nfu addr
    x addr
    x
    ```
    使用 `x` 命令检查内存。

`n`、`f` 和 `u` 都是可选参数，用于指定显示多少内存以及如何格式化；`addr` 是一个表达式，给出希望开始显示内存的地址。

- `n`，重复计数  
    重复计数是十进制整数；默认值为 1。它指定要显示多少内存（以单位 `u` 计数）。如果指定负数，则从 `addr` 向后检查内存。
	> 显示一批内存

- `f`，显示格式  
    显示格式是 `print` 使用的格式之一（`x`、`d`、`u`、`o`、`t`、`a`、`c`、`f`、`s`）、`i`（用于机器指令）和 `m`（用于显示内存标记）。初始默认值为 `x`（十六进制）。每次使用 `x` 或 `print` 时默认值都会改变。
	> 通常使用十六进制默认值 `x` 、机器指令 `i`、字符串 `s`

- `u`，单位大小  
    单位大小可以是以下之一：

    - `b`  
        字节。
    - `h`  
        半字（两字节）。
    - `w`  
        字（四字节）。这是初始默认值。
    - `g`  
        巨字（八字节）。
		> 通常打印8字节

    每次使用 `x` 指定单位大小时，该大小会成为下次使用 `x` 时的默认单位。对于 `i` 格式，单位大小会被忽略，通常不写出。对于 `s` 格式，单位大小默认是 `b`，除非显式给出。使用 `x /hs` 显示 16 位字符串，使用 `x /ws` 显示 32 位字符串。下次使用 `x /s` 时仍会显示 8 位字符串。

- `addr`，起始显示地址  
    `addr` 是你希望 GDB 开始显示内存的地址。表达式不必具有指针值（尽管可以有）；它始终被解释为某个内存字节的整数地址。有关表达式的更多信息，参见“表达式”。


### 10.8 自动显示

添加到自动显示列表，以便 GDB 在程序每次停止时打印其值。添加到列表的每个表达式都会获得一个编号用于标识；要从列表中移除表达式，请指定该编号。自动显示如下所示：

```log
2: foo = 38
3: bar[5] = (struct hack *) 0x3804
```

此显示显示项目编号、表达式及其当前值。与使用 `x` 或 `print` 手动请求的显示一样，可指定偏好的输出格式；实际上，`display` 会根据你的格式规范决定使用 `print` 还是 `x`——如果指定 `i` 或 `s` 格式，或指定单位大小，则使用 `x`；否则使用 `print`。

- `display expr`  
    将表达式 `expr` 添加到每次程序停止时要显示的表达式列表。参见“表达式”。
    
    使用 `display` 后再次按 `RET` 不会重复。

- `display/fmt expr`  
    对于仅指定显示格式而不指定大小或计数的 `fmt`，将表达式 `expr` 添加到自动显示列表，但安排每次以指定格式 `fmt` 显示它。参见“输出格式”。

- `display/fmt addr`  
    对于 `fmt` 为 `i` 或 `s`，或包含单位大小或单位数量的情况，将表达式 `addr` 作为内存地址添加，以便在程序每次停止时检查。检查实际上等同于执行 `x/fmt addr`。参见“检查内存”。

例如，`display/i $pc` 可能很有用，可以在每次执行停止时查看即将执行的机器指令（`$pc` 是程序计数器的常见名称；参见“寄存器”）。

- 
    ```gdb
    undisplay dnums…
    delete display dnums…
    ```
    从要显示的表达式列表中移除项。使用命令参数 `dnums` 指定要影响的显示编号。它可以是单个显示编号，即 `info display` 显示第一字段中显示的编号之一；也可以是显示编号范围，如 `2-4`。
    > 有交互确认
    

- `disable display dnums…`  
    禁用项目编号 `dnums` 的显示。被禁用的显示项不会自动打印，但不会被遗忘，之后可以再次启用。
    > 无交互确认

- `enable display dnums…`  
    启用项目编号 `dnums` 的显示。

- `info display`  
    打印先前设置为自动显示的表达式列表，每个表达式带有项目编号，但不显示值。这包括被禁用的表达式，它们会被标记为禁用。它也包括当前不会显示的表达式，因为它们引用了当前不可用的自动变量。

### 10.9 打印设置

GDB 提供以下方法来控制数组、结构和符号的打印方式。

- `set print pretty on`  
    使 GDB 以缩进格式打印结构，每行一个成员，如下所示：
    
    ```log
    $1 = {
      next = 0x0,
      flags = {
        sweet = 1,
        sour = 1
      },
      meat = 0x54 "Pork"
    }
    ```

- `set print pretty off`  
    使 GDB 以紧凑格式打印结构，如下所示：
    
    ```log
    $1 = {next = 0x0, flags = {sweet = 1, sour = 1}, \
    meat = 0x54 "Pork"}
    ```
    
    这是默认格式。

### 10.14 寄存器

在表达式中，可将机器寄存器内容作为变量引用，其名称以 `$` 开头。每种机器的寄存器名称不同；使用 `info registers` 查看你的机器上使用的名称。

- `info registers`  
    打印所有寄存器的名称和值，但不包括浮点寄存器和向量寄存器（在所选栈帧中）。

- `info all-registers`  
    打印所有寄存器的名称和值，包括浮点寄存器和向量寄存器（在所选栈帧中）。

### 10.20 如何从程序生成核心文件

*核心文件*或*核心转储*是记录运行中进程的内存映像及其进程状态（寄存器值等）的文件。其主要用途是对在调试器外运行期间崩溃的程序进行事后调试。崩溃的程序会自动生成核心文件，除非用户禁用此功能。有关以后事调试模式调用 GDB 的信息，参见“文件”。

有时，您可能希望为您正在调试的程序生成核心文件，以保留其状态快照。GDB 有专门命令用于此目的。

## 16 检查符号表

本章描述的命令允许查询程序中定义的符号（变量、函数和类型的名称）。

### `whatis[/flags] [arg]`

```gdb
whatis[/flags] [arg]
```

打印 `arg` 的数据类型，`arg` 可以是表达式或数据类型名称。不带参数时，打印 `$` 的数据类型，即值历史中的最后一个值。


### `ptype[/flags] [arg]`

```gdb
ptype[/flags] [arg]
```

`ptype` 接受与 `whatis` 相同的参数，但打印类型的详细描述，而不仅仅是类型名称。请参见“表达式”。

### `info functions [-q] [-n]`

```gdb
info functions [-q] [-n]
```

打印所有已定义函数的名称和数据类型。与 `info types` 类似，此命令按源文件分组输出，并用源行号注释每个函数定义。
> 前半为函数详情，后半为可执行文件符号表

在使用不同语言的程序中，GDB 根据 `set language` 的值选择打印函数名和类型的语法：使用 `set language auto`（请参见“自动设置语言”）意味着使用函数自身的语言，其他值意味着使用手动指定的语言（请参见“手动设置语言”）。

`-n` 标志从结果中排除 *非调试符号*。非调试符号来自可执行文件的符号表，而不是来自与可执行文件关联的调试信息（例如 DWARF）。

可选标志 `-q` 代表 `quiet`，禁用打印标题信息以及解释为什么没有打印函数的消息。

### `info variables [-q] [-n]`

```gdb
info variables [-q] [-n]
```

打印所有在函数外部定义的变量（即不包括局部变量）的名称和数据类型。打印的变量按源文件分组，并用各自的源行号注释。

在使用不同语言的程序中，GDB 根据 `set language` 的值选择打印变量名和类型的语法：使用 `set language auto`（请参见“自动设置语言”）意味着使用变量自身的语言，其他值意味着使用手动指定的语言（请参见“手动设置语言”）。

`-n` 标志从结果中排除非调试符号。

可选标志 `-q` 代表 `quiet`，禁用打印标题信息以及解释为什么没有打印变量的消息。


### `info address symbol` - 输入符号名，得到地址

```gdb
info address symbol
```
> 输入 info address 或 symbol 后，两次 `Tab` 键即得到符号表

描述 `symbol` 的数据存储位置。对于寄存器变量，这表示它保存在哪个寄存器中。对于非寄存器局部变量，这会打印该变量始终存储所在的栈帧偏移。

注意与 `print &symbol` 的对比：后者对寄存器变量完全不起作用，而对于栈局部变量，它会打印变量当前实例的精确地址。

### `info symbol addr` - 输入地址，得到符号名

```gdb
info symbol addr
```

打印存储在地址 `addr` 处的符号名称。如果没有符号恰好存储在 `addr` 处，GDB 会打印最近的符号及其偏移：

```gdb
(gdb) info symbol 0x54320
_initialize_vx + 396 in section .text
```

这与 `info address` 命令相反。可用它根据地址找出变量或函数的名称。

对于动态链接的可执行文件，还会打印包含该符号的可执行文件或共享库的名称：

```gdb
(gdb) info symbol 0x400225
_start + 5 in section .text of /tmp/a.out
(gdb) info symbol 0x2aaaac2811cf
__read_nocancel + 6 in section .text of /usr/lib64/libc.so.6
```

## 17 更改执行

可将新值存入变量或内存位置，向程序发送信号，从不同地址重新开始执行，甚至提前从函数返回。

### 17.1 给变量赋值

要更改变量的值，对赋值表达式求值。参见 “表达式”。例如：

```gdb
print x=4
```

会将值 4 存入变量 `x`，然后打印赋值表达式的值（即 4）。有关受支持语言中运算符的更多信息，参见 “在 GDB 中使用不同语言”。

如果不查看赋值结果，使用 `set` 命令而不是 `print` 命令。

如果 `set` 命令的参数串开头看起来与某个 `set` 子命令相同，请使用 `set variable` 命令而不是单独的 `set`。此命令与 `set` 相同，只是没有子命令。例如，如果你的程序有一个变量 `width`，尝试只用 `set width=47` 设置新值会报错，因为 GDB 有命令 `set width`。要实际设置程序变量 `width`，使用：

```gdb
(gdb) set var width=47
```

### 17.2 在不同地址继续

从自己选择的地址继续：

- 
    ```gdb
    jump locspec
    j locspec
    ```
    在解析 `locspec` 得到的代码位置地址处恢复执行。参见 “位置规范”，了解 `locspec` 的不同形式。如果 `locspec` 解析为多个地址，则忽略当前编译单元之外的地址。如果仅考虑当前编译单元中的地址仍不能得到唯一地址，命令会在跳转前中止。如果那里有断点，执行会立即再次停止。通常会将 `tbreak` 命令与 `jump` 结合使用。参见 “设置断点”。

    `jump` 命令不会更改当前栈帧、栈指针，也不会更改除程序计数器之外的任何内存位置或寄存器内容。如果 `locspec` 解析为与当前执行函数不同的函数中的地址，而两个函数期望不同的参数或局部变量模式，结果可能很奇怪。因此，如果跳转地址不在当前执行的函数中，`jump` 命令会请求确认。不过，如果你熟悉程序的机器语言代码，即使结果奇怪也是可预测的。

### 17.4 从函数返回

- 
    ```gdb
    return
    return expression
    ```
    可以用 `return` 命令取消函数调用的执行。如果给出 `expression` 参数，其值将用作函数的返回值。

### 17.5 调用程序函数

- `print` `expr`  
    求值表达式 `expr` 并显示结果值。该表达式可以包含对正在调试的程序中函数的调用。

- `call` `expr`  
    求值表达式 `expr`，但不显示返回的 `void` 值。

    如果希望执行程序中不返回任何内容的函数（又称 *void 函数*），但又不想让 GDB 打印 `void` 返回值弄乱输出，可以使用 `print` 命令的这种变体。如果结果不是 void，则会打印并保存到值历史中。

通过 `print` 或 `call` 命令调用的函数可能产生信号（例如，如果函数中有 bug，或者你传入了错误参数）。这种情况下的行为由 `set unwind-on-signal` 命令控制。


## 22 控制 GDB

### 22.4 屏幕大小

某些 GDB 命令可能会向屏幕产生大量信息输出。GDB 会在每页输出结束时暂停并请求输入。若想再查看一页输出，请键入 `RET`；若要丢弃剩余输出，请键入 `q`；若要在当前命令的剩余部分不再分页继续，请键入 `c`。此外，屏幕宽度设置决定何时对输出行进行换行。

#### `set pagination on`, `set pagination off`

```gdb
set pagination on
set pagination off
```

打开或关闭输出分页；默认开启。关闭分页是 `set height unlimited` 的替代方式。注意，使用 `--batch` 选项运行 GDB（请参见 `-batch`）也会自动禁用分页。
> 通常关闭输出分页



### 23.1 预置命令序列

除断点命令（参见“断点命令列表”）外，GDB 提供两种将命令序列作为单元存储执行的方式：用户定义命令和命令文件。

#### 23.1.1 用户定义命令

*用户定义命令*是一系列 GDB 命令，你为其指定一个新名称作为命令。这通过 `define` 命令完成。

一个简单示例：

```gdb
define adder
  print $arg0 + $arg1 + $arg2
end
```

要执行该命令，使用：

```gdb
adder 1 2 3
```

这定义了命令 `adder`，它打印其三个参数之和。

- `define commandname`  
  定义名为 `commandname` 的命令。如果已有同名命令，会要求你确认是否要重新定义它。参数 `commandname` 可以是由字母、数字、破折号、点和下划线组成的裸命令名。它也可以以任何预定义或用户定义的前缀命令开头。例如，`define target my-target` 会创建一个用户定义的 `target my-target` 命令。

  命令的定义由其他 GDB 命令行组成，这些命令行跟在 `define` 命令之后。这些命令的结束由包含 `end` 的行标记。

#### 23.1.2 用户定义命令钩子

可定义*钩子*，这是一种特殊的用户定义命令。每当你运行命令 `foo` 时，如果存在用户定义命令 `hook-foo`，它会在该命令之前执行（不带参数）。

也可以定义在你执行的命令之后运行的钩子。每当你运行命令 `foo` 时，如果存在用户定义命令 `hookpost-foo`，它会在该命令之后执行（不带参数）。对于同一命令，执行前钩子和执行后钩子可以同时存在。

钩子可以调用它所钩住的命令。如果发生这种情况，钩子不会被重新执行，从而避免无限递归。

此外，还存在一个伪命令 `stop`。定义 `hook-stop` 会使关联命令在程序每次停止执行时执行：在运行断点命令、打印显示或打印堆栈帧之前。

例如，要在单步执行时忽略 `SIGALRM` 信号，但在正常执行期间正常处理它们，可以定义：

```gdb
define hook-stop
handle SIGALRM nopass
end

define hook-run
handle SIGALRM pass
end

define hook-continue
handle SIGALRM pass
end
```

#### 23.1.3 命令文件

GDB 的命令文件是由 GDB 命令行组成的文本文件

- `if`, `else`
  此命令允许在脚本中包含有条件执行的命令。`if` 命令接受一个参数，即要求值的表达式。其后是一系列仅当表达式为真（值非零）时才执行的命令。然后可选地有一个 `else` 行，其后是一系列仅当表达式为假时才执行的命令。列表的结束由包含 `end` 的行标记。

- `while`  
  此命令允许编写循环。其语法类似于 `if`：命令接受一个参数，即要求值的表达式，后面必须跟要执行的命令，每行一条，以 `end` 终止。这些命令称为循环的*主体*。只要表达式求值为真，`while` 主体中的命令就会重复执行。