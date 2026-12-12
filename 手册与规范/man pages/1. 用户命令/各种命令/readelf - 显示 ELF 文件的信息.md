https://man7.org/linux/man-pages/man1/readelf.1.html

# readelf - 显示 ELF 文件的信息

## 概要

```sh
readelf [-a|--all]
        [-h|--file-header]
        [-l|--program-headers|--segments]
        [-S|--section-headers|--sections]
        [-g|--section-groups]
        [-t|--section-details]
        [-e|--headers]
        [-s|--syms|--symbols]
        [--dyn-syms|--lto-syms]
        [--sym-base=[0|8|10|16]]
        [--demangle=style|--no-demangle]
        [--quiet]
        [--recurse-limit|--no-recurse-limit]
        [-U method|--unicode=method]
        [-X|--extra-sym-info|--no-extra-sym-info]
        [-n|--notes]
        [-r|--relocs]
        [-u|--unwind]
        [-d|--dynamic]
        [-V|--version-info]
        [-A|--arch-specific]
        [-D|--use-dynamic]
        [-L|--lint|--enable-checks]
        [-x <number or name>|--hex-dump=<number or name>]
        [-p <number or name>|--string-dump=<number or name>]
        [-R <number or name>|--relocated-dump=<number or name>]
        [-j <number or name>|--display-section=<number or name>]
        [-z|--decompress]
        [-c|--archive-index]
        [-w[lLiaprmfFsoORtUuTgAck]|
         --debug-dump[=rawline,=decodedline,=info,=abbrev,=pubnames,=aranges,=macro,=frames,=frames-interp,=str,=str-offsets,=loc,=Ranges,=pubtypes,=trace_info,=trace_abbrev,=trace_aranges,=gdb_index,=addr,=cu_index,=links]]
        [-wK|--debug-dump=follow-links]
        [-wN|--debug-dump=no-follow-links]
        [-wD|--debug-dump=use-debuginfod]
        [-wE|--debug-dump=do-not-use-debuginfod]
        [-P|--process-links]
        [--dwarf-depth=n]
        [--dwarf-start=n]
        [--ctf=section]
        [--ctf-parent=section]
        [--ctf-symbols=section]
        [--ctf-strings=section]
        [--sframe=section]
        [-I|--histogram]
        [--got-contents]
        [-v|--version]
        [-W|--wide]
        [-T|--silent-truncation]
        [-H|--help]
        elffile...
```

## 描述

`readelf` 显示一个或多个 ELF 格式目标文件的信息。选项控制要显示哪些特定信息。

`elffile`... 是要检查的目标文件。支持 32 位和 64 位 ELF 文件，也支持包含 ELF 文件的归档文件。

此程序执行与 `objdump` 类似的功能，但更详细，并且独立于 BFD 库存在，因此如果 BFD 中有错误，`readelf` 不会受影响。

## 选项

选项的长形式和短形式在此作为替代形式显示，二者等价。除 `-v` 或 `-H` 外，至少必须给出一个选项。

- `-a`, `--all`  
    等价于指定 `--file-header`、`--program-headers`、`--sections`、`--symbols`、`--relocs`、`--dynamic`、`--notes`、`--got-contents`、`--version-info`、`--arch-specific`、`--unwind`、`--section-groups` 和 `--histogram`。
    
    注意——此选项本身不启用 `--use-dynamic`，因此如果命令行中没有该选项，则不会显示动态符号和动态重定位。

- `-h`, `--file-header`  
    显示文件开头 ELF 头中包含的信息。

- `-l`, `--program-headers`, `--segments`  
    显示文件的段头中包含的信息（如果有）。

- `--quiet`  
    抑制“无符号”诊断。

- `-S`, `--sections`, `--section-headers`  
    显示文件节头中包含的信息（如果有）。

- `-g`, `--section-groups`  
    显示文件节组中包含的信息（如果有）。

- `-t`, `--section-details`  
    显示详细的节信息。隐含 `-S`。

- `-s`, `--symbols`, `--syms`  
    显示文件符号表节中的条目（如果有）。如果符号有关联的版本信息，也会显示。版本字符串显示为符号名的后缀，前面带有 `@` 字符。例如 `foo@VER_1`。如果该版本是解析未版本化符号引用时要使用的默认版本，则显示为后缀，前面带有两个 `@` 字符。例如 `foo@@VER_2`。

