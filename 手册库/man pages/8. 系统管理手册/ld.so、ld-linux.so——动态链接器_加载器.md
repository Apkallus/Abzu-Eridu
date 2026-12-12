https://www.man7.org/linux/man-pages/man8/ld.so.8.html

# `ld.so`、`ld-linux.so`——动态链接器/加载器

## 概要

动态链接器可以通过两种方式运行：间接运行某个动态链接程序或共享对象（此时无法向动态链接器传递命令行选项；在 ELF 情况下，执行的是存储在程序 `.interp` 节中的动态链接器），或者直接运行：

```sh
/lib/ld-linux.so.*  [OPTIONS] [PROGRAM [ARGUMENTS]]
```

## 描述

程序 `ld.so` 和 `ld-linux.so*` 会查找并加载程序所需的共享对象（共享库），为程序运行做好准备，然后运行它。

Linux 二进制文件要求动态链接（运行时链接），除非编译期间向 `ld(1)` 提供了 `-static` 选项。

程序 `ld.so` 处理 a.out 二进制文件，这是一种很久以前使用的二进制格式。程序 `ld-linux.so*`（libc5 为 `/lib/ld-linux.so.1`，glibc2 为 `/lib/ld-linux.so.2`）处理更现代的 ELF 格式的二进制文件。两个程序行为相同，并使用相同的支持文件和支持程序（`ldd(1)`、`ldconfig(8)` 和 `/etc/ld.so.conf`）。

在解析共享对象依赖时，动态链接器首先检查每个依赖字符串是否包含斜杠（如果在链接时指定了包含斜杠的共享对象路径名，就可能出现这种情况）。如果找到斜杠，则将该依赖字符串解释为（相对或绝对）路径名，并使用该路径名加载共享对象。
> 当解析时，若链接步骤中的依赖项路径包含 `/`，即直接定位。而不在搜索目录中查找

如果共享对象依赖不包含斜杠，则按以下顺序搜索：

1. 如果存在二进制文件的 `DT_RPATH` 动态节属性且 `DT_RUNPATH` 属性不存在，则使用其中指定的目录。  
2. 使用环境变量 `LD_LIBRARY_PATH`，除非可执行文件在安全执行模式下运行（见下文），此时忽略此变量。  
3. 如果存在二进制文件的 `DT_RUNPATH` 动态节属性，则使用其中指定的目录。此类目录仅用于查找 `DT_NEEDED`（直接依赖）条目所需的对象，不适用于这些对象的子对象；子对象必须自身具有 `DT_RUNPATH` 条目。这与 `DT_RPATH` 不同，后者应用于依赖树中所有子对象的搜索。  
4. 从缓存文件 `/etc/ld.so.cache` 中查找，该文件包含先前在增强库路径中找到的候选共享对象的编译列表。然而，如果二进制文件与 `-z nodefaultlib` 链接器选项链接，则跳过默认路径中的共享对象。安装在硬件能力目录（见下文）中的共享对象优先于其他共享对象。  
5. 在默认路径 `/lib` 中查找，然后在 `/usr/lib` 中查找。（在某些 64 位架构上，64 位共享对象的默认路径是 `/lib64`，然后是 `/usr/lib64`。）如果二进制文件与 `-z nodefaultlib` 链接器选项链接，则跳过此步骤。

### 动态字符串 token

动态链接器会在多个位置展开动态字符串 token：

- 在环境变量 `LD_LIBRARY_PATH`、`LD_PRELOAD` 和 `LD_AUDIT` 中，
- 在 ELF 二进制文件的动态节标签 `DT_NEEDED`、`DT_RPATH`、`DT_RUNPATH`、`DT_AUDIT` 和 `DT_DEPAUDIT` 的值中，
- 在 `ld.so` 命令行选项 `--audit`、`--library-path` 和 `--preload` 的参数中（见下文），以及
- 在 `dlopen(3)` 和 `dlmopen(3)` 函数的文件名字参数中。

