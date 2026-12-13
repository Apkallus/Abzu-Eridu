# `CMPS`/`CMPSB`/`CMPSW`/`CMPSD`/`CMPSQ` — 比较字符串操作数

| 操作码 | 指令 | 操作数编码 | 64 位模式 | 兼容/传统模式 | 描述 |
|---|---|---|---|---|---|
| `A6` | `CMPS m8, m8` | `ZO` | 有效 | 有效 | 对于传统模式，比较 `DS:(E)SI` 地址处的字节与 `ES:(E)DI` 地址处的字节；对于 64 位模式，比较 `(R/E)SI` 地址处的字节与 `(R/E)DI` 地址处的字节。相应设置状态标志。 |
| `A7` | `CMPS m16, m16` | `ZO` | 有效 | 有效 | 对于传统模式，比较 `DS:(E)SI` 地址处的字与 `ES:(E)DI` 地址处的字；对于 64 位模式，比较 `(R/E)SI` 地址处的字与 `(R/E)DI` 地址处的字。相应设置状态标志。 |
| `A7` | `CMPS m32, m32` | `ZO` | 有效 | 有效 | 对于传统模式，比较 `DS:(E)SI` 地址处的双字与 `ES:(E)DI` 地址处的双字；对于 64 位模式，比较 `(R/E)SI` 地址处的双字与 `(R/E)DI` 地址处的双字。相应设置状态标志。 |
| `REX.W + A7` | `CMPS m64, m64` | `ZO` | 有效 | 不适用 | 比较 `(R/E)SI` 地址处的四字与 `(R/E)DI` 地址处的四字，并相应设置状态标志。 |
| `A6` | `CMPSB` | `ZO` | 有效 | 有效 | 对于传统模式，比较 `DS:(E)SI` 地址处的字节与 `ES:(E)DI` 地址处的字节；对于 64 位模式，比较 `(R/E)SI` 地址处的字节与 `(R/E)DI` 地址处的字节。相应设置状态标志。 |
| `A7` | `CMPSW` | `ZO` | 有效 | 有效 | 对于传统模式，比较 `DS:(E)SI` 地址处的字与 `ES:(E)DI` 地址处的字；对于 64 位模式，比较 `(R/E)SI` 地址处的字与 `(R/E)DI` 地址处的字。相应设置状态标志。 |
| `A7` | `CMPSD` | `ZO` | 有效 | 有效 | 对于传统模式，比较 `DS:(E)SI` 地址处的双字与 `ES:(E)DI` 地址处的双字；对于 64 位模式，比较 `(R/E)SI` 地址处的双字与 `(R/E)DI` 地址处的双字。相应设置状态标志。 |
| `REX.W + A7` | `CMPSQ` | `ZO` | 有效 | 不适用 | 比较 `(R/E)SI` 地址处的四字与 `(R/E)DI` 地址处的四字，并相应设置状态标志。 |

## 指令操作数编码

| 操作数编码 | 操作数 1 | 操作数 2 | 操作数 3 | 操作数 4 |
|---|---|---|---|---|
| `ZO` | 不适用 | 不适用 | 不适用 | 不适用 |

## 描述

将第一个源操作数指定的字节、字、双字或四字与第二个源操作数指定的字节、字、双字或四字进行比较，并根据结果设置 `EFLAGS` 寄存器中的状态标志。

两个源操作数都位于内存中。第一个源操作数的地址从 `DS:SI`、`DS:ESI` 或 `RSI` 读取（取决于指令的地址大小属性是 16、32 还是 64）。第二个源操作数的地址从 `ES:DI`、`ES:EDI` 或 `RDI` 读取（同样取决于指令的地址大小属性是 16、32 还是 64）。`DS` 段可以使用段覆盖前缀覆盖，但 `ES` 段不能被覆盖。

在汇编代码级别，允许使用此指令的两种形式：“显式操作数”形式和“无操作数”形式。显式操作数形式（使用 `CMPS` 助记符指定）允许显式指定两个源操作数。这里，源操作数应为指示源值大小和位置的符号。提供此显式操作数形式是为了文档记录目的。但请注意，此形式提供的文档可能会引起误解。也就是说，源操作数符号必须指定操作数的正确类型（大小）（字节、字、双字、四字），但它们不必指定正确的位置。源操作数的位置始终由 `DS:(E)SI`（或 `RSI`）和 `ES:(E)DI`（或 `RDI`）寄存器指定，必须在执行比较字符串指令之前正确加载它们。

无操作数形式提供 `CMPS` 指令的字节、字和双字版本的“短格式”。这里，也由处理器假定 `DS:(E)SI`（或 `RSI`）和 `ES:(E)DI`（或 `RDI`）寄存器来指定源操作数的位置。源操作数的大小由助记符选择：`CMPSB`（字节比较）、`CMPSW`（字比较）、`CMPSD`（双字比较）或使用 `REX.W` 的 `CMPSQ`（四字比较）。

比较后，根据 `EFLAGS` 寄存器中 `DF` 标志的设置，`(E/R)SI` 和 `(E/R)DI` 寄存器自动递增或递减。（如果 `DF` 标志为 0，则 `(E/R)SI` 和 `(E/R)DI` 寄存器递增；如果 `DF` 标志为 1，则寄存器递减。）对于字节操作，寄存器递增或递减 1；对于字操作，递增或递减 2；对于双字操作，递增或递减 4。如果操作数大小为 64，则 `RSI` 和 `RDI` 寄存器递增或递减 8 以适应四字操作。

