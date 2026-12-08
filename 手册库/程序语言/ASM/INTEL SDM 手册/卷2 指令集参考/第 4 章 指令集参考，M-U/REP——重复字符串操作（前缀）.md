# REP——重复字符串操作（前缀）

| 操作码 | 指令 | 操作数/编码 | 64 位模式 | 兼容/传统模式 | 描述 |
|---|---|---|---|---|---|
| F3 6C | `REP INS m8, DX` | ZO | 有效 | 有效 | 从端口 DX 向 (目标) 输入 (计数) 个字节。 |
| F3 6D | `REP INS m16, DX` | ZO | 有效 | 有效 | 从端口 DX 向 (目标) 输入 (计数) 个字。 |
| F3 6D | `REP INS m32, DX` | ZO | 有效 | 有效 | 从端口 DX 向 (目标) 输入 (计数) 个双字。 |
| F3 AC | `REP LODS AL` | ZO | 有效 | 有效 | 从 (源) 向 `AL` 加载 (计数) 个字节。 |
| F3 AD | `REP LODS AX` | ZO | 有效 | 有效 | 从 (源) 向 `AX` 加载 (计数) 个字。 |
| F3 AD | `REP LODS EAX` | ZO | 有效 | 有效 | 从 (源) 向 `EAX` 加载 (计数) 个双字。 |
| F3 REX.W AD | `REP LODS RAX` | ZO | 有效 | 不适用 | 从 (源) 向 `RAX` 加载 (计数) 个四字。 |
| F3 A4 | `REP MOVS m8, m8` | ZO | 有效 | 有效 | 将 (计数) 个字节从 (源) 移动到 (目标)。 |
| F3 A5 | `REP MOVS m16, m16` | ZO | 有效 | 有效 | 将 (计数) 个字从 (源) 移动到 (目标)。 |
| F3 A5 | `REP MOVS m32, m32` | ZO | 有效 | 有效 | 将 (计数) 个双字从 (源) 移动到 (目标)。 |
| F3 REX.W A5 | `REP MOVS m64, m64` | ZO | 有效 | 不适用 | 将 (计数) 个四字从 (源) 移动到 (目标)。 |
| F3 6E | `REP OUTS DX, m8` | ZO | 有效 | 有效 | 从 (源) 向端口 DX 输出 (计数) 个字节。 |
| F3 6F | `REP OUTS DX, m16` | ZO | 有效 | 有效 | 从 (源) 向端口 DX 输出 (计数) 个字。 |
| F3 6F | `REP OUTS DX, m32` | ZO | 有效 | 有效 | 从 (源) 向端口 DX 输出 (计数) 个双字。 |
| F3 AA | `REP STOS m8` | ZO | 有效 | 有效 | 用 `AL` 填充 (目标) 处的 (计数) 个字节。 |
| F3 AB | `REP STOS m16` | ZO | 有效 | 有效 | 用 `AX` 填充 (目标) 处的 (计数) 个字。 |
| F3 AB | `REP STOS m32` | ZO | 有效 | 有效 | 用 `EAX` 填充 (目标) 处的 (计数) 个双字。 |
| F3 REX.W AB | `REP STOS m64` | ZO | 有效 | 不适用 | 用 `RAX` 填充 (目标) 处的 (计数) 个四字。 |

**注意：**
1. 有关 (计数)、(源) 和 (目标) 的详细信息，请参见“描述”部分。

### 指令操作数编码

| 操作数/编码 | 操作数 1 | 操作数 2 | 操作数 3 | 操作数 4 |
|---|---|---|---|---|
| ZO | 不适用 | 不适用 | 不适用 | 不适用 |

### 描述

重复字符串指令的次数由计数寄存器指定。计数寄存器是 `CX`、`ECX` 或 `RCX`，取决于指令的地址大小。`REP`（重复）助记符是一个可以添加到 `INS`、`OUTS`、`MOVS`、`LODS` 和 `STOS` 指令的前缀。

`REP` 前缀一次仅应用于一条字符串指令。要重复一块指令，请使用 `LOOP` 指令或其他循环结构。这些 `REP` 前缀使关联的指令重复执行，直到寄存器中的计数递减为 0。

每条字符串指令使用一个源地址、一个目标地址，或两者兼有。源地址是 `DS:SI`、`DS:ESI` 或 `DS:RSI`，取决于指令的地址大小；`DS` 段可以被指令前缀覆盖。目标地址是 `ES:DI`、`ES:EDI` 或 `ES:RDI`，取决于指令的地址大小；`ES` 段可能无法被覆盖。（请注意，在 64 位模式下，`CS`、`DS`、`ES` 和 `SS` 段的基地址被视为零。）

类似地，计数寄存器的大小是指令的地址大小。因此，64 位模式下的默认计数寄存器是 `RCX`；`REX.W` 对地址大小和计数寄存器没有影响。如果使用 `67H` 覆盖默认地址大小，计数寄存器的大小也会被覆盖。

重复字符串操作可以被异常或中断挂起。当这种情况发生时，寄存器的状态会被保留，以便在从异常或中断处理程序返回时恢复字符串操作。源和目标寄存器指向要操作的下一个字符串元素，`EIP` 寄存器指向字符串指令，`ECX` 寄存器保存了指令最后一次成功迭代后的值。这种机制允许长字符串操作继续进行，而不影响系统的中断响应时间。

请谨慎使用 `REP INS` 和 `REP OUTS` 指令。并非所有 I/O 端口都能处理这些指令的执行速率。请注意，`REP STOS` 指令是初始化大块内存的最快方法。

由于写入（例如 `#PF`）导致的异常或虚拟机退出，`REP INS` 可能会从 I/O 端口读取，而不写入内存位置。如果这会引起问题，例如因为 I/O 端口读取具有副作用，软件应确保对内存位置的写入不会引起异常或虚拟机退出。

### 操作

```text
IF AddressSize = 16
    THEN
        Use CX for CountReg;
        Implicit Source/Dest operand for memory use of SI/DI;
    ELSE IF AddressSize = 64
        THEN Use RCX for CountReg;
        Implicit Source/Dest operand for memory use of RSI/RDI;
    ELSE
        Use ECX for CountReg;
        Implicit Source/Dest operand for memory use of ESI/EDI;
FI;
WHILE CountReg ≠ 0
    DO
        Service pending interrupts (if any);
        Execute associated string instruction;
        CountReg := (CountReg - 1);
    OD;
```

### 受影响的标志

无。

### 异常（所有操作模式）

带前缀的关联指令可能会产生异常。

