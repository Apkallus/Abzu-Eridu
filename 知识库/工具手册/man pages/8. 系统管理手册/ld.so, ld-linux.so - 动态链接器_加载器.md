https://www.man7.org/linux/man-pages/man8/ld.so.8.html

# ld.so, ld-linux.so - 动态链接器/加载器

## 概要

动态链接器可以通过运行某个动态链接的程序或共享对象来间接运行（在这种情况下，无法向动态链接器传递命令行选项；在 ELF 情况下，会执行存储于程序 `.interp` 节中的动态链接器），也可以通过直接运行以下命令来运行：

```sh
/lib/ld-linux.so.*  [OPTIONS] [PROGRAM [ARGUMENTS]]
```

## 描述

程序 `ld.so` 和 `ld-linux.so*` 查找并加载程序所需的共享对象（共享库），准备程序运行，然后运行它。

Linux 二进制文件需要动态链接（运行时链接），除非在编译期间向 “ld(1)” 提供了 `-static` 选项。

程序 `ld.so` 处理 `a.out` 二进制文件，这是一种很久以前使用的二进制格式。程序 `ld-linux.so*`（libc5 使用 `/lib/ld-linux.so.1`，glibc2 使用 `/lib/ld-linux.so.2`）处理更现代的 ELF 格式的二进制文件。两个程序行为相同，并使用相同的支持文件和程序（“ldd(1)”、“ldconfig(8)” 和 `/etc/ld.so.conf`）。

解析共享对象依赖关系时，动态链接器首先检查每个依赖字符串是否包含斜杠（如果链接时指定了包含斜杠的共享对象路径名，则可能出现这种情况）。如果找到斜杠，则将依赖字符串解释为（相对或绝对）路径名，并使用该路径名加载共享对象。

如果共享对象依赖不包含斜杠，则按以下顺序搜索：

1. 如果存在二进制文件的 `DT_RPATH` 动态节属性且 `DT_RUNPATH` 属性不存在，则使用其中指定的目录。  
    
2. 使用环境变量 `LD_LIBRARY_PATH`，除非可执行文件正在安全执行模式下运行（见下文），在这种情况下该变量会被忽略。  
    
3. 如果存在二进制文件的 `DT_RUNPATH` 动态节属性，则使用其中指定的目录。此类目录仅用于查找 `DT_NEEDED`（直接依赖）条目所需的对象，不适用于这些对象的子对象；子对象必须自身具有 `DT_RUNPATH` 条目。这与 `DT_RPATH` 不同，后者适用于依赖树中所有子对象的搜索。  
    
4. 从缓存文件 `/etc/ld.so.cache` 中查找，该文件包含先前在扩充库路径中找到的候选共享对象的编译列表。但是，如果二进制文件使用 `-z nodefaultlib` 链接器选项链接，则跳过默认路径中的共享对象。安装在硬件能力目录（见下文）中的共享对象优先于其他共享对象。  
    
5. 在默认路径 `/lib` 中查找，然后 `/usr/lib`。 （在某些 64 位架构上，64 位共享对象的默认路径是 `/lib64`，然后 `/usr/lib64`。）如果二进制文件使用 `-z nodefaultlib` 链接器选项链接，则跳过此步骤。

### 动态字符串令牌

动态链接器会在几个地方展开动态字符串令牌：

- 在环境变量 `LD_LIBRARY_PATH`、`LD_PRELOAD` 和 `LD_AUDIT` 中，
- 在 ELF 二进制文件的动态节标签 `DT_NEEDED`、`DT_RPATH`、`DT_RUNPATH`、`DT_AUDIT` 和 `DT_DEPAUDIT` 的值中，
- 在 `ld.so` 命令行选项 `--audit`、`--library-path` 和 `--preload` 的参数中（见下文），以及
- 在 “dlopen(3)” 和 “dlmopen(3)” 函数的文件名参数中。

替换的令牌如下：

- `$ORIGIN`（或等价 `${ORIGIN}`）  
    这会展开为包含程序或共享对象的目录。因此，位于 `somedir/app` 的应用程序可以这样编译：
    
    ```sh
    gcc -Wl,-rpath,'$ORIGIN/../lib'
    ```
    
    以便它在 `somedir/lib` 中找到关联的共享对象，无论 `somedir` 位于目录层次结构中的何处。这有助于创建“交钥匙”应用程序，这些应用程序不需要安装到特殊目录中，而是可以解包到任意目录中，并且仍然能找到自己的共享对象。

