https://man7.org/linux/man-pages/man1/objdump.1.html

# objdump - 显示目标文件的信息

## 概要

```sh
objdump [-a|--archive-headers]
        [-b bfdname|--target=bfdname]
        [-C|--demangle[=style] ]
        [-d|--disassemble[=symbol]]
        [-D|--disassemble-all]
        [-z|--disassemble-zeroes]
        [-EB|-EL|--endian={big | little }]
        [-f|--file-headers]
        [-F|--file-offsets]
        [--file-start-context]
        [-g|--debugging]
        [-e|--debugging-tags]
        [-h|--section-headers|--headers]
        [-i|--info]
        [-j section|--section=section]
        [-l|--line-numbers]
        [-S|--source]
        [--source-comment[=text]]
        [-m machine|--architecture=machine]
        [-M options|--disassembler-options=options]
        [-p|--private-headers]
        [-P options|--private=options]
        [-r|--reloc]
        [-R|--dynamic-reloc]
        [-s|--full-contents]
        [-Z|--decompress]
        [-W[lLiaprmfFsoORtUuTgAck]|
         --dwarf[=rawline,=decodedline,=info,=abbrev,=pubnames,=aranges,=macro,=frames,=frames-interp,=str,=str-offsets,=loc,=Ranges,=pubtypes,=trace_info,=trace_abbrev,=trace_aranges,=gdb_index,=addr,=cu_index,=links]]
        [-WK|--dwarf=follow-links]
        [-WN|--dwarf=no-follow-links]
        [-wD|--dwarf=use-debuginfod]
        [-wE|--dwarf=do-not-use-debuginfod]
        [-L|--process-links]
        [--ctf=section]
        [--sframe=section]
        [-G|--stabs]
        [-t|--syms]
        [-T|--dynamic-syms]
        [-x|--all-headers]
        [-w|--wide]
        [--start-address=address]
        [--stop-address=address]
        [--no-addresses]
        [--prefix-addresses]
        [--[no-]show-raw-insn]
        [--adjust-vma=offset]
        [--show-all-symbols]
        [--dwarf-depth=n]
        [--dwarf-start=n]
        [--ctf-parent=section]
        [--no-recurse-limit|--recurse-limit]
        [--special-syms]
        [--prefix=prefix]
        [--prefix-strip=level]
        [--insn-width=width]
        [--visualize-jumps[=color|=extended-color|=off]
        [--disassembler-color=[off|terminal|on|extended]
        [-U method] [--unicode=method]
        [-V|--version]
        [-H|--help]
        objfile...
```

## 描述

`objdump` 显示一个或多个目标文件的信息。选项控制要显示哪些特定信息。此信息主要对从事编译工具工作的程序员有用，而不是只希望程序编译并运行的程序员。

`objfile`... 是要检查的目标文件。指定归档文件时，`objdump` 显示每个成员目标文件的信息。

## 选项

选项的长短形式在此作为替代形式显示，二者等价。必须给出 `-a`、`-d`、`-D`、`-e`、`-f`、`-g`、`-G`、`-h`、`-H`、`-p`、`-P`、`-r`、`-R`、`-s`、`-S`、`-t`、`-T`、`-V`、`-x` 中的至少一个选项。

- `-a, --archive-header`  
    如果任何 `objfile` 文件是归档文件，显示归档头信息（格式类似于 `ls -l`）。除了可以用 `ar tv` 列出的信息外，`objdump -a` 还显示每个归档成员的目标文件格式。

- `--adjust-vma=offset`  
    转储信息时，首先将 `offset` 加到所有节地址上。如果节地址与符号表不对应，这很有用；当使用无法表示节地址的格式（如 `a.out`）将节放在特定地址时，可能会发生这种情况。

- `-b bfdname, --target=bfdname`  
    指定目标文件的目标代码格式为 `bfdname`。此选项可能不是必需的；`objdump` 可以自动识别许多格式。
    
    例如，
    
    ```sh
    objdump -b oasys -m vax -h fu.o
    ```
    
    显示 `fu.o` 的节头（`-h`）摘要信息，该文件被显式标识（`-m`）为 Oasys 编译器生成的 VAX 目标文件格式。可以使用 `-i` 选项列出可用格式。

- `-C, --demangle[=style]`  
    将低层符号名解码（demangle）为用户级名称。除了去除系统添加的任何前导下划线外，这还使 C++ 函数名可读。不同编译器有不同的名称修饰风格。可选的 demangling 风格参数可用于为编译器选择合适的 demangling 风格。