- `--dyn-syms`  
    显示文件动态符号表节中的条目（如果有）。输出格式与 `--syms` 选项使用的格式相同。

- `--lto-syms`  
    显示文件中任何 LTO 符号表的内容。

- `--sym-base=[0|8|10|16]`  
    强制符号表的大小字段使用给定进制。任何无法识别的选项将被视为 `0`。`--sym-base=0` 表示默认和旧有行为。对于小于 100000 的数字，将以十进制输出大小。对于 100000 及更大的大小，将使用带 `0x` 前缀的十六进制表示法。`--sym-base=8` 将以八进制给出符号大小。`--sym-base=10` 将始终以十进制给出符号大小。`--sym-base=16` 将始终以带 `0x` 前缀的十六进制给出符号大小。

- `-C`, `--demangle[=style]`  
    将低层符号名解码（demangle）为用户级名称。这使 C++ 函数名可读。不同编译器有不同的名称修饰风格。可选的 demangling 风格参数可用于为编译器选择合适的 demangling 风格。

- `--no-demangle`  
    不要 demangle 低层符号名。这是默认值。

- `--recurse-limit`, `--no-recurse-limit`, `--recursion-limit`, `--no-recursion-limit`  
    启用或禁用对 demangle 字符串时执行的递归量的限制。由于名称修饰格式允许无限级别的递归，因此可能创建解码时会耗尽主机可用栈空间的字符串，触发内存错误。该限制试图通过将递归限制为 2048 层嵌套来防止这种情况。
    
    默认启用此限制，但为了 demangle 真正复杂的名称，可能需要禁用它。但请注意，如果禁用递归限制，则可能发生栈耗尽，任何有关此类事件的错误报告都将被拒绝。

- `-U [d|i|l|e|x|h]`, `--unicode=[default|invalid|locale|escape|hex|highlight]`  
    控制标识符名称中非 ASCII 字符的显示。默认（`--unicode=locale` 或 `--unicode=default`）是将它们视为多字节字符并在当前 locale 中显示。此选项的所有其他版本都将字节视为 UTF-8 编码值并尝试解释它们。如果无法解释，或者使用了 `--unicode=invalid` 选项，则将它们显示为一系列十六进制字节，并用花括号字符括起来。
    
    使用 `--unicode=escape` 选项会将字符显示为 Unicode 转义序列（`\uxxxx`）。使用 `--unicode=hex` 会将字符显示为尖括号之间的十六进制字节序列。
    
    使用 `--unicode=highlight` 会将字符显示为 Unicode 转义序列，但还会以红色高亮显示它们，假设输出设备支持着色。着色旨在当 Unicode 序列可能不被预期时引起对其存在的注意。

- `-X`, `--extra-sym-info`  
    显示符号详细信息时，包括通常不呈现的额外信息。目前，这仅添加符号索引字段引用的节的名称（如果有）。将来，启用此选项时可能会显示更多信息。
    
    启用此选项实际上也会启用 `--wide` 选项，至少在显示符号信息时如此。

- `--no-extra-sym-info`  
    禁用 `--extra-sym-info` 选项的效果。这是默认值。

- `-e`, `--headers`  
    显示文件中的所有头。等价于 `-h -l -S`。

- `-n`, `--notes`  
    显示 `NOTE` 段和/或节的内容（如果有）。

- `-r`, `--relocs`  
    显示文件重定位节的内容（如果有）。

- `-u`, `--unwind`  
    显示文件 unwind 节的内容（如果有）。目前仅支持 IA64 ELF 文件的 unwind 节以及 ARM unwind 表（`.ARM.exidx` / `.ARM.extab`）。如果尚未为您的架构实现支持，可以尝试使用 `--debug-dump=frames` 或 `--debug-dump=frames-interp` 选项转储 `.eh_frames` 节的内容。

- `-d`, `--dynamic`  
    显示文件动态节的内容（如果有）。

- `-V`, `--version-info`  
    显示文件中版本节的内容（如果存在）。

- `-A`, `--arch-specific`  
    显示文件中特定于架构的信息（如果有）。

