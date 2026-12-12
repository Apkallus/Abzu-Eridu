## 概念

程序在内存中的分段
- 环境参数段
    - 系统变量、名称的字符串
    - 命令行参数
- 栈
    - 函数调用：指令地址、栈地址、局部变量、额外参数
- 堆
    - 动态分配内存
- .bss 
    - 未初始化全局符号
- .data
    - 已初始化全局符号
- .text
    - 代码段：机器指令

汇编文件结构
- .model 设置数据段与代码段长度
- .stack 设置栈起始位置与栈长度
- .data 设置数据段起始位置，并定义变量
- .text 代码段


## 字段

```asm
.section .rodata
    .incbin "/flag"
    .byte 0
```
- 切到 `.rodata` 只读数据段，读取文件为字节并在末尾添加 `\00` 后使用 `strings` 提取字符串

类型
- `db` 数据字节，`,` 逗号分隔多个字节
- `equ` 常量赋值到符号

特殊符号
- `$` 当前位置

#### rt_sigreturn - 从 rsp 上读取一个即信号帧，并用其中的数据恢复所有寄存器的值

系统调用号 15

read到栈 >> rt_sigreturn设置寄存器

对应 pwntool 的 `SigreturnFrame()`函数

#### mmap

`void *mmap(void *addr, size_t length, int prot, int flags, int fd, off_t offset);`

映射文件或创造一块可执行的内存区域

syscall 9

rdi = addr  期望的映射起始地址
rsi = length 映射区域的大小
rdx = prot  内存保护权限
    PROT_READ = 1
    PROT_WRITE = 2
    PROT_EXEC = 4
    组合权限：1+2+4 = 7 表示 RWX。
r10 = flags 映射类型和属性
    MAP_ANONYMOUS = 0x20：创建匿名内存映射（不基于文件）。
    MAP_PRIVATE = 0x02：私有映射，对此区域的修改不会写回文件。
    MAP_FIXED = 0x10 强制内核在用户指定的确切虚拟地址进行内存映射
    MAP_FIXED_NOREPLACE  = 0x100000 不覆盖式固定地址
    MAP_GROWSDOWN: 创建新的内存映射时，指定该映射可以向下增长。
    组合标志：0x20 | 0x02 | 0x10 = 0x32。
r8 = fd     文件描述符 （`-1`匿名映射时不关联文件）
r9 = offset 文件映射的偏移量	

#### mprotect - 修改内存区域的访问权限

syscall 10

rdi (地址), rsi (长度), rdx (权限)

权限：
- `PROT_GROWSDOWN` = 0x01000000	: 内核会为该区域设置一个“警戒页”（Guard Page）。如果程序访问到这个警戒页（即栈底以下的地址），内核会自动为该区域分配新的物理页，从而扩展内存空间。



### 运算

#### 除/模

x86 架构中的除法运算比常规数学中的除法更为特殊。此处的数学运算称为整数运算，意味着每个值都是整数。

例如：在整数运算中，`10 / 3 = 3`。

`3.33` 会被向下取整为整数。

注意：`div` 是一条特殊指令，它可以用一个寄存器作为操作数，将 128 位被除数除以 64 位除数，同时存储商和余数。

例如：
- `mov rax, reg1`
- `div reg2`

对于指令 `div reg`，会发生以下操作：
- `rax = rdx:rax / reg`
- `rdx = 余数`

`rdx:rax` 表示 `rdx` 作为 128 位被除数的高 64 位，`rax` 作为低 64 位。

在调用 `div` 前，必须注意 `rdx` 和 `rax` 中的当前值。

x86 架构允许您在 `div` 操作后获取余数。

例如：`10 / 3` 的余数为 `1`。

余数即等同于模运算，也称为 "mod" 运算符。


##### 优化模运算

事实证明，使用 `div` 运算符计算模运算速度较慢！

我们可以使用数学技巧来优化模运算符（`%`）。编译器经常使用这种技巧。

如果存在 `x % y`，且 `y` 是 2 的幂次方（例如 `2^n`），则结果将是 `x` 的低 `n` 位。

因此，我们可以利用低位寄存器字节访问来高效实现模运算！





### 跳转

跳转分为两种类型：
- 无条件跳转
- 条件跳转