替换的 token 如下：

- `$ORIGIN`（或等价的 `${ORIGIN}`）  
    展开为包含程序或共享对象的目录。因此，位于 `somedir/app` 的应用程序可以用以下命令编译：
    
    ```sh
    gcc -Wl,-rpath,"$ORIGIN/../lib"
    ```
    
    以便无论 `somedir` 位于目录层次结构中的何处，都能在 `somedir/lib` 中找到关联的共享对象。这有助于创建“开箱即用”的应用程序：无需安装到特殊目录，而是可以解包到任意目录并仍能找到自己的共享对象。

- `$LIB`（或等价的 `${LIB}`）  
    展开为 `lib` 或 `lib64`，取决于架构（例如，在 x86-64 上展开为 `lib64`，在 x86-32 上展开为 `lib`）。

- `$PLATFORM`（或等价的 `${PLATFORM}`）  
    展开为与主机系统处理器类型对应的字符串（例如 `"x86_64"`）。在某些架构上，Linux 内核不向动态链接器提供平台字符串。此字符串的值取自辅助向量中的 `AT_PLATFORM` 值（见 `getauxval(3)`）。

注意，从 shell 设置动态字符串 token 时必须正确引用，以防止它们作为 shell 或环境变量展开。

## 选项

- `--argv0` `string`（自 glibc 2.33 起）  
    在运行程序之前，将 `argv[0]` 设置为值 `string`。

- `--audit` `list`  
    使用 `list` 中指定的对象作为审计器。`list` 中的对象由冒号分隔。

- `--glibc-hwcaps-mask` `list`  
    仅当内置子目录位于 `list` 中时才搜索它们。

- `--glibc-hwcaps-prepend` `list`  
    搜索 `list` 中的 glibc-hwcaps 子目录。

- `--inhibit-cache`  
    不使用 `/etc/ld.so.cache`。

- `--library-path` `path`  
    使用 `path` 代替 `LD_LIBRARY_PATH` 环境变量设置（见下文）。名称 `ORIGIN`、`LIB` 和 `PLATFORM` 按 `LD_LIBRARY_PATH` 环境变量的方式解释。

- `--inhibit-rpath` `list`  
    忽略 `list` 中对象名的 RPATH 和 RUNPATH 信息。在安全执行模式下运行时忽略此选项（见下文）。`list` 中的对象由冒号或空格分隔。

- `--list`  
    列出所有依赖及其解析方式。

- `--list-diagnostics`（自 glibc 2.33 起）  
    以机器可读格式打印系统诊断信息，例如某些内部加载器变量、辅助向量（见 `getauxval(3)`）和环境变量。在某些架构上，该命令可能打印额外信息（例如 x86 上 GNU 间接函数选择使用的 CPU 特性）。

- `--list-tunables`（自 glibc 2.33 起）  
    打印所有可调项的名称和值，以及允许的最小值和最大值。

- `--preload` `list`（自 glibc 2.30 起）  
    预加载 `list` 中指定的对象。`list` 中的对象由冒号或空格分隔。对象按下文 `LD_PRELOAD` 环境变量描述的方式预加载。
    
    与 `LD_PRELOAD` 不同，`--preload` 选项提供了一种为单个可执行文件执行预加载的方法，而不会影响任何执行新程序的子进程中执行的预加载。

- `--verify`  
    验证程序是动态链接的，并且此动态链接器可以处理它。

## 环境

各种环境变量会影响动态链接器的操作。

### 安全执行模式

