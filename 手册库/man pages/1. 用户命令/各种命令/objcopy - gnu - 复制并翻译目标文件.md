https://sourceware.org/binutils/docs/binutils/objcopy.html

## 3 objcopy

```sh
objcopy [-F bfdname|--target=bfdname]
        [-I bfdname|--input-target=bfdname]
        [-O bfdname|--output-target=bfdname]
        [-B bfdarch|--binary-architecture=bfdarch]
        [-S|--strip-all]
        [-g|--strip-debug]
        [--strip-unneeded]
        [-K symbolname|--keep-symbol=symbolname]
        [--keep-file-symbols]
        [--keep-section-symbols]
        [-N symbolname|--strip-symbol=symbolname]
        [--strip-unneeded-symbol=symbolname]
        [-G symbolname|--keep-global-symbol=symbolname]
        [--localize-hidden]
        [-L symbolname|--localize-symbol=symbolname]
        [--globalize-symbol=symbolname]
        [--globalize-symbols=filename]
        [-W symbolname|--weaken-symbol=symbolname]
        [-w|--wildcard]
        [-x|--discard-all]
        [-X|--discard-locals]
        [-b byte|--byte=byte]
        [-i [breadth]|--interleave[=breadth]]
        [--interleave-width=width]
        [-j sectionpattern|--only-section=sectionpattern]
        [-R sectionpattern|--remove-section=sectionpattern]
        [--keep-section=sectionpattern]
        [--remove-relocations=sectionpattern]
        [--strip-section-headers]
        [-p|--preserve-dates]
        [-D|--enable-deterministic-archives]
        [-U|--disable-deterministic-archives]
        [--debugging]
        [--gap-fill=val]
        [--pad-to=address]
        [--set-start=val]
        [--adjust-start=incr]
        [--change-addresses=incr]
        [--change-section-address sectionpattern{=,+,-}val]
        [--change-section-lma sectionpattern{=,+,-}val]
        [--change-section-vma sectionpattern{=,+,-}val]
        [--change-warnings] [--no-change-warnings]
        [--set-section-flags sectionpattern=flags]
        [--set-section-alignment sectionpattern=align]
        [--add-section sectionname=filename]
        [--dump-section sectionname=filename]
        [--update-section sectionname=filename]
        [--rename-section oldname=newname[,flags]]
        [--long-section-names {enable,disable,keep}]
        [--change-leading-char] [--remove-leading-char]
        [--reverse-bytes=num]
        [--srec-len=ival] [--srec-forceS3]
        [--redefine-sym old=new]
        [--redefine-syms=filename]
        [--weaken]
        [--keep-symbols=filename]
        [--strip-symbols=filename]
        [--strip-unneeded-symbols=filename]
        [--keep-global-symbols=filename]
        [--localize-symbols=filename]
        [--weaken-symbols=filename]
        [--binary-symbol-prefixstring]
        [--add-symbol name=[section:]value[,flags]]
        [--alt-machine-code=index]
        [--prefix-symbols=string]
        [--prefix-sections=string]
        [--prefix-alloc-sections=string]
        [--add-gnu-debuglink=path-to-file]
        [--only-keep-debug]
        [--strip-dwo]
        [--extract-dwo]
        [--extract-symbol]
        [--writable-text]
        [--readonly-text]
        [--pure]
        [--impure]
        [--file-alignment=num]
        [--heap=reserve[,commit]]
        [--image-base=address]
        [--section-alignment=num]
        [--stack=reserve[,commit]]
        [--subsystem=which:major.minor]
        [--compress-debug-sections]
        [--decompress-debug-sections]
        [--elf-stt-common=val]
        [--merge-notes]
        [--no-merge-notes]
        [--verilog-data-width=val]
        [-v|--verbose]
        [-V|--version]
        [--help] [--info]
        infile [outfile]
```

GNU `objcopy` 实用程序将一个目标文件的内容复制到另一个目标文件。`objcopy` 使用 GNU BFD 库读取和写入目标文件。它可以将目标对象文件写成与源对象文件不同的格式。`objcopy` 的确切行为由命令行选项控制。注意，`objcopy` 应该能够在任意两种格式之间复制完全链接的文件。然而，在任意两种格式之间复制可重定位目标文件可能无法按预期工作。

`objcopy` 创建临时文件来执行转换，并在之后删除它们。`objcopy` 使用 BFD 完成所有转换工作；它可以访问 BFD 中描述的所有格式，因此能够在不显式告知的情况下识别大多数格式。参见 Using LD 中的 BFD。

`objcopy` 可以通过使用输出目标 `srec` 来生成 S-record 文件（例如，使用 `-O srec`）。