- `$LIB`（或等价 `${LIB}`）  
    这会根据架构展开为 `lib` 或 `lib64`（例如，在 x86-64 上展开为 `lib64`，在 x86-32 上展开为 `lib`）。

- `$PLATFORM`（或等价 `${PLATFORM}`）  
    这会展开为与主机系统处理器类型对应的字符串（例如 `x86_64`）。在某些架构上，Linux 内核不会向动态链接器提供平台字符串。该字符串的值取自辅助向量中的 `AT_PLATFORM` 值（参见 “getauxval(3)”）。

请注意，从 shell 设置动态字符串令牌时必须正确引用，以防止它们被当作 shell 或环境变量展开。

## 选项

- `--argv0` `string`（自 glibc 2.33 起）  
    在运行程序前将 `argv[0]` 设置为值 `string`。

- `--audit` `list`  
    使用 `list` 中命名的对象作为审计器。`list` 中的对象用冒号分隔。

- `--glibc-hwcaps-mask` `list`  
    仅当内置子目录在 `list` 中时才搜索它们。

- `--glibc-hwcaps-prepend` `list`  
    搜索 `list` 中的 glibc-hwcaps 子目录。

- `--inhibit-cache`  
    不使用 `/etc/ld.so.cache`。

- `--library-path` `path`  
    使用 `path` 代替 `LD_LIBRARY_PATH` 环境变量设置（见下文）。名称 `ORIGIN`、`LIB` 和 `PLATFORM` 的解释方式与 `LD_LIBRARY_PATH` 环境变量相同。

- `--inhibit-rpath` `list`  
    忽略 `list` 中对象名内的 RPATH 和 RUNPATH 信息。在安全执行模式下运行时忽略此选项（见下文）。`list` 中的对象用冒号或空格分隔。

- `--list`  
    列出所有依赖及其解析方式。

- `--list-diagnostics`（自 glibc 2.33 起）  
    以机器可读格式打印系统诊断信息，例如某些内部加载器变量、辅助向量（参见 “getauxval(3)”）以及环境变量。在某些架构上，该命令可能打印额外信息（例如 x86 上 GNU 间接函数选择中使用的 CPU 特性）。

- `--list-tunables`（自 glibc 2.33 起）  
    打印所有可调项的名称和值，以及允许的最小值和最大值。

- `--preload` `list`（自 glibc 2.30 起）  
    预加载 `list` 中指定的对象。`list` 中的对象用冒号或空格分隔。对象按照下文 `LD_PRELOAD` 环境变量描述中的说明进行预加载。
    
    与 `LD_PRELOAD` 相比，`--preload` 选项提供了一种为单个可执行文件执行预加载的方法，而不会影响执行新程序的任何子进程中执行的预加载。

- `--verify`  
    验证程序是动态链接的，并且此动态链接器可以处理它。

## 环境

各种环境变量会影响动态链接器的操作。

### 安全执行模式

出于安全原因，如果动态链接器确定某个二进制文件应在安全执行模式下运行，则某些环境变量的效果会被取消或修改，此外这些环境变量会从环境中剥离，使程序甚至看不到这些定义。其中一些环境变量会影响动态链接器本身的操作，并在下文描述。以这种方式处理的其他环境变量包括：`GCONV_PATH`、`GETCONF_DIR`、`HOSTALIASES`、`LOCALDOMAIN`、`LD_AUDIT`、`LD_DEBUG`、`LD_DEBUG_OUTPUT`、`LD_DYNAMIC_WEAK`、`LD_HWCAP_MASK`、`LD_LIBRARY_PATH`、`LD_ORIGIN_PATH`、`LD_PRELOAD`、`LD_PROFILE`、`LD_SHOW_AUXV`、`LOCALDOMAIN`、`LOCPATH`、`MALLOC_TRACE`、`NIS_PATH`、`NLSPATH`、`RESOLV_HOST_CONF`、`RES_OPTIONS`、`TMPDIR` 和 `TZDIR`。

如果辅助向量中的 `AT_SECURE` 条目（参见 “getauxval(3)”）具有非零值，则二进制文件在安全执行模式下执行。该条目可能由于各种原因而具有非零值，包括：

- 进程的实际用户 ID 和有效用户 ID 不同，或者实际组 ID 和有效组 ID 不同。这通常是由于执行 set-user-ID 或 set-group-ID 程序所致。
- 具有非 root 用户 ID 的进程执行了向该进程授予能力的二进制文件。
- Linux 安全模块可能设置了非零值。