所有跳转指令可分为三种类型：
- 相对跳转（Relative jumps）：从当前指令位置向前或向后跳转指定字节数。
- 绝对跳转（Absolute jumps）：跳转到某个固定的内存地址。
- 间接跳转（Indirect jumps）：跳转到寄存器或某个内存位置中存储的地址。

#### 绝对跳转
常数绝对跳转
```
jmp 常数
```

#### 间接跳转
**寄存器间接跳转**：
```
mov rax, 0x403000
jmp rax 
```

想要运行时把 RIP 直接设成某个常数地址，就必须用间接跳转。

**跳转表**
条件跳转，只能跳到“代码标签”，不能跳到“内存里存着的地址”。

使用跳转表时条件跳转到默认分支标签后使用无条件跳转到跳转表的默认地址：
```
cmp   rdi, 3            ;  此处rdi保存差异，rsi保存跳转表基地址
jg    default_label      ; 只决定走 case 还是 default
jmp   [rsi + rdi*8]      ; case 0–3
default_label:
jmp   [rsi + 4*8]        ; default，对应表中最后一项
```

跳转表：
```
section .rodata
jump_table:
    dq case0        ; 索引 0
    dq case1        ; 索引 1
    dq case2        ; 索引 2
    dq default_case ; 索引 3（当作 default）

section .text
global _start
_start:
    ; 此处rdi保存差异
    cmp     rdi, 2          
    ja      use_default

    jmp     qword ptr jump_table[rdi*8]

use_default:
    lea     rax, [rel jump_table]
    jmp     qword [rax + 3*8]      

case0:
    foocode
    jmp end
case1:
    foocode
    jmp end
case2:
    foocode
    jmp end
default_case:
    foocode
end:
    foocode
```

跳转表跳转的两种指令：
- `jmp  qword ptr jump_table[rdi*8]`  
    使用跳转表基地址进行偏移后跳转到自定义标签
- `lea  rax, [rel jump_table]`  
    提取跳转表基地址  
    `jmp  qword [rax + rdi*8]`  
    由基地址计算偏移后跳转到自定义标签

**相对跳转**
- 标号相对跳转
    ```
    jmp <标号>
    中间代码
    <标号>:
    后续代码
    ```
- 当前位置符号`.`与立即数的计算
    ```
    jmp .+2+0x51
    ```
    在`jmp`占用的`2`字节后（当前位置+2），向后跳转`0x51`字节

要实现一个相对跳转，你需要用到以下几个工具：

