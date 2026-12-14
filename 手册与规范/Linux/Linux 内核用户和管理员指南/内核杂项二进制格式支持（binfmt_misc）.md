https://docs.kernel.org/admin-guide/binfmt-misc.html

# 内核杂项二进制格式支持（binfmt_misc）

此内核功能允许你只需在 shell 中输入程序名，就能调用几乎（关于限制见下文）所有程序。例如，这包括编译后的 Java(TM)、Python 或 Emacs 程序。

要实现这一点，你必须告诉 binfmt_misc 哪个解释器必须与哪个二进制文件一起调用。binfmt_misc 通过将文件开头的一些字节与你提供的魔数字节序列（屏蔽掉指定位）进行匹配来识别二进制类型。binfmt_misc 还可以识别文件名扩展名，即 `.com` 或 `.exe`。

首先你必须挂载 binfmt_misc：

```sh
mount binfmt_misc -t binfmt_misc /proc/sys/fs/binfmt_misc
```

要实际注册新的二进制类型，你必须设置一个形如 `:name:type:offset:magic:mask:interpreter:flags` 的字符串（其中你可以根据需要选择 `:`），并将其回显到 `/proc/sys/fs/binfmt_misc/register`。

字符串的第一个字符是字段分隔符，可以是除反斜杠 `\` 以外的任何 ASCII 标点字符。

各字段含义如下：

- `name`  
    是标识符字符串。将在 `/proc/sys/fs/binfmt_misc` 下创建以此名称命名的新 `/proc` 文件；出于显而易见的原因，不能包含斜杠 `/`。

- `type`  
    是识别类型。`M` 表示魔数，`E` 表示扩展名，`B` 表示 bpf 支撑的处理器（见下文）。

- `offset`  
    是魔数/掩码在文件中的偏移，以字节计。省略时默认为 0（即写入 `:name:type::magic...`）。使用文件名扩展名匹配时忽略。

- `magic`  
    是 binfmt_misc 要匹配的字节序列。魔数字符串可以包含十六进制编码字符，如 `\x0a` 或 `\xA4`。注意必须转义任何 NUL 字节；解析会在第一个 NUL 处停止。在 shell 环境中，你可能需要写 `\\x0a` 以防止 shell 吃掉 `\`。如果选择文件名扩展名匹配，则这是要识别的扩展名（不带 `.`，不允许 `\x0a` 特殊序列）。扩展名匹配区分大小写，且不允许斜杠 `/`！

- `mask`  
    是（可选，默认为全 `0xff`）掩码。你可以通过提供与 magic 类似且等长的字符串来屏蔽掉匹配中的某些位。掩码会与文件的字节序列进行 AND 运算。注意必须转义任何 NUL 字节；解析会在第一个 NUL 处停止。使用文件名扩展名匹配时忽略。

- `interpreter`  
    是应以二进制文件作为第一个参数调用的程序（指定完整路径）。对于 `B` 条目，此字段改为携带 bpf 处理器的名称（见下文）。

- `flags`  
    是可选字段，控制解释器调用的若干方面。它是由大写字母组成的字符串，每个字母控制某个方面。支持以下标志：

    - `P` - preserve-argv[0]  
        binfmt_misc 的遗留行为是用二进制文件的完整路径覆盖原始 `argv[0]`。包含此标志时，binfmt_misc 会为此目的向参数向量添加一个参数，从而保留原始 `argv[0]`。例如，如果你的 interp 设为 `/bin/foo`，你运行 `blah`（位于 `/usr/local/bin`），则内核将执行 `/bin/foo`，其 `argv[]` 设为 `["/bin/foo", "/usr/local/bin/blah", "blah"]`。解释器必须意识到这一点，以便能以 `argv[]` 设为 `["blah"]` 的方式执行 `/usr/local/bin/blah`。

    - `O` - open-binary  
        binfmt_misc 的遗留行为是将二进制文件的完整路径作为参数传递给解释器。包含此标志时，binfmt_misc 将打开文件进行读取，并将其描述符以键 `AT_EXECFD` 传入辅助向量，从而允许解释器执行不可读的二进制文件。此功能应谨慎使用——必须信任解释器不会输出不可读二进制文件的内容。

    - `C` - credentials  
        目前，binfmt_misc 的行为是根据解释器计算新进程的凭据和安全令牌。包含此标志时，这些属性根据二进制文件计算。它还隐含 `O` 标志。此功能应谨慎使用，因为当通过 binfmt_misc 运行由 root 拥有的 setuid 二进制文件时，解释器将以 root 权限运行。

    - `F` - fix binary  
        binfmt_misc 的通常行为是在调用杂项格式文件时惰性生成二进制文件。然而，这在面对挂载命名空间和 changeroots 时效果不佳，因此 `F` 模式在安装仿真时立即打开二进制文件，并使用已打开的映像来生成仿真器，这意味着一旦安装，无论环境如何变化，它始终可用。

    - `T` - transparent  
        透明地运行解释器。二进制文件通过 `AT_EXECFD` 交给解释器（`T` 隐含 `O`），参数向量完全保持调用者构建的样子，内核将 `/proc/pid/exe` 标记为二进制文件而不是解释器。解释器必须从 `AT_EXECFD` 加载二进制文件并遵循 `AT_FLAGS_TRANSPARENT_INTERP` 契约。将 `T` 与 `P` 组合会被拒绝：透明性保留整个参数向量，包括 `argv[0]`。

    - `L` - loader substitution  
        根本不在二进制文件上运行解释器：将二进制文件本身作为完全原生 exec 加载，并用解释器替换二进制文件 `PT_INTERP` 中指定的加载器。参见下文“加载器替换”一节。`L` 拒绝 `T`、`P`、`O` 和 `C`；`F` 可以组合。

    - `D` - registered disabled  
        条目创建时为禁用状态，而不是立即可匹配，必须通过向其文件写入 `1` 来启用，之后才能分发任何内容。这将注册拆分为创建条目和激活条目，中间留出配置空间——这正是绑定解释器的 `B` 条目所需要的；参见下文 bpf 一节。该标志在注册时消耗，不会被读回：条目文件之后报告的是它是否已启用。

存在一些限制：

- 整个注册字符串不得超过 1920 个字符
- 魔数必须位于文件前 128 字节内，即 `offset+size(magic)` 必须小于 128
- 解释器字符串不得超过 127 个字符
- 与 `C` 或 `L` 一起使用但没有 `F` 的解释器必须由绝对路径命名。它在执行二进制文件时打开，因此相对路径将相对于运行二进制文件者的工作目录解析
- 由 `F` 预打开或绑定到 `B` 条目的解释器数量受 `/proc/sys/user/max_binfmt_misc_interpreters` sysctl 限制。超过限制的注册会以 `-ENOSPC` 拒绝。这限制了非特权命名空间固定文件。嵌套命名空间只能提高自己的限制，且每个祖先也会被计入

要使用 binfmt_misc，你必须先挂载它。可以使用 `mount -t binfmt_misc none /proc/sys/fs/binfmt_misc` 命令挂载，或向 `/etc/fstab` 添加一行 `none  /proc/sys/fs/binfmt_misc binfmt_misc defaults 0 0`，使其在启动时自动挂载。

你可能希望在启动期间的某个 `/etc/rc` 脚本中添加这些二进制格式。阅读 init 程序的手册以了解如何正确操作。

考虑添加条目的顺序！后添加的条目先匹配！

几个示例（假设你位于 `/proc/sys/fs/binfmt_misc`）：

- 启用对 em86 的支持（类似 binfmt_em86，仅适用于 Alpha AXP）：

    ```sh
    echo ':i386:M::\x7fELF\x01\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x02\x00\x03:\xff\xff\xff\xff\xff\xfe\xfe\xff\xff\xff\xff\xff\xff\xff\xff\xff\xfb\xff\xff:/bin/em86:' > register
    echo ':i486:M::\x7fELF\x01\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x00\x02\x00\x06:\xff\xff\xff\xff\xff\xfe\xfe\xff\xff\xff\xff\xff\xff\xff\xff\xff\xfb\xff\xff:/bin/em86:' > register
    ```

- 启用对打包 DOS 应用程序的支持（预配置的 dosemu 硬盘映像）：

    ```sh
    echo ':DEXE:M::\x0eDEX::/usr/bin/dosexec:' > register
    ```

- 使用 wine 启用对 Windows 可执行文件的支持：

    ```sh
    echo ':DOSWin:M::MZ::/usr/local/bin/wine:' > register
    ```

关于 Java 支持，参见“Java(tm) Binary Kernel Support for Linux v1.03”。

你可以通过向 `/proc/sys/fs/binfmt_misc/status` 或 `/proc/.../the_name` 回显 0（禁用）或 1（启用）来启用/禁用 binfmt_misc 或某个二进制类型。Cat 该文件会告诉你 `binfmt_misc/the_entry` 的当前状态。

你可以通过向 `/proc/.../the_name` 或 `/proc/sys/fs/binfmt_misc/status` 回显 -1 来移除一个条目或所有条目。单个条目也可以通过简单取消链接（`rm`）`/proc/.../the_name` 来移除。

## bpf 支撑的处理器

使用 `CONFIG_BINFMT_MISC_BPF`，匹配和解释器选择都可以委托给 bpf 程序。处理器是 `binfmt_misc_ops` struct_ops 的实例，具有 `match` 和 `load` 程序以及一个 `name`。一旦 struct_ops 映射注册，就可以通过一个 `B` 条目激活该处理器，该条目在 `interpreter` 字段中按名称引用它，且不携带 offset、magic 或 mask：

```sh
echo ':qemu:B::::my_handler:' > register
```

两个程序都会收到二进制文件的 `linux_binprm`，且都可以休眠。`match` 程序决定该处理器是否适用：它在条目遍历期间被咨询，就像魔数和扩展名匹配一样，遵循相同的注册顺序和相同的首个匹配胜出语义。与静态匹配不同，它不限于 `bprm->buf` 中预取的文件前几个字节：它可以读取文件，例如解析数据位于任意偏移处的 ELF 程序头。不过它只做决定：下文的选择 kfunc 在其中会被拒绝。匹配处理器的 `load` 程序随后选择解释器：它同样可以读取文件，并从二进制文件的位置推导解释器。它通过调用 `bpf_binprm_set_interp()` kfunc 并传入绝对路径来选择解释器，并返回 `0`。匹配是提交性的：失败的 `load` 会以其错误使 exec 失败，而不是落到后续条目；`-ENOEXEC` 让其余二进制格式有机会尝试。以此方式选择的路径会以执行 exec 的任务的凭据打开，与没有 `F` 的静态注册解释器完全相同。

条目也可以改为绑定其处理器可使用的解释器，这样在 exec 时根本不解析任何路径。使用 `D` 注册的条目尚不可匹配，这正是它能够一次一个 `+name path` 写入地被赋予解释器的原因：

```sh
echo ':qemu:B::::my_handler:D' > register
echo '+aarch64 /usr/bin/qemu-aarch64' > qemu
echo '+arm /usr/bin/qemu-arm' > qemu
echo 1 > qemu
```

每个路径在其写入期间打开，处于写入进程的上下文中，并使用打开条目文件时的凭据，与 `F` 预打开静态条目解释器的方式完全相同；路径必须是绝对的。路径是第一个空格之后的所有内容，因此没有它无法表达的内容，也没有解释器必须塞进注册字符串。一个条目最多绑定 100 个解释器，每个都像任何其他绑定一样计入 `max_binfmt_misc_interpreters`。超过任一限制的写入会以 `-ENOSPC` 拒绝。

随后 `load` 程序通过 `bpf_binprm_select_interp()` kfunc 按名称每次 exec 选择一个，每次 exec 运行已打开文件的克隆。路径决定绑定哪个文件，仅此而已：它不会在任何命名空间中再次解析，因此它之后持有什么——或在运行二进制文件者的命名空间中持有什么——不再决定任何东西。

启用条目会结束这一切。其解释器在 exec 时读取，仅持有对条目的引用，因此曾经可匹配的条目永远不能再更改其集合：第一个 `1` 将其封存，此后 `+` 会以 `-EBUSY` 拒绝，而未使用 `D` 注册的条目从一开始就是封存的。重复绑定名称会以 `-EEXIST` 拒绝。

选择按名称进行，这样配置和程序无需就顺序达成一致，处理器也不绑定于发行版放置其解释器的位置。名称是单个可打印 ASCII 单词，最多 32 个字符；条目未绑定的名称会给程序 `-ENOENT`，程序可以据此行动或返回。解释器以其注册时使用的路径运行，条目报告它绑定了什么：

```console
$ cat /proc/sys/fs/binfmt_misc/qemu
enabled
bpf my_handler
bpf-interpreter aarch64 /usr/bin/qemu-aarch64
bpf-interpreter arm /usr/bin/qemu-arm
flags:
```

报告的路径是解释器绑定时使用的路径，它在当时命名了文件；它不会被重新解析，因此它是绑定内容的记录，而不是对现在该路径持有内容的承诺。

`load` 程序还可以通过 `bpf_binprm_set_interp_arg()` kfunc 向解释器传递单个参数。它被插入在解释器和二进制文件之间，就像 `#!` 解释器行的可选参数一样，例如用于处理器在脚本的 `#!` 路径中解析 `$ORIGIN` 并需要保留其后参数的情况。