`objcopy` 可以通过使用输出目标 `binary` 来生成原始二进制文件（例如，使用 `-O binary`）。当 `objcopy` 生成原始二进制文件时，它实质上会生成输入目标文件内容的内存转储。所有符号和重定位信息都将被丢弃。内存转储将从复制到输出文件中的最低节的加载地址开始。

在生成 S-record 或原始二进制文件时，使用 `-S` 删除包含调试信息的节可能会有帮助。在某些情况下，`-R` 可用于删除包含二进制文件不需要的信息的节。

注意——`objcopy` 无法更改其输入文件的字节序。如果输入格式有字节序（有些格式没有），`objcopy` 只能将输入复制到具有相同字节序或没有字节序的文件格式（例如 `srec`）中。（但是，请参见 `--reverse-bytes` 选项。）

- `infile`、`outfile`  
    分别为输入文件和输出文件。如果未指定 `outfile`，`objcopy` 会创建一个临时文件，并直接重命名结果以使用 `infile` 的名称。

- `-I bfdname`、`--input-target=bfdname`  
    将源文件的对象格式视为 `bfdname`，而不是尝试推断它。有关更多信息，请参见“目标选择”。

- `-O bfdname`、`--output-target=bfdname`  
    使用对象格式 `bfdname` 写入输出文件。有关更多信息，请参见“目标选择”。

- `-F bfdname`、`--target=bfdname`  
    将 `bfdname` 用作输入文件和输出文件的对象格式；即，简单地将数据从源传输到目标而不进行转换。有关更多信息，请参见“目标选择”。

- `-B bfdarch`、`--binary-architecture=bfdarch`  
    在将无架构输入文件转换为目标文件时很有用。在这种情况下，可以将输出架构设置为 `bfdarch`。如果输入文件具有已知的 `bfdarch`，则此选项将被忽略。可以通过引用转换过程创建的特殊符号在程序内部访问此二进制数据。这些符号称为 `_binary_objfile_start`、`_binary_objfile_end` 和 `_binary_objfile_size`。例如，可以将图片文件转换为目标文件，然后在代码中使用这些符号访问它。

- `-j sectionpattern`、`--only-section=sectionpattern`  
    仅将指示的节从输入文件复制到输出文件。此选项可以多次给出。注意，不恰当地使用此选项可能会使输出文件不可用。`sectionpattern` 中接受通配符字符。

    如果 `sectionpattern` 的第一个字符是感叹号（`!`），则匹配的节将不会被复制，即使同一命令行上较早使用 `--only-section` 本来会复制它。例如：

    ```sh
      --only-section=.text.* --only-section=!.text.foo
    ```

    将复制所有匹配 `.text.*` 的节，但不复制节 `.text.foo`。

- `-R sectionpattern`、`--remove-section=sectionpattern`  
    从输出文件中删除任何匹配 `sectionpattern` 的节。此选项可以多次给出。注意，不恰当地使用此选项可能会使输出文件不可用。`sectionpattern` 中接受通配符字符。同时使用 `-j` 和 `-R` 选项会导致未定义行为。

    如果 `sectionpattern` 的第一个字符是感叹号（`!`），则匹配的节将不会被删除，即使同一命令行上较早使用 `--remove-section` 本来会删除它。例如：

    ```sh
      --remove-section=.text.* --remove-section=!.text.foo
    ```

    将删除所有匹配模式 `.text.*` 的节，但不会删除节 `.text.foo`。

- `--keep-section=sectionpattern`  
    从输出文件中删除节时，保留匹配 `sectionpattern` 的节。

- `--remove-relocations=sectionpattern`  
    从输出文件中删除任何匹配 `sectionpattern` 的节的非动态重定位。此选项可以多次给出。注意，不恰当地使用此选项可能会使输出文件不可用，并且尝试使用 `--remove-relocations=.plt` 从可执行文件或共享库中删除诸如 `.rela.plt` 之类的动态重定位节将不起作用。`sectionpattern` 中接受通配符字符。例如：

    ```sh
      --remove-relocations=.text.*
    ```

    将删除所有匹配模式 `.text.*` 的节的重定位。

    如果 `sectionpattern` 的第一个字符是感叹号（`!`），则匹配的节将不会删除其重定位，即使同一命令行上较早使用 `--remove-relocations` 本来会导致删除重定位。例如：

    ```sh
      --remove-relocations=.text.* --remove-relocations=!.text.foo
    ```

    将删除所有匹配模式 `.text.*` 的节的重定位，但不会删除节 `.text.foo` 的重定位。

- `--strip-section-headers`  
    剥离节头。此选项特定于 ELF 文件。隐含 `--strip-all` 和 `--merge-notes`。