- `-D`, `--use-dynamic`  
    显示符号时，此选项使 `readelf` 使用文件动态节中的符号哈希表，而不是符号表节。
    
    显示重定位时，此选项使 `readelf` 显示动态重定位而不是静态重定位。

- `-L`, `--lint`, `--enable-checks`  
    显示有关正在检查的文件可能存在的问题的警告消息。如果单独使用，则将检查文件的所有内容。如果与某个转储选项一起使用，则只会为正在显示的内容生成警告消息。

- `-x <number or name>`, `--hex-dump=<number or name>`  
    以十六进制字节显示指定节的内容。数字按节表中的索引标识特定节；任何其他字符串标识目标文件中具有该名称的所有节。此选项可以在命令行上重复多次，以请求多个十六进制转储。

- `-R <number or name>`, `--relocated-dump=<number or name>`  
    以十六进制字节显示指定节的内容。数字按节表中的索引标识特定节；任何其他字符串标识目标文件中具有该名称的所有节。节的内容将在显示前重定位。此选项可以在命令行上重复多次，以请求多个重定位转储。

- `-p <number or name>`, `--string-dump=<number or name>`  
    以可打印字符串显示指定节的内容。数字按节表中的索引标识特定节；任何其他字符串标识目标文件中具有该名称的所有节。此选项可以在命令行上重复多次，以请求多个字符串转储。

- `-j <number or name>`, `--display-section`  
    根据指定节的节头类型显示其内容。包含重定位的节将像使用了 `--relocations` 选项一样显示，包含符号的节将像使用了 `--syms` 选项一样显示，依此类推。
    
    数字按节表中的索引标识特定节；任何其他字符串标识输入文件中具有该名称的所有节。
    
    此选项可以在命令行上重复多次，以请求多个节转储。

- `-z`, `--decompress`  
    请求在显示之前解压缩由 `x`、`R` 或 `p` 选项转储的节。如果节未压缩，则按原样显示。

- `-c`, `--archive-index`  
    显示二进制归档文件头部分中包含的文件符号索引信息。执行与 `ar` 的 `t` 命令相同的功能，但不使用 BFD 库。