静态条目在注册时固定的调用标志——`P`、`C`、`O`、`T` 和 `L`——对于 bpf 处理器是每次 exec 的选择，由 `load` 程序通过 `bpf_binprm_set_flags()` kfunc 做出，因此单个处理器可以为其处理的每个二进制文件做出不同决定：

- `BPF_BINPRM_PRESERVE_ARGV0` 保留调用者的 `argv[0]`（`P` 标志）。
- `BPF_BINPRM_CREDENTIALS` 根据二进制文件计算凭据（`C` 标志），像任何其他 setuid exec 一样受限于映射二进制文件所有者的用户命名空间。
- `BPF_BINPRM_EXECFD` 代表解释器打开二进制文件，并通过 `AT_EXECFD` 辅助向量条目传递它（`O` 标志），因此解释器可以运行它无法按路径打开的文件。
- `BPF_BINPRM_TRANSPARENT` 透明地运行解释器（`T` 标志）：二进制文件通过 `AT_EXECFD` 交接，与 `BPF_BINPRM_EXECFD` 一样，但参数向量也保持调用者传递的样子。从 `AT_EXECFD` 加载二进制文件的解释器随后在 `argv[0]` 和 `/proc/pid/cmdline` 中表现为二进制文件的直接执行。`BPF_BINPRM_PRESERVE_ARGV0` 和暂存的解释器参数与它组合会被拒绝，正如 `P` 与 `T` 一起被拒绝一样。它还允许处理器运行作为不可访问的 `O_CLOEXEC` 文件描述符传递给 `execveat()` 的二进制文件，这是路径拼接分发无法做到的：解释器没有路径可以打开它。
- `BPF_BINPRM_LOADER` 用解释器替换二进制文件的 `PT_INTERP`，并将二进制文件作为完全原生 exec 运行（`L` 标志）。它排除其他标志和暂存的解释器参数。

