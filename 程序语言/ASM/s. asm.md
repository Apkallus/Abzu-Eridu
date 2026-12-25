[intel 软件开发指南](https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html)
- 各种版本拥有相同内容，仅拆分卷数量不同

指令
- [intel 软件开发指南的指令索引](https://intel.github.io/SDM/sdm.html)
- [felixcloutier 社区指令索引 - 停止更新](https://www.felixcloutier.com/x86/)
- [x86asm 社区指令与操作码 - 停止更新](http://ref.x86asm.net/)

汇编器、链接器：伪指令、段
- [gnu as 汇编器文档](https://sourceware.org/binutils/docs/as/index.html)
- [nasm 汇编器文档](https://www.nasm.us/doc/)
- [gnu ld 链接器文档](https://sourceware.org/binutils/docs/ld.html)

系统调用
- [syscall.sh 社区系统调用](https://syscall.sh/x64/) ⭐
    - 几乎所有信息：包含参数、寄存器，以及手册与源码的导航，优先查询

- [linux 系统调用编号](https://github.com/torvalds/linux/blob/master/arch/x86/entry/syscalls/syscall_64.tbl)
- [syscalls.mebeim 社区系统调用](https://syscalls.mebeim.net/?table=x86/64/x64/latest)

[microsoft ABI](https://learn.microsoft.com/zh-cn/cpp/build/x64-software-conventions?view=msvc-170)

as 与 asm 重叠概念：
- 纯 as 伪指令归到 as
- 包含 asm 语法则归到 asm

# asm

## 普通可执行文件

```asm
.intel_syntax noprefix
.global _start

_start:

    # 汇编代码

    # 总是 exit 收尾
    mov rdi, 0
    mov rax, 60
    syscall

```
- 英特尔风格语法，且无前缀
- as 设置 ld 可见符号：作为入口的 `_start`。避免警告
    - gcc 默认添加入口，导致双重 `_start` 异常。若保留手动入口，需添加参数禁用标准库
- 文件末尾空行。避免警告

**编译命令**

```sh
# 汇编 + 链接
as asm_test.s -o asm_test.o
ld asm_test.o -o asm_test.exe

# 编译：gcc 默认位置无关，ld 默认 无位置无关
gcc -nostdlib -lgcc -pie asm_test.s -o asm_test.exe
```
- 输入文件放在 `-o` 选择前，避免意外被静默覆盖

## 共享库函数

共享库（在 Linux 上称为 `.so` 文件）是一块编译好的代码，由*其他*程序在运行时加载并调用。

`call <target>` 函数调用指令：

1. 将 `call` 指令之后的下一条指令的地址（*返回地址*）压入栈。
2. 跳转到 `<target>`。

执行会落到被调函数 `my_func` 函数顶部。

**编写函数**  

```asm
.intel_syntax noprefix
.global my_func
my_func:
    <你的代码>
```

- `.global my_func` 行告诉汇编器“公开这段代码，以便其他代码能找到它”
- `my_func:` 标签实际指定代码的位置。

**构建共享库**  
生成共享库而不是可执行文件，向 `ld` 传递 `-shared`：

```console
# 链接共享库
ld -shared lib_test.o -o lib_test.so

# 使用 gcc
gcc -shared -fPIC lib_test.s -o lib_test.so 
```

**调试**  
由于你的代码是共享库中的函数，没有入口点可以直接在 `gdb` 下启动——但你可以*给*它一个入口点。向你的代码添加一个小的 `_start`：可在普通 `gdb` 中单步调试逻辑，不需要 flag，也不需要特权：

```asm
.global _start
_start:
    # 设置参数
    int3              // 可选：gdb 在此中断，无需设置断点
    call my_func        // 调用被测试的库函数
```

将其作为普通可执行文件汇编和链接（不使用 `-shared`——这个版本有入口点），然后在 `gdb` 中加载它：

```console
hacker@dojo:~$ gdb ./debug
(gdb) run
```

执行会在你的 `int3` 处停止

`ret` 是匹配的另一半：它从栈中弹出保存的返回地址并跳转到它。`call` 和 `ret` 共同构成 x86 中的基本函数调用/函数返回对——一个进入函数，一个退出函数。

在 Linux x86-64 调用约定中，函数的返回值放在 `rax` 中。


## 寄存器

### 访问

x86 架构能够独立访问寄存器的低位字节。

x86_64 架构中每个寄存器的大小为 64 位，还可通过不同的寄存器名称来访问每个寄存器的低位字节。

例如：`rax` 的低 32 位可通过 `eax` 访问，低 16 位通过 `ax` 访问，低 8 位通过 `al` 访问。

```
MSB                                    LSB
+----------------------------------------+
|                   rax                  |
+--------------------+-------------------+
                     |        eax        |
                     +---------+---------+
                               |   ax    |
                               +----+----+
                               | ah | al |
                               +----+----+
```

寄存器名称：
| 64-bit | 32-bit | 16-bit | 8-bit high | 8-bit low |
|--------|--------|--------|------------|-----------|
| rax    | eax    | ax     | ah         | al        |
| rbx    | ebx    | bx     | bh         | bl        |
| rcx    | ecx    | cx     | ch         | cl        |
| rdx    | edx    | dx     | dh         | dl        |
| rsi    | esi    | si     | —          | sil       |
| rdi    | edi    | di     | —          | dil       |
| rbp    | ebp    | bp     | —          | bpl       |
| rsp    | esp    | sp     | —          | spl       |
| r8     | r8d    | r8w    | —          | r8b       |
| r9     | r9d    | r9w    | —          | r9b       |
| r10    | r10d   | r10w   | —          | r10b      |
| r11    | r11d   | r11w   | —          | r11b      |
| r12    | r12d   | r12w   | —          | r12b      |
| r13    | r13d   | r13w   | —          | r13b      |
| r14    | r14d   | r14w   | —          | r14b      |
| r15    | r15d   | r15w   | —          | r15b      |

内存大小：
- Quad Word = 8 Bytes = 64 bits
- Double Word = 4 bytes = 32 bits
- Word = 2 bytes = 16 bits
- Byte = 1 byte = 8 bits

### 调用

调用约定，定义了函数如何在函数调用之间传递参数和共享寄存器：

- caller-saved（调用者保存）  
    一组由被调函数自由使用的寄存器，主调函数需在调用前保存值。通常，通过在调用被调用者之前将它们 `push` 到栈上，稍后再 `pop` 出来完成的。

    在 x86-64 上，这些寄存器是 
    - 函数返回寄存器 `rax`
    - 函数参数寄存器 `rcx`、`rdx`、`rsi`、`rdi`、`r8`、`r9`、`r10`、`r11`。

- callee-saved（被调用者保存） 
    一组应当在被调函数过程中保持原值的寄存器。被调用者*可以*改动它们，但应将它们恢复为原始状态。
    
    在 x86-64 上，这些是 
    - `rbx`、`rbp`、`r12`、`r13`、`r14`、`r15`。

## 语法模式

### 条件分支

**条件跳转**并不将结果记录到寄存器中，而是使用指令如 `cmp` 更新 flag 标志，并使用结果*跳转*到代码的另一部分。条件跳转如 `jne`（**J**ump if **N**ot **E**qual，不相等则跳转）：

```asm
cmp BYTE PTR [rax], 'p'
jne fail
```

在 `cmp` 之后，如果值*不*相等，CPU 会跳转到标记为 `fail` 的位置。用于描述这种情况的术语是它“走分支”（在道路/代码中）。如果值*确实*相等，CPU 就继续执行下一条指令。用于描述这种*不*走分支行为的术语是它“落入”下一条指令。

在底层，`jne` 检查 `cmp` 设置的零标志（ZF）：当 ZF = 0（意味着减法结果非零，即值不同）时，`jne` 跳转。还有 `je`（**J**ump if **E**qual，相等则跳转），它做相反的事：当值*相等*时跳转。

汇编器会把标签解析为地址，所以 `jne fail` 在实际机器码中会变成类似 `jne <address>` 的形式。

有了条件跳转，程序现在有不同的执行**路径**：

```asm
main:
  [加载并比较]
  jne fail          ← 如果不相等则跳转到 fail

success:
  mov rdi, 0
  mov rax, 60
  syscall

fail:
  mov rdi, 1
  mov rax, 60
  syscall
```

### 跳转表

跳转表是存储在内存中的地址数组，每个可能的目的地（称为**分支**）对应一个地址。程序不是将输入与每种可能性比较，而是将输入值用作表的*索引*，加载该位置存储的地址，然后跳转到它。这种模式称为**switch**，它是程序中的基本构建块。

```asm
mov    rax, 0                    ; 将 rax 清零
mov    al, BYTE PTR [rcx]        ; 将字符加载到 rax 的低字节
mov    rax, [rax*8+0x1234000]    ; 从 0x1234000 处的跳转表加载存储的地址
jmp    rax                       ; 跳转到它
```

### 循环

**循环** 并非沿直线执行的控制流模式：比较、分支、完成。而是多次重复同一操作：一串指令*向后*跳转以重复自身。

使用循环将 `argv[1]` 与密码比较：

```asm
loop:
  mov    al, BYTE PTR [rsi]       ; 加载下一个密码字符
  cmp    al, BYTE PTR [rdi]       ; 与下一个 argv[1] 字符比较
  jne    fail                     ; 不匹配 → 跳转到 fail
  
  cmp    al, 0x0                  ; 到达空终止符了吗？
  je     success                  ; 是 → 所有字符都匹配！
  
  inc    rdi                      ; 递增 rdi 以推进到下一个 argv[1] 字符
  inc    rsi                      ; 递增 rsi 以推进到下一个密码字符
  jmp    loop                     ; 跳回顶部——重复！
```

关键指令是底部的 `jmp loop`。与 `jne`（仅在满足条件时跳转）不同，`jmp` **无条件地**总是跳转。通过向后跳转到 `loop` 标签，程序对*下一*对字符重新执行相同的比较逻辑。当发现不匹配（`jne fail`）或在其他字符成功匹配密码后到达字符串末尾的空终止符（`je success`）时，循环终止。

这是编译代码中每个 `for` 循环、`while` 循环和字符串操作背后的基本模式。
> 模式：
> - `while` 开头判断循环条件，中段进行其他判断或更新计数，底部无条件跳转 `jmp` 到循环符号（更清晰且简单）

### 结构体

真实程序很少以单一统一大小读取缓冲区。它们读取*结构体*：若干*不同*大小的字段，在内存中一个接一个地排布（事实上，*struct* 就是 *structure* 的缩写）。

示例结构体定义：

```c
struct { 
    uint64_t a; 
    uint32_t b; 
    uint16_t c; 
    uint8_t d; 
    uint8_t e; 
};
```

反汇编会以其各自的宽度和偏移加载每个字段：

```x86asm
movabs rbx, 0x................   ; a: 8 字节字段，位于 +0
mov    rax, [rdi+0]
cmp    rax, rbx
mov    eax, [rdi+8]               ; b: 4 字节字段，位于 +8
cmp    eax, 0x........
mov    ax,  [rdi+12]              ; c: 2 字节字段，位于 +12
cmp    ax,  0x....
mov    al,  [rdi+14]              ; d: 1 字节字段，位于 +14
cmp    al,  0x..
mov    al,  [rdi+15]              ; e: 1 字节字段，位于 +15
cmp    al,  0x..
```

对每个字段，从访问中读出三件事：其*宽度*（来自 `rax`/`eax`/`ax`/`al`）、其*偏移*（`[rdi+X]`）和其*值*（按字段宽度对立即数进行端序修正）

### and 位清除、掩码过滤

```asm
# 取最低位，可用来判断奇偶性
and rdi, 1
```
```asm
# 取最低字节
and rdi, 0xFF
```

```asm
# 转字母为大写，大写字母不变
and al, 0xdf
```

### or 位设置

```asm
# 转字母为小写，小写字母不变
# 'A' + 0x20 = 'a'
or rdi, 0x20
```

### xor 交换

```asm
# 交换字符大小写
xor al, 0x20
```

### 位移

`SHL` `SHR`
- 名称：逻辑（普通）位移，`SH` -> `Shift`
- 功能：0 填充位移

`SAL` `SAR`
- 名称：算术位移，`SA` -> `Shift Arithmetic`
- 功能：符号位移

`RCL`/`RCR`/`ROL`/`ROR`
- 名称：循环移位

### 标志位

- `test`  
    - 功能：位运算
    - 用法：
        - 位检查
        - 0 检查
        - 正负符号检查

### rep 重复指令

#### 批量设置内存

`REP` 前缀
- 功能：重复一条字符串指令，直到寄存器中的计数递减为 0。
- 寄存器：
    - 计数寄存器 `CX`、`ECX` 或 `RCX`
    - 源地址 `DS:SI`、`DS:ESI` 或 `DS:RSI` （若使用，若指令不使用 rsi 则无设置）
    - 目标地址 `ES:DI`、`ES:EDI` 或 `ES:RDI`

`STOS*`
- 功能：寄存器值 -> 内存
- 功能相同的两种形式：
    - 显式操作数：显式指定目标操作数。目标位置已固定，仅大小设置生效。示例 4字：
        - `rep stos QWORD PTR [rdi]` 有效
        - `rep stos QWORD PTR [x]` 有效，使用限定符大小，而位置被忽略
        - `rep stosq x` 有效，使用助记符大小，而位置被忽略
        - `rep stosq BYTE PTR [rdi]` 注意无效，助记符与限定符大小不匹配的报错

    - 无操作数：提供 `STOS` 指令的字节、字、双字和四字版本的“短形式”。目标操作数和源操作数的大小由助记符选择 `STOSB` `STOSW` `STOSD` `STOSQ`。示例，4字：
        - `rep stosq`

- 寄存器：
    - 源寄存器 `AL`、`AX` 或 `EAX` 
    - 目标内存位置地址 `ES:EDI` 或 `ES:DI`


- 传输后 `(E)DI` 寄存器根据 `EFLAGS` 寄存器中 `DF` 标志的设置递增或递减。
    - 如果 `DF` 标志为 0，寄存器递增
    - 如果 `DF` 标志为 1，寄存器递减

`CLD`
- 清空方向寄存器 `DF`

`STD`
- 设置方向寄存器 `DF`

```asm
/**
REP STOS(
    addr: rdi
    direction: DF
    count: rcx # rep 计数器
    value: rax = 0
)
 */

sub rsp, 256

mov rdi, rsp # 设置初始内存位置
cld # 内存指针递增
mov rcx, 32 # 循环次数 = 256 / 8
mov rax, 0 # 设置覆盖值
rep stosq 

add rsp, 256
```

```asm
# 等效手动 while 循环
/**
foo(
    addr: rdi
    count: rcx
    value: 0
)
 */

sub rsp, 256
mov rdi, rsp

mov rcx, 0
loop:
    cmp rcx, 32
    je done

    mov QWORD PTR [rdi], 0
    inc rcx
    add rdi, 8

    jmp loop

done:

add rsp, 256
```

#### 在内存中搜索特定字符、字、双字、四字

`REP*` 前缀
- 功能：重复一条字符串指令，直到寄存器中的计数递减为 0 或 `ZF` 被设置或清除（为0或非0）。
- 前缀
    - `REPE` `REPZ`——为零
    - `REPNE` `REPNZ`——非零

- 寄存器：
    - 计数寄存器 `CX`、`ECX` 或 `RCX`
    - 源地址 `DS:SI`、`DS:ESI` 或 `DS:RSI`
    - 目标地址 `ES:DI`、`ES:EDI` 或 `ES:RDI`
    - 结束循环标志 `ZF`

`SCAS*`
- 功能：比较内存与寄存器值
- 显式操作数形式和无操作数形式
- 寄存器：
    - 内存操作数地址 `ES:(E)DI`
    - 寄存器值 `AL`、`AX` 或 `EAX`
    - 状态标志 `EFLAGS`

- 传输后 `(E)DI` 寄存器根据 `EFLAGS` 寄存器中 `DF` 标志的设置递增或递减。

> 指针指向被查找字符 +1 位置

```asm
/** 
查找特定字符

repne scasb(
    内存区域 : rdi
    查找值 : rax # 查找字符，终止符 = \x00（计算字符串长度）
    rep 计数器 : rcx # rep 计数器，0xff..ff 循环计数无长度限制，之后反转即得到执行次数
    搜索方向 : DF # 内存指针递增
)
 */

mov rdi, 内存区域
mov rcx, 计数器
mov rax, 查找值
cld
repne scasb # 逐字节查找

# 当前指针位于被查找字符 +1 位置

not rcx # 反转得到字符 +1偏移（长度），或指针距离计算
```

#### 内存复制

`MOVS*`
- 功能：内存移动
- 显式操作数形式和无操作数形式
- 寄存器：
    - 源地址 `DS:(E)SI`
    - 目的地址 `ES:(E)DI`
    - 次数 `ECX`

- 移动操作之后，`(E)SI` 和 `(E)DI` 寄存器会根据 `EFLAGS` 寄存器中 `DF` 标志的设置自动递增或递减。
    > 指针指向写入位置 +1 单位

```asm
/**
rep movsb(
    目的内存: rdi 
    源内存: rsi
    rep 计数器: rcx
    方向: DF # 内存方向递增
)
*/

mov rdi, 目的内存
mov rsi, 源内存
mov rcx, 计数器 
cld
rep movsb

# 执行后指针位于 +1 处
# 对于字符串复制，添加终止符
mov BYTE PTR [rdi], 0
```

#### 内存比较

`CMPS*`
- 功能：比较字符串操作数，将第一个源操作数与第二个源操作数指定的大小进行比较，并根据结果设置 `EFLAGS` 寄存器中的状态标志。
- 两个源操作数都位于内存中。“显式操作数”形式和“无操作数”形式
- 寄存器：
    - `RSI` 第一个源操作数的地址
    - `RDI` 第二个源操作数的地址

- 比较后，根据 `EFLAGS` 寄存器中 `DF` 标志的设置，`(E/R)SI` 和 `(E/R)DI` 寄存器自动递增或递减。
    - 如果 `DF` 标志为 0，则 `(E/R)SI` 和 `(E/R)DI` 寄存器递增
    - 如果 `DF` 标志为 1，则寄存器递减

```asm
/**
repe cmpsb(
    内存区域 : rdi
    子串指针 : rsi
    rep 计数器: rcx # 子串大小
    搜索方向 : DF # 内存方向递增
)
*/

mov rdi, 内存区域
mov rsi, 子串指针
mov rcx, 计数器
cld
repe cmpsb # 相等时继续比较下一字节
```

### div 除法

| 操作数大小 | 被除数 | 除数 | 商 | 余数 | 最大商 |
|---|---|---|---|---|---|
| 双四字/四字 | `RDX:RAX` | `r/m64` | `RAX` | `RDX` | `2^64 − 1` |


x86 用一条 `div` 同时给出商与余数。`div rcx` 将 `rdx:rax` 拼接得到的**128 位**值除以 `rcx`，商留在 `rax`，余数留在 `rdx`。由此有三点：

- 被除数（分子）为 `rdx:rax`，而不仅仅是 `rax`，应清除 `rdx`（`xor rdx, rdx`）——否则 `div` 会把残留值作为数字的高半部分（并可能崩溃）。
- 除数（分母）来自寄存器，而不是立即数，所以把 `10` 加载到一个寄存器中（例如 `mov rcx, 10; div rcx`）。
- 被除数寄存器固定：它*总是* `rdx:rax`。

`div` 之后，`rax` 保存十位，`rdx` 保存个位。

### 字节交换

https://intel.github.io/SDM/instruction/XCHG.html

- `XCHG` — 寄存器/内存与寄存器交换  
    交换目标（第一个）和源（第二个）操作数的内容。操作数可以是两个通用寄存器，也可以是一个寄存器和一个内存位置。

    对于 16 位操作数，`XCHG` 指令也可用于代替 `BSWAP` 指令。

    ```asm
    # 2字节的字节交换
    mov rax, 1337
    xchg ah, al
    ```

- `BSWAP` — 字节交换  
    反转 32 位或 64 位（目标）寄存器的字节顺序。此指令用于将小端值转换为大端格式，反之亦然。若要交换字值（16 位寄存器）中的字节，请使用 `XCHG` 指令
    
    ```asm
    # 127.0.0.1 字节交换
    mov rax, 0x7f000001
    bswap eax
    ```

- `MOVBE` — 交换字节后移动数据  
    对从第二个操作数（源操作数）复制的数据执行字节交换操作，并将结果存储到第一个操作数（目标操作数）中。源操作数可以是通用寄存器或内存位置；目标操作数可以是通用寄存器或内存位置；但是，两个操作数不能都是寄存器，并且只能有一个操作数是内存位置。两个操作数必须大小相同，可以是字、双字或四字。

    提供 `MOVBE` 指令是为了在从内存读取或向内存写入时交换字节；从而支持将小端值转换为大端格式，反之亦然。
    
    ```asm
    # 写入时字节交换
    mov rax, 0x7f000001
    movbe DWORD PTR [rdi], eax
    ```
    > [!warning] 旧版 cpu 不支持