`CMPS`、`CMPSB`、`CMPSW`、`CMPSD` 和 `CMPSQ` 指令可以在块比较前加上 `REPE` 前缀或 `REPNE` 前缀。有关 `REPE` 和 `REPNE` 前缀的说明，请参见《Intel® 64 和 IA-32 架构软件开发人员手册》第 2B 卷中的“REPE/REPZ—Repeat String Operation While Zero (Prefix)”和“REPNE/REPNZ—Repeat String Operation While Not Zero (Prefix)”。

在 64 位模式下，指令的默认地址大小为 64 位，使用前缀 `67H` 支持 32 位地址大小。使用 `REX.W` 前缀可将双字操作提升为 64 位（参见 `CMPSQ`）。有关编码数据和限制，请参见本节开头的汇总图表。

## 操作

```text
temp := SRC1 - SRC2;
SetStatusFlags(temp);
IF (64-Bit Mode)
    THEN
        IF (Byte comparison)
        THEN IF DF = 0
            THEN
                (R/E)SI := (R/E)SI + 1;
                (R/E)DI := (R/E)DI + 1;
            ELSE
                (R/E)SI := (R/E)SI - 1;
                (R/E)DI := (R/E)DI - 1;
        FI;
        ELSE IF (Word comparison)
        THEN IF DF = 0
            THEN
                (R/E)SI := (R/E)SI + 2;
                (R/E)DI := (R/E)DI + 2;
            ELSE
                (R/E)SI := (R/E)SI - 2;
                (R/E)DI := (R/E)DI - 2;
        FI;
        ELSE IF (Doubleword comparison)
        THEN IF DF = 0
            THEN
                (R/E)SI := (R/E)SI + 4;
                (R/E)DI := (R/E)DI + 4;
            ELSE
                (R/E)SI := (R/E)SI - 4;
                (R/E)DI := (R/E)DI - 4;
        FI;
        ELSE (* Quadword comparison *)
            THEN IF DF = 0
                (R/E)SI := (R/E)SI + 8;
                (R/E)DI := (R/E)DI + 8;
            ELSE
                (R/E)SI := (R/E)SI - 8;
                (R/E)DI := (R/E)DI - 8;
            FI;
        FI;
    ELSE (* Non-64-bit Mode *)
        IF (byte comparison)
        THEN IF DF = 0
            THEN
                (E)SI := (E)SI + 1;
                (E)DI := (E)DI + 1;
            ELSE
                (E)SI := (E)SI - 1;
                (E)DI := (E)DI - 1;
        FI;
        ELSE IF (Word comparison)
        THEN IF DF = 0
            THEN
                (E)SI := (E)SI + 2;
                (E)DI := (E)DI + 2;
            ELSE
                (E)SI := (E)SI - 2;
                (E)DI := (E)DI - 2;
        FI;
        ELSE (* Doubleword comparison *)
        THEN IF DF = 0
            THEN
                (E)SI := (E)SI + 4;
                (E)DI := (E)DI + 4;
            ELSE
                (E)SI := (E)SI - 4;
                (E)DI := (E)DI - 4;
        FI;
    FI;
FI;
```

## 受影响的标志

根据比较的临时结果设置 `CF`、`OF`、`SF`、`ZF`、`AF` 和 `PF` 标志。

## 保护模式异常

- `#GP(0)`  
    如果内存操作数有效地址超出 `CS`、`DS`、`ES`、`FS` 或 `GS` 段限制。如果 `DS`、`ES`、`FS` 或 `GS` 寄存器包含 NULL 段选择子。

- `#SS(0)`  
    如果内存操作数有效地址超出 `SS` 段限制。

- `#PF(fault-code)`  
    如果发生页错误。

- `#AC(0)`  
    如果启用了对齐检查，并且在当前特权级别为 3 时进行了未对齐的内存引用。

- `#UD`  
    如果使用了 `LOCK` 前缀。

## 实地址模式异常

- `#GP`  
    如果内存操作数有效地址超出 `CS`、`DS`、`ES`、`FS` 或 `GS` 段限制。

- `#SS`  
    如果内存操作数有效地址超出 `SS` 段限制。

- `#UD`  
    如果使用了 `LOCK` 前缀。

## 虚拟 8086 模式异常

- `#GP(0)`  
    如果内存操作数有效地址超出 `CS`、`DS`、`ES`、`FS` 或 `GS` 段限制。

- `#SS(0)`  
    如果内存操作数有效地址超出 `SS` 段限制。

- `#PF(fault-code)`  
    如果发生页错误。

- `#AC(0)`  
    如果启用了对齐检查并进行了未对齐的内存引用。

- `#UD`  
    如果使用了 `LOCK` 前缀。

## 兼容模式异常

与保护模式下的异常相同。

## 64 位模式异常

- `#SS(0)`  
    如果引用 `SS` 段的内存地址是非规范形式。

- `#GP(0)`  
    如果内存地址是非规范形式。

- `#PF(fault-code)`  
    如果发生页错误。

- `#AC(0)`  
    如果启用了对齐检查，并且在当前特权级别为 3 时进行了未对齐的内存引用。

- `#UD`  
    如果使用了 `LOCK` 前缀。