由于这些是程序选择，`B` 条目在注册字符串中不携带调用标志；`F` 也没有可为其拼写的标志，因为它绑定的解释器已经预打开了 `F` 会打开的内容。注册指令 `D` 是例外：它决定条目如何起始，而不是解释器如何被调用。

处理器仅在其 struct_ops 映射注册所在的用户命名空间中查找。处理器不会被继承，因此条目只能引用与其 binfmt_misc 实例位于同一用户命名空间中注册的处理器。条目保持处理器存活；删除 struct_ops 映射只会阻止新的激活。

## 透明解释器

使用 `T` 标志或 `BPF_BINPRM_TRANSPARENT` 时，分发对结果进程不可见。参数向量完全保持调用者构建的样子。二进制文件通过 `AT_EXECFD` 传递。内核还会正确标记 `/proc/pid/exe`。进程运行期间，二进制文件的文件拒绝写入，而解释器的文件不拒绝，就像二进制文件是直接执行的一样。透明条目不会改变凭据的推导方式。与任何其他条目一样，二进制文件的 set*id 位只有在 `C`（或 `BPF_BINPRM_CREDENTIALS`）时才会被尊重。

解释器必须为此契约构建。内核在 `AT_EXECFD` 旁边的 `AT_FLAGS` 辅助向量条目中用 `AT_FLAGS_TRANSPARENT_INTERP` 宣布它。参数向量完全属于程序，没有拼接任何内容，因此解释器不消费参数，只需从描述符加载程序。该位也是加载器完成身份的许可。映射程序后，它可以通过一次 `PR_SET_MM_MAP` 重定向 `/proc/pid/auxv` 的 `AT_PHDR`/`AT_ENTRY`/`AT_BASE` 条目以及代码/数据统计标记，从而完成附加调试器所观察到的内容。与直接执行仍然明显不同的是地址空间布局。解释器占据主映像位置，程序位于 mmap 区域。