- `--recurse-limit, --no-recurse-limit, --recursion-limit, --no-recursion-limit`  
    启用或禁用对 demangle 字符串时执行的递归量的限制。由于名称修饰格式允许无限级别的递归，因此可能创建解码时会耗尽主机可用栈空间的字符串，触发内存错误。该限制试图通过将递归限制为 2048 层嵌套来防止这种情况。
    
    默认启用此限制，但为了 demangle 真正复杂的名称，可能需要禁用它。但请注意，如果禁用递归限制，则可能发生栈耗尽，任何有关此类事件的错误报告都将被拒绝。

- `-g, --debugging`  
    显示调试信息。这会尝试解析文件中存储的 STABS 调试格式信息，并使用类似 C 的语法打印出来。如果未找到 STABS 调试信息，此选项回退到 `-W` 选项来打印文件中的任何 DWARF 信息。

- `-e, --debugging-tags`  
    类似 `-g`，但生成的信息格式与 ctags 工具兼容。

- `-d, --disassemble[=symbol]`  
    显示输入文件中机器指令的汇编助记符。此选项仅反汇编预期包含指令的节。如果给出了可选的 `symbol` 参数（可能多次给出），则从（所有）`symbol` 开始显示汇编助记符。如果 `symbol` 是函数名，则反汇编将在函数末尾停止；否则将在遇到下一个符号时停止。如果没有任何 `symbol` 匹配，则不会显示任何内容。
    
    注意，如果启用了 `--dwarf=follow-links` 选项，则链接的调试信息文件中的任何符号表都会被读入并在反汇编时使用。

- `-D, --disassemble-all`  
    类似 `-d`，但反汇编所有非空非 bss 节的内容，而不仅仅是预期包含指令的节。可以使用 `-j` 选择特定节。
    
    此选项还会对代码节中指令的反汇编产生微妙影响。当 `-d` 选项生效时，objdump 会假设代码节中存在的任何符号都位于指令边界上，并拒绝跨此类边界反汇编。然而，当 `-D` 选项生效时，此假设被抑制。这意味着，例如，如果代码节中存储了数据，`-d` 和 `-D` 的输出可能会不同。
    
    如果目标是 ARM 架构，此开关还会强制反汇编器将代码节中找到的数据片段解码为指令。
    
    注意，如果启用了 `--dwarf=follow-links` 选项，则链接的调试信息文件中的任何符号表都会被读入并在反汇编时使用。

- `--no-addresses`  
    反汇编时，不在每行打印地址，也不打印符号和重定位偏移的地址。与 `--no-show-raw-insn` 结合使用时，这可能有助于比较编译器输出。

- `--prefix-addresses`  
    反汇编时，在每行打印完整地址。这是较旧的反汇编格式。

- `-EB, -EL, --endian={big|little}`  
    指定目标文件的字节序。这仅影响反汇编。当反汇编不描述字节序信息的文件格式（如 S-record）时，这可能有用。

- `-f, --file-headers`  
    显示每个 `objfile` 文件整体头的摘要信息。

- `-F, --file-offsets`  
    反汇编节时，每当显示符号时，还显示即将转储的数据区域的文件偏移。如果正在跳过零，则当反汇编恢复时，告诉用户跳过了多少零以及反汇编恢复位置的文件偏移。转储节时，显示转储开始位置的文件偏移。

- `--file-start-context`  
    指定当显示尚未显示过的文件的交错源代码/反汇编（假定 `-S`）时，将上下文扩展到文件开头。

- `-h, --section-headers, --headers`  
    显示目标文件节头的摘要信息。
    
    文件段可能被重定位到非标准地址，例如通过使用 `ld` 的 `-Ttext`、`-Tdata` 或 `-Tbss` 选项。然而，某些目标文件格式（如 `a.out`）不存储文件段的起始地址。在这些情况下，尽管 `ld` 正确重定位了节，但使用 `objdump -h` 列出文件节头无法显示正确地址。相反，它显示目标隐含的通常地址。
    
    注意，在某些情况下，一个节可能同时设置 `READONLY` 和 `NOREAD` 属性。在这种情况下，`NOREAD` 属性优先，但 `objdump` 会报告两者，因为标志位的精确设置可能很重要。

- `-H, --help`  
    打印 `objdump` 选项摘要并退出。

- `-i, --info`  
    显示一个列表，列出可用于 `-b` 或 `-m` 指定的所有架构和目标格式。

- `-j name, --section=name`  
    显示节 `name` 的信息。此选项可以多次指定。

- `-L, --process-links`  
    显示链接到主文件的单独 debuginfo 文件中找到的非调试节的内容。此选项自动隐含 `-WK` 选项，并且只显示其他命令行选项请求的节。