出于安全原因，如果动态链接器确定某个二进制文件应在安全执行模式下运行，则某些环境变量的效果会被取消或修改，并且这些环境变量会从环境中剥离，使程序甚至看不到其定义。其中一些环境变量会影响动态链接器本身的操作，并在下文描述。以这种方式处理的其他环境变量包括：`GCONV_PATH`、`GETCONF_DIR`、`HOSTALIASES`、`LOCALDOMAIN`、`LD_AUDIT`、`LD_DEBUG`、`LD_DEBUG_OUTPUT`、`LD_DYNAMIC_WEAK`、`LD_HWCAP_MASK`、`LD_LIBRARY_PATH`、`LD_ORIGIN_PATH`、`LD_PRELOAD`、`LD_PROFILE`、`LD_SHOW_AUXV`、`LOCALDOMAIN`、`LOCPATH`、`MALLOC_TRACE`、`NIS_PATH`、`NLSPATH`、`RESOLV_HOST_CONF`、`RES_OPTIONS`、`TMPDIR` 和 `TZDIR`。

如果辅助向量（见 `getauxval(3)`）中的 `AT_SECURE` 条目具有非零值，则二进制文件在安全执行模式下执行。该条目可能因各种原因具有非零值，包括：

- 进程的真实用户 ID 和有效用户 ID 不同，或真实组 ID 和有效组 ID 不同。通常由执行 set-user-ID 或 set-group-ID 程序导致。
- 具有非 root 用户 ID 的进程执行了向该进程授予能力的二进制文件。
- Linux 安全模块可能设置了非零值。

### 环境变量

较重要的环境变量如下：

- `LD_ASSUME_KERNEL`（glibc 2.2.3 到 glibc 2.36）  
    每个共享对象都可以告知动态链接器其要求的最低内核 ABI 版本。（此要求编码在 ELF note 节中，可通过 `readelf -n` 查看为标记 `NT_GNU_ABI_TAG` 的节。）运行时，动态链接器确定正在运行的内核的 ABI 版本，并拒绝加载指定最低 ABI 版本超过该 ABI 版本的共享对象。
    
    `LD_ASSUME_KERNEL` 可用于使动态链接器假定自己运行在具有不同内核 ABI 版本的系统上。例如，以下命令行使动态链接器在加载 `myprog` 所需共享对象时假定自己运行在 Linux 2.2.5 上：
    
    ```console
    $ LD_ASSUME_KERNEL=2.2.5 ./myprog
    ```
    
    在提供多个版本共享对象（位于搜索路径的不同目录中）且这些版本具有不同最低内核 ABI 版本要求的系统上，`LD_ASSUME_KERNEL` 可用于选择所使用的对象版本（取决于目录搜索顺序）。
    
    历史上，`LD_ASSUME_KERNEL` 特性最常见的用途是在同时提供 LinuxThreads 和 NPTL（后者通常是此类系统的默认实现）的系统上手动选择较旧的 LinuxThreads POSIX 线程实现；见 `pthreads(7)`。

- `LD_BIND_NOW`（自 glibc 2.1.1 起）  
    如果设置为非空字符串，则使动态链接器在程序启动时解析所有符号，而不是将函数调用解析推迟到首次引用它们时。这在使用调试器时很有用。

- `LD_LIBRARY_PATH`  
    执行时搜索 ELF 库的目录列表。列表中的项由冒号或分号分隔，不支持转义任一分隔符。零长度目录名表示当前工作目录。
    
    此变量在安全执行模式下被忽略。
    
    在 `LD_LIBRARY_PATH` 指定的路径名中，动态链接器会展开 token `$ORIGIN`、`$LIB` 和 `$PLATFORM`（或名称使用花括号的版本），如上面的“动态字符串 token”所述。因此，例如以下设置会使库在包含要执行程序的目录下的 `lib` 或 `lib64` 子目录中搜索：
    
    ```console
    $ LD_LIBRARY_PATH='$ORIGIN/$LIB' prog
    ```
    
    （注意使用了单引号，以防止 `$ORIGIN` 和 `$LIB` 作为 shell 变量展开！）