### 环境变量

较重要的环境变量如下：

- `LD_ASSUME_KERNEL`（glibc 2.2.3 至 glibc 2.36）  
    每个共享对象都可以将其所需的最低内核 ABI 版本告知动态链接器。（此要求编码在 ELF 注记节中，可通过 `readelf -n` 查看，标签为 `NT_GNU_ABI_TAG`。）运行时，动态链接器确定正在运行的内核的 ABI 版本，并拒绝加载指定最低 ABI 版本超过该 ABI 版本的共享对象。
    
    `LD_ASSUME_KERNEL` 可用于使动态链接器假定它运行在具有不同内核 ABI 版本的系统中。例如，以下命令行使动态链接器在加载 `myprog` 所需的共享对象时假定它运行在 Linux 2.2.5 上：
    
    ```console
    $ LD_ASSUME_KERNEL=2.2.5 ./myprog
    ```
    
    在提供多个版本共享对象（位于搜索路径的不同目录中）且这些对象具有不同最低内核 ABI 版本要求的系统上，可以使用 `LD_ASSUME_KERNEL` 选择所使用的对象版本（取决于目录搜索顺序）。
    
    历史上，`LD_ASSUME_KERNEL` 特性最常见的用途是在同时提供 LinuxThreads 和 NPTL 的系统上手动选择较旧的 LinuxThreads POSIX 线程实现（后者通常是此类系统上的默认实现）；参见 “pthreads(7)”。

- `LD_BIND_NOW`（自 glibc 2.1.1 起）  
    如果设置为非空字符串，则使动态链接器在程序启动时解析所有符号，而不是将函数调用解析推迟到首次引用它们时。这在使用调试器时很有用。

- `LD_LIBRARY_PATH`  
    执行时搜索 ELF 库的目录列表。列表中的项用冒号或分号分隔，不支持对任一分隔符进行转义。零长度目录名表示当前工作目录。
    
    此变量在安全执行模式下会被忽略。
    
    在 `LD_LIBRARY_PATH` 指定的路径名中，动态链接器会展开令牌 `$ORIGIN`、`$LIB` 和 `$PLATFORM`（或名称周围带花括号的版本），如上述“动态字符串令牌”所述。因此，例如，以下设置会使库在包含要执行程序的目录下的 `lib` 或 `lib64` 子目录中搜索：
    
    ```console
    $ LD_LIBRARY_PATH='$ORIGIN/$LIB' prog
    ```
    
    （注意使用了单引号，以防止 `$ORIGIN` 和 `$LIB` 作为 shell 变量展开！）

- `LD_PRELOAD`  
    一个额外的、用户指定的 ELF 共享对象列表，这些对象会在所有其他对象之前加载。此特性可用于有选择地覆盖其他共享对象中的函数。
    
    列表项可以用空格或冒号分隔，不支持对任一分隔符进行转义。对象按照“描述”中给出的规则搜索。对象按照列表中从左到右的顺序搜索并添加到链接映射中。
    
    在安全执行模式下，包含斜杠的预加载路径名会被忽略。此外，共享对象仅从标准搜索目录中预加载，并且仅当它们启用了 set-user-ID 模式位时（这不常见）。
    
    在 `LD_PRELOAD` 列表中指定的名称内，动态链接器理解令牌 `$ORIGIN`、`$LIB` 和 `$PLATFORM`（或名称周围带花括号的版本），如上述“动态字符串令牌”所述。（另请参见 `LD_LIBRARY_PATH` 描述下关于引用的讨论。）
    
    指定要预加载的库有多种方法，按以下顺序处理：
    
    1. `LD_PRELOAD` 环境变量。
    2. 直接调用动态链接器时的 `--preload` 命令行选项。
    3. `/etc/ld.so.preload` 文件（如下所述）。

- `LD_TRACE_LOADED_OBJECTS`  
    如果设置（为任意值），则使程序列出其动态依赖关系，就像由 “ldd(1)” 运行一样，而不是正常运行。

此外还有许多或多或少晦涩的变量，其中许多已过时或仅供内部使用。

