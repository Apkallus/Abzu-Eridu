https://www.intel.com/content/www/us/en/content-details/817241/intel-advanced-performance-extensions-intel-apx-assembly-syntax-recommendations.html

# Intel® 高级性能扩展 (Intel® APX) 汇编语法建议

2024 年 3 月 1 日
修订版 1.0

文档编号：817241-001US

## 目录

1. 扩展通用寄存器
2. NDD（新数据目的）
3. ZU 指示
4. NF 指示
   4.1 `{nf}` 伪前缀
   4.2 “nf” 后缀
5. `PUSH2` 和 `POP2`
6. PPX
7. `CCMP` 和 `CTEST`
   7.1 DFV 的有限集表示法
   7.2 DFV 的立即数表示法
8. 显式前缀选择
9. 变更日志

Intel® 高级性能扩展 (Intel® APX) 引入了几个需要新汇编语法表示法的新概念。本文档讨论了针对这些新表示法的建议。

x86 有两大主要汇编语法家族：Intel 语法和 AT&T 语法。本文档为两者都提供了建议。在下面的所有示例中，同一行上给出的每一对 Intel 语法和 AT&T 语法汇编指令，都表示两种语法下的同一条指令。

十六个 x86 条件码中的大多数都有两个同义词（参见 Intel® SDM 第 1 卷附录 B）。在下面的示例中使用任何特定的同义词都完全是任意的，不应被解释为一项要求。更确切地说，汇编器应当能够接受所有的同义词。

所有汇编代码示例均以小写字母给出，但实际上不区分大小写。

## 1 扩展通用寄存器

16 个新的通用寄存器（`R16` 到 `R31`）除了新的寄存器编号外，不需要新的语法。它们及其子部分遵循与 `R8` 到 `R15` 相同的命名约定。

## 2 NDD（新数据目的）

NDD 寄存器在 Intel 语法中作为第一个操作数给出，在 AT&T 语法中作为最后一个操作数给出。其他操作数在各自的语法中保持现有顺序。示例：

```assembly
; Intel 语法
sub eax, dword ptr [rbx], ecx
```

```assembly
# AT&T 语法
subl %ecx, (%rbx), %eax
```

上述 `SUB` 指令从加载自 `RBX` 中地址的 32 位值中减去 `ECX` 的值，将结果存储在 `EAX` 中，并相应地更新架构状态标志。

## 3 ZU 指示

唯一可以使用 ZU（零扩展-高位）指示的指令是 EVEX 映射 4 中的 `SETcc` 指令以及 EVEX 映射 4 中操作码为 `0x69` 和 `0x68` 的 `IMUL` 指令。ZU 指示以 `IMULZU` 和 `SETZUcc` 形式作为后缀表示。（注意：在 `SETZUcc` 中，“ZU”出现在条件码之前。）在 AT&T 语法中，“zu”应出现在 OSIZE 修饰符之前。

```assembly
; Intel 语法
imulzu ax, word ptr [rbx], 0xab
setzunz al
```

```assembly
# AT&T 语法
imulzuw $0xab, (%rbx), %ax
setzuneb %al
```

## 4 NF 指示

以下指令类别可以具有 NF 指示：

`INC`、`DEC`、`NEG`、`ADD`、`SUB`、`AND`、`OR`、`XOR`、`SAL`、`SAR`、`SHL`、`SHR`、`ROL`、`ROR`、`SHLD`、`SHRD`、`IMUL`、`IDIV`、`MUL`、`DIV`、`LZCNT`、`TZCNT`、`POPCNT`、`ANDN`、`BEXTR`、`BLSI`、`BLSMSK`、`BLSR`、`BZHI`

### 4.1 `{nf}` 伪前缀

表达 NF 指示的首选语法是使用 `{nf}` 伪前缀。

```assembly
; Intel 语法
{nf} add word ptr [rbx], cx
{nf} sub eax, dword ptr [rbx], ecx
{nf} imul ax, word ptr [rbx], 0xab
{nf} imulzu ax, word ptr [rbx], 0xab
```

```assembly
# AT&T 语法
{nf} addw %cx, (%rbx)
{nf} subl %ecx, (%rbx), %eax
{nf} imulw $0xab, (%rbx), %ax
{nf} imulzuw $0xab, (%rbx), %ax
```

### 4.2 “nf” 后缀

如果汇编器不支持伪前缀，则可以通过向指令助记符添加 “nf” 后缀来表示 NF 指示。在 AT&T 语法中，“nf” 应出现在 OSIZE 修饰符之前。

对于 EVEX 映射 4 中操作码为 `0x69` 和 `0x68` 的 `IMUL` 指令，可以同时存在 “nf” 和 “zu” 后缀。在这种情况下，“NF” 应出现在 “zu” 之前。