- `-l, --line-numbers`  
    使用调试信息，用与所示目标代码或重定位对应的文件名和源代码行号标记显示。仅与 `-d`、`-D` 或 `-r` 一起使用时有用。

- `-m machine, --architecture=machine`  
    指定反汇编目标文件时使用的架构。当反汇编不描述架构信息的文件（如 S-record）时，这可能有用。可以使用 `-i` 选项列出可用架构。
    
    对于大多数架构，可以提供架构名和机器名，用冒号分隔。例如 `foo:bar` 将指 `foo` 架构中的 `bar` 机器类型。如果 objdump 已配置为支持多个架构，这可能有用。
    
    如果目标是 ARM 架构，则此开关有额外效果。它将反汇编限制为仅由 `machine` 指定的架构支持的指令。如果由于输入文件不包含任何架构信息而需要使用此开关，但又希望反汇编所有指令，请使用 `-marm`。

- `-M options, --disassembler-options=options`  
    将目标特定信息传递给反汇编器。仅在某些目标上支持。如果需要指定多个反汇编器选项，则可以使用多个 `-M` 选项，或将它们放入逗号分隔的列表中。
    
    对于 ARC，`dsp` 控制 DSP 指令的打印，`spfp` 选择打印 FPX 单精度 FP 指令，`dpfp` 选择打印 FPX 双精度 FP 指令，`quarkse_em` 选择打印特殊 QuarkSE-EM 指令，`fpuda` 选择打印双精度辅助指令，`fpus` 选择打印 FPU 单精度 FP 指令，而 `fpud` 选择打印 FPU 双精度 FP 指令。此外，可以使用 `hex` 选择以十六进制打印所有立即数。默认情况下，短立即数使用十进制表示打印，而长立即数值以十六进制打印。
    
    `cpu=...` 允许在反汇编指令时强制使用特定 ISA，覆盖 `-m` 值或 ELF 文件中的任何值。这对于选择 ARC EM 或 HS ISA 可能有用，因为这些架构相同，反汇编器依赖私有 ELF 头数据来决定代码是用于 EM 还是 HS。此选项可以多次指定——仅使用最新值。有效值与汇编器 `-mcpu=...` 选项相同。
    
    如果目标是 ARM 架构，则此开关可用于选择反汇编期间使用的寄存器名称集。指定 `-M reg-names-std`（默认值）将选择 ARM 指令集文档中使用的寄存器名称，但寄存器 13 称为 `sp`，寄存器 14 称为 `lr`，寄存器 15 称为 `pc`。指定 `-M reg-names-apcs` 将选择 ARM 过程调用标准使用的名称集，而指定 `-M reg-names-raw` 将仅使用 `r` 后跟寄存器号。
    
    还有两种 APCS 寄存器命名方案的变体，由 `-M reg-names-atpcs` 和 `-M reg-names-special-atpcs` 启用，它们使用 ARM/Thumb 过程调用标准命名约定（使用普通寄存器名或特殊寄存器名）。
    
    此选项也可用于 ARM 架构，通过使用开关 `--disassembler-options=force-thumb` 强制反汇编器将所有指令解释为 Thumb 指令。当尝试反汇编其他编译器生成的 Thumb 代码时，这可能有用。
    
    对于 AArch64 目标，此开关可用于设置指令是使用 `-M no-aliases` 选项反汇编为最通用的指令，还是使用 `-M notes` 在反汇编中生成指令注释作为注释。
    
    对于 x86，其中一些选项重复 `-m` 开关的功能，但允许更细粒度的控制。
    
    - `x86-64, i386, i8086`  
        选择给定架构的反汇编。
    
    - `intel, att`  
        在 Intel 语法模式和 AT&T 语法模式之间选择。
    
    - `amd64, intel64`  
        在 AMD64 ISA 和 Intel64 ISA 之间选择。
    
    - `intel-mnemonic, att-mnemonic`  
        在 Intel 助记符模式和 AT&T 助记符模式之间选择。注意：`intel-mnemonic` 隐含 `intel`，`att-mnemonic` 隐含 `att`。
    
    - `addr64, addr32, addr16, data32, data16`  
        指定默认地址大小和操作数大小。如果 `x86-64`、`i386` 或 `i8086` 出现在选项字符串后面，这五个选项将被覆盖。
    
    - `suffix`  
        在 AT&T 模式下，以及 Intel 模式下有限的一组指令中，指示反汇编器打印助记符后缀，即使该后缀可以由操作数推断，或者对于某些指令，可以由执行模式的默认值推断。
    
    对于 PowerPC，`-M` 参数 `raw` 选择反汇编硬件指令而不是别名。例如，您将看到 `rlwinm` 而不是 `clrlwi`，以及 `addi` 而不是 `li`。支持 `gas` 的所有用于选择 CPU 的 `-m` 参数。这些是：`403`、`405`、`440`、`464`、`476`、`601`、`603`、`604`、`620`、`7400`、`7410`、`7450`、`7455`、`750cl`、`821`、`850`、`860`、`a2`、`booke`、`booke32`、`cell`、`com`、`e200z2`、`e200z4`、`e300`、`e500`、`e500mc`、`e500mc64`、`e500x2`、`e5500`、`e6500`、`efs`、`power4`、`power5`、`power6`、`power7`、`power8`、`power9`、`power10`、`power11`、`ppc`、`ppc32`、`ppc64`、`ppc64bridge`、`ppcps`、`pwr`、`pwr2`、`pwr4`、`pwr5`、`pwr5x`、`pwr6`、`pwr7`、`pwr8`、`pwr9`、`pwr10`、`pwr11`、`pwrx`、`titan`、`vle` 和 `future`。`32` 和 `64` 修改默认或先前的 CPU 选择，分别禁用和启用 64 位指令。此外，`altivec`、`any`、`lsp`、`htm`、`vsx`、`spe` 和 `spe2` 为先前*或后续* CPU 选择添加能力。`any` 将反汇编 binutils 已知的任何操作码，但在操作码有两种不同含义或不同参数的情况下，您可能看不到预期的反汇编。如果在不给出 CPU 选择的情况下反汇编，将根据 BFD 从目标文件头收集的信息选择默认值，但结果也可能不是您预期的。
    
    对于 RISC-V，支持以下选项：
    
    - `max`  
        在不检查架构字符串的情况下反汇编。这是尽力而为模式，因此对于重叠的 ISA 扩展，将使用第一个匹配项（在给定上下文中可能不正确）来解码指令。如果 ELF 文件不暴露 ISA 字符串，阻止自动 ISA 子集推断，并且默认回退 ISA 字符串（`rv64gc`）不覆盖二进制中的所有指令，则此选项有用。
    
    - `numeric`  
        打印数字寄存器名，而不是 ABI 名称（例如，打印 `x2` 而不是 `sp`）。
    
    - `no-aliases`  
        仅反汇编为规范指令。例如，压缩指令将如此表示（`addi sp,sp,-128` 将显示为 `c.addi16sp sp,-128`）。
    
    - `priv-spec=SPEC`  
        根据所选特权规范版本（例如 1.10、1.11、1.12、1.13）打印 CSR。
    
    对于 MIPS，此选项控制反汇编指令中指令助记符名称和寄存器名称的打印。可以从以下选择多个，作为逗号分隔字符串指定，无效选项将被忽略：
    
    - `no-aliases`  
        打印“原始”指令助记符而不是某些伪指令助记符。即，打印 `daddu` 或 `or` 而不是 `move`，打印 `sll` 而不是 `nop`，等等。
    
    - `msa`  
        反汇编 MSA 指令。
    
    - `virt`  
        反汇编虚拟化 ASE 指令。
    
    - `xpa`  
        反汇编扩展物理地址（XPA）ASE 指令。
    
    - `gpr-names=ABI`  
        根据指定 ABI 打印 GPR（通用寄存器）名称。默认情况下，GPR 名称根据正在反汇编的二进制文件的 ABI 选择。
    
    - `fpr-names=ABI`  
        根据指定 ABI 打印 FPR（浮点寄存器）名称。默认情况下，打印 FPR 编号而不是名称。
    
    - `cp0-names=ARCH`  
        根据 `ARCH` 指定的 CPU 或架构打印 CP0（系统控制协处理器；协处理器 0）寄存器名称。默认情况下，CP0 寄存器名称根据正在反汇编的二进制文件的架构和 CPU 选择。
    
    - `hwr-names=ARCH`  
        根据 `ARCH` 指定的 CPU 或架构打印 HWR（硬件寄存器，由 `rdhwr` 指令使用）名称。默认情况下，HWR 名称根据正在反汇编的二进制文件的架构和 CPU 选择。
    
    - `reg-names=ABI`  
        根据所选 ABI 打印 GPR 和 FPR 名称。
    
    - `reg-names=ARCH`  
        根据所选 CPU 或架构打印 CPU 特定寄存器名称（CP0 寄存器和 HWR 名称）。
    
    对于上述任何选项，`ABI` 或 `ARCH` 可以指定为 `numeric`，以便为所选寄存器类型打印数字而不是名称。可以使用 `--help` 选项列出 `ABI` 和 `ARCH` 的可用值。
    
    对于 VAX，可以使用 `-M entry:0xf00ba` 指定函数入口地址。可以多次使用此选项来正确反汇编不包含符号表的 VAX 二进制文件（如 ROM 转储）。在这些情况下，函数入口掩码否则会被解码为 VAX 指令，这可能导致函数其余部分被错误反汇编。