- `LD_AUDIT`（自 glibc 2.4 起）  
    一个用户指定的 ELF 共享对象列表，这些对象会在单独的链接器命名空间（即不会侵入进程中会发生的正常符号绑定的命名空间）中先于所有其他对象加载。这些对象可用于审计动态链接器的操作。列表中的项用冒号分隔，不支持对分隔符进行转义。
    
    `LD_AUDIT` 在安全执行模式下会被忽略。
    
    动态链接器会在所谓的审计检查点通知审计共享对象——例如，加载新的共享对象、解析符号或从另一个共享对象调用符号——并在审计共享对象内调用适当的函数。详情参见 “rtld-audit(7)”。审计接口与 Solaris 提供的接口大体兼容，如其 *Linker and Libraries Guide* 中 *Runtime Linker Auditing Interface* 一章所述。
    
    在 `LD_AUDIT` 列表中指定的名称内，动态链接器理解令牌 `$ORIGIN`、`$LIB` 和 `$PLATFORM`（或名称周围带花括号的版本），如上述“动态字符串令牌”所述。（另请参见 `LD_LIBRARY_PATH` 描述下关于引用的讨论。）
    
    自 glibc 2.13 起，在安全执行模式下，审计列表中包含斜杠的名称会被忽略，并且仅加载标准搜索目录中启用了 set-user-ID 模式位的共享对象。

- `LD_BIND_NOT`（自 glibc 2.1.95 起）  
    如果此环境变量设置为非空字符串，则在解析函数符号后不更新 GOT（全局偏移表）和 PLT（过程链接表）。通过将此变量与 `LD_DEBUG`（使用 `bindings` 和 `symbols` 类别）结合使用，可以观察所有运行时函数绑定。

- `LD_DEBUG`（自 glibc 2.1 起）  
    输出关于动态链接器操作的详细调试信息。该变量的内容是一个或多个以下类别，用冒号、逗号或（如果值被引号括起）空格分隔：
    
    - `help`  
        在此变量的值中指定 `help` 不会运行指定程序，而是显示一条帮助消息，说明可在此环境变量中指定哪些类别。
    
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
        显示版本依赖关系。
    
    自 glibc 2.3.4 起，`LD_DEBUG` 在安全执行模式下会被忽略，除非文件 `/etc/suid-debug` 存在（文件内容无关紧要）。

- `LD_DEBUG_OUTPUT`（自 glibc 2.1 起）  
    默认情况下，`LD_DEBUG` 输出写入标准错误。如果定义了 `LD_DEBUG_OUTPUT`，则输出写入其值指定的路径名，并在路径名后附加后缀 `.`（点）加进程 ID。
    
    `LD_DEBUG_OUTPUT` 在安全执行模式下会被忽略。

- `LD_DYNAMIC_WEAK`（自 glibc 2.1.91 起）  
    默认情况下，在搜索共享库以解析符号引用时，动态链接器会解析到它找到的第一个定义。
    
    旧版 glibc（glibc 2.2 之前）提供了不同的行为：如果链接器找到弱符号，它会记住该符号并继续搜索其余共享库。如果随后找到同一符号的强定义，则改用该定义。（如果未找到其他符号，则动态链接器会使用最初找到的弱符号。）
    
    旧版 glibc 行为是非标准的。（标准做法是弱符号和强符号之间的区别只应在静态链接时生效。）在 glibc 2.2 中，动态链接器被修改为提供当前行为（这是当时大多数其他实现所提供的行为）。
    
    定义 `LD_DYNAMIC_WEAK` 环境变量（任意值）可提供旧版（非标准）glibc 行为，即一个共享库中的弱符号可能被随后在另一个共享库中发现的强符号覆盖。（注意，即使设置了此变量，共享库中的强符号也不会覆盖主程序中同一符号的弱定义。）
    
    自 glibc 2.3.4 起，`LD_DYNAMIC_WEAK` 在安全执行模式下会被忽略。

- `LD_HWCAP_MASK`（glibc 2.1 至 glibc 2.38）  
    硬件能力掩码。自 glibc 2.26 起，如果 glibc 不支持可调项，该选项可能被忽略。

- `LD_ORIGIN_PATH`（自 glibc 2.1 起）  
    找到二进制文件的路径。
    
    自 glibc 2.4 起，`LD_ORIGIN_PATH` 在安全执行模式下会被忽略。

- `LD_POINTER_GUARD`（glibc 2.4 至 glibc 2.22）  
    设置为 0 以禁用指针保护。任何其他值都会启用指针保护，这也是默认值。指针保护是一种安全机制，其中存储在可写程序内存中的某些代码指针（由 “setjmp(3)” 保存的返回地址或各种 glibc 内部使用的函数指针）会被半随机地变形，使攻击者在发生缓冲区溢出或栈破坏攻击时更难劫持这些指针。自 glibc 2.23 起，`LD_POINTER_GUARD` 不能再用于禁用指针保护，指针保护现在始终启用。