- `LD_PRELOAD`  
    一个额外的、用户指定的 ELF 共享对象列表，这些对象会在所有其他对象之前加载。此特性可用于选择性覆盖其他共享对象中的函数。
    
    列表项可以由空格或冒号分隔，不支持转义任一分隔符。对象按“描述”中给出的规则搜索。对象按列表中从左到右的顺序搜索并添加到链接映射中。
    
    在安全执行模式下，包含斜杠的预加载路径名会被忽略。此外，共享对象仅从标准搜索目录中预加载，并且仅当它们启用了 set-user-ID 模式位时才会预加载（这并不常见）。
    
    在 `LD_PRELOAD` 列表指定的名称中，动态链接器理解 token `$ORIGIN`、`$LIB` 和 `$PLATFORM`（或名称使用花括号的版本），如上面的“动态字符串 token”所述。（另见 `LD_LIBRARY_PATH` 描述下关于引用的讨论。）
    
    指定要预加载的库有多种方法，它们按以下顺序处理：
    
    1. `LD_PRELOAD` 环境变量。  
    2. 直接调用动态链接器时的 `--preload` 命令行选项。  
    3. `/etc/ld.so.preload` 文件（见下文）。

- `LD_TRACE_LOADED_OBJECTS`  
    如果设置（为任意值），则使程序列出其动态依赖，如同由 `ldd(1)` 运行一样，而不是正常运行。

然后还有大量或多或少晦涩的变量，许多已过时或仅供内部使用。

- `LD_AUDIT`（自 glibc 2.4 起）  
    一个用户指定的 ELF 共享对象列表，这些对象会在所有其他对象之前加载到单独的链接器命名空间中（即不侵入进程中会发生的正常符号绑定的命名空间）。这些对象可用于审计动态链接器的操作。列表中的项由冒号分隔，不支持转义分隔符。
    
    `LD_AUDIT` 在安全执行模式下被忽略。
    
    动态链接器会在所谓的审计检查点通知审计共享对象——例如加载新共享对象、解析符号或从另一个共享对象调用符号——方式是调用审计共享对象内的适当函数。详情见 `rtld-audit(7)`。审计接口在很大程度上与 Solaris 提供的接口兼容，如 Solaris 的《链接器与库指南》中“运行时链接器审计接口”一章所述。
    
    在 `LD_AUDIT` 列表指定的名称中，动态链接器理解 token `$ORIGIN`、`$LIB` 和 `$PLATFORM`（或名称使用花括号的版本），如上面的“动态字符串 token”所述。（另见 `LD_LIBRARY_PATH` 描述下关于引用的讨论。）
    
    自 glibc 2.13 起，在安全执行模式下，审计列表中包含斜杠的名称会被忽略，并且仅加载标准搜索目录中启用了 set-user-ID 模式位的共享对象。

- `LD_BIND_NOT`（自 glibc 2.1.95 起）  
    如果此环境变量设置为非空字符串，则在解析函数符号后不更新 GOT（全局偏移表）和 PLT（过程链接表）。通过将此变量与 `LD_DEBUG`（使用 `bindings` 和 `symbols` 类别）结合使用，可以观察所有运行时函数绑定。

- `LD_DEBUG`（自 glibc 2.1 起）  
    输出关于动态链接器操作的详细调试信息。此变量的内容为以下一个或多个类别，以冒号、逗号或（如果值被引号括起）空格分隔：
    
    - `help`  
        在此变量的值中指定 `help` 不会运行指定程序，而会显示帮助消息，说明可在此环境变量中指定哪些类别。
    
    - `all`  
        打印所有调试信息（`statistics` 和 `unused` 除外；见下文）。
    
    - `bindings`  
        显示每个符号绑定到哪个定义的信息。
    
    - `files`  
        显示输入文件的进度。
    
    - `libs`  
        显示库搜索路径。
    
    - `reloc`  
        显示重定位处理。
    
    - `scopes`  
        显示作用域信息。
    
    - `statistics`  
        显示重定位统计信息。
    
    - `symbols`  
        显示每次符号查找的搜索路径。
    
    - `unused`  
        确定未使用的 DSO。
    
    - `versions`  
        显示版本依赖。
    
    自 glibc 2.3.4 起，`LD_DEBUG` 在安全执行模式下被忽略，除非文件 `/etc/suid-debug` 存在（文件内容无关）。