- `-p, --private-headers`  
    打印目标文件格式特定的信息。打印的确切信息取决于目标文件格式。对于某些目标文件格式，不会打印额外信息。

- `-P options, --private=options`  
    打印目标文件格式特定的信息。参数 `options` 是逗号分隔的列表，取决于格式（选项列表随帮助显示）。
    
    对于 XCOFF，可用选项是：
    
    - `header`
    - `aout`
    - `sections`
    - `syms`
    - `relocs`
    - `lineno`
    - `loader`
    - `except`
    - `typchk`
    - `traceback`
    - `toc`
    - `ldinfo`
    
    对于 PE，可用选项是：
    
    - `header`
    - `sections`
    
    并非所有目标格式都支持此选项。特别是 ELF 格式不使用它。

- `-r, --reloc`  
    打印文件的重定位条目。如果与 `-d` 或 `-D` 一起使用，则重定位会与反汇编交错打印。

- `-R, --dynamic-reloc`  
    打印文件的动态重定位条目。这仅对动态对象有意义，例如某些类型的共享库。至于 `-r`，如果与 `-d` 或 `-D` 一起使用，则重定位会与反汇编交错打印。
    
    注意：`objdump` 不支持显示 RELR 类型重定位。这些可以由 `readelf` 程序显示。