- `-S`、`--strip-all`  
    不从源文件复制重定位和符号信息。还会删除调试节。

- `-g`、`--strip-debug`  
    不从源文件复制调试符号或调试节。

- `--strip-unneeded`  
    除了剥离 `--strip-debug` 所剥离的调试符号和节之外，还删除重定位处理不需要的所有符号。

- `-K symbolname`、`--keep-symbol=symbolname`  
    剥离符号时，即使符号 `symbolname` 通常会被剥离，也保留它。此选项可以多次给出。

- `-N symbolname`、`--strip-symbol=symbolname`  
    不从源文件复制符号 `symbolname`。此选项可以多次给出。

- `--strip-unneeded-symbol=symbolname`  
    除非重定位需要，否则不从源文件复制符号 `symbolname`。此选项可以多次给出。

- `-G symbolname`、`--keep-global-symbol=symbolname`  
    仅将符号 `symbolname` 保持为全局符号。使所有其他符号对该文件局部，以便它们对外部不可见。此选项可以多次给出。注意：此选项不能与 `--globalize-symbol` 或 `--globalize-symbols` 选项一起使用。

- `--localize-hidden`  
    在 ELF 对象中，将所有具有 hidden 或 internal 可见性的符号标记为局部符号。此选项叠加在诸如 `-L` 之类的符号特定局部化选项之上。

- `-L symbolname`、`--localize-symbol=symbolname`  
    将名为 `symbolname` 的全局符号或弱符号转换为局部符号，使其对外部不可见。此选项可以多次给出。注意——唯一符号不会被转换。

- `-W symbolname`、`--weaken-symbol=symbolname`  
    将符号 `symbolname` 设为弱符号。此选项可以多次给出。

- `--binary-symbol-prefix=string`  
    当与 `--input-target=binary` 一起使用时，将 `string` 设置为为输入文件生成的符号的基本名称。这些符号是：

    ```
    string_start
    string_end
    string_size
    ```

    默认情况下，二进制输入处理程序从输入文件名的改写版本和 `_binary` 前缀派生前缀符号名。此选项允许显式指定它。

- `--globalize-symbol=symbolname`  
    赋予符号 `symbolname` 全局作用域，使其在定义它的文件之外可见。此选项可以多次给出。注意：此选项不能与 `-G` 或 `--keep-global-symbol` 选项一起使用。

