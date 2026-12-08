https://intel.github.io/SDM/instruction/CMP.html

# CMP——比较两个操作数

指令类别：scalar、integer/arithmetic/binary、integer/comparison

## 说明

比较第一个源操作数与第二个源操作数，并根据结果设置 `EFLAGS` 寄存器中的状态标志。比较通过从第一个操作数中减去第二个操作数来完成，然后以与 `SUB` 指令相同的方式设置状态标志。当立即数值用作操作数时，它会被符号扩展至第一个操作数的长度。

`Jcc`、`CMOVcc` 和 `SETcc` 指令使用的条件码基于 `CMP` 指令的结果。Intel® 64 和 IA‑32 架构软件开发人员手册第 1 卷“附录 B，‘EFLAGS 条件码’”展示了状态标志与条件码之间的关系。

在 64 位模式下，该指令的默认操作大小为 32 位。使用 `REX.R` 前缀可访问附加寄存器（`R8-R15`）。使用 `REX.W` 前缀可将操作提升为 64 位。有关编码数据和限制，请参见本节开头的汇总图表。