- `-s, --full-contents`  
    显示节的完整内容，通常与 `-j` 结合使用以请求特定节。默认情况下显示所有非空非 bss 节。默认情况下，任何压缩节都将以其压缩形式显示。为了查看解压缩形式的内容，请在命令行中添加 `-Z` 选项。

- `-S, --source`  
    如果可能，显示与反汇编交错的源代码。隐含 `-d`。

- `--show-all-symbols`  
    反汇编时，显示与给定地址匹配的所有符号，而不仅仅是第一个。

- `--source-comment[=txt]`  
    类似 `-S` 选项，但所有源代码行都显示前缀 `txt`。通常 `txt` 将是一个注释字符串，可用于区分汇编代码和源代码。如果未提供 `txt`，则将使用默认字符串 `"# "`（井号后跟一个空格）。

- `--prefix=prefix`  
    指定与 `-S` 一起使用时添加到绝对路径的 `prefix`。

- `--prefix-strip=level`  
    指示从硬编码绝对路径中剥离多少个初始目录名。没有 `--prefix=prefix` 时无效。

- `--show-raw-insn`  
    反汇编指令时，以十六进制和符号形式打印指令。这是默认值，除非使用 `--prefix-addresses`。

- `--no-show-raw-insn`  
    反汇编指令时，不打印指令字节。这是使用 `--prefix-addresses` 时的默认值。

- `--insn-width=width`  
    反汇编指令时，在单行上显示 `width` 字节。

- `--visualize-jumps[=color|=extended-color|=off]`  
    通过在起始地址和目标地址之间绘制 ASCII 艺术，可视化停留在函数内部的跳转。可选的 `=color` 参数使用简单终端颜色为输出添加颜色。或者，`=extended-color` 参数将使用 8 位颜色添加颜色，但这些可能并非在所有终端上有效。
    
    如果需要在先前启用 `visualize-jumps` 选项后禁用它，请使用 `visualize-jumps=off`。

- `--disassembler-color=off`  
- `--disassembler-color=terminal`  
- `--disassembler-color=on|color|colour`  
- `--disassembler-color=extended|extended-color|extended-colour`  
    启用或禁用反汇编输出中的彩色语法高亮。默认行为由配置时选项确定。注意，并非所有架构都支持彩色语法高亮，并且取决于所使用的终端，彩色输出实际上可能不可读。
    
    `on` 参数使用简单终端颜色添加颜色。
    
    `terminal` 参数执行相同操作，但仅在输出设备是终端时。
    
    `extended-color` 参数类似于 `on` 参数，但使用 8 位颜色。这些可能并非在所有终端上有效。
    
    `off` 参数禁用彩色反汇编。