- `-w[lLiaprmfFsOoRtUuTgAckK]`, `--debug-dump[=rawline,=decodedline,=info,=abbrev,=pubnames,=aranges,=macro,=frames,=frames-interp,=str,=str-offsets,=loc,=Ranges,=pubtypes,=trace_info,=trace_abbrev,=trace_aranges,=gdb_index,=addr,=cu_index,=links,=follow-links]`  
    显示文件中 DWARF 调试节的内容（如果存在）。压缩的调试节在显示前会自动（临时）解压缩。如果开关后跟一个或多个可选字母或单词，则只转储那些类型的数据。字母和单词指以下信息：
    
    - `a`, `=abbrev`  
        显示 `.debug_abbrev` 节的内容。
    
    - `A`, `=addr`  
        显示 `.debug_addr` 节的内容。
    
    - `c`, `=cu_index`  
        显示 `.debug_cu_index` 和/或 `.debug_tu_index` 节的内容。
    
    - `f`, `=frames`  
        显示 `.debug_frame` 节的原始内容。
    
    - `F`, `=frames-interp`  
        显示 `.debug_frame` 节的解释内容。
    
    - `g`, `=gdb_index`  
        显示 `.gdb_index` 和/或 `.debug_names` 节的内容。
    
    - `i`, `=info`  
        显示 `.debug_info` 节的内容。注意：此选项的输出也可以通过使用 `--dwarf-depth` 和 `--dwarf-start` 选项来限制。
    
    - `k`, `=links`  
        显示 `.gnu_debuglink`、`.gnu_debugaltlink` 和 `.debug_sup` 节的内容（如果存在任何这些节）。还显示指向单独 dwarf 目标文件（dwo）的任何链接（如果它们由 `.debug_info` 节中的 `DW_AT_GNU_dwo_name` 或 `DW_AT_dwo_name` 属性指定）。
    
    - `K`, `=follow-links`  
        显示在链接的单独调试信息文件中找到的任何选定调试节的内容。如果同一调试节存在于多个文件中，这可能导致显示该节的多个版本。
        
        此外，在显示 DWARF 属性时，如果发现引用单独调试信息文件的形式，则也会显示引用的内容。
        
        注意——在某些发行版中，此选项默认启用。可以通过 `N` 调试选项禁用它。可以在配置 binutils 时通过 `--enable-follow-debug-links=yes` 或 `--enable-follow-debug-links=no` 选项选择默认值。如果未使用这些选项，则默认启用跟随调试链接。
        
        注意——如果在构建 binutils 时启用了对 debuginfod 协议的支持，则此选项还将包括尝试联系 `DEBUGINFOD_URLS` 环境变量中提到的任何 debuginfod 服务器。这可能需要一些时间来解决。可以通过 `=do-not-use-debuginfod` 调试选项禁用此行为。
    
    - `N`, `=no-follow-links`  
        禁用跟随指向单独调试信息文件的链接。
    
    - `D`, `=use-debuginfod`  
        在需要跟随调试链接时启用联系 debuginfod 服务器。这是默认行为。
    
    - `E`, `=do-not-use-debuginfod`  
        在需要跟随调试链接时禁用联系 debuginfod 服务器。
    
    - `l`, `=rawline`  
        以原始格式显示 `.debug_line` 节的内容。
    
    - `L`, `=decodedline`  
        显示 `.debug_line` 节的解释内容。
    
    - `m`, `=macro`  
        显示 `.debug_macro` 和/或 `.debug_macinfo` 节的内容。
    
    - `o`, `=loc`  
        显示 `.debug_loc` 和/或 `.debug_loclists` 节的内容。
    
    - `O`, `=str-offsets`  
        显示 `.debug_str_offsets` 节的内容。
    
    - `p`, `=pubnames`  
        显示 `.debug_pubnames` 和/或 `.debug_gnu_pubnames` 节的内容。
    
    - `r`, `=aranges`  
        显示 `.debug_aranges` 节的内容。
    
    - `R`, `=Ranges`  
        显示 `.debug_ranges` 和/或 `.debug_rnglists` 节的内容。
    
    - `s`, `=str`  
        显示 `.debug_str`、`.debug_line_str` 和/或 `.debug_str_offsets` 节的内容。
    
    - `t`, `=pubtype`  
        显示 `.debug_pubtypes` 和/或 `.debug_gnu_pubtypes` 节的内容。
    
    - `T`, `=trace_aranges`  
        显示 `.trace_aranges` 节的内容。
    
    - `u`, `=trace_abbrev`  
        显示 `.trace_abbrev` 节的内容。
    
    - `U`, `=trace_info`  
        显示 `.trace_info` 节的内容。
    
    注意：当前不支持显示 `.debug_static_funcs`、`.debug_static_vars` 和 `debug_weaknames` 节的内容。

- `--dwarf-depth=n`  
    将 `.debug_info` 节的转储限制为 `n` 个子项。这仅与 `--debug-dump=info` 一起使用才有用。默认打印所有 DIE；`n` 的特殊值 0 也具有此效果。
    
    当 `n` 为非零值时，位于 `n` 层或更深的 DIE 将不会被打印。`n` 的范围从零开始。

- `--dwarf-start=n`  
    仅打印从编号为 `n` 的 DIE 开始的 DIE。这仅与 `--debug-dump=info` 一起使用才有用。
    
    如果指定，此选项将抑制打印任何头信息以及编号为 `n` 的 DIE 之前的所有 DIE。只会打印指定 DIE 的兄弟项和子项。
    
    这可以与 `--dwarf-depth` 结合使用。

- `-P`, `--process-links`  
    显示链接到主文件的单独 debuginfo 文件中找到的非调试节的内容。此选项自动隐含 `-wK` 选项，并且只显示其他命令行选项请求的节。

- `--ctf[=section]`  
    显示指定 CTF 节的内容。CTF 节本身包含许多子节，所有这些子节都按顺序显示。
    
    默认情况下，显示名为 `.ctf` 的节的名称，这是 `ld` 发出的名称。