- `labels`（标号）：你可以使用标号作为占位符，而无需手动计算地址。汇编器会自动计算你的跳转指令到该标号之间的偏移量。
- `nop`（No Operation，空操作）：一个单字节指令，本身不做任何事情。因为其大小可预测，可以作为填充，用来精确控制跳转距离。
- `.rept`（重复伪指令）：一种指示汇编器将给定指令重复多次的伪指令： [GNU Assembler Manual](https://ftp.gnu.org/old-gnu/Manuals/gas-2.9.1/html_chapter/as_7.html) 它非常适合用来生成一大段 `nop` 指令，而无需逐条手动输入。

    `.rept count`
    Repeat the sequence of lines between the `.rept` directive and the next `.endr` directive count times.

    For example, assembling：
    ```
    .rept   3
    .long   0
    .endr
    ```

    is equivalent to assembling：
    ```
    .long   0
    .long   0
    .long   0
    ```

### 函数栈帧

*函数栈帧*是一组被压入栈的指针和值，用于保存内容以备后用，并为函数变量在栈上分配空间。
首先，我们来谈谈特殊寄存器 `rbp`——*栈基指针*。

`rbp` 寄存器用于指示我们的栈帧最初开始的位置。举例来说，假设我们想要构造一个仅在函数内使用的列表（一段连续的内存空间）。该列表包含 5 个元素，每个元素是一个 `dword`。一个包含 5 个元素的列表会占用 5 个寄存器，因此，我们可以在栈上分配空间！

为了给栈提供更多空间，我们减去所需的空间。

使用后恢复栈

`[寄存器 - 值]` 的减法运算可能报错，可能需拆分步骤或转为加法

### 不常见的指令

#### adc - 带进位加法

adc（Add with Carry）是 x86 汇编中的带进位加法指令。它将源操作数和目标操作数相加，同时再加上进位标志 CF 的当前值，结果存回目标操作数。

#### cdq - 符号扩展

将 eax 寄存器中的 32 位有符号数的符号位（最高位，第 31 位）复制到 edx 寄存器的每一个 bit 位中 （1字节指令，可用来在 rax为0时清空rdx）

- `cdqe`  
    CDQE 将 EAX 寄存器中双字（32 位）的符号位（位 31）复制到 RAX 的高 32 位。
    
#### cli - 屏蔽外部中断 x 用户触发报错

执行 cli 指令后，CPU 会将标志寄存器中的中断标志位（IF，Interrupt Flag）清零

#### outsb  x 用户触发报错

outsb 是 x86 汇编中一条用于 I/O 端口输出的字符串指令。它的核心功能是将内存中的一个字节数据发送到指定的硬件端口。


## 指令

手册：
- <https://www.felixcloutier.com/x86/>

### CLFLUSH - 刷新缓存行

将缓存一致性域中所有缓存层级内包含内存操作数所指定线性地址的缓存行作废。如果该缓存行在任何缓存层级中包含已修改数据，则这些数据会被写回内存。源操作数是一个字节内存位置。

```c
CLFLUSH void _mm_clflush(void const *p)
```

### rdtsc — 读取时间戳计数器，无指令同步

读取处理器时间戳计数器（一个 64 位 MSR）的当前值，并将其存入 EDX:EAX 寄存器。EDX 寄存器装入 MSR 的高 32 位，EAX 寄存器装入低 32 位。（在支持 Intel 64 架构的处理器上，RAX 和 RDX 各自的高 32 位被清零。）

### rdtscp  — 读取时间戳计数器，指令同步

将处理器时间戳计数器（一个 64 位 MSR）的当前值读入 EDX:EAX 寄存器，同时将 IA32_TSC_AUX MSR（地址 C0000103H）的值读入 ECX 寄存器。EDX 寄存器装入 IA32_TSC MSR 的高 32 位；EAX 寄存器装入 IA32_TSC MSR 的低 32 位；ECX 寄存器装入 IA32_TSC_AUX MSR 的低 32 位。在支持 Intel 64 架构的处理器上，RAX、RDX 和 RCX 各自的高 32 位被清零。

处理器在每个时钟周期单调递增时间戳计数器 MSR，并在处理器复位时将其重置为 0。

CR4 寄存器中的时间戳禁用标志用于限制 RDTSCP 指令的使用，具体如下：当该标志为 0 时，RDTSCP 指令可以在任何特权级执行；当该标志为 1 时，该指令只能在特权级 0 执行。

RDTSCP 指令不是序列化指令，但它会**等待之前的所有指令执行完毕**，并且之前的所有加载操作已全局可见。但它不会等待之前的存储操作全局可见，后续指令可能在读取操作执行之前就开始执行。以下建议可帮助软件开发人员对 RDTSCP 的执行进行排序：

- 如果软件要求 RDTSCP 必须在之前的所有存储操作全局可见之后才能执行，可以在 RDTSCP 之前立即执行 MFENCE。
- 如果软件要求 RDTSCP 必须在任何后续指令（包括任何内存访问）执行之前完成，可以在 RDTSCP 之后立即执行 LFENCE。

当待加载的值被确定时，该加载操作即被视为已全局可见。

### LFENCE - 内存加载同步，指令同步

对 LFENCE 指令之前发出的所有内存加载指令执行序列化操作。具体而言，LFENCE 会等待之前的所有指令在本地完成之后才会执行，并且后续指令需等待 LFENCE 完成之后才会开始执行。特别地，位于 LFENCE 之前的加载内存指令，会在 LFENCE 完成之前从内存中获取数据。（位于存储内存指令之后的 LFENCE，可能会在待存储的数据全局可见之前就完成。）LFENCE 之后的指令可以在 LFENCE 完成之前从内存中取出，但必须等到 LFENCE 完成之后才能执行（即使是推测执行也不允许）。

弱有序内存类型可以通过乱序发出和推测读取等技术来提高处理器性能。数据消费者识别或知晓数据为弱有序的程度因应用而异，且数据生产者可能对此并不知情。LFENCE 指令提供了一种高效的方式，用于在产生弱有序结果的过程与消费该数据的过程之间确保加载操作的顺序性。

处理器可以自由地从使用 WB、WC 和 WT 内存类型的系统内存区域中推测性地获取和缓存数据。这种推测性获取可以随时发生，并且不与指令执行绑定。因此，它与 LFENCE 指令的执行之间没有顺序关系；数据可以在 LFENCE 指令执行之前、期间或之后被推测性地放入缓存。

该指令在非 64 位模式和 64 位模式下的操作相同。

上述指令操作码的规范表明 ModR/M 字节为 E8。对于该指令，处理器会忽略 ModR/M 字节的 r/m 字段。因此，LFENCE 通过任何形式为 `0F AE Ex`（其中 x 在 8-F 范围内）的操作码进行编码。

### MFENCE — 内存加载与存储同步，无指令同步

对 MFENCE 指令之前发出的所有内存加载和内存存储指令执行序列化操作。

MFENCE 指令提供了一种高效的方式，用于在产生弱有序结果的过程与消费该数据的过程之间确保加载和存储操作的顺序性。

### SBB — 带借位整数减法

将源操作数（第二操作数）与进位（CF）标志相加，然后从目标操作数（第一操作数）中减去该结果。减法结果存入目标操作数。目标操作数可以是寄存器或内存单元；源操作数可以是立即数、寄存器或内存单元。

（但是，一条指令中不能同时使用两个内存操作数。）CF 标志的状态表示前一次减法产生的借位。

当使用立即数作为操作数时，该立即数会进行符号扩展，扩展至目标操作数格式的长度。

SBB 指令不对有符号或无符号操作数进行区分。相反，处理器会同时计算两种数据类型的结果，并分别设置 OF 和 CF 标志来指示有符号结果或无符号结果中的借位情况。SF 标志指示有符号结果的符号。

SBB 指令通常作为多字节或多字减法的一部分执行，在此类减法中，SUB 指令后紧跟着 SBB 指令。

该指令可与 LOCK 前缀一起使用，以实现指令的原子执行。

在 64 位模式下，指令的默认操作大小为 32 位。使用 REX.R 形式的 REX 前缀可访问附加寄存器（R8-R15）。使用 REX.W 形式的 REX 前缀可将操作提升至 64 位。有关编码数据和限制，请参见本节开头的汇总表。

```py
DEST := (DEST – (SRC + CF));
```


## 模板

疑问 ❓：
- 将标签放入数据段后，得到的似乎是编译时地址而无法移植

open + ioctl 模板：
```asm
; 使用 intel 语法
; 在末尾添加字符串常量，.asciz 在字符串末尾补 \x00
; 使用 [rip + path] 访问字符串常量
; 在末尾添加数字常量
; 使用 [rip + mode] 访问数字常量，此处保存有两个数字

; fd = open("/proc/webcam_demo", 2, 0)
; ioctl(fd, 1337, &mode) 此处传递保存两个数字的指针

.intl_syntax noprefix
.global _start
.section .text

_start:
    lea rdi, [rip + path]
    mov rsi, 2
    xor rdx, rdx
    syscall

    mov rdi, rax

    mov rax, 16
    mov rsi, 1337
    lea rdx, [rip + mode]
    syscall

path:
    .asciz "/proc/webcam_demo"

mode:
    .long 1920, 1080
```
- `.quad` 8字节
- `.byte` 1字节

### rep movsb - 逐字节复制内存

```asm
; 清除方向 flag 位
; rsi, movs 的源
; rdi, movs 的目的
; rcx, rep 的指令计数器，长度
; .incbin 加载二进制载荷文件
; copy_data_end - copy_data 使用标签差值自动计算数据长度

    cld
    lea rsi, [rip + copy_data]
    mov rdi, 0x1337000
    mov rcx, copy_data_end - copy_data
    rep movsb

copy_data:
    .incbin "payload.bin"
copy_data_end:

```
- 复制过程中将更新寄存器
- 若使用 `movsq` 按8字节复制，需对齐并将数据长度/8