- `-W[lLiaprmfFsoORtUuTgAckK], --dwarf[=rawline,=decodedline,=info,=abbrev,=pubnames,=aranges,=macro,=frames,=frames-interp,=str,=str-offsets,=loc,=Ranges,=pubtypes,=trace_info,=trace_abbrev,=trace_aranges,=gdb_index,=addr,=cu_index,=links,=follow-links]`  
    显示文件中 DWARF 调试节的内容（如果存在）。压缩的调试节在显示前会自动（临时）解压缩。如果开关后跟一个或多个可选字母或单词，则只转储那些类型的数据。字母和单词指以下信息：
    
    - `a, =abbrev`  
        显示 `.debug_abbrev` 节的内容。
    
    - `A, =addr`  
        显示 `.debug_addr` 节的内容。
    
    - `c, =cu_index`  
        显示 `.debug_cu_index` 和/或 `.debug_tu_index` 节的内容。
    
    - `f, =frames`  
        显示 `.debug_frame` 节的原始内容。
    
    - `F, =frames-interp`  
        显示 `.debug_frame` 节的解释内容。
    
    - `g, =gdb_index`  
        显示 `.gdb_index` 和/或 `.debug_names` 节的内容。
    
    - `i, =info`  
        显示 `.debug_info` 节的内容。注意：此选项的输出也可以通过使用 `--dwarf-depth` 和 `--dwarf-start` 选项来限制。
    
    - `k, =links`  
        显示 `.gnu_debuglink`、`.gnu_debugaltlink` 和 `.debug_sup` 节的内容（如果存在任何这些节）。还显示指向单独 dwarf 目标文件（dwo）的任何链接（如果它们由 `.debug_info` 节中的 `DW_AT_GNU_dwo_name` 或 `DW_AT_dwo_name` 属性指定）。
    
    - `K, =follow-links`  
        显示在链接的单独调试信息文件中找到的任何选定调试节的内容。如果同一调试节存在于多个文件中，这可能导致显示该节的多个版本。
        
        此外，在显示 DWARF 属性时，如果发现引用单独调试信息文件的形式，则也会显示引用的内容。
        
        注意——在某些发行版中，此选项默认启用。可以通过 `N` 调试选项禁用它。可以在配置 binutils 时通过 `--enable-follow-debug-links=yes` 或 `--enable-follow-debug-links=no` 选项选择默认值。如果未使用这些选项，则默认启用跟随调试链接。
        
        注意——如果在构建 binutils 时启用了对 debuginfod 协议的支持，则此选项还将包括尝试联系 `DEBUGINFOD_URLS` 环境变量中提到的任何 debuginfod 服务器。这可能需要一些时间来解决。可以通过 `=do-not-use-debuginfod` 调试选项禁用此行为。
    
    - `N, =no-follow-links`  
        禁用跟随指向单独调试信息文件的链接。
    
    - `D, =use-debuginfod`  
        在需要跟随调试链接时启用联系 debuginfod 服务器。这是默认行为。
    
    - `E, =do-not-use-debuginfod`  
        在需要跟随调试链接时禁用联系 debuginfod 服务器。
    
    - `l, =rawline`  
        以原始格式显示 `.debug_line` 节的内容。
    
    - `L, =decodedline`  
        显示 `.debug_line` 节的解释内容。
    
    - `m, =macro`  
        显示 `.debug_macro` 和/或 `.debug_macinfo` 节的内容。
    
    - `o, =loc`  
        显示 `.debug_loc` 和/或 `.debug_loclists` 节的内容。
    
    - `O, =str-offsets`  
        显示 `.debug_str_offsets` 节的内容。
    
    - `p, =pubnames`  
        显示 `.debug_pubnames` 和/或 `.debug_gnu_pubnames` 节的内容。
    
    - `r, =aranges`  
        显示 `.debug_aranges` 节的内容。
    
    - `R, =Ranges`  
        显示 `.debug_ranges` 和/或 `.debug_rnglists` 节的内容。
    
    - `s, =str`  
        显示 `.debug_str`、`.debug_line_str` 和/或 `.debug_str_offsets` 节的内容。
    
    - `t, =pubtype`  
        显示 `.debug_pubtypes` 和/或 `.debug_gnu_pubtypes` 节的内容。
    
    - `T, =trace_aranges`  
        显示 `.trace_aranges` 节的内容。
    
    - `u, =trace_abbrev`  
        显示 `.trace_abbrev` 节的内容。
    
    - `U, =trace_info`  
        显示 `.trace_info` 节的内容。
    
    注意：当前不支持显示 `.debug_static_funcs`、`.debug_static_vars` 和 `debug_weaknames` 节的内容。

- `--dwarf-depth=n`  
    将 `.debug_info` 节的转储限制为 `n` 个子项。这仅与 `--debug-dump=info` 一起使用才有用。默认打印所有 DIE；`n` 的特殊值 0 也具有此效果。
    
    当 `n` 为非零值时，位于 `n` 层或更深的 DIE 将不会被打印。`n` 的范围从零开始。