- `-w`、`--wildcard`  
    允许其他命令行选项中使用的 `symbolname` 包含正则表达式。问号（`?`）、星号（`*`）、反斜杠（`\`）和方括号（`[]`）运算符可以在符号名中的任何位置使用。如果符号名的第一个字符是感叹号（`!`），则该符号的开关含义反转。例如：

    ```sh
      -w -W !foo -W fo*
    ```

    会使 `objcopy` 弱化所有以 `fo` 开头的符号，但符号 `foo` 除外。

- `-x`、`--discard-all`  
    不从源文件复制非全局符号。

- `-X`、`--discard-locals`  
    不复制编译器生成的局部符号。（这些符号通常以 `L` 或 `.` 开头。）

- `-b byte`、`--byte=byte`  
    如果已通过 `--interleave` 选项启用交错，则从第 `byte` 个字节开始要保留的字节范围。`byte` 可以在 0 到 `breadth`-1 的范围内，其中 `breadth` 是 `--interleave` 选项给出的值。

- `-i [breadth]`、`--interleave[=breadth]`  
    仅复制每 `breadth` 字节中的一个范围。（头数据不受影响）。使用 `--byte` 选项选择范围中从哪个字节开始复制。使用 `--interleave-width` 选项选择范围宽度。

    此选项对于创建用于烧录 ROM 的文件很有用。它通常与 `srec` 输出目标一起使用。注意，如果未同时指定 `--byte` 选项，`objcopy` 会报错。

    默认交错宽度为 4，因此当 `--byte` 设置为 0 时，`objcopy` 会从输入到输出复制每四个字节中的第一个字节。

- `--interleave-width=width`  
    与 `--interleave` 选项一起使用时，一次复制 `width` 个字节。要复制的字节范围的起始位置由 `--byte` 选项设置，范围的长度由 `--interleave` 选项设置。

    此选项的默认值为 1。`width` 的值加上由 `--byte` 选项设置的 `byte` 值不得超过由 `--interleave` 选项设置的交错宽度。

    此选项可用于通过向两个 `objcopy` 命令分别传递 `-b 0 -i 4 --interleave-width=2` 和 `-b 2 -i 4 --interleave-width=2`，为在 32 位总线上交错的两个 16 位闪存创建映像。如果输入为 `12345678`，则输出将分别为 `1256` 和 `3478`。

- `-p`、`--preserve-dates`  
    将输出文件的访问日期和修改日期设置为与输入文件相同。

    此选项还会复制 PE 格式文件头中存储的日期，除非定义了 `SOURCE_DATE_EPOCH` 环境变量。如果定义了该变量，则此变量将用作头中存储的日期，解释为自 Unix 纪元以来的秒数。

- `-D`、`--enable-deterministic-archives`  
    以*确定性*模式操作。复制归档成员并写入归档索引时，将 UID、GID、时间戳使用零，并对所有文件使用一致的文件模式。

    如果 `binutils` 配置了 `--enable-deterministic-archives`，则此模式默认开启。可以通过下面的 `-U` 选项禁用它。

- `-U`、`--disable-deterministic-archives`  
    *不*以*确定性*模式操作。这是上面 `-D` 选项的反操作：复制归档成员并写入归档索引时，使用其实际的 UID、GID、时间戳和文件模式值。

    除非 `binutils` 配置了 `--enable-deterministic-archives`，否则这是默认值。

- `--debugging`  
    如果可能，转换调试信息。这不是默认值，因为仅支持某些调试格式，并且转换过程可能很耗时。

- `--gap-fill val`  
    用 `val` 填充节之间的间隙。此操作适用于节的*加载地址*（LMA）。它通过增加地址较低的节的大小，并用 `val` 填充所创建的额外空间来完成。

- `--pad-to address`  
    将输出文件填充到加载地址 `address`。这是通过增加最后一个节的大小来完成的。额外空间用 `--gap-fill` 指定的值填充（默认为零）。

- `--set-start val`  
    将新文件的起始地址（也称为入口地址）设置为 `val`。并非所有目标文件格式都支持设置起始地址。

- `--change-start incr`、`--adjust-start incr`  
    通过加上 `incr` 来更改起始地址（也称为入口地址）。并非所有目标文件格式都支持设置起始地址。

- `--change-addresses incr`、`--adjust-vma incr`  
    通过加上 `incr` 来更改所有节的 VMA 和 LMA 地址以及起始地址。某些目标文件格式不允许任意更改节地址。注意，这不会重定位节；如果程序期望节加载在某个地址，而使用此选项将节更改为加载在不同地址，则程序可能会失败。

- `--change-section-address sectionpattern{=,+,-}val`、`--adjust-section-vma sectionpattern{=,+,-}val`  
    设置或更改任何匹配 `sectionpattern` 的节的 VMA 地址和 LMA 地址。如果使用 `=`，则节地址设置为 `val`。否则，将 `val` 加到节地址上或从节地址中减去。参见上面 `--change-addresses` 下的注释。如果 `sectionpattern` 不匹配输入文件中的任何节，将发出警告，除非使用了 `--no-change-warnings`。

- `--change-section-lma sectionpattern{=,+,-}val`  
    设置或更改任何匹配 `sectionpattern` 的节的 LMA 地址。LMA 地址是程序加载时将节加载到内存中的地址。通常这与 VMA 地址相同，VMA 地址是程序运行时节的地址，但在某些系统上，尤其是程序保存在 ROM 中的系统上，两者可能不同。如果使用 `=`，则节地址设置为 `val`。否则，将 `val` 加到节地址上或从节地址中减去。参见上面 `--change-addresses` 下的注释。如果 `sectionpattern` 不匹配输入文件中的任何节，将发出警告，除非使用了 `--no-change-warnings`。

- `--change-section-vma sectionpattern{=,+,-}val`  
    设置或更改任何匹配 `sectionpattern` 的节的 VMA 地址。VMA 地址是程序开始执行后节所在的地址。通常这与 LMA 地址相同，LMA 地址是将节加载到内存中的地址，但在某些系统上，尤其是程序保存在 ROM 中的系统上，两者可能不同。如果使用 `=`，则节地址设置为 `val`。否则，将 `val` 加到节地址上或从节地址中减去。参见上面 `--change-addresses` 下的注释。如果 `sectionpattern` 不匹配输入文件中的任何节，将发出警告，除非使用了 `--no-change-warnings`。

    注意——更改完全链接二进制文件中节的 VMA 可能很危险，因为可能有代码期望这些节位于其旧地址。

- `--change-warnings`、`--adjust-warnings`  
    如果使用了 `--change-section-address` 或 `--change-section-lma` 或 `--change-section-vma`，并且节模式不匹配任何节，则发出警告。这是默认值。

- `--no-change-warnings`、`--no-adjust-warnings`  
    如果使用了 `--change-section-address` 或 `--adjust-section-lma` 或 `--adjust-section-vma`，即使节模式不匹配任何节，也不发出警告。

- `--set-section-flags sectionpattern=flags`  
    设置任何匹配 `sectionpattern` 的节的标志。`flags` 参数是以逗号分隔的标志名列表。可识别的名称是 `alloc`、`contents`、`load`、`noload`、`readonly`、`code`、`data`、`rom`、`exclude`、`share`、`debug` 和 `large`。可以为没有内容的节设置 `contents` 标志，但清除有内容节的 `contents` 标志没有意义——而应删除该节。并非所有标志对所有目标文件格式都有意义。特别是，`share` 标志仅对 COFF 格式文件有意义，对 ELF 格式文件无意义。ELF x86-64 特定标志 `large` 对应 `SHF_X86_64_LARGE`。

- `--set-section-alignment sectionpattern=align`  
    设置任何匹配 `sectionpattern` 的节的对齐方式。`align` 指定以字节为单位的对齐，并且必须是 2 的幂，即 1、2、4、8……。

    注意——设置节的对齐方式不会自动对齐其 LMA 或 VMA 地址。如果这些地址也需要更改，则应使用 `--change-section-lma` 和/或 `--change-section-vma` 选项。另请注意，更改 VMA 可能会在完全链接的二进制文件中导致问题，因为其中可能有代码期望节内容位于其旧地址。

- `--add-section sectionname=filename`  
    在复制文件时添加名为 `sectionname` 的新节。新节的内容取自文件 `filename`。节的大小将是文件的大小。此选项仅适用于支持具有任意名称的节的文件格式。注意——可能需要使用 `--set-section-flags` 选项设置新创建节的属性。

- `--dump-section sectionname=filename`  
    将名为 `sectionname` 的节的内容放入文件 `filename`，覆盖之前可能存在的任何内容。此选项是 `--add-section` 的反操作。此选项类似于 `--only-section` 选项，不同之处在于它不创建格式化文件，只是将内容作为原始二进制数据转储，不应用任何重定位。此选项可以多次指定。

- `--update-section sectionname=filename`  
    用文件 `filename` 的内容替换名为 `sectionname` 的节的现有内容。节的大小将调整为文件大小。`sectionname` 的节标志将保持不变。对于 ELF 格式文件，节到段的映射也将保持不变，这是使用 `--remove-section` 后跟 `--add-section` 无法做到的。此选项可以多次指定。

    注意——可以在同一命令行中同时使用 `--rename-section` 和 `--update-section` 来更新并重命名一个节。在这种情况下，将原始节名传递给 `--update-section`，将原始节名和新节名传递给 `--rename-section`。

- `--add-symbol name=[section:]value[,flags]`  
    在复制文件时添加名为 `name` 的新符号。此选项可以多次指定。如果给出了 `section`，则符号将与该节关联并相对于该节，否则它将是 ABS 符号。指定未定义的节将导致致命错误。不检查值，将按指定采用。可以指定符号标志，并非所有标志对所有目标文件格式都有意义。默认情况下，符号将是全局的。特殊标志 `before=othersym` 会将新符号插入到指定的 `othersym` 之前，否则符号将按它们出现的顺序添加到符号表末尾。

- `--rename-section oldname=newname[,flags]`  
    将节从 `oldname` 重命名为 `newname`，并可在此过程中将节的标志更改为 `flags`。与使用链接器脚本执行重命名相比，此方法的优点是输出仍为对象文件，而不会变成链接后的可执行文件。此选项接受与 `--set-section-flags` 选项相同的标志集。

    当输入格式为二进制时，此选项特别有用，因为这会始终创建名为 `.data` 的节。例如，如果您想改为创建包含二进制数据的名为 `.rodata` 的节，可以使用以下命令行实现：

    ```sh
      objcopy -I binary -O <output_format> -B <architecture> \
       --rename-section .data=.rodata,alloc,load,readonly,data,contents \
       <input_binary_file> <output_object_file>
    ```

- `--long-section-names {enable,disable,keep}`  
    控制处理 `COFF` 和 `PE-COFF` 对象格式时长节名的处理。默认行为 `keep` 是如果输入文件中存在任何长节名，则保留它们。`enable` 和 `disable` 选项强制启用或禁用输出对象中长节名的使用；当 `disable` 生效时，输入对象中的任何长节名都将被截断。`enable` 选项仅在输入中存在任何长节名时才会发出长节名；这与 `keep` 大致相同，但 `enable` 选项是否会强制在输出文件中创建空字符串表则未定义。

- `--change-leading-char`  
    某些目标文件格式在符号开头使用特殊字符。最常见的此类字符是下划线，编译器通常在每个符号前添加它。此选项告诉 `objcopy` 在对象文件格式之间转换时更改每个符号的前导字符。如果对象文件格式使用相同的前导字符，则此选项无效。否则，它将根据需要添加、删除或更改字符。

- `--remove-leading-char`  
    如果全局符号的第一个字符是对象文件格式使用的特殊符号前导字符，则删除该字符。最常见的符号前导字符是下划线。此选项将从所有全局符号中删除前导下划线。如果要将不同文件格式、不同符号命名约定的对象链接在一起，这可能很有用。这与 `--change-leading-char` 不同，因为无论输出文件的对象格式如何，它都会在适当时更改符号名。

- `--reverse-bytes=num`  
    反转具有输出内容的节中的字节。节长度必须能被给定值整除，才能进行交换。反转在交错执行之前进行。

    此选项通常用于为有问题的目标系统生成 ROM 映像。例如，在某些目标板上，从 8 位 ROM 获取的 32 位字会重新组装为小端字节序，而不管 CPU 字节序如何。取决于编程模型，可能需要修改 ROM 的字节序。

    考虑一个简单文件，其节包含以下八个字节：`12345678`。

    对上述示例使用 `--reverse-bytes=2`，输出文件中的字节顺序将为 `21436587`。

    对上述示例使用 `--reverse-bytes=4`，输出文件中的字节顺序将为 `43218765`。

    对上述示例先使用 `--reverse-bytes=2`，然后对输出文件使用 `--reverse-bytes=4`，第二个输出文件中的字节顺序将为 `34127856`。

- `--srec-len=ival`  
    仅对 srec 输出有意义。将生成的 S-record 的最大长度设置为 `ival`。此长度涵盖地址、数据和 CRC 字段。

- `--srec-forceS3`  
    仅对 srec 输出有意义。避免生成 S1/S2 记录，创建仅 S3 记录格式。

- `--redefine-sym old=new`  
    将符号 `old` 的名称更改为 `new`。当您试图将两个没有源代码的东西链接在一起，并且存在名称冲突时，这可能很有用。

- `--redefine-syms=filename`  
    对文件 `filename` 中列出的每个符号对“`old` `new`”应用 `--redefine-sym`。`filename` 只是一个平面文件，每行一个符号对。行注释可以用哈希字符引入。此选项可以多次给出。

- `--weaken`  
    将文件中的所有全局符号更改为弱符号。当构建将使用链接器的 `-R` 选项与其他对象链接的对象时，这可能很有用。此选项仅在使用支持弱符号的目标文件格式时有效。

- `--keep-symbols=filename`  
    对文件 `filename` 中列出的每个符号应用 `--keep-symbol` 选项。`filename` 只是一个平面文件，每行一个符号名。行注释可以用哈希字符引入。此选项可以多次给出。

- `--strip-symbols=filename`  
    对文件 `filename` 中列出的每个符号应用 `--strip-symbol` 选项。`filename` 只是一个平面文件，每行一个符号名。行注释可以用哈希字符引入。此选项可以多次给出。

- `--strip-unneeded-symbols=filename`  
    对文件 `filename` 中列出的每个符号应用 `--strip-unneeded-symbol` 选项。`filename` 只是一个平面文件，每行一个符号名。行注释可以用哈希字符引入。此选项可以多次给出。

- `--keep-global-symbols=filename`  
    对文件 `filename` 中列出的每个符号应用 `--keep-global-symbol` 选项。`filename` 只是一个平面文件，每行一个符号名。行注释可以用哈希字符引入。此选项可以多次给出。

- `--localize-symbols=filename`  
    对文件 `filename` 中列出的每个符号应用 `--localize-symbol` 选项。`filename` 只是一个平面文件，每行一个符号名。行注释可以用哈希字符引入。此选项可以多次给出。

- `--globalize-symbols=filename`  
    对文件 `filename` 中列出的每个符号应用 `--globalize-symbol` 选项。`filename` 只是一个平面文件，每行一个符号名。行注释可以用哈希字符引入。此选项可以多次给出。注意：此选项不能与 `-G` 或 `--keep-global-symbol` 选项一起使用。

- `--weaken-symbols=filename`  
    对文件 `filename` 中列出的每个符号应用 `--weaken-symbol` 选项。`filename` 只是一个平面文件，每行一个符号名。行注释可以用哈希字符引入。此选项可以多次给出。

- `--alt-machine-code=index`  
    如果输出架构具有备用机器码，则使用第 `index` 个代码而不是默认代码。这在机器被分配了官方代码且工具链采用新代码，但其他应用程序仍依赖使用原始代码的情况下很有用。对于基于 ELF 的架构，如果第 `index` 个替代项不存在，则将该值视为要存储在 ELF 头的 `e_machine` 字段中的绝对数字。

- `--writable-text`  
    将输出文本标记为可写。此选项并非对所有目标文件格式都有意义。

- `--readonly-text`  
    使输出文本写保护。此选项并非对所有目标文件格式都有意义。

- `--pure`  
    将输出文件标记为按需分页。此选项并非对所有目标文件格式都有意义。

- `--impure`  
    将输出文件标记为非纯。此选项并非对所有目标文件格式都有意义。

- `--prefix-symbols=string`  
    为输出文件中的所有符号添加前缀 `string`。

- `--prefix-sections=string`  
    为输出文件中的所有节名添加前缀 `string`。

- `--prefix-alloc-sections=string`  
    为输出文件中所有已分配节的所有名称添加前缀 `string`。

- `--add-gnu-debuglink=path-to-file`  
    创建一个 `.gnu_debuglink` 节，其中包含对 `path-to-file` 的引用，并将其添加到输出文件。注意：`path-to-file` 处的文件必须存在。添加 `.gnu_debuglink` 节的过程包括将调试信息文件内容的校验和嵌入该节。

    如果调试信息文件在一个位置构建，但以后要安装到不同位置，则不要使用安装位置的路径。`--add-gnu-debuglink` 选项将失败，因为安装文件尚不存在。相反，将调试信息文件放在当前目录中，并使用不带任何目录组件的 `--add-gnu-debuglink` 选项，如下所示：

    ```sh
     objcopy --add-gnu-debuglink=foo.debug
    ```

    调试时，调试器将尝试在一组已知位置查找单独的调试信息文件。这些位置的确切集合因发行版而异，但通常包括：

    - 与可执行文件相同的目录。
    - 包含可执行文件的目录下名为 `.debug` 的子目录。
    - 全局调试目录，例如 `/usr/lib/debug`。

    只要调试信息文件在运行调试器之前已安装到这些位置之一，一切就应该正常工作。

- `--keep-section-symbols`  
    剥离文件时（可能使用 `--strip-debug` 或 `--strip-unneeded`），保留任何指定节名的符号，否则这些符号会被剥离。

- `--keep-file-symbols`  
    剥离文件时（可能使用 `--strip-debug` 或 `--strip-unneeded`），保留任何指定源文件名的符号，否则这些符号会被剥离。

- `--only-keep-debug`  
    剥离文件，删除任何不会被 `--strip-debug` 剥离的节的内容，并保持调试节完整。在 ELF 文件中，这会保留输出中的所有 note 节。

    注意——被剥离节的节头会被保留，包括其大小，但节内容被丢弃。保留节头是为了让其他工具可以将 debuginfo 文件与真实可执行文件匹配，即使该可执行文件已被重定位到不同的地址空间。

    其意图是将此选项与 `--add-gnu-debuglink` 结合使用，以创建两部分可执行文件。一个是剥离后的二进制文件，它在 RAM 和发行版中占用更少空间；第二个是调试信息文件，仅在需要调试能力时才需要。创建这些文件的建议过程如下：

    1. 正常链接可执行文件。假设它名为 `foo`，然后……
    2. 运行 `objcopy --only-keep-debug foo foo.dbg` 创建包含调试信息的文件。
    3. 运行 `objcopy --strip-debug foo` 创建剥离后的可执行文件。
    4. 运行 `objcopy --add-gnu-debuglink=foo.dbg foo` 将调试信息的链接添加到剥离后的可执行文件中。

    注意——选择 `.dbg` 作为调试信息文件的扩展名是任意的。此外，`--only-keep-debug` 步骤是可选的。您也可以这样做：

    1. 正常链接可执行文件。
    2. 将 `foo` 复制为 `foo.full`。
    3. 运行 `objcopy --strip-debug foo`。
    4. 运行 `objcopy --add-gnu-debuglink=foo.full foo`。

    即，`--add-gnu-debuglink` 指向的文件可以是完整可执行文件。它不必是由 `--only-keep-debug` 开关创建的文件。

    注意——此开关仅适用于完全链接的文件。在调试信息可能不完整的目标文件上使用它没有意义。此外，gnu_debuglink 功能目前仅支持存在一个包含调试信息的文件名，而不支持基于每个对象文件的多个文件名。

- `--strip-dwo`  
    删除所有 DWARF `.dwo` 节的内容，保留其余调试节和所有符号不变。此选项旨在供编译器作为 `-gsplit-dwarf` 选项的一部分使用，该选项将调试信息拆分到 `.o` 文件和单独的 `.dwo` 文件中。编译器在同一文件中生成所有调试信息，然后使用 `--extract-dwo` 选项将 `.dwo` 节复制到 `.dwo` 文件，然后使用 `--strip-dwo` 选项从原始 `.o` 文件中删除这些节。

- `--extract-dwo`  
    提取所有 DWARF `.dwo` 节的内容。有关更多信息，请参见 `--strip-dwo` 选项。

- `--file-alignment num`  
    指定文件对齐方式。文件中的节将始终从该数字的倍数的文件偏移处开始。默认值为 512。  
    [此选项特定于 PE 目标。]

- `--heap reserve`、`--heap reserve,commit`  
    指定要保留（以及可选地提交）用作此程序堆的内存字节数。  
    [此选项特定于 PE 目标。]

- `--image-base value`  
    使用 `value` 作为程序或 dll 的基地址。这是加载程序或 dll 时将使用的最低内存位置。为了减少重定位的需要并提高 dll 的性能，每个 dll 应具有唯一的基地址且不与其他 dll 重叠。可执行文件的默认值为 `0x400000`，dll 的默认值为 `0x10000000`。  
    [此选项特定于 PE 目标。]

- `--section-alignment num`  
    [此选项特定于 PE 目标。]

    设置 PE 头中的节对齐字段——如果二进制中存在该字段。内存中的节将始终从该数字的倍数的地址开始。默认值为 `0x1000`。

    注意——如果节的 LMA 或 VMA 地址不再对齐，并且这些地址尚未通过 `--set-section-lma` 或 `--set-section-vma` 选项设置，并且文件已完全重定位，则将发出警告消息。然后由用户决定是否需要更新 LMA 和 VMA。

- `--stack reserve`、`--stack reserve,commit`  
    指定要保留（以及可选地提交）用作此程序栈的内存字节数。  
    [此选项特定于 PE 目标。]

- `--subsystem which`、`--subsystem which:major`、`--subsystem which:major.minor`  
    指定程序将在其下执行的子系统。`which` 的合法值为 `native`、`windows`、`console`、`posix`、`efi-app`、`efi-bsd`、`efi-rtd`、`sal-rtd` 和 `xbox`。也可以可选地设置子系统版本。`which` 也接受数值。  
    [此选项特定于 PE 目标。]

- `--extract-symbol`  
    保留文件的节标志和符号，但删除所有节数据。具体来说，此选项：

    - 删除所有节的内容。
    - 将每个节的大小设置为零。
    - 将文件的起始地址设置为零。

    此选项用于为 VxWorks 内核构建 `.sym` 文件。它也可以是减小 `--just-symbols` 链接器输入文件大小的有用方法。

- `--compress-debug-sections`  
    使用 zlib 和 ELF ABI 中的 `SHF_COMPRESSED` 压缩 DWARF 调试节。注意——如果压缩实际上会使节*更大*，则不会压缩。

- `--compress-debug-sections=none`、`--compress-debug-sections=zlib`、`--compress-debug-sections=zlib-gnu`、`--compress-debug-sections=zlib-gabi`、`--compress-debug-sections=zstd`  
    对于 ELF 文件，这些选项控制 DWARF 调试节的压缩方式。`--compress-debug-sections=none` 等价于 `--decompress-debug-sections`。`--compress-debug-sections=zlib` 和 `--compress-debug-sections=zlib-gabi` 等价于 `--compress-debug-sections`。`--compress-debug-sections=zlib-gnu` 使用已过时的 zlib-gnu 格式压缩 DWARF 调试节。调试节会被重命名，以 `.zdebug` 开头。`--compress-debug-sections=zstd` 使用 zstd 压缩 DWARF 调试节。注意——如果压缩实际上会使节*更大*，则不会压缩，也不会重命名。

- `--decompress-debug-sections`  
    解压缩 DWARF 调试节。对于 `.zdebug` 节，恢复原始名称。

- `--elf-stt-common=yes`、`--elf-stt-common=no`  
    对于 ELF 文件，这些选项控制是否应将公共符号转换为 `STT_COMMON` 或 `STT_OBJECT` 类型。`--elf-stt-common=yes` 将公共符号类型转换为 `STT_COMMON`。`--elf-stt-common=no` 将公共符号类型转换为 `STT_OBJECT`。

- `--merge-notes`、`--no-merge-notes`  
    对于 ELF 文件，尝试（或不尝试）通过删除重复 note 来减小任何 `SHT_NOTE` 类型节的大小。

- `-V`、`--version`  
    显示 `objcopy` 的版本号。

- `--verilog-data-width=bytes`  
    对于 Verilog 输出，此选项控制每个输出数据元素转换的字节数。输入目标控制转换的字节序。

- `-v`、`--verbose`  
    详细输出：列出所有修改的目标文件。对于归档，`objcopy -V` 会列出归档的所有成员。

- `--help`  
    显示 `objcopy` 的选项摘要。

- `--info`  
    显示一个列表，列出所有可用的架构和对象格式。