- `LD_PROFILE`（自 glibc 2.1 起）  
    要分析的（单个）共享对象的名称，指定为路径名或 soname。分析输出追加到名为：`$LD_PROFILE_OUTPUT/$LD_PROFILE.profile` 的文件。
    
    自 glibc 2.2.5 起，`LD_PROFILE` 在安全执行模式下使用不同的默认路径。

- `LD_PROFILE_OUTPUT`（自 glibc 2.1 起）  
    应写入 `LD_PROFILE` 输出的目录。如果未定义此变量，或定义为空字符串，则默认值为 `/var/tmp`。
    
    `LD_PROFILE_OUTPUT` 在安全执行模式下会被忽略；而是始终使用 `/var/profile`。

- `LD_SHOW_AUXV`（自 glibc 2.1 起）  
    如果定义了此环境变量（任意值），则显示从内核传递上来的辅助数组（另请参见 “getauxval(3)”）。
    
    自 glibc 2.3.4 起，`LD_SHOW_AUXV` 在安全执行模式下会被忽略。

- `LD_TRACE_PRELINKING`（glibc 2.4 至 glibc 2.35）  
    如果定义了此环境变量，则跟踪名称被赋值给此环境变量的对象的预链接。（使用 “ldd(1)” 获取可能被跟踪的对象列表。）如果无法识别对象名，则跟踪所有预链接活动。

- `LD_USE_LOAD_BIAS`（glibc 2.3.3 至 glibc 2.35）  
    默认情况下（即如果未定义此变量），可执行文件和预链接的共享对象会遵循其依赖共享对象的基地址，而（非预链接的）位置无关可执行文件（PIE）和其他共享对象不会遵循它们。如果 `LD_USE_LOAD_BIAS` 定义为值 1，则可执行文件和 PIE 都会遵循基地址。如果 `LD_USE_LOAD_BIAS` 定义为值 0，则可执行文件和 PIE 都不会遵循基地址。
    
    自 glibc 2.3.3 起，此变量在安全执行模式下会被忽略。

- `LD_VERBOSE`（自 glibc 2.1 起）  
    如果设置为非空字符串，则在已设置 `LD_TRACE_LOADED_OBJECTS` 环境变量时输出关于程序的符号版本信息。

- `LD_WARN`（自 glibc 2.1.3 起）  
    如果设置为非空字符串，则对未解析符号发出警告。

- `LD_PREFER_MAP_32BIT_EXEC`（仅 x86-64；自 glibc 2.23 起）  
    根据 Intel Silvermont 软件优化指南，对于 64 位应用程序，当分支目标距离分支超过 4 GB 时，分支预测性能可能会受到负面影响。如果设置了此环境变量（任意值），动态链接器将首先尝试使用 “mmap(2)” 的 `MAP_32BIT` 标志映射可执行页，如果该尝试失败，则回退到不使用该标志的映射。注意：`MAP_32BIT` 会映射到地址空间的低 2 GB（不是 4 GB）。
    
    由于 `MAP_32BIT` 减少了地址空间布局随机化（ASLR）可用的地址范围，`LD_PREFER_MAP_32BIT_EXEC` 在安全执行模式下始终被禁用。

## 文件

- `/lib/ld.so`  
    a.out 动态链接器/加载器

- `/lib/ld-linux.so.{1,2}`  
    ELF 动态链接器/加载器

- `/etc/ld.so.cache`  
    包含用于搜索共享对象的目录编译列表、候选共享对象的有序列表以及要应用的任何可调项的文件。参见 “ldconfig(8)”。

- `/etc/ld.so.preload`  
    包含以空白分隔的 ELF 共享对象列表的文件，这些对象会在程序之前加载。参见上文关于 `LD_PRELOAD` 的讨论。如果同时使用 `LD_PRELOAD` 和 `/etc/ld.so.preload`，则先预加载 `LD_PRELOAD` 指定的库。`/etc/ld.so.preload` 具有系统范围效果，会使指定库为系统上执行的所有程序预加载。（这通常不可取，通常仅作为紧急补救措施使用，例如作为库配置错误问题的临时解决方法。）

- `lib*.so*`  
    共享对象

## 说明

### 旧版硬件能力（glibc 2.5 至 glibc 2.37）