- `--dwarf-start=n`  
    仅打印从编号为 `n` 的 DIE 开始的 DIE。这仅与 `--debug-dump=info` 一起使用才有用。
    
    如果指定，此选项将抑制打印任何头信息以及编号为 `n` 的 DIE 之前的所有 DIE。只会打印指定 DIE 的兄弟项和子项。
    
    这可以与 `--dwarf-depth` 结合使用。

- `--dwarf-check`  
    启用对 Dwarf 信息一致性的额外检查。

- `--ctf[=section]`  
    显示指定 CTF 节的内容。CTF 节本身包含许多子节，所有这些子节都按顺序显示。
    
    默认情况下，显示名为 `.ctf` 的节的名称，这是 `ld` 发出的名称。

- `--ctf-parent=member`  
    如果 CTF 节包含定义不明确的类型，它将由许多 CTF 字典组成的归档组成，所有这些字典都继承自一个包含无歧义类型的字典。此成员默认命名为 `.ctf`，与包含它的节一样，但可以在链接时使用 `ctf_link_set_memb_name_changer` 函数更改此名称。当查看由使用名称更改器重命名父归档成员的链接器创建的 CTF 归档时，可以使用 `--ctf-parent` 指定用于父级的名称。

- `--ctf-parent-section=section`  
    此选项允许您为包含无歧义类型的 CTF 父字典选择与包含有歧义剩余部分的子字典完全不同的节。链接器不会发出这种结构的 ELF 对象，但某些第三方链接器可能会。将 CTF 作为多个原始文件写出以便用 objcopy 组合它们也很方便，objcopy 可以将它们放入不同的 ELF 节，但不能放入单个 CTF 字典的不同成员中。

- `--sframe[=section]`  
    显示指定 SFrame 节的内容。
    
    默认情况下，显示名为 `.sframe` 的节的名称，这是 `ld` 发出的名称。

- `-G, --stabs`  
    显示任何请求节的完整内容。显示 ELF 文件中 `.stab`、`.stab.index` 和 `.stab.excl` 节的内容。这仅在 `.stab` 调试符号表条目携带在 ELF 节中的系统（如 Solaris 2.0）上有用。在大多数其他文件格式中，调试符号表条目与链接符号交错，并在 `--syms` 输出中可见。

- `--start-address=address`  
    从指定地址开始显示数据。这影响 `-d`、`-r` 和 `-s` 选项的输出。

- `--stop-address=address`  
    在指定地址停止显示数据。这影响 `-d`、`-r` 和 `-s` 选项的输出。

- `-t, --syms`  
    打印文件的符号表条目。这类似于 `nm` 程序提供的信息，尽管显示格式不同。输出格式取决于正在转储的文件格式，但主要有两种类型。一种如下所示：
    
    ```log
    [  4](sec  3)(fl 0x00)(ty   0)(scl   3) (nx 1) 0x00000000 .bss
    [  6](sec  1)(fl 0x00)(ty   0)(scl   2) (nx 0) 0x00000000 fred
    ```
    
    其中方括号内的数字是符号表中的条目编号，`sec` 编号是节号，`fl` 值是符号的标志位，`ty` 编号是符号类型，`scl` 编号是符号的存储类，`nx` 值是与符号关联的辅助条目数。最后两个字段是符号的值和名称。
    
    另一种常见输出格式通常见于基于 ELF 的文件，如下所示：
    
    ```log
    00000000 l    d  .bss   00000000 .bss
    00000000 g       .text  00000000 fred
    ```
    
    这里第一个数字是符号的值（有时称为其地址）。下一个字段实际上是一组字符和空格，指示符号上设置的标志位。这些字符如下所述。接下来是符号关联的节，如果节是绝对的（即不与任何节连接），则为 `*ABS*`；如果节在正在转储的文件中被引用但未在其中定义，则为 `*UND*`。
    
    节名之后是另一个字段，一个数字；对于公共符号，它是 alignment，对于其他符号，它是 size。最后显示符号的名称。
    
    标志字符分为 7 组，如下所示：
    
    - `l, g, u, !`  
        符号是局部（l）、全局（g）、唯一全局（u）、既非全局也非局部（空格）或既是全局又是局部（!）。符号可能由于多种原因既不是局部也不是全局，例如，因为它用于调试；但如果它同时是局部和全局，则可能表示存在错误。唯一全局符号是 GNU 对标准 ELF 符号绑定集的扩展。对于此类符号，动态链接器将确保整个进程中只有一个具有此名称和类型的符号在使用。
    
    - `w`  
        符号是弱符号（w）或强符号（空格）。
    
    - `C`  
        符号表示构造函数（C）或普通符号（空格）。
    
    - `W`  
        符号是警告符号（W）或普通符号（空格）。警告符号的名称是一条消息，如果警告符号后面的符号被引用，则显示该消息。
    
    - `I, i`  
        符号是对另一个符号的间接引用（I）、在重定位处理期间求值的函数（i）或普通符号（空格）。
    
    - `d, D`  
        符号是调试符号（d）、动态符号（D）或普通符号（空格）。
    
    - `F, f, O`  
        符号是函数名（F）、文件名（f）、对象名（O）或只是普通符号（空格）。