```assembly
; Intel 语法
addnf word ptr [rbx], cx
subnf eax, dword ptr [rbx], ecx
imulnf ax, word ptr [rbx], 0xab
imulnfzu ax, word ptr [rbx], 0xab
```

```assembly
# AT&T 语法
addnfw %cx, (%rbx)
subnfl %ecx, (%rbx), %eax
imulnfw $0xab, (%rbx), %ax
imulnfzuw $0xab, (%rbx), %ax
```

## 5 `PUSH2` 和 `POP2`

通常，Intel 语法和 AT&T 语法具有相反的操作数顺序。为了与该惯例保持一致，`PUSH2` 和 `POP2` 指令中的压栈和出栈顺序在 Intel 语法中从左到右读取，在 AT&T 语法中从右到左读取。

在下面的示例中，`PUSH2` 指令先将 `RAX` 压入栈，然后将 `RBX` 压入栈；`POP2` 指令将栈弹出到 `RBX`，然后再弹出到 `RAX`。

```assembly
; Intel 语法
push2 rax, rbx
pop2 rbx, rax
```

```assembly
# AT&T 语法
push2q %rbx, %rax
pop2q %rax, %rbx
```

## 6 PPX

PPX（Push Pop Xcelleration，推入弹出加速）提示作为指令助记符的 “p” 后缀给出。AT&T 语法中的 OSIZE 修饰符 “q” 可以省略，因为 PPX 仅支持 64 位寄存器的压栈和出栈。

```assembly
; Intel 语法
pushp rax
pop2p rax, rbx
```

```assembly
# AT&T 语法
pushpq %rax
pop2pq %rax, %rbx
```

## 7 `CCMP` 和 `CTEST`

源条件码 (SCC) 作为 `CCMP` 或 `CTEST` 指令助记符的后缀给出。在 AT&T 语法中，SCC 应放在 OSIZE 修饰符之前。源条件码的名称与正常条件码的名称相同（参见 Intel® SDM 第 1 卷附录 B），但 SCC 值 `0b1010` 和 `0b1011`（在正常条件码中为 P 和 NP）应分别写为 T 和 F，因为它们现在分别表示 True 和 False。

`CCMP` 和 `CTEST` 的 DFV（默认标志值）的语法建议如下。

### 7.1 DFV 的有限集表示法

这是首选的语法。

OSZC 标志设置以列表形式给出，放在花括号内并位于字符串 “dfv=” 之后，其中仅列出要置为 1 的标志，未列出的任何标志均置为 0。因此，`{dfv=}` 意味着所有 OSZC 标志都置为 0。花括号内的标志名称用逗号分隔，其顺序无关紧要。这种表示法让人联想到数学中有限集的表示法，几乎所有的程序员都应该很熟悉。

```assembly
; Intel 语法
ccmpnz {dfv=sf, cf, of} rax, qword ptr [rbx]
ctestz {dfv=} ecx, ecx
```

```assembly
# AT&T 语法
ccmpneq {dfv=sf, cf, of} (%rbx), %rax
ctestel {dfv=} %ecx, %ecx
```

### 7.2 DFV 的立即数表示法

如果汇编器不支持上述 DFV 的有限集表示法，则可以使用以下表示法。但它不如有限集表示法清晰，并且要求程序员记住标志位的顺序。

OSZC 标志设置以范围 `[0,...,15]` 内的无符号立即数给出，对应于 `[OF,SF,ZF,CF]` 的值，将其视为 4 位无符号整数。前面的两个示例如下所示，以立即数表示法表示。

```assembly
; Intel 语法
ccmpnz 13, rax, qword ptr [rbx]
ctestz 0, ecx, ecx
```

```assembly
# AT&T 语法
ccmpneq $13, (%rbx), %rax
ctestel $0, %ecx, %ecx
```

## 8 显式前缀选择

只要有可能，汇编器应支持在指令的默认前缀不是所需前缀时，显式选择 `REX2` 或 `EVEX` 前缀来编码指令。（当然，前提是所选前缀能够支持预期的语义。）例如，下面的第一条指令默认带有 `REX` 前缀。第二条和第三条指令具有相同的语义，但分别使用 `REX2` 和 `EVEX` 前缀进行编码。

```assembly
; Intel 语法
add rax, rbx
{rex2} add rax, rbx
{evex} add rax, rbx
```

```assembly
# AT&T 语法
addq %rbx, %rax
{rex2} addq %rbx, %rax
{evex} addq %rbx, %rax
```

## 9 变更日志

| 修订号 | 描述 | 日期 |
|---|---|---|
| 1.0 | 1. 初始文档发布。 | 2024 年 3 月 1 日 |