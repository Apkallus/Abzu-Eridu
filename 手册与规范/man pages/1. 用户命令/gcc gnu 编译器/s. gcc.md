[官网](https://gcc.gnu.org/)
- [用户手册](https://gcc.gnu.org/onlinedocs/gcc/)
    - [选项索引](https://gcc.gnu.org/onlinedocs/gcc/Option-Summary.html)
- [内部手册](https://gcc.gnu.org/onlinedocs/gccint/)

[手册](https://man7.org/linux/man-pages/man1/gcc.1.html)

# gcc

```sh
gcc [-c|-S|-E] [-std=standard]
    [-g] [-pg] [-Olevel]
    [-Wwarn...] [-Wpedantic]
    [-Idir...] [-Ldir...]
    [-Dmacro[=defn]...] [-Umacro]
    [-foption...] [-mmachine-option...]
    [-o outfile] [@file] infile...
```

## 使用

```sh
# 仅汇编为目标文件
gcc -c asm_test.s -o asm_test.o
```

```sh
# 编译共享库
gcc -shared -fPIC lib_test.c -o lib_test.so 
gcc -shared -fPIC lib_test.s -o lib_test.so 

# 待测试：手动编译 pam 共享库
gcc -shared -fPIC -ldl -lpam pam_permit.c -o pam_permit.so 
```
- 常规库名格式 `lib*.so*`

```sh
# 编译位置无关可执行文件
gcc -nostdlib -no-pie asm_test.s -lgcc -o asm_test.exe
```

```sh
# 导入库

# 目标文件型
# 导入库的目标文件格式
gcc -nostdlib -no-pie asm_test.s lib_atoi.o lib_itoa.o -lgcc -o asm_test.exe

# 共享库型
# 导入 -L 绝对路径 lib*.so 共享库，由于链接步骤包含路径分隔符 `/`，解析依赖时直接定位，而不搜索目录
gcc -nostdlib -no-pie asm_test.s -L $HOME -l_atoi -l_itoa -lgcc -o asm_test.exe

# 导入 -L 相对路径 lib*.so 共享库，ld 设置可执行文件的运行时库搜索路径
gcc -nostdlib -no-pie -Wl,-rpath,"$HOME" asm_test.s -L . -l_atoi -l_itoa -lgcc -o asm_test.exe
```
- 参数位置：主调在前，被调在后
- 类似库名称格式，`lib[中间名称].so` 前后缀被忽略，仅设置 `-l` + 中间名称
    - 对于库名称 ` lib_atoi.so` > 中间名称 `_atoi` > 参数名 `-l_atoi`

- ⚠️ 注意：
    - `.so` 方案触发 `brk`，当挑战程序拦截此调用时，导致失败。而 `.o` 方案通常成功


```sh
# 查找函数/宏对应头文件
grep -R "_mm_clflush" "$(gcc -print-file-name=include)"
```

```sh
# 对 c 进行汇编后修改为 shellcode
gcc -masm=intel -O2 -fno-stack-protector -fno-asynchronous-unwind-tables -fno-unwind-tables -fno-pie -fno-ident -fno-inline -S microarch_prefetch.c -o microarch_prefetch.s
```	
- 系统调用被设置为普通调用，需手动修改

### 滥用

```sh
# 文件读取
# 在预处理阶段包含文件，并发送到 stdout
echo '#include </flag>' > test.c
gcc -E test.c

# 目标文件作为输入，进行预处理
gcc -x c -E /flag
# 信息泄露，文件作为选项加载报错
gcc @/flag
```

```sh
# shell
# `-s` 设置残留到参数，而非作为 bash 脚本
gcc -wrapper /bin/bash,-s,-p test.c
```

## 手册

### 3.2 控制输出种类的选项

编译最多涉及四个阶段：预处理、编译本身、汇编和链接，始终按此顺序。GCC 能够预处理并编译多个文件，可以生成多个汇编器输入文件，也可以生成一个汇编器输入文件；然后每个汇编器输入文件生成一个目标文件，链接将所有目标文件（新编译的目标文件以及作为输入指定的目标文件）合并为一个可执行文件。

对于任何给定输入文件，文件名后缀决定执行何种编译：

- `file.c`  
    C 源代码，必须预处理。

- `file.i`  
    C 源代码，不应预处理。

- `file.ii`  
    C++ 源代码，不应预处理。

- `file.h`  
    C、C++、Objective-C 或 Objective-C++ 头文件，默认转换为预编译头；或者通过 `-fdump-ada-spec` 开关将 C、C++ 头文件转换为 Ada 规范。

- `file.go`  
    Go 源代码。

- `file.s`  
    汇编器代码。

> 若汇编代码中存在 `_start` 入口，使用 `gcc -o` 时默认添加的对象文件或库中也存在 `_start`，将报错 `multiple definition of '_start'`

选项

- `-c`, `--compile`  
    编译或汇编源文件，但不链接。链接阶段完全不执行。最终输出为每个源文件一个目标文件。

    默认情况下，源文件的目标文件名是将后缀 `.c`、`.i`、`.s` 等替换为 `.o`。
    > 替代 `as` 汇编工具

- `-S`, `--assemble`  
    在编译本身阶段后停止；不进行汇编。对于每个指定的非汇编器输入文件，输出为汇编器代码文件。

    默认情况下，源文件的汇编器文件名是将后缀 `.c`、`.i` 等替换为 `.s`。

- `-E`, `--preprocess`  
    在预处理阶段后停止；不运行编译器本身。输出为预处理后的源代码，发送到标准输出。
    
	- 展开宏（`#define`）
	- 处理条件编译（`#if/#ifdef`）
	- 处理文件包含（`#include`）

- 
    ```
    -o file
    --output=file
    --output file
    ```

    将主要输出放入文件 `file`。这适用于正在生成的任何类型的输出，无论是可执行文件、目标文件、汇编器文件还是预处理后的 C 代码。

    如果未指定 `-o`，默认将可执行文件放在 `a.out`，将 `source.suffix` 的目标文件放在 `source.o`，将其汇编器文件放在 `source.s`，将预编译头文件放在 `source.suffix.gch`，并将所有预处理后的 C 源代码输出到标准输出。

- 
    ```
    -v
    --verbose
    ```
    在标准错误输出上打印执行编译各阶段所运行的命令。还打印编译器驱动程序程序、预处理器和编译器本身的版本号。

- `-###`  
    类似 `-v`，但不执行命令，并且除非参数仅包含字母数字字符或 `./-_`，否则会对参数加引号。这对于 shell 脚本捕获驱动程序生成的命令行很有用。


- `-wrapper`  
    在包装程序下调用所有子命令。包装程序的名称及其参数以逗号分隔列表传递。

    ```sh
    gcc -c t.c -wrapper gdb,--args
    ```

    这会在 `gdb --args` 下调用 `gcc` 的所有子程序，因此 `cc1` 的调用为 `gdb --args cc1 …`。

- 
    ```
    -x language
    --language=language
    --language language
    ```

    为后续输入文件显式指定 `language`（而不是让编译器根据文件名后缀选择默认值）。此选项适用于所有后续输入文件，直到下一个 `-x` 选项。

- `@file`  
    从 `file` 读取命令行选项。读取的选项会插入到原始 `@file` 选项的位置。如果 `file` 不存在或无法读取，则该选项将被按字面处理，不会被移除。

    `file` 中的选项由空白分隔。可以通过将整个选项括在单引号或双引号中，在选项中包含空白字符。任何字符（包括反斜杠）都可以通过在要包含的字符前加反斜杠来包含。`file` 本身可以包含额外的 `@file` 选项；任何此类选项都会被递归处理。

### 3.9 请求或抑制警告的选项

- `-w`  
    抑制所有警告信息。

### 3.11 调试程序的选项

要让 GCC 生成供调试器使用的额外信息，几乎在所有情况下只需在其它选项中添加 `-g`。

GCC 允许将 `-g` 与 `-O` 一起使用。优化后的代码所采取的捷径有时可能令人意外：你声明的某些变量可能根本不存在；控制流可能短暂地转到你意想不到的位置；某些语句可能不会执行，因为它们计算的是常量结果，或者其值已经可用；某些语句可能因为被移出循环而在不同位置执行。尽管如此，仍然可以调试优化后的输出。这使得对可能存在缺陷的程序使用优化器是合理的。

如果你没有使用其它优化选项，考虑将 `-Og`（参见“控制优化的选项”）与 `-g` 一起使用。如果完全不使用 `-O` 选项，一些收集调试有用信息的编译器遍根本不会运行，因此 `-Og` 可能带来更好的调试体验。

> `-g -Og` 调试级编译

- 
    ```
    -g
    --debug
    ```
    在操作系统的原生格式（stabs、COFF、XCOFF 或 DWARF）中生成调试信息。GDB 可使用此调试信息。

    在使用 stabs 格式的大多数系统上，`-g` 会启用只有 GDB 能使用的额外调试信息；这些额外信息使 GDB 中的调试工作更好，但可能使其他调试器崩溃或拒绝读取程序。如果要控制是否生成额外信息，请使用 `-gvms`（见下文）。

### 3.12 控制优化的选项


- `-fno-inline`  
	不将任何函数内联展开，但标记有 `always_inline` 属性的函数除外。这是未开启优化时的默认行为。

	可以通过为单个函数标记 `noinline` 属性来使其免于内联。
    
### 3.13 程序插桩选项

GCC 支持若干命令行选项，用于控制向通常生成的代码中添加运行时插桩。例如，插桩的一个用途是收集性能分析统计信息，用于查找程序热点、代码覆盖率分析或基于性能分析的优化。另一类程序插桩是添加运行时检查，以检测编程错误（如无效指针解引用或数组越界访问），以及蓄意攻击（如栈粉碎或 C++ vtable 劫持）。还有一个通用钩子，可用于实现其他形式的跟踪或函数级插桩，以用于调试或程序分析目的。

- `-fstack-protector`  
    发出额外代码检查缓冲区溢出，例如栈粉碎攻击。通过向具有易受攻击对象的函数添加保护变量来实现。这包括调用 `alloca` 的函数，以及缓冲区大于或等于 8 字节的函数。保护变量在进入函数时初始化，然后在函数退出时检查。如果保护检查失败，则打印错误消息并退出程序。仅考虑实际在栈上分配的变量，被优化掉的变量或在寄存器中分配的变量不计入。
    > 关闭栈保护 `-fno-stack-protector`  

### 3.16 链接选项

这些选项在编译器将目标文件链接为可执行输出文件时起作用。

- 
    ```
    -llibrary
    -l library
    ```
    链接时搜索名为 `library` 的库。（第二种将库作为单独参数的替代形式仅为了 POSIX 兼容性，不推荐。）

    - `-ldl`：链接 libdl 库，在使用 dlsym 时添加
    > 库版本不一致或导致异常

    GCC 将 `-l` 选项直接传递给链接器。

    链接器在标准目录列表中搜索库。搜索的目录包括若干标准系统目录以及通过 `-L` 指定的任何目录。

    链接器按指定顺序搜索和处理库与目标文件。主调在前，被调（库）在后

- 
    ```
    -nostdlib
    --no-standard-libraries
    ```
    链接时不使用标准系统启动文件或库。不传递启动文件，只将指定的库传递给链接器，并且指定系统库链接的选项（例如 `-static-libgcc` 或 `-shared-libgcc`）会被忽略。

    编译器可能生成对 `memcmp`、`memset`、`memcpy` 和 `memmove` 的调用。这些条目通常由 libc 中的条目解析。指定此选项时，应通过其他机制提供这些入口点。

    `-nostdlib` 和 `-nodefaultlibs` 绕过的标准库之一是 `libgcc.a`，这是 GCC 用于克服特定机器缺陷或某些语言特殊需求的内部子程序库。关于 `libgcc.a` 的更多讨论，请参见《GNU Compiler Collection (GCC) Internals》中的 [Interfacing to GCC Output](https://gcc.gnu.org/onlinedocs/gccint/Interface.html#Interface)。

    大多数情况下，即使想避免其他标准库，也需要 `libgcc.a`。换句话说，指定 `-nostdlib` 或 `-nodefaultlibs` 时，通常还应指定 `-lgcc`。这可确保没有对 GCC 内部库子程序的未解析引用。（此类内部子程序的一个示例是 `__main`，用于确保调用 C++ 构造函数；请参见《GNU Compiler Collection (GCC) Internals》中的 [collect2](https://gcc.gnu.org/onlinedocs/gccint/Collect2.html#Collect2)。）

- 
    ```
    -pie
    --pie
    ```
    在支持的目标上生成动态链接的位置无关可执行文件。为获得可预测结果，指定此链接器选项时，还必须指定编译时使用的同一组选项（`-fpie`、`-fPIE` 或模型子选项）。
    > 无默认值。而 ld 默认 `-no-pie`

- `-no-pie`  
    不生成动态链接的位置无关可执行文件。
    
- 
    ```
    -static
    --static
    ```
    在支持动态链接的系统上，这会覆盖 `-pie` 并阻止与共享库链接。在其他系统上，此选项无效。
    > 注意，阻止链接共享库 `.so`

- 
    ```
    -shared
    --shared
    ```
    生成共享对象，随后可与其他对象链接以形成可执行文件。并非所有系统都支持此选项。为获得可预测结果，指定此链接器选项时，还必须指定编译时使用的同一组选项（`-fpic`、`-fPIC` 或模型子选项）。

- 
    ```
    -Tbss=addr
    -Tdata=addr
    -Ttext=addr
    -N
    -n
    -t
    -Z
    -z keyword
    ```
    这些选项未经 GCC 解释直接传递给链接器。这些选项的含义请参阅链接器文档。

    > `-z execstack` 栈执行

- 
    ```
    -Wl,option
    --for-linker=option
    --for-linker option
    ```
    将 `option` 作为选项传递给链接器。如果 `option` 包含逗号，则在逗号处拆分为多个选项。可使用此语法向选项传递参数。例如，`-Wl,-Map,output.map` 将 `-Map output.map` 传递给链接器。使用 GNU 链接器时，也可以使用 `-Wl,-Map=output.map` 获得相同效果。


### 3.18 代码生成约定选项

这些与机器无关的选项控制代码生成中使用的接口约定。

它们大多有肯定和否定两种形式；`-ffoo` 的否定形式是 `-fno-foo`。下表中只列出一种形式——非默认形式。可以通过删除 `no-` 或添加 `no-` 来推断另一种形式。

- -fPIC

    如果目标机器支持，发出适合动态链接并避免全局偏移表大小任何限制的位置无关代码。此选项在 AArch64、m68k、PowerPC 和 SPARC 上有区别。

    位置无关代码需要特殊支持，因此仅在特定机器上有效。

    设置此标志时，宏 `__pic__` 和 `__PIC__` 定义为 2。
    > 位置无关代码

- `-funwind-tables`  
    类似 `-fexceptions`，但它只生成任何需要的静态数据，不以任何其他方式影响生成的代码。通常不需要启用此选项；相反，需要此处理的语言处理器会代表你启用它。

- `-fasynchronous-unwind-tables`  
    如果目标机器支持，生成 DWARF 格式的展开表。该表在每个指令边界上都是精确的，因此可用于从异步事件（如调试器或垃圾回收器）进行栈展开。

- 
    ```
    -fno-ident
    -Qy
    -Qn
    ```
    `-fno-ident` 抑制 `.ident` 汇编器指令的发出，并导致忽略 `#ident` 预处理指令。`-Qy` 和 `-Qn` 是 `-fident` 和 `-fno-ident` 的过时同义词。

### 3.19 GCC 开发者选项

本节介绍主要供 GCC 开发者使用的命令行选项，包括支持编译器测试以及调查编译器缺陷和编译期性能问题的选项。这些选项包括在编译各阶段生成调试转储；打印内存使用和执行时间等统计信息；以及打印 GCC 配置信息（例如库搜索位置）。

- 
    ```
    -print-file-name=library
    --print-file-name=library
    --print-file-name library
    ```

    打印链接时将使用的库文件 `library` 的完整绝对名称——并且不做其他任何事情。使用此选项时，GCC 不编译也不链接任何内容；它只打印文件名。
    > 查看 lib 路径

### 6.4.1 常见属性

以下 GNU 特有属性在大多数目标上同时支持 C 和 C++。使用标准语法时，必须在名称前加上 `gnu::`，例如 `gnu::section`。

有关 C++ 特有的其他 GNU 属性，请参见“C++ 特定的变量、函数和类型属性”。


#### constructor, destructor, constructor(), destructor()

```
constructor
destructor
constructor (priority)
destructor (priority)
```

这些属性适用于函数。

`constructor` 属性使函数在进入 `main ()` 之前自动调用。类似地，`destructor` 属性使函数在 `main ()` 完成或调用 `exit ()` 后自动调用。具有这些属性的函数可用于初始化程序执行期间隐式使用的数据。
> 可用于设置共享库路径后预先执行

在大多数目标上，这些属性还接受一个整数参数来指定优先级，以控制 constructor 和 destructor 函数的运行顺序。`priority` 参数是常量整数表达式，范围从 101 到 65535（含）；优先级 0-100 保留给编译器及其运行时库使用。优先级数字较小的 constructor 在优先级数字较大的 constructor 之前运行；destructor 的关系相反。因此，如果有一个分配资源的 constructor 和一个释放同一资源的 destructor，两个函数通常具有相同优先级。注意，不带参数时，`priority` 参数等价于 65535。

C++ 静态存储期对象的 constructor 相对于用 `constructor` 属性装饰的函数的调用顺序通常未指定。可以在命名空间作用域 C++ 对象的声明上使用 `init_priority` 属性（参见“C++ 特定的变量、函数和类型属性”）来强制特定顺序；`init_priority` 属性的 `priority` 与 `constructor` 属性的 `priority` 效果相同。

在不支持该特性的目标上使用 `constructor` 和 `destructor` 属性的参数形式会被拒绝并报错。只有少数目标（通常是不使用 ELF 目标格式或 GNU 链接器的目标）拒绝此用法。

提供多个此类属性时，最后一个设置优先级。

### 29.2 选项指南

有关 GCC 命令行选项如何在 `.opt` 文件中定义的信息，参见“Option specification files”。

- “Option Names”
- “Developer Options”
- “Documentation Requirements”

### 29.2.1 选项名称

请遵循现有的选项命名惯例。目标特定选项应以 `-m` 开头，通用代码生成和优化选项以 `-f` 开头，控制诊断消息的选项以 `-W` 开头，控制调试输出的选项以 `-g` 开头。在这四类中，每个选项都有对应的否定形式，分别以 `-mno-`、`-fno-`、`-Wno-` 或 `-gno-` 开头，允许用户在命令行中较早覆盖选项的肯定形式或默认启用的选项。

对于接受参数的选项，否定形式通常没有意义；在这种情况下，在 `.opt` 文件定义中指定 `RejectNegative` 属性。如果要添加*仅*有否定形式的选项（例如禁用接受参数的肯定形式多选选项），在 `.opt` 文件中以其 `no-` 形式列出，并添加 `RejectNegative`。

添加前端特定选项时，请不要在选项名称中包含语言名称（例如作为前缀）。可以安全地假设用户知道他们使用的是哪个编译器。类似考虑适用于后端选项。