- `-T, --dynamic-syms`  
    打印文件的动态符号表条目。这仅对动态对象有意义，例如某些类型的共享库。这类似于 `nm` 程序在给定 `-D`（`--dynamic`）选项时提供的信息。
    
    输出格式类似于 `--syms` 选项产生的格式，但在符号名之前插入一个额外字段，给出与符号关联的版本信息。如果该版本是解析未版本化符号引用时要使用的默认版本，则按原样显示；否则将其放在括号中。

- `--special-syms`  
    显示符号时，包括目标认为在某种方式上特殊且通常不引起用户兴趣的符号。

- `-U [d|i|l|e|x|h], --unicode=[default|invalid|locale|escape|hex|highlight]`  
    控制字符串中 UTF-8 编码多字节字符的显示。默认（`--unicode=default`）是不对它们进行特殊处理。`--unicode=locale` 选项在当前 locale 中显示序列，当前 locale 可能支持也可能不支持它们。选项 `--unicode=hex` 和 `--unicode=invalid` 将它们显示为由尖括号或花括号括起来的十六进制字节序列。
    
    `--unicode=escape` 选项将它们显示为转义序列（`\uxxxx`），`--unicode=highlight` 选项将它们显示为红色高亮的转义序列（如果输出设备支持）。着色旨在当 Unicode 序列可能不被预期时引起对其存在的注意。

- `-V, --version`  
    打印 `objdump` 的版本号并退出。

- `-x, --all-headers`  
    显示所有可用的头信息，包括符号表和重定位条目。使用 `-x` 等价于指定所有 `-a -f -h -p -r -t`。

- `-w, --wide`  
    为具有超过 80 列的输出设备格式化某些行。显示符号名时也不截断它们。

- `-z, --disassemble-zeroes`  
    通常反汇编输出会跳过零块。此选项指示反汇编器像任何其他数据一样反汇编这些块。

- `-Z, --decompress`  
    `-Z` 选项旨在与 `-s` 选项结合使用。它指示 `objdump` 在显示任何压缩节的内容之前解压缩它们。

- `@file`  
    从 `file` 读取命令行选项。读取的选项将插入到原始 `@file` 选项的位置。如果 `file` 不存在或无法读取，则该选项将被按字面处理，并且不会被移除。
    
    `file` 中的选项由空白分隔。可以通过将整个选项用单引号或双引号括起来，在选项中包含空白字符。可以通过在要包含的字符前加上反斜杠来包含任何字符（包括反斜杠）。`file` 本身可以包含其他 `@file` 选项；任何此类选项都将递归处理。

## 参见

参见 “nm(1)”、“readelf(1)” 以及 `binutils` 的 Info 条目。

## 版权

版权所有 (c) 1991-2026 Free Software Foundation, Inc.

在 GNU 自由文档许可证（GNU Free Documentation License）1.3 版或自由软件基金会发布的任何更新版本的条款下，允许复制、分发和/或修改本文档；不包含不变章节、前封面文字和后封面文字。许可证副本包含在题为“GNU Free Documentation License”的章节中。

## 版权页

本页是 `binutils`（一组用于处理可执行二进制文件的工具）项目的一部分。项目信息可在 ⟨[http://www.gnu.org/software/binutils/](http://www.gnu.org/software/binutils/)⟩ 找到。如果您对本手册页有错误报告，请参见 ⟨[http://sourceware.org/bugzilla/enter_bug.cgi?product=binutils](http://sourceware.org/bugzilla/enter_bug.cgi?product=binutils)⟩。本页取自 2026-08-03 从 ⟨[https://ftp.gnu.org/gnu/binutils/](https://ftp.gnu.org/gnu/binutils/)⟩ 获取的 tarball `binutils-with-gold-2.46.1.tar.gz`。如果您发现本页 HTML 版本的任何渲染问题，或认为有更好或更新的页面来源，或对 COLOPHON 中的信息（该信息**不是**原始手册页的一部分）有更正或改进，请发送邮件至 `man-pages@man7.org`。

```
binutils-2.46.1                 2026-08-03                     OBJDUMP(1)
```