某些共享对象使用并非每个 CPU 都存在的硬件特定指令编译。此类对象应安装在名称定义所需硬件能力的目录中，例如 `/usr/lib/sse2/`。动态链接器会将这些目录与机器的硬件进行核对，并为给定共享对象选择最合适的版本。硬件能力目录可以级联以组合 CPU 特性。支持的硬件能力名称列表取决于 CPU。当前识别以下名称：

- Alpha  
    `ev4`、`ev5`、`ev56`、`ev6`、`ev67`

- MIPS  
    `loongson2e`、`loongson2f`、`octeon`、`octeon2`

- PowerPC  
    `4xxmac`、`altivec`、`arch_2_05`、`arch_2_06`、`booke`、`cellbe`、`dfp`、`efpdouble`、`efpsingle`、`fpu`、`ic_snoop`、`mmu`、`notb`、`pa6t`、`power4`、`power5`、`power5+`、`power6x`、`ppc32`、`ppc601`、`ppc64`、`smt`、`spe`、`ucache`、`vsx`

- SPARC  
    `flush`、`muldiv`、`stbar`、`swap`、`ultra3`、`v9`、`v9v`、`v9v2`

- s390  
    `dfp`、`eimm`、`esan3`、`etf3enh`、`g5`、`highgprs`、`hpage`、`ldisp`、`msa`、`stfle`、`z900`、`z990`、`z9-109`、`z10`、`zarch`

- x86（仅 32 位）  
    `acpi`、`apic`、`clflush`、`cmov`、`cx8`、`dts`、`fxsr`、`ht`、`i386`、`i486`、`i586`、`i686`、`mca`、`mmx`、`mtrr`、`pat`、`pbe`、`pge`、`pn`、`pse36`、`sep`、`ss`、`sse`、`sse2`、`tm`

旧版硬件能力支持有一个缺点：每添加一个新特性，搜索路径就会指数级增长，因为它必须添加到其他所有现有特性的每种组合中。

例如，在 x86 32 位上，如果硬件支持 `i686` 和 `sse2`，则生成的搜索路径为 `i686/sse2:i686:sse2:.`。新能力 `newcap` 会将搜索路径设置为 `newcap/i686/sse2:newcap/i686:newcap/sse2:newcap:i686/sse2:i686:sse2:.`。

### glibc 硬件能力（自 glibc 2.33 起）

glibc 2.33 添加了新的硬件能力方案，其中在每个 CPU 架构下可以定义某些级别，对某些特性或特殊指令的支持进行分组。每个架构级别都有一组固定路径，会根据机器的硬件添加到动态链接器搜索列表中。由于每个新架构级别不会与先前存在的级别组合，新方案没有动态链接器搜索列表不受控制地增长的缺点。

例如，在 x86 64 位上，如果硬件支持 `x86_64-v3`（例如 Intel Haswell 或 AMD Excavator），则生成的搜索路径为 `glibc-hwcaps/x86-64-v3:glibc-hwcaps/x86-64-v2:.`。当前支持以下路径，按优先级顺序。

- PowerPC（仅 64 位小端）  
    `power10`、`power9`

- s390（仅 64 位）  
    `z16`、`z15`、`z14`、`z13`

- x86（仅 64 位）  
    `x86-64-v4`、`x86-64-v3`、`x86-64-v2`

glibc 2.37 移除了对旧版硬件能力的支持。

## 参见

“ld(1)”、“ldd(1)”、“pldd(1)”、“sprof(1)”、“dlopen(3)”、“getauxval(3)”、“elf(5)”、“ld.so.conf”(8)、“capabilities(7)”、“rtld-audit(7)”、“ldconfig(8)”、“sln(8)”

## 版权页

本页是 `man-pages`（Linux 内核和 C 库用户空间接口文档）项目的一部分。项目信息可在 ⟨[https://www.kernel.org/doc/man-pages/](https://www.kernel.org/doc/man-pages/)⟩ 找到。如果您对本手册页有错误报告，请参见 ⟨[https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING](https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING)⟩。本页取自 2026-09-09 从 ⟨[https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/](https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/)⟩ 获取的 tarball `man-pages-6.19.tar.gz`。如果您发现本页 HTML 版本的任何渲染问题，或认为有更好或更新的页面来源，或对此版权页中的信息（该信息**不是**原始手册页的一部分）有更正或改进，请发送邮件至 `man-pages@man7.org`。

```
Linux man-pages 6.19            2026-08-03                       ld.so(8)
```