- `--ctf-parent=member`  
    如果 CTF 节包含定义不明确的类型，它将由许多 CTF 字典组成的归档组成，所有这些字典都继承自一个包含无歧义类型的字典。此成员默认命名为 `.ctf`，与包含它的节一样，但可以在链接时使用 `ctf_link_set_memb_name_changer` 函数更改此名称。当查看由使用名称更改器重命名父归档成员的链接器创建的 CTF 归档时，可以使用 `--ctf-parent` 指定用于父级的名称。

- `--ctf-parent-section=section`  
    此选项允许您为包含无歧义类型的 CTF 父字典选择与包含有歧义剩余部分的子字典完全不同的节。链接器不会发出这种结构的 ELF 对象，但某些第三方链接器可能会。将 CTF 作为多个原始文件写出以便用 objcopy 组合它们也很方便，objcopy 可以将它们放入不同的 ELF 节，但不能放入单个 CTF 字典的不同成员中。

- `--ctf-symbols=section`, `--ctf-strings=section`  
    指定另一个节的名称，CTF 文件可以从该节继承字符串和符号。默认情况下，使用 `.symtab` 及其链接的字符串表。
    
    如果指定了 `--ctf-symbols` 或 `--ctf-strings` 中的任何一个，则也必须指定另一个。

- `--got-contents`  
    显示文件的全局偏移表（GOT）节的内容（如果有）。对于 MIPS，此选项类似于 `--arch-specific`，但它只显示与 GOT 相关的内容，并且在使用了 `--arch-specific` 时会被忽略。

- `-I`, `--histogram`  
    在显示符号表内容时显示桶列表长度的直方图。

- `-v`, `--version`  
    显示 readelf 的版本号。

- `-W`, `--wide`  
    不要为了使输出适合 80 列而断行。默认情况下，`readelf` 会为 64 位 ELF 文件断开节头和段列表行，以便它们适合 80 列。此选项使 `readelf` 将每个节头分别每个段打印在一行上，这在宽于 80 列的终端上可读性高得多。

- `-T`, `--silent-truncation`  
    通常，当 readelf 显示符号名并且必须截断名称以适合 80 列显示时，它会在名称后添加 `"[...]"` 后缀。此命令行选项禁用此行为，允许多显示 5 个名称字符，并恢复 readelf（2.35 版之前）的旧行为。

- `-H`, `--help`  
    显示 `readelf` 理解的命令行选项。

- `@file`  
    从 `file` 读取命令行选项。读取的选项将插入到原始 `@file` 选项的位置。如果 `file` 不存在或无法读取，则该选项将被按字面处理，并且不会被移除。
    
    `file` 中的选项由空白分隔。可以通过将整个选项用单引号或双引号括起来，在选项中包含空白字符。可以通过在要包含的字符前加上反斜杠来包含任何字符（包括反斜杠）。`file` 本身可以包含其他 `@file` 选项；任何此类选项都将递归处理。

## 参见

参见 `objdump(1)` 以及 `binutils` 的 Info 条目。

## 版权

版权所有 (c) 1991-2026 Free Software Foundation, Inc.

在 GNU 自由文档许可证（GNU Free Documentation License）1.3 版或自由软件基金会发布的任何更新版本的条款下，允许复制、分发和/或修改本文档；不包含不变章节、前封面文字和后封面文字。许可证副本包含在题为“GNU Free Documentation License”的章节中。

## 版权页

本页是 `binutils`（一组用于处理可执行二进制文件的工具）项目的一部分。项目信息可在 ⟨[http://www.gnu.org/software/binutils/](http://www.gnu.org/software/binutils/)⟩ 找到。如果您对本手册页有错误报告，请参见 ⟨[http://sourceware.org/bugzilla/enter_bug.cgi?product=binutils](http://sourceware.org/bugzilla/enter_bug.cgi?product=binutils)⟩。本页取自 2026-08-03 从 ⟨[https://ftp.gnu.org/gnu/binutils/](https://ftp.gnu.org/gnu/binutils/)⟩ 获取的 tarball `binutils-with-gold-2.46.1.tar.gz`。如果您发现本页 HTML 版本的任何渲染问题，或认为有更好或更新的页面来源，或对 COLOPHON 中的信息（该信息**不是**原始手册页的一部分）有更正或改进，请发送邮件至 `man-pages@man7.org`。

```
binutils-2.46.1                 2026-08-03                     READELF(1)
```