- `LD_DEBUG_OUTPUT`（自 glibc 2.1 起）  
    默认情况下，`LD_DEBUG` 输出写入标准错误。如果定义了 `LD_DEBUG_OUTPUT`，则输出写入其值指定的路径名，并在路径名后附加后缀 `.`（点）加进程 ID。
    
    `LD_DEBUG_OUTPUT` 在安全执行模式下被忽略。

- `LD_DYNAMIC_WEAK`（自 glibc 2.1.91 起）  
    默认情况下，在搜索共享库以解析符号引用时，动态链接器会解析到它找到的第一个定义。
    
    旧版 glibc（glibc 2.2 之前）提供了不同的行为：如果链接器找到的符号是弱符号，它会记住该符号并继续在其余共享库中搜索。如果随后找到同一符号的强定义，则会改用该定义。（如果未找到更多符号，则动态链接器会使用最初找到的弱符号。）
    
    旧的 glibc 行为是非标准的。（标准做法是，弱符号与强符号之间的区别应仅在静态链接时生效。）在 glibc 2.2 中，动态链接器被修改为提供当前行为（这也是当时大多数其他实现提供的行为）。
    
    定义 `LD_DYNAMIC_WEAK` 环境变量（为任意值）会提供旧的（非标准）glibc 行为，即一个共享库中的弱符号可能被随后在另一个共享库中发现的强符号覆盖。（注意，即使设置了此变量，共享库中的强符号也不会覆盖主程序中同一符号的弱定义。）
    
    自 glibc 2.3.4 起，`LD_DYNAMIC_WEAK` 在安全执行模式下被忽略。

- `LD_HWCAP_MASK`（glibc 2.1 到 glibc 2.38）  
    硬件能力掩码。自 glibc 2.26 起，如果 glibc 不支持可调项，则该选项可能被忽略。

- `LD_ORIGIN_PATH`（自 glibc 2.1 起）  
    找到二进制文件的路径。
    
    自 glibc 2.4 起，`LD_ORIGIN_PATH` 在安全执行模式下被忽略。

- `LD_POINTER_GUARD`（glibc 2.4 到 glibc 2.22）  
    设置为 0 可禁用指针保护。任何其他值都启用指针保护，这也是默认值。指针保护是一种安全机制，其中一些指向存储在可写程序内存中的代码的指针（由 `setjmp(3)` 保存的返回地址或各种 glibc 内部使用的函数指针）会被半随机地混淆，使攻击者更难以在缓冲区溢出或栈破坏攻击中劫持这些指针。自 glibc 2.23 起，`LD_POINTER_GUARD` 不能再用于禁用指针保护，现在始终启用。

- `LD_PROFILE`（自 glibc 2.1 起）  
    要分析的（单个）共享对象的名称，指定为路径名或 soname。分析输出追加到文件名为 `$LD_PROFILE_OUTPUT/$LD_PROFILE.profile` 的文件中。
    
    自 glibc 2.2.5 起，`LD_PROFILE` 在安全执行模式下使用不同的默认路径。

- `LD_PROFILE_OUTPUT`（自 glibc 2.1 起）  
    应写入 `LD_PROFILE` 输出的目录。如果未定义此变量，或定义为空字符串，则默认值为 `/var/tmp`。
    
    `LD_PROFILE_OUTPUT` 在安全执行模式下被忽略；而是始终使用 `/var/profile`。

