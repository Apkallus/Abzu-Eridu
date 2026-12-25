# REPNE/REPNZ——非零时重复字符串操作（前缀）

| 操作码 | 指令 | 操作数/编码 | 64 位模式 | 兼容/传统模式 | 描述 |
|---|---|---|---|---|---|
| F2 A6 | `REPNE CMPS m8, m8` | ZO | 有效 | 有效 | 在 (源1) 和 (源2) 中查找匹配的字节。 |
| F2 A7 | `REPNE CMPS m16, m16` | ZO | 有效 | 有效 | 在 (源1) 和 (源2) 中查找匹配的字。 |
| F2 A7 | `REPNE CMPS m32, m32` | ZO | 有效 | 有效 | 在 (源1) 和 (源2) 中查找匹配的双字。 |
| F2 REX.W A7 | `REPNE CMPS m64, m64` | ZO | 有效 | 不适用 | 在 (源1) 和 (源2) 中查找匹配的四字。 |
| F2 AE | `REPNE SCAS m8` | ZO | 有效 | 有效 | 从 (源2) 开始查找 `AL`。 |
| F2 AF | `REPNE SCAS m16` | ZO | 有效 | 有效 | 从 (源2) 开始查找 `AX`。 |
| F2 AF | `REPNE SCAS m32` | ZO | 有效 | 有效 | 从 (源2) 开始查找 `EAX`。 |
| F2 REX.W AF | `REPNE SCAS m64` | ZO | 有效 | 不适用 | 从 (源2) 开始查找 `RAX`。 |

**注意：**
1. 有关 (源1) 和 (源2) 的详细信息，请参见“描述”部分。

### 指令操作数编码

| 操作数/编码 | 操作数 1 | 操作数 2 | 操作数 3 | 操作数 4 |
|---|---|---|---|---|
| ZO | 不适用 | 不适用 | 不适用 | 不适用 |

### 描述

重复字符串指令的次数由计数寄存器指定，或直到 `ZF` 标志被设置。计数寄存器是 `CX`、`ECX` 或 `RCX`，取决于指令的地址大小。`REPNE`（不等于时重复）和 `REPNZ`（非零时重复）助记符是可以添加到 `CMPS` 和 `SCAS` 指令的前缀。（`REPNZ` 前缀是 `REPNE` 前缀的同义形式。）

`REPNE`/`REPNZ` 前缀一次仅应用于一条字符串指令。要重复一块指令，请使用 `LOOP` 指令或其他循环结构。这些重复前缀使关联的指令重复执行，直到寄存器中的计数递减为 0。

每次迭代后，`REPNE`/`REPNZ` 前缀也会检查 `ZF` 标志的状态，如果 `ZF` 标志被设置，则终止重复循环。当测试两个终止条件时，重复终止的原因可以通过使用 `JECXZ` 指令测试计数寄存器，或通过使用 `JZ`、`JNZ` 或 `JNE` 指令测试 `ZF` 标志来确定。

`ZF` 标志不需要初始化，因为它仅在每次执行 `CMPS` 和 `SCAS` 之后被检查，而这些指令会根据它们所做的比较结果更新 `ZF` 标志。

每条字符串指令使用一个或两个源地址。第一个源地址是 `DS:SI`、`DS:ESI` 或 `DS:RSI`，取决于指令的地址大小；`DS` 段可以被指令前缀覆盖。第二个源地址是 `ES:DI`、`ES:EDI` 或 `ES:RDI`，取决于指令的地址大小；`ES` 段可能无法被覆盖。（请注意，在 64 位模式下，`CS`、`DS`、`ES` 和 `SS` 段的基地址被视为零。）

类似地，计数寄存器的大小是指令的地址大小。因此，64 位模式下的默认计数寄存器是 `RCX`；`REX.W` 对地址大小和计数寄存器没有影响。如果使用 `67H` 覆盖默认地址大小，计数寄存器的大小也会被覆盖。

重复字符串操作可以被异常或中断挂起。当这种情况发生时，寄存器的状态会被保留，以便在从异常或中断处理程序返回时恢复字符串操作。源和目标寄存器指向要操作的下一个字符串元素，`EIP` 寄存器指向字符串指令，`ECX` 寄存器保存了指令最后一次成功迭代后的值。这种机制允许长字符串操作继续进行，而不影响系统的中断响应时间。

当在带有 `REPNE` 或 `REPNZ` 前缀的 `CMPS` 或 `SCAS` 指令执行期间发生故障时，`EFLAGS` 值会恢复到指令执行之前的状态。由于 `SCAS` 和 `CMPS` 指令不使用 `EFLAGS` 作为输入，因此处理器可以在页错误处理程序之后恢复执行该指令。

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
        IF CountReg = 0
            THEN exit WHILE loop; FI;
        IF ZF = 1
            THEN exit WHILE loop; FI;
    OD;
```

### 受影响的标志

无；但是，`CMPS` 和 `SCAS` 指令确实会在 `EFLAGS` 寄存器中设置状态标志。

### 异常（所有操作模式）

带前缀的关联指令可能会产生异常。