## 加载器替换

`L` 标志扭转了执行模型。内核不是以二进制文件为载荷运行注册的解释器，而是将匹配的二进制文件本身加载为主映像，并用注册的解释器替换二进制文件 `PT_INTERP` 中指定的加载器。

由于 exec 是原生的，没有分发的身份需要重建，也没有替代者必须实现的契约。标准动态加载器无需更改即可工作。参数向量未被触碰，凭据和 `AT_SECURE` 从二进制文件推导，没有 `AT_EXECFD`，辅助向量中也没有标记，二进制文件位于主映像槽中并具有原生 brk 放置，因此 `/proc/pid/maps`、核心转储和 perf mmap 记录具有原生形态，并且当 `PTRACE_EVENT_EXEC` 停止被跟踪者时身份已经完成。因此在调试器下启动可以工作，而不仅仅是附加。`L` 条目适用于原生体系结构的 ELF 二进制文件。外来体系结构仿真和非 ELF 载荷仍属于经典模式和透明模式的领域。

当最终声明该文件的格式是带 `PT_INTERP` 的 ELF 时，覆盖适用。匹配的二进制文件没有 `PT_INTERP`，或是无解释器的 `ET_DYN`，则放弃覆盖并原生运行。由另一格式声明的文件——比如 `#!` 脚本——由该格式处理，就像条目未匹配一样。因此 `L` 不是强制机制：它决定请求加载器的二进制文件如何运行，它不保证匹配该条目的所有内容都在替代者下运行。完全无法消费覆盖的格式则会在不可返回点之前以 `ENOEXEC` 拒绝 exec。

体系结构错误的 ELF 会使整个 exec 以 `ENOEXEC` 失败，就像没有条目匹配一样。不是正确体系结构 ELF 的替代者会以 `ELIBBAD` 失败。对二进制文件的常规 `PT_INTERP` 健全性检查仍然适用。但该段的内容在其他方面无关紧要。

`L` 在注册时拒绝经典分发标志 `T`、`P`、`O` 和 `C`。`F` 可以组合且有价值：有了它，替代者在注册时打开，因此后续挂载命名空间或路径更改无法重定向它。没有它，替代者在执行二进制文件时打开，路径在运行二进制文件者的挂载命名空间和根中解析，这就是它必须是绝对路径的原因。与 `C` 一样，只注册受信任的解释器。被替换的加载器以从二进制文件推导的凭据运行。

## 提示

如果你想向解释器传递特殊参数，可以为其编写包装脚本。示例参见“Documentation/admin-guide/java.rst”。

你的解释器不应在 `PATH` 中查找文件名；内核将完整文件名（或文件描述符）传递给它使用。使用 `$PATH` 可能导致意外行为，并可能成为安全隐患。

Richard Günther <rguenth@tat.physik.uni-tuebingen.de>