- `LD_SHOW_AUXV`（自 glibc 2.1 起）  
    如果定义了此环境变量（为任意值），则显示从内核传递上来的辅助数组（另见 `getauxval(3)`）。
    
    自 glibc 2.3.4 起，`LD_SHOW_AUXV` 在安全执行模式下被忽略。

- `LD_TRACE_PRELINKING`（glibc 2.4 到 glibc 2.35）  
    如果定义了此环境变量，则跟踪名称被赋予此环境变量的对象的预链接。（使用 `ldd(1)` 获取可能被跟踪的对象列表。）如果未识别对象名，则跟踪所有预链接活动。

- `LD_USE_LOAD_BIAS`（glibc 2.3.3 到 glibc 2.35）  
    默认情况下（即如果未定义此变量），可执行文件和预链接共享对象会遵循其依赖共享对象的基地址，而（非预链接）位置无关可执行文件（PIE）和其他共享对象不会遵循它们。如果 `LD_USE_LOAD_BIAS` 定义为值 1，则可执行文件和 PIE 都会遵循基地址。如果 `LD_USE_LOAD_BIAS` 定义为值 0，则可执行文件和 PIE 都不会遵循基地址。
    
    自 glibc 2.3.3 起，此变量在安全执行模式下被忽略。

- `LD_VERBOSE`（自 glibc 2.1 起）  
    如果设置为非空字符串，且已设置 `LD_TRACE_LOADED_OBJECTS` 环境变量，则输出关于程序的符号版本信息。

- `LD_WARN`（自 glibc 2.1.3 起）  
    如果设置为非空字符串，则对未解析符号发出警告。

- `LD_PREFER_MAP_32BIT_EXEC`（仅 x86-64；自 glibc 2.23 起）  
    根据 Intel Silvermont 软件优化指南，对于 64 位应用，当分支目标距离分支超过 4 GB 时，分支预测性能可能受到负面影响。如果设置了此环境变量（为任意值），动态链接器将首先尝试使用 `mmap(2)` 的 `MAP_32BIT` 标志映射可执行页，如果该尝试失败，则回退到不带该标志的映射。注意：`MAP_32BIT` 将映射到地址空间的低 2 GB（不是 4 GB）。
    
    因为 `MAP_32BIT` 减少了地址空间布局随机化（ASLR）可用的地址范围，`LD_PREFER_MAP_32BIT_EXEC` 在安全执行模式下始终禁用。

## 文件

- `/lib/ld.so`  
    a.out 动态链接器/加载器

- `/lib/ld-linux.so.{1,2}`  
    ELF 动态链接器/加载器

- `/etc/ld.so.cache`  
    包含编译后的目录列表（用于搜索共享对象）、候选共享对象的有序列表以及要应用的任何可调项的文件。见 `ldconfig(8)`。

- `/etc/ld.so.preload`  
    包含以空白分隔的 ELF 共享对象列表的文件，这些对象会在程序之前加载。见上文关于 `LD_PRELOAD` 的讨论。如果同时使用 `LD_PRELOAD` 和 `/etc/ld.so.preload`，则先预加载 `LD_PRELOAD` 指定的库。`/etc/ld.so.preload` 具有系统范围的效果，会使指定库为系统上执行的所有程序预加载。（这通常不可取，通常仅作为紧急补救措施使用，例如作为库配置错误问题的临时解决方法。）

- `lib*.so*`  
    共享对象

## 注释

### 旧式硬件能力（glibc 2.5 到 glibc 2.37）

一些共享对象使用并非每个 CPU 都存在的硬件特定指令编译。此类对象应安装在名称定义所需硬件能力的目录中，例如 `/usr/lib/sse2/`。动态链接器会将这些目录与机器硬件进行核对，并选择给定共享对象最合适的版本。硬件能力目录可以级联以组合 CPU 特性。支持的硬件能力名称列表取决于 CPU。当前可识别以下名称：

