https://intel.github.io/SDM/instruction/STD.html

# `STD`——设置方向标志

指令类别：`flags`

## 描述

设置 `EFLAGS` 寄存器中的 `DF` 标志。当 `DF` 标志设置为 1 时，字符串操作会递减索引寄存器（`ESI` 和/或 `EDI`）。在所有模式下操作相同。

## 受影响的标志

`DF` 标志被设置。`CF`、`OF`、`ZF`、`SF`、`AF` 和 `PF` 标志不受影响。