- `Alpha`：`ev4`、`ev5`、`ev56`、`ev6`、`ev67`
- `MIPS`：`loongson2e`、`loongson2f`、`octeon`、`octeon2`
- `PowerPC`：`4xxmac`、`altivec`、`arch_2_05`、`arch_2_06`、`booke`、`cellbe`、`dfp`、`efpdouble`、`efpsingle`、`fpu`、`ic_snoop`、`mmu`、`notb`、`pa6t`、`power4`、`power5`、`power5+`、`power6x`、`ppc32`、`ppc601`、`ppc64`、`smt`、`spe`、`ucache`、`vsx`
- `SPARC`：`flush`、`muldiv`、`stbar`、`swap`、`ultra3`、`v9`、`v9v`、`v9v2`
- `s390`：`dfp`、`eimm`、`esan3`、`etf3enh`、`g5`、`highgprs`、`hpage`、`ldisp`、`msa`、`stfle`、`z900`、`z990`、`z9-109`、`z10`、`zarch`
- `x86（仅 32 位）`：`acpi`、`apic`、`clflush`、`cmov`、`cx8`、`dts`、`fxsr`、`ht`、`i386`、`i486`、`i586`、`i686`、`mca`、`mmx`、`mtrr`、`pat`、`pbe`、`pge`、`pn`、`pse36`、`sep`、`ss`、`sse`、`sse2`、`tm`

旧式硬件能力支持有一个缺点：每添加一个新特性，搜索路径都会指数级增长，因为它必须添加到其他现有特性的每一种组合中。

例如，在 x86 32 位上，如果硬件支持 `i686` 和 `sse2`，则结果搜索路径将为 `i686/sse2:i686:sse2:.`。新能力 `newcap` 会将搜索路径设置为 `newcap/i686/sse2:newcap/i686:newcap/sse2:newcap:i686/sse2:i686:sse2:`。

### glibc 硬件能力（自 glibc 2.33 起）

glibc 2.33 添加了新的硬件能力方案：在每个 CPU 架构下可以定义某些层级，将某些特性或特殊指令的支持分组。每个架构层级都有一组固定路径，会根据机器硬件添加到动态链接器搜索列表中。由于每个新架构层级不与先前现有层级组合，新方案没有动态链接器搜索列表不受控制增长的缺点。

例如，在 x86 64 位上，如果硬件支持 `x86_64-v3`（例如 Intel Haswell 或 AMD Excavator），则结果搜索路径将为 `glibc-hwcaps/x86-64-v3:glibc-hwcaps/x86-64-v2:.`。当前支持以下路径，按优先级顺序。

- `PowerPC（仅 64 位小端）`：`power10`、`power9`
- `s390（仅 64 位）`：`z16`、`z15`、`z14`、`z13`
- `x86（仅 64 位）`：`x86-64-v4`、`x86-64-v3`、`x86-64-v2`

glibc 2.37 移除了对旧式硬件能力的支持。

## 另见

`ld(1)`、`ldd(1)`、`pldd(1)`、`sprof(1)`、`dlopen(3)`、`getauxval(3)`、`elf(5)`、`ld.so.conf(8)`、`capabilities(7)`、`rtld-audit(7)`、`ldconfig(8)`、`sln(8)`

## 版权声明

本页是 `man-pages`（Linux 内核和 C 库用户空间接口文档）项目的一部分。项目信息见 ⟨https://www.kernel.org/doc/man-pages/⟩。如果对本手册页有错误报告，请见 ⟨https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING⟩。本页取自 2026-09-09 从 ⟨https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/⟩ 获取的 tarball man-pages-6.19.tar.gz。如果你发现此 HTML 版本页面有任何渲染问题，或认为有更好或更最新的页面来源，或对本 COLOPHON 中的信息（该信息**不是**原始手册页的一部分）有更正或改进，请发送邮件至 man-pages@man7.org。

*Linux man-pages 6.19 2026-08-03 `ld.so(8)`*