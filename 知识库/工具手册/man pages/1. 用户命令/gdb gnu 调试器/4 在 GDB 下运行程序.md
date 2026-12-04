https://sourceware.org/gdb/current/onlinedocs/gdb.html/Running.html#Running

## 4 在 `GDB` 下运行程序

在 `GDB` 下运行程序时，必须先编译程序并生成调试信息。

你可以选择环境，带参数（如果有）启动 `GDB`。如果进行本机调试，可以重定向程序的输入和输出、调试已在运行的进程，或终止子进程。

- “编译”  
    为调试而编译

- “启动”  
    启动程序

- “参数”  
    程序的参数

- “环境”  
    程序的环境

- “工作目录”  
    程序的工作目录

- “输入/输出”  
    程序的输入和输出

- “附加”  
    调试已在运行的进程

- “终止进程”  
    终止子进程

- “inferior、连接和程序”  
    调试多个 inferior、连接和程序

- “线程”  
    调试多线程程序

- “fork”  
    调试 fork

- “检查点/重启”  
    设置一个*书签*以便稍后返回

### 4.1 为调试而编译

为了有效调试程序，必须在编译程序时生成调试信息。这些调试信息存储在目标文件中；它描述每个变量或函数的数据类型，以及源代码行号与可执行代码中地址之间的对应关系。

要请求调试信息，请在运行编译器时指定 `-g` 选项。

要交付给客户的程序通常使用 `-O` 编译器选项进行优化编译。然而，有些编译器无法同时处理 `-g` 和 `-O` 选项。使用这些编译器时，无法生成包含调试信息的优化可执行文件。

`GCC`（`GNU` `C/C++` 编译器）支持带或不带 `-O` 的 `-g`，因此可以调试优化后的代码。我们建议你*始终*在编译程序时使用 `-g`。你可能认为程序是正确的，但没必要冒险。更多信息参见“优化代码”。

旧版本的 `GNU` C 编译器允许使用变体选项 `-gg` 来生成调试信息。`GDB` 不再支持这种格式；如果你的 `GNU` C 编译器有该选项，请不要使用它。

`GDB` 了解预处理器宏，并能显示其展开结果（参见“宏”）。如果你只指定 `-g` 标志，大多数编译器不会在调试信息中包含预处理器宏的信息。`GCC`（`GNU` C 编译器）3.1 及更高版本在使用 `DWARF` 调试格式并指定 `-g3` 选项时提供宏信息。

关于影响调试信息的 `GCC` 选项的更多信息，参见 *Using the GNU Compiler Collection (GCC)* 中的 [Options for Debugging Your Program or GCC](http://gcc.gnu.org/onlinedocs/gcc/Debugging-Options.html#Debugging-Options)。

如果你使用编译器支持的最新版本 `DWARF` 调试格式，将获得最佳调试体验。`DWARF` 目前是 `GDB` 中表达能力最强、支持最好的调试格式。

### 4.2 启动程序

- 
    ```gdb
    run
    r
    ```
    使用 `run` 命令在 `GDB` 下启动程序。你必须先通过 `GDB` 的参数（参见“进入和退出 `GDB`”）指定程序名，或使用 `file` 或 `exec-file` 命令（参见“指定文件的命令”）。

如果你在支持进程的执行环境中运行程序，`run` 会创建一个 inferior 进程，并让该进程运行你的程序。在某些没有进程的环境中，`run` 会跳转到程序开头。其他目标（例如 `remote`）始终在运行。如果你收到如下错误消息：

```log
The "remote" target does not support "run".
Try "help target" or "continue".
```

那么请使用 `continue` 运行程序。你可能需要先 `load`（参见 `load`）。

程序的执行会受到它从上级接收的某些信息的影响。`GDB` 提供了指定这些信息的方法，你必须在启动程序*之前*完成。 （你可以在启动程序后更改这些信息，但此类更改只会在下次启动程序时影响程序。）这些信息可分为四类：

- *参数。*  
    将给程序的参数指定为 `run` 命令的参数。如果目标上有可用的 shell，则使用 shell 传递参数，因此你可以使用常规约定（例如通配符展开或变量替换）来描述参数。在 Unix 系统上，可以用 `SHELL` 环境变量控制使用哪个 shell。如果你未定义 `SHELL`，`GDB` 使用默认 shell（`/bin/sh`）。你可以用 `set startup-with-shell` 命令禁用任何 shell 的使用（详情见下文）。

- *环境。*  
    程序通常从 `GDB` 继承其环境，但你可以使用 `GDB` 命令 `set environment` 和 `unset environment` 更改影响程序的环境部分。参见“程序的环境”。

- *工作目录。*  
    你可以用命令 `set cwd` 设置程序的工作目录。如果你未用此命令设置任何工作目录，则本机调试时程序将继承 `GDB` 的工作目录，远程调试时继承远程服务器的工作目录。参见“程序的工作目录”。

- *标准输入和输出。*  
    程序通常使用与 `GDB` 相同的设备作为标准输入和标准输出。你可以在 `run` 命令行中重定向输入和输出，或使用 `tty` 命令为程序设置不同的设备。参见“程序的输入和输出”。

    *警告：* 虽然输入和输出重定向有效，但不能使用管道将被调试程序的输出传递给另一个程序；如果尝试这样做，`GDB` 很可能最终调试错误的程序。

当你发出 `run` 命令时，程序会立即开始执行。关于如何安排程序停止的讨论，参见“停止和继续”。程序停止后，你可以使用 `print` 或 `call` 命令调用程序中的函数。参见“检查数据”。

如果自上次 `GDB` 读取符号以来符号文件的修改时间已更改，`GDB` 会丢弃其符号表并重新读取。执行此操作时，`GDB` 会尝试保留当前断点。

- 
    ```gdb
    start
    ```
    ​主过程的名字因语言而异。在 C 或 `C++` 中，主过程名始终是 `main`，但 Ada 等其他语言不要求主过程有特定名称。调试器提供了一种便捷方式，根据所用语言启动程序执行并在主过程开头停止。

    `start` 命令等价于在主过程开头设置临时断点，然后调用 `run` 命令。

    有些程序包含一个*展开*阶段，在调用主过程之前执行一些启动代码。这取决于编写程序所用的语言。例如在 `C++` 中，静态和全局对象的构造函数在调用 `main` 之前执行。因此调试器可能在到达主过程之前停止。不过，临时断点会保留下来以停止执行。

    将给程序的参数指定为 `start` 命令的参数。这些参数会原样传给底层的 `run` 命令。注意，如果在后续调用 `start` 或 `run` 时未提供参数，将重用相同的参数。

    有时需要在展开阶段调试程序。在这些情况下，使用 `start` 命令会使程序停止得太晚，因为程序已经完成了展开阶段。在这种情况下，要么在运行程序之前在你的展开代码中插入断点，要么使用 `starti` 命令。

- 
    ```gdb
    starti
    ```
    ​`starti` 命令等价于在程序执行的第一条指令处设置临时断点，然后调用 `run` 命令。对于包含展开阶段的程序，`starti` 命令会在展开阶段开始时停止执行。

- 
    ```gdb
    set exec-wrapper wrapper
    show exec-wrapper
    unset exec-wrapper
    ```
    当设置了 `exec-wrapper` 时，指定的 wrapper 用于启动要调试的程序。`GDB` 以形式为 `exec wrapper program` 的 shell 命令启动你的程序。`program` 及其参数会加上引号，但 `wrapper` 不会，因此如果适合你的 shell，应添加引号。wrapper 运行直到执行你的程序，然后 `GDB` 接管控制。

    你可以使用任何最终会用其参数调用 `execve` 的程序作为 wrapper。几个标准 Unix 实用程序这样做，例如 `env` 和 `nohup`。任何以 `exec "$@"` 结尾的 Unix shell 脚本也可以工作。

    例如，你可以使用 `env` 向被调试程序传递环境变量，而不必在 shell 环境中设置该变量：

    ```gdb
    (gdb) set exec-wrapper env 'LD_PRELOAD=libtest.so'
    (gdb) run
    ```

    此命令在大多数目标上本地调试时可用，但不包括 `DJGPP`、Cygwin 和 MS Windows。

- 
    ```gdb
    set startup-with-shell
    set startup-with-shell on
    set startup-with-shell off
    show startup-with-shell
    ```
    在 Unix 系统上，默认情况下，如果目标上有可用的 shell，`GDB` 会使用它启动你的程序。`run` 命令的参数会传递给 shell，由 shell 进行变量替换、展开通配符字符并执行 I/O 重定向。在某些情况下，禁用这种 shell 使用可能有用，例如调试 shell 本身或诊断启动失败，例如：

    ```gdb
    (gdb) run
    Starting program: ./a.out
    During startup program terminated with signal SIGSEGV, Segmentation fault.
    ```

    这表示 shell 或使用 `exec-wrapper` 指定的 wrapper 崩溃了，而不是你的程序。最常见的原因是 shell 的非交互模式初始化文件中有奇怪的东西——例如 C-shell 的 `.cshrc`、Z shell 的 `$.zshenv`，或 BASH 的 `BASH_ENV` 环境变量指定的文件。

- 
    ```gdb
    set auto-connect-native-target
    set auto-connect-native-target on
    set auto-connect-native-target off
    show auto-connect-native-target
    ```
    默认情况下，如果当前 inferior 尚未连接到任何目标（例如用 `target remote`），`run` 命令会在本地机器上以本机进程方式在 `GDB` 下启动你的程序。如果你确定不想在本地机器上调试程序，可以用 `set auto-connect-native-target off` 命令告诉 `GDB` 不要自动连接到本机目标。

    如果为 `on`（默认值），且当前 inferior 尚未连接到目标，`run` 命令会自动连接到本机目标（如果可用）。

    如果为 `off`，且当前 inferior 尚未连接到目标，`run` 命令会失败并报错：

    ```gdb
    (gdb) run
    Don't know how to run.  Try "help target".
    ```

    如果当前 inferior 已连接到目标，`GDB` 在 `run` 命令中总是使用它。

    无论如何，都可以用 `target native` 命令显式连接到本机目标。例如，

    ```gdb
    (gdb) set auto-connect-native-target off
    (gdb) run
    Don't know how to run.  Try "help target".
    (gdb) target native
    (gdb) run
    Starting program: ./a.out
    [Inferior 1 (process 10421) exited normally]
    ```

    如果你显式连接到 `native` 目标，即使所有 inferior 退出，`GDB` 仍保持连接，准备下一条 `run` 命令。使用 `disconnect` 命令断开连接。

    其他同样遵循 `auto-connect-native-target` 设置的命令示例：`attach`、`info proc`、`info os`。

- 
    ```gdb
    set disable-randomization
    set disable-randomization on
    ```
    此选项（在 `GDB` 中默认启用）将关闭所启动程序的虚拟地址空间的本机随机化。此选项对于多次调试会话有用，可使执行更可重现，并使内存地址在调试会话之间可重用。

    此特性仅在某些目标上实现，包括 `GNU`/Linux。在 `GNU`/Linux 上，可以使用以下命令获得相同行为：

    ```gdb
    (gdb) set exec-wrapper setarch `uname -m` -R
    ```

- 
    ```gdb
    set disable-randomization off
    ```
    保持所启动可执行文件的行为不变。有些缺陷只有在程序加载到特定地址时才会出现。如果你的缺陷在 `GDB` 下运行程序时消失，那可能是因为 `GDB` 默认在诸如 `GNU`/Linux 等平台上禁用了独立程序的地址随机化。使用 `set disable-randomization off` 尝试重现这类难以捉摸的缺陷。

    在可用的目标上，虚拟地址空间随机化保护程序免受某些类型的攻击。在这些情况下，攻击者需要知道具体可执行代码的准确位置。随机化其位置使得无法在预期地址滥用代码注入跳转。

    预链接共享库提供了启动性能优势，但它使这些库中的地址对于特权进程来说可预测，只要在目标系统上具有非特权访问即可。读取共享库二进制文件就足以提供组装恶意代码滥用它所需的信息。不过，即使是预链接的共享库，也可以在启动时通过常规重定位过程加载到新的随机地址。尚未预链接的共享库总是加载到随机选择的地址。

    位置无关可执行文件（PIE）包含与共享库类似的位置无关代码，因此此类可执行文件在启动时加载到随机选择的地址。PIE 可执行文件总是将即使已预链接的共享库也加载到随机地址。你可以使用 `gcc -fPIE -pie` 构建此类可执行文件。

    堆（`malloc` 存储）、栈和自定义 `mmap` 区域总是随机放置（只要启用了随机化）。

- 
    ```gdb
    show disable-randomization
    ```
    显示显式禁用所启动程序虚拟地址空间本机随机化的当前设置。

### 4.3 程序的参数

程序的参数可以通过 `run` 命令的参数指定。它们会传递给 shell，由 shell 展开通配符字符并执行 I/O 重定向，然后传给程序。你的 `SHELL` 环境变量（如果存在）指定 `GDB` 使用哪个 shell。如果你未定义 `SHELL`，`GDB` 使用默认 shell（Unix 上为 `/bin/sh`）。

在非 Unix 系统上，程序通常由 `GDB` 直接调用，`GDB` 通过适当的系统调用模拟 I/O 重定向，通配符字符由程序的启动代码展开，而不是由 shell 展开。

不带参数的 `run` 使用上一次 `run` 使用的相同参数，或使用 `set args` 命令设置的参数。

- 
    ```gdb
    set args
    ```
    指定下次运行程序时要使用的参数。如果 `set args` 没有参数，`run` 将不带参数执行程序。一旦你带参数运行过程序，在下次 `run` 之前使用 `set args` 是再次不带参数运行程序的唯一方法。

    可以设置包含换行符的参数。这可以通过将参数括在引号内来完成。例如，先输入：

    ```gdb
    (gdb) set args "ab
    ```

    然后输入换行，`GDB` 会给出辅助提示符 `>`，并允许你继续输入参数：

    ```gdb
    (gdb) set args "ab
    >cd"
    (gdb) show args
    Argument list to give program being debugged when it is started is ""ab
    cd"".
    ```

    在 Unix 系统上，包含换行符的参数可以用单引号或双引号括起来。在 MS-Windows 上，只能使用双引号。

- 
    ```gdb
    show args
    ```
    显示启动程序时要给它的参数。

### 4.4 程序的环境

*环境*由一组环境变量及其值组成。环境变量通常记录用户名、主目录、终端类型以及程序搜索路径等信息。通常你用 shell 设置环境变量，然后运行的所有其他程序都会继承它们。调试时，尝试在修改过的环境中运行程序而不必重新启动 `GDB` 可能很有用。

- 
    ```gdb
    path directory
    ```
    将 `directory` 添加到将传递给程序的 `PATH` 环境变量（可执行文件搜索路径）的前面。`GDB` 使用的 `PATH` 值不会改变。你可以指定多个目录名，用空白或系统相关的分隔符（Unix 上为 `:`，MS-DOS 和 MS-Windows 上为 `;`）分隔。如果 `directory` 已在路径中，它会被移到前面，因此会更早被搜索。

    你可以使用字符串 `$cwd` 来指代 `GDB` 搜索路径时的当前工作目录。如果改用 `.`，它指的是你执行 `path` 命令时所在的目录。`GDB` 在将 `directory` 添加到搜索路径之前，会把 `directory` 参数中的 `.` 替换为当前路径。

- 
    ```gdb
    show paths
    ```
    显示可执行文件的搜索路径列表（`PATH` 环境变量）。

- 
    ```gdb
    show environment [varname]
    ```
    打印程序启动时将给它的环境变量 `varname` 的值。如果你不提供 `varname`，则打印将给程序的所有环境变量的名称和值。可以将 `environment` 缩写为 `env`。

- 
    ```gdb
    set environment varname [=value]
    ```
    将环境变量 `varname` 设置为 `value`。该值会为你的程序（以及 `GDB` 用来启动它的 shell）更改，而不是为 `GDB` 本身更改。`value` 可以是任何字符串；环境变量的值只是字符串，任何解释都由程序本身提供。`value` 参数是可选的；如果省略，变量被设置为空值。

    例如，此命令：

    ```gdb
    set env USER = foo
    ```

    告诉被调试程序，在随后运行时其用户名为 `foo`。（这里 `=` 两边的空格是为了清晰；实际上并不需要。）

    注意，在 Unix 系统上，`GDB` 通过 shell 运行程序，该 shell 也会继承用 `set environment` 设置的环境。如有必要，你可以通过使用 `env` 程序作为 wrapper 而不是使用 `set environment` 来避免这一点。关于这样做的示例，参见 `set exec-wrapper`。

    用户设置的环境变量也会传递给 `gdbserver`，在启动远程 inferior 时使用。参见 `QEnvironmentHexEncoded`。

- 
    ```gdb
    unset environment varname
    ```
    从要传递给程序的环境中移除变量 `varname`。这与 `set env varname =` 不同；`unset environment` 从环境中移除变量，而不是给它赋空值。

    用户取消设置的环境变量在启动远程 inferior 时也会在 `gdbserver` 上取消设置。参见 `QEnvironmentUnset`。

*警告：* 在 Unix 系统上，`GDB` 使用 `SHELL` 环境变量指定的 shell（如果存在）运行程序（否则使用 `/bin/sh`）。如果你的 `SHELL` 变量指定的 shell 在非交互启动时运行初始化文件——例如 C-shell 的 `.cshrc`、Z shell 的 `$.zshenv`，或 BASH 的 `BASH_ENV` 环境变量指定的文件——你在该文件中设置的任何变量都会影响程序。你可能希望将环境变量的设置移到仅在登录时运行的文件中，例如 `.login` 或 `.profile`。

### 4.5 程序的工作目录

每次用 `run` 启动程序时，inferior 都会用 `set cwd` 命令指定的当前工作目录初始化。如果此命令未指定任何目录，则本机调试时 inferior 将继承 `GDB` 的当前工作目录作为其工作目录，远程调试时继承远程服务器的当前工作目录。

- 
    ```gdb
    set cwd [directory]
    ```
    将 inferior 的工作目录设置为 `directory`，该参数会进行 `glob` 展开以解析波浪号（`~`）。如果未指定参数，该命令会清除设置并将其重置为空状态。此设置不影响 `GDB` 的工作目录，并且只在你下次启动 inferior 时生效。`directory` 中的 `~` 是*主目录*的简写，通常由 `HOME` 环境变量指向。在 MS-Windows 上，如果未定义 `HOME`，`GDB` 使用 `HOMEDRIVE` 和 `HOMEPATH` 的拼接作为回退。

    你也可以使用 `cd` 命令更改 `GDB` 的当前工作目录。参见 `cd` 命令。

- 
    ```gdb
    show cwd
    ```
    显示 inferior 的工作目录。如果未通过 `set cwd` 指定目录，则默认的 inferior 工作目录与 `GDB` 的工作目录相同。

- 
    ```gdb
    cd [directory]
    ```
    将 `GDB` 的工作目录设置为 `directory`。如果未给出，`directory` 使用 `~`。

    `GDB` 的工作目录作为指定 `GDB` 要操作文件的命令的默认目录。参见“指定文件的命令”。参见 `set cwd` 命令。

- 
    ```gdb
    pwd
    ```
    打印 `GDB` 的工作目录。

通常不可能找到被调试进程的当前工作目录（因为程序在运行期间可以更改其目录）。如果你使用的系统上 `GDB` 支持 `info proc` 命令（参见“进程信息”），你可以使用 `info proc` 命令找出被调试对象的当前工作目录。

### 4.6 程序的输入和输出

默认情况下，你在 `GDB` 下运行的程序使用与 `GDB` 相同的终端进行输入和输出。`GDB` 会将终端切换到自己的终端模式与你交互，但它会记录你的程序使用的终端模式，并在你继续运行程序时切换回去。

- 
    ```gdb
    info terminal
    ```
    显示 `GDB` 记录的关于程序正在使用的终端模式的信息。

你可以使用 `run` 命令的 shell 重定向来重定向程序的输入和/或输出。例如，

```gdb
run > outfile
```

启动程序，将其输出转移到文件 `outfile`。

另一种指定程序应进行输入和输出的位置的方法是使用 `tty` 命令。此命令接受文件名作为参数，并使该文件成为未来 `run` 命令的默认输入输出。它还会为子进程重置控制终端，供未来 `run` 命令使用。例如，

```gdb
tty /dev/ttyb
```

指示用后续 `run` 命令启动的进程默认在终端 `/dev/ttyb` 上进行输入和输出，并将其作为控制终端。

`run` 中的显式重定向会覆盖 `tty` 命令对输入/输出设备的影响，但不会覆盖其对控制终端的影响。

当你使用 `tty` 命令或在 `run` 命令中重定向输入时，只影响*程序*的输入。`GDB` 的输入仍来自你的终端。`tty` 是 `set inferior-tty` 的别名。

你可以使用 `show inferior-tty` 命令让 `GDB` 显示未来运行程序时将使用的终端名称。

- 
    ```gdb
    set inferior-tty [ tty ]
    ```
    将被调试程序的 tty 设置为 `tty`。省略 `tty` 会恢复默认行为，即使用与 `GDB` 相同的终端。

- 
    ```gdb
    show inferior-tty
    ```
    显示被调试程序当前的 tty。

### 4.7 调试已在运行的进程

- 
    ```gdb
    attach process-id
    ```
    此命令附加到一个正在运行的进程——一个在 `GDB` 之外启动的进程。（`info files` 显示活动目标。）该命令以进程 ID 作为参数。查找 Unix 进程 `process-id` 的常用方法是使用 `ps` 实用程序，或使用 `jobs -l` shell 命令。

    执行该命令后，如果再按 `RET`，`attach` 不会重复。

要使用 `attach`，程序必须在支持进程的环境中运行；例如，`attach` 对缺少操作系统的裸板目标上的程序不起作用。你还必须有权向该进程发送信号。

当你使用 `attach` 时，调试器首先在当前工作目录中查找进程中运行的程序，然后（如果未找到程序）使用源文件搜索路径（参见“指定源目录”）。你也可以使用 `file` 命令加载程序。参见“指定文件的命令”。

如果调试器能够确定它正在附加的进程中运行的可执行文件与 `GDB` 当前加载的 exec-file 不匹配，选项 `exec-file-mismatch` 指定如何处理这种不匹配。`GDB` 会尝试通过比较构建 ID（参见“构建 ID”）来比较文件（如果可用）。

- 
    ```gdb
    set exec-file-mismatch ‘ask|warn|off’
    ```
    是否检测 `GDB` 当前加载的可执行文件与用于启动进程的可执行文件之间的不匹配。如果为 `ask`（默认值），显示警告并询问用户是否加载进程的可执行文件；如果为 `warn`，只显示警告；如果为 `off`，不尝试检测不匹配。如果用户确认加载进程的可执行文件，则其符号也会被加载。

- 
    ```gdb
    show exec-file-mismatch
    ```
    显示 `exec-file-mismatch` 的当前值。

`GDB` 在安排调试指定进程后做的第一件事是停止它。你可以使用通过 `run` 启动进程时通常可用的所有 `GDB` 命令来检查和修改已附加的进程。你可以插入断点；可以单步和继续；可以修改存储。如果你希望进程继续运行，可以在将 `GDB` 附加到进程后使用 `continue` 命令。

- 
    ```gdb
    detach
    ```
    完成对已附加进程的调试后，可以使用 `detach` 命令将其从 `GDB` 控制中释放。分离进程会继续其执行。执行 `detach` 命令后，该进程和 `GDB` 再次完全独立，你可以准备 `attach` 另一个进程或用 `run` 启动一个进程。执行该命令后，如果再按 `RET`，`detach` 不会重复。

如果你在还有已附加进程时退出 `GDB`，你会分离该进程。如果你使用 `run` 命令，你会终止该进程。默认情况下，如果你尝试执行这两种操作之一，`GDB` 会请求确认；你可以使用 `set confirm` 命令控制是否需要确认（参见“可选警告和消息”）。

### 4.8 终止子进程

- 
    ```gdb
    kill
    ```
    终止 `GDB` 下运行程序的子进程。

如果你想调试核心转储而不是正在运行的进程，此命令很有用。程序运行时，`GDB` 会忽略任何核心转储文件。

在某些操作系统上，当你在 `GDB` 内设置了断点时，程序无法在 `GDB` 外执行。在这种情况下，可以使用 `kill` 命令允许在调试器外运行程序。

如果你想重新编译并重新链接程序，`kill` 命令也很有用，因为在许多系统上，可执行文件在进程中运行时无法修改。在这种情况下，下次输入 `run` 时，`GDB` 会注意到文件已更改，并再次读取符号表（同时尝试保留当前断点设置）。

### 4.9 调试多个 inferior、连接和程序

`GDB` 允许你在单个会话中运行和调试多个程序。此外，某些系统上的 `GDB` 可能允许你同时运行多个程序（否则你必须先退出一个再启动另一个）。在某些系统上，`GDB` 甚至可能允许你同时调试不同远程系统上的多个程序。在最一般的情况下，你可以在多个进程中拥有多个执行线程，这些进程由多个可执行文件启动，运行在不同机器上。

`GDB` 用一个称为 *inferior* 的对象表示每个程序执行的状态。inferior 通常对应一个进程，但更一般，也适用于没有进程的目标。inferior 可以在进程运行之前创建，并可能在进程退出后保留。inferior 具有不同于进程 ID 的唯一标识符。通常每个 inferior 也有自己独立的地址空间，尽管某些嵌入式目标可能有多个 inferior 运行在单个地址空间的不同部分。每个 inferior 又可以包含多个运行中的线程。

命令 `info inferiors` 和 `info connections`（下文介绍）接受一个以空格分隔的 *ID 列表* 作为参数，指定要操作的一个或多个元素。列表元素可以是单个非负数字，如 `5`，也可以是此类数字的升序范围，如 `5-7`。列表可以由此类元素的任意组合组成，甚至重复或重叠的范围也有效。例如 `1 4-6 5 4-4` 或 `1 2 4-7`。

要随时查看存在哪些 inferior，使用 `info inferiors`：

- `info inferiors`  
    打印当前由 `GDB` 管理的所有 inferior 的列表。默认打印所有 inferior，但 ID 列表 `id`… 可用于将显示限制为仅请求的 inferior。

    `GDB` 为每个 inferior 显示（按此顺序）：

    1. `GDB` 分配的 inferior 编号
    2. 目标系统的 inferior 标识符
    3. inferior 绑定到的目标连接，包括 `GDB` 分配的唯一连接编号以及连接使用的协议
    4. inferior 正在运行的可执行文件的名称

    如果某个 inferior 当前正在调试核心文件，则会在描述该 inferior 的行之后打印额外一行，该额外行给出正在调试的核心文件的文件名。

    `GDB` inferior 编号前的星号 `*` 表示当前 inferior。

    例如，

    ```gdb
    (gdb) info inferiors
      Num  Description       Connection                      Executable
    * 1    process 3401      1 (native)                      goodbye
      2    process 2307      2 (extended0remote host:10000)  hello
    ```

    添加一个正在调试核心文件的额外 inferior 会导致显示额外的核心文件行，例如

    ```gdb
    (gdb) info inferiors
      Num  Description       Connection                      Executable
    * 1    process 3401      1 (native)                      goodbye
      2    process 2307      2 (extended-remote host:10000)  hello
      3    process 1578      3 (core)                        broken
            core file core.1578
    ```

要获取当前 inferior 的信息，使用 `inferior`：

- `inferior`  
    显示当前 inferior 的信息。

    例如，

    ```gdb
    (gdb) inferior
    [Current inferior is 1 [process 3401] (helloworld)]
    ```

要随时查看存在哪些打开的目标连接，使用 `info connections`：

- `info connections`  
    打印当前由 `GDB` 管理的所有打开的目标连接的列表。默认打印所有连接，但 ID 列表 `id`… 可用于将显示限制为仅请求的连接。

    `GDB` 为每个连接显示（按此顺序）：

    1. `GDB` 分配的连接编号
    2. 连接使用的协议
    3. 连接使用的协议的文本描述

    连接编号前的星号 `*` 表示当前 inferior 的连接。

    例如，

    ```gdb
    (gdb) info connections
      Num  What                        Description
    * 1    extended-remote host:10000  Extended remote serial target in gdb-specific protocol
      2    native                      Native process
      3    core                        Local core dump file
    ```

要在 inferior 之间切换焦点，使用 `inferior` 命令：

- `inferior infno`  
    使 inferior 编号 `infno` 成为当前 inferior。参数 `infno` 是 `GDB` 分配的 inferior 编号，如 `info inferiors` 显示的第一列所示。

    默认情况下，切换到 inferior 时，`GDB` 选择第一个可用线程。可选地，`GDB` 可以记住并恢复该 inferior 中先前选择的线程（如果仍然存在）。此行为可通过下面描述的 `set remember-threads-per-inferior` 命令控制。

- 
    ```gdb
    set remember-threads-per-inferior on|off
    ```
    控制 `GDB` 是否记住每个 inferior 的选定线程。启用时，切换回先前使用的 inferior 将恢复你切换离开时选定的线程。禁用时（默认值），`GDB` 总是选择第一个可用线程。

- 
    ```gdb
    show remember-threads-per-inferior
    ```
    显示 `GDB` 是否记住每个 inferior 的选定线程。

调试器便利变量 `$_inferior` 包含当前 inferior 的编号。你可能会发现这在编写断点条件表达式、命令脚本等方面很有用。关于便利变量的一般信息，参见“便利变量”。

你可以通过 `add-inferior` 和 `clone-inferior` 命令将多个可执行文件纳入调试会话。在某些系统上，`GDB` 可以通过跟踪对 `fork` 和 `exec` 的调用来自动向调试会话添加 inferior。要从调试会话中移除 inferior，使用 `remove-inferiors` 命令。

- `add-inferior [ -copies n ] [ -exec executable ] [-no-connection ]`  
    添加 `n` 个要使用 `executable` 作为可执行文件运行的 inferior；`n` 默认为 1。如果未指定可执行文件，则 inferior 以空状态开始，没有程序。你仍然可以随时通过使用以可执行文件名为参数的 `file` 命令来分配或更改分配给 inferior 的程序。

    默认情况下，新 inferior 开始连接到与当前 inferior 相同的目标连接。例如，如果当前 inferior 通过 `target remote` 连接到 `gdbserver`，则新 inferior 将连接到同一个 `gdbserver` 实例。`-no-connection` 选项启动的新 inferior 尚无连接。然后你可以例如使用 `target remote` 命令连接到其他 `gdbserver` 实例，使用 `run` 生成本地程序，等等。

    并非所有连接都可以在 inferior 之间共享。例如，`target core` 目标对每个 inferior 是唯一的。也就是说，多个 inferior 可以同时使用 `target core`，但每个 `target core` 都不同。如果你尝试 `add-inferior`，而当前 inferior 是 `target core`，那么 `GDB` 会给出警告并创建没有连接的新 inferior，如下所示

    ```gdb
    (gdb) file test1
    Reading symbols from test1...
    (gdb) target core core.test1.433190
    [New LWP 433190]
    Core was generated by `./test1'.
    Program terminated with signal SIGSEGV, Segmentation fault.
    #0  0x0000000000401111 in foo () at test1.c:6
    6	  return *global_ptr;
    (gdb) add-inferior
    [New inferior 2]
    warning: can't share connection 1 (core) between inferiors
    Added inferior 2
    ```

    另一个不能共享的目标是 `target remote`（参见“远程连接类型”）。远程目标不允许启动新 inferior，因此创建共享远程连接的新非运行 inferior 没有意义。与上面的 core 目标一样，如果你尝试 `add-inferior`，而当前 inferior 是 `target remote`，那么 `GDB` 会给出警告并创建没有连接的新 inferior。

- `clone-inferior [ -copies n ] [ -no-connection ] [ infno ]`  
    添加 `n` 个准备执行与 inferior `infno` 相同程序的 inferior；`n` 默认为 1，`infno` 默认为当前 inferior 的编号。此命令将 `args`、`inferior-tty` 和 `cwd` 属性的值从当前 inferior 复制到新 inferior。它还会传播用户使用 `set environment` 和 `unset environment` 命令对环境变量所做的更改。当你想运行正在调试的 inferior 的另一个实例时，这是一个便利命令。

    ```gdb
    (gdb) info inferiors
      Num  Description       Connection   Executable
    * 1    process 29964     1 (native)   helloworld
    (gdb) clone-inferior
    Added inferior 2.
    1 inferiors added.
    (gdb) info inferiors
      Num  Description       Connection   Executable
    * 1    process 29964     1 (native)   helloworld
      2    <null>            1 (native)   helloworld
    ```

    现在你可以简单地将焦点切换到 inferior 2 并运行它。

    与 `add-inferior` 一样，`clone-inferior` 与 inferior `infno` 共享连接。如果给出 `-no-connection` 选项，则新 inferior 将在没有连接的情况下创建。如果 inferior `infno` 的连接无法共享，则 `GDB` 会给出警告，新 inferior 将在没有连接的情况下创建。

- `remove-inferiors infno…`  
    移除一个或多个 inferior `infno`…。使用此命令无法移除正在运行的 inferior。对于这些，请先使用 `kill` 或 `detach` 命令。

要退出调试某个正在运行但不是当前 inferior 的 inferior，你可以通过使用 `detach inferior` 命令分离它（允许其独立运行），或使用 `kill inferiors` 命令终止它：

- `detach inferior infno…`  
    从 `GDB` inferior 编号 `infno`… 标识的一个或多个 inferior 分离。注意，inferior 的条目仍保留在 `info inferiors` 显示的 inferior 列表中，但其 Description 将显示 `<null>`。

- `kill inferiors infno…`  
    终止 `GDB` inferior 编号 `infno`… 标识的一个或多个 inferior。注意，inferior 的条目仍保留在 `info inferiors` 显示的 inferior 列表中，但其 Description 将显示 `<null>`。

在成功完成诸如 `detach`、`detach inferiors`、`kill` 或 `kill inferiors` 之类的命令后，或在正常进程退出后，inferior 仍然有效并列出在 `info inferiors` 中，准备重新启动。

要在 inferior 在 `GDB` 控制下启动或退出时收到通知，使用 `set print inferior-events`：

- 
    ```gdb
    set print inferior-events
    set print inferior-events on
    set print inferior-events off
    ```
    `set print inferior-events` 命令允许你启用或禁用当 `GDB` 注意到新 inferior 已启动、inferior 已退出或已分离时打印消息。默认情况下，这些消息将被打印。

- 
    ```gdb
    show print inferior-events
    ```
    显示当 `GDB` 检测到 inferior 已启动、退出或已分离时是否打印消息。

许多命令在多个程序下与单个程序下工作方式相同：例如，`print myglobal` 将简单地显示当前 inferior 中 `myglobal` 的值。

偶尔，在调试 `GDB` 本身时，获取关于调试会话中 inferior、程序、地址空间之间关系的更多信息可能很有用。你可以使用 `maint info program-spaces` 命令做到这一点。

- `maint info program-spaces`  
    打印当前由 `GDB` 管理的所有程序空间的列表。

    `GDB` 为每个程序空间显示（按此顺序）：

    1. `GDB` 分配的程序空间编号
    2. 加载到程序空间中的可执行文件的名称（例如通过 `file` 命令）

    `GDB` 程序空间编号前的星号 `*` 表示当前程序空间。

    此外，在每个程序空间行下方，`GDB` 打印不适合以表格形式显示的额外信息。例如，绑定到该程序空间的 inferior 列表。

    ```gdb
    (gdb) maint info program-spaces
      Id   Executable
    * 1    hello
      2    goodbye
            Bound inferiors: ID 1 (process 21561)
    ```

    这里我们可以看到没有 inferior 正在运行程序 `hello`，而 `process 21561` 正在运行程序 `goodbye`。在某些目标上，可能有多个 inferior 绑定到同一程序空间。最常见的例子是同时调试 `vfork` 调用的父进程和子进程。例如，

    ```gdb
    (gdb) maint info program-spaces
      Id   Executable
    * 1    vfork-test
            Bound inferiors: ID 2 (process 18050), ID 1 (process 18045)
    ```

    这里，由于 inferior 1 执行了 `vfork` 调用，inferior 2 和 inferior 1 都运行在同一程序空间中。

#### 4.9.1 特定于 inferior 的断点

调试多个 inferior 时，你可以选择是为所有 inferior 设置断点，还是为特定 inferior 设置断点。

- `break locspec inferior inferior-id`  
- `break locspec inferior inferior-id if …`  
    `locspec` 指定程序中的一个或多个代码位置。详情参见“位置说明”。

    在断点命令中使用限定符 `inferior inferior-id`，以指定你只希望在特定 inferior 到达此断点时 `GDB` 停止。`inferior-id` 说明符是 `GDB` 分配的 inferior 标识符之一，显示在 `info inferiors` 输出的第一列中。

    如果你在设置断点时未指定 `inferior inferior-id`，则该断点适用于程序的*所有* inferior。

    你也可以在条件断点上使用 `inferior` 限定符；在这种情况下，将 `inferior inferior-id` 放在断点条件之前或之后，如下所示：

    ```gdb
    (gdb) break frik.c:13 inferior 2 if bartab > lim
    ```

当对应的 inferior 从 `GDB` 中移除时，特定于 inferior 的断点会自动删除。例如：

```gdb
(gdb) remove-inferiors 2
Inferior-specific breakpoint 3 deleted - inferior 2 has been removed.
```

断点不能同时是特定于 inferior 和特定于线程（参见“特定于线程的断点”），或特定于任务（参见“Ada 任务”）；在创建断点时使用 `inferior`、`thread` 或 `task` 关键字中的一个以上将给出错误。

### 4.10 调试多线程程序

在某些操作系统（例如 `GNU`/Linux 和 Solaris）上，单个程序可能有多个执行*线程*。线程的精确语义因操作系统而异，但一般来说，单个程序的线程类似于多个进程——区别在于它们共享一个地址空间（即它们都可以检查和修改相同的变量）。另一方面，每个线程有自己的寄存器和执行栈，可能还有私有内存。

`GDB` 为调试多线程程序提供以下设施：

- 自动通知新线程
- `thread thread-id`，用于在线程之间切换的命令
- `info threads`，用于查询现有线程的命令
- `thread apply [thread-id-list | all] args`，用于对线程列表应用命令的命令
- 特定于线程的断点
- `set print thread-events`，控制线程启动和退出时消息的打印
- `set libthread-db-search-path path`，允许用户在默认选择与程序不兼容时指定使用哪个 `libthread_db`

`GDB` 线程调试设施允许你在程序运行时观察所有线程——但每当 `GDB` 取得控制权时，总有一个特定线程是调试焦点。该线程称为*当前线程*。调试命令从当前线程的视角显示程序信息。

每当 `GDB` 检测到程序中的新线程时，它会以 `[New systag]` 形式的消息显示目标系统对该线程的标识，其中 `systag` 是线程标识符，其形式因具体系统而异。例如，在 `GNU`/Linux 上，你可能会看到

```log
[New Thread 0x41e02940 (LWP 25582)]
```

当 `GDB` 注意到新线程时。相反，在其他系统上，`systag` 只是类似 `process 368` 的内容，没有进一步限定。

出于调试目的，`GDB` 为 inferior 的每个线程关联自己的线程编号——始终是单个整数。此编号在同一个 inferior 的所有线程之间唯一，但在不同 inferior 的线程之间不唯一。

你可以使用限定的 `inferior-num.thread-num` 语法（也称为*限定线程 ID*）引用 inferior 中的给定线程，其中 `inferior-num` 是 inferior 编号，`thread-num` 是给定 inferior 的线程编号。例如，线程 `2.3` 指 inferior 2 的线程编号 3。如果省略 `inferior-num`（例如 `thread 3`），则 `GDB` 推断你指的是当前 inferior 的线程。

在你创建第二个 inferior 之前，`GDB` 不显示线程 ID 的 `inferior-num` 部分，尽管你始终可以使用完整的 `inferior-num.thread-num` 形式来引用 inferior 1（初始 inferior）的线程。

有些命令接受以空格分隔的*线程 ID 列表*作为参数。列表元素可以是：

1. `info threads` 显示第一列中所示的线程 ID，带或不带 inferior 限定符。例如 `2.1` 或 `1`。

2. 线程编号范围，同样带或不带 inferior 限定符，如 `inf.thr1-thr2` 或 `thr1-thr2`。例如 `1.2-4` 或 `2-4`。

3. 某个 inferior 的所有线程，用星号通配符指定，带或不带 inferior 限定符，如 `inf.*`（例如 `1.*`）或 `*`。前者指给定 inferior 的所有线程，后者不带 inferior 限定符，指当前 inferior 的所有线程。

例如，如果当前 inferior 是 1，inferior 7 有一个 ID 为 7.1 的线程，则线程列表 `1 2-3 4.5 6.7-9 7.*` 包括 inferior 1 的线程 1 到 3、inferior 4 的线程 5、inferior 6 的线程 7 到 9 以及 inferior 7 的所有线程。也就是说，以展开的限定形式表示，等同于 `1.1 1.2 1.3 4.5 6.7 6.8 6.9 7.1`。

除了*每个 inferior 的*编号外，每个线程还被分配一个唯一的*全局*编号，也称为*全局线程 ID*，是一个整数。与线程 ID 的线程编号部分不同，即使你调试多个 inferior，也没有两个线程具有相同的全局 ID。

从 `GDB` 的角度看，进程始终至少有一个线程。换句话说，即使程序不是多线程的，`GDB` 也会为程序的“主线程”分配线程编号。

调试器便利变量 `$_thread` 和 `$_gthread` 分别包含当前线程的每 inferior 线程编号和全局线程编号。你可能会发现这在编写断点条件表达式、命令脚本等方面很有用。便利变量 `$_inferior_thread_count` 包含当前 inferior 中活动线程的数量。关于便利变量的一般信息，参见“便利变量”。

在非停止模式（参见“非停止模式”）下运行时，新线程可以随时创建，现有线程可以随时退出，`$_inferior_thread_count` 每次求值时可能返回不同的值。

如果 `GDB` 检测到程序是多线程的，它会在通常的断点停止消息中附加命中断点的线程的 ID 和名称。

```log
Thread 2 "client" hit Breakpoint 1, send_message () at client.c:68
```

同样，当程序收到信号时：

```log
Thread 1 "main" received signal SIGINT, Interrupt.
```

- `info threads [-gid] [-stopped] [-running] [thread-id-list]`  
    显示一个或多个线程的信息。不带参数时显示所有线程的信息。可以使用线程 ID 列表语法（参见“线程 ID 列表”）指定要显示的线程列表。

    `GDB` 为每个线程显示（按此顺序）：

    1. `GDB` 分配的每 inferior 线程编号
    2. `GDB` 分配的全局线程编号（如果指定了 `-gid` 选项）
    3. 目标系统的线程标识符（`systag`）
    4. 线程的名称（如果已知）。线程可以由用户命名（参见下文 `thread name`），或者在某些情况下由程序本身命名。
    5. 该线程的当前栈帧摘要

    `GDB` 线程编号左侧的星号 `*` 表示当前线程。

    例如，

    ```gdb
    (gdb) info threads
      Id   Target Id             Frame
    * 1    process 35 thread 13  main (argc=1, argv=0x7ffffff8)
      2    process 35 thread 23  0x34e5 in sigpause ()
      3    process 35 thread 27  0x34e5 in sigpause ()
        at threadtest.c:68
    ```

    如果你调试多个 inferior，`GDB` 使用限定的 `inferior-num.thread-num` 格式显示线程 ID。否则只显示 `thread-num`。

    如果指定 `-stopped` 选项，`GDB` 会过滤命令输出，仅打印已停止的线程。类似地，如果指定 `-running` 选项，`GDB` 会过滤输出，仅打印正在运行的线程。如果线程数量很大，这些选项有助于减少输出列表。如果同时指定两个选项，`GDB` 会打印已停止和正在运行的线程。

    如果指定 `-gid` 选项，`GDB` 会显示一列，指示每个线程的全局线程 ID：

    ```gdb
    (gdb) info threads
      Id   GId  Target Id             Frame
      1.1  1    process 35 thread 13  main (argc=1, argv=0x7ffffff8)
      1.2  3    process 35 thread 23  0x34e5 in sigpause ()
      1.3  4    process 35 thread 27  0x34e5 in sigpause ()
    * 2.1  2    process 65 thread 1   main (argc=1, argv=0x7ffffff8)
    ```

    在 Solaris 上，可以使用 Solaris 特有的命令显示有关用户线程的更多信息：

    - `maint info sol-threads`  
        显示 Solaris 用户线程的信息。

- `thread thread-id`  
    使线程 ID `thread-id` 成为当前线程。命令参数 `thread-id` 是 `GDB` 线程 ID，如 `info threads` 显示的第一列所示，带或不带 inferior 限定符（例如 `2.1` 或 `1`）。

    `GDB` 通过显示所选线程的系统标识符及其当前栈帧摘要来响应：

    ```gdb
    (gdb) thread 2
    [Switching to thread 2 (Thread 0xb7fdab70 (LWP 12747))]
    #0  some_function (ignore=0x0) at example.c:8
    8	    printf ("hello\n");
    ```

    与 `[New …]` 消息一样，`Switching to` 之后的文本形式取决于你系统标识线程的约定。

- `thread apply [thread-id-list | all [-ascending]] [flag]… command`  
    `thread apply` 命令允许你对一个或多个线程应用指定的 `command`。使用线程 ID 列表语法（参见“线程 ID 列表”）指定要影响的线程，或指定 `all` 以应用到所有线程。要按降序对所有线程应用命令，输入 `thread apply all command`。要按升序对所有线程应用命令，输入 `thread apply all -ascending command`。

    `flag` 参数控制产生什么输出以及在对线程应用 `command` 时如何处理引发的错误。`flag` 必须以 `-` 开头，后跟 `qcs` 中的一个字母。如果提供多个标志，必须分别给出，例如 `-c -q`。

    默认情况下，`GDB` 在 `command` 产生的输出之前显示一些线程信息，并且执行 `command` 期间引发的错误将中止 `thread apply`。以下标志可用于微调此行为：

    - `-c`  
        标志 `-c` 表示 `continue`，会使 `command` 中的任何错误被显示，然后 `thread apply` 的执行继续。

    - `-s`  
        标志 `-s` 表示 `silent`，会使 `command` 产生的任何错误或空输出被静默忽略。也就是说，执行继续，但不打印线程信息和错误。

    - `-q`  
        标志 `-q`（`quiet`）禁用打印线程信息。

    标志 `-c` 和 `-s` 不能一起使用。

- `taas [option]… command`  
    `thread apply all -s [option]… command` 的快捷方式。对所有线程应用 `command`，忽略错误和空输出。

    `taas` 命令接受与 `thread apply all` 命令相同的选项。参见“thread apply all”。

- `tfaas [option]… command`  
    `thread apply all -s -- frame apply all -s [option]… command` 的快捷方式。对所有线程的所有帧应用 `command`，忽略错误和空输出。注意标志 `-s` 被指定了两次：第一个 `-s` 确保 `thread apply` 只显示 `frame apply` 产生某些输出的线程的线程信息。第二个 `-s` 需要确保 `frame apply` 仅在 `command` 成功产生某些输出时显示帧的帧信息。

    例如，可以在不知道局部变量或函数参数位于哪个线程或帧的情况下，使用以下命令打印它：

    ```gdb
    (gdb) tfaas p some_local_var_i_do_not_remember_where_it_is
    ```

    `tfaas` 命令接受与 `frame apply` 命令相同的选项。参见“frame apply”。

- `thread name [name]`  
    此命令为当前线程分配名称。如果未给出参数，则移除任何现有的用户指定名称。线程名称会出现在 `info threads` 显示中。

    在某些系统（例如 `GNU`/Linux）上，`GDB` 能够确定操作系统给出的线程名称。在这些系统上，使用 `thread name` 指定的名称将覆盖系统给出的名称，移除用户指定的名称将导致 `GDB` 再次显示系统指定的名称。

- `thread find [regexp]`  
    搜索并显示名称或 `systag` 与提供的正则表达式匹配的线程 ID。

    除了作为 `thread name` 命令的补充外，此命令还允许你通过目标 `systag` 标识线程。例如，在 `GNU`/Linux 上，目标 `systag` 是 LWP ID。

    ```gdb
    (gdb) thread find 26688
    Thread 4 has target id 'Thread 0x41e02940 (LWP 26688)'
    (gdb) info thread 4
      Id   Target Id         Frame
      4    Thread 0x41e02940 (LWP 26688) 0x00000031ca6cd372 in select ()
    ```

- 
    ```gdb
    set print thread-events
    set print thread-events on
    set print thread-events off
    ```
    `set print thread-events` 命令允许你启用或禁用当 `GDB` 注意到新线程已启动或线程已退出时打印消息。默认情况下，如果目标支持检测这些事件，则会打印这些消息。注意，并非所有目标都可以禁用这些消息。

- 
    ```gdb
    show print thread-events
    ```
    显示当 `GDB` 检测到线程已启动和退出时是否打印消息。

关于 `GDB` 在停止和启动多线程程序时的行为，参见“停止和启动多线程程序”。

关于多线程程序中的观察点，参见“设置观察点”。

- `set libthread-db-search-path [path]`  
    如果设置了此变量，`path` 是一个以冒号分隔的目录列表，`GDB` 将用它来搜索 `libthread_db`。如果省略 `path`，`libthread-db-search-path` 将重置为其默认值（在 `GNU`/Linux 和 Solaris 系统上为 `$sdir:$pdir`）。内部而言，默认值来自 `LIBTHREAD_DB_SEARCH_PATH` 宏。

    在 `GNU`/Linux 和 Solaris 系统上，`GDB` 使用一个“辅助” `libthread_db` 库来获取 inferior 进程中线程的信息。`GDB` 将使用 `libthread-db-search-path` 查找 `libthread_db`。`GDB` 还会首先查询是否通过 `set auto-load libthread-db` 启用了 inferior 特定的线程调试库加载（参见“libthread_db.so.1 文件”）。

    `libthread-db-search-path` 的特殊条目 `$sdir` 指通常用于加载共享库的默认系统目录。`$sdir` 条目是唯一不需要通过 `set auto-load libthread-db` 启用的条目（参见“libthread_db.so.1 文件”）。

    `libthread-db-search-path` 的特殊条目 `$pdir` 指 inferior 进程中加载 `libpthread` 的目录。

    对于 `GDB` 在上述目录中找到的任何 `libthread_db` 库，`GDB` 都会尝试用当前 inferior 进程初始化它。如果此初始化失败（可能是由于 `libthread_db` 与 `libpthread` 之间的版本不匹配），`GDB` 会卸载 `libthread_db`，并继续检查下一个目录。如果没有任何 `libthread_db` 库成功初始化，`GDB` 会发出警告并禁用线程调试。

    设置 `libthread-db-search-path` 目前仅在某些平台上实现。

- `show libthread-db-search-path`  
    显示当前 libthread_db 搜索路径。

- 
    ```gdb
    set debug libthread-db
    show debug libthread-db
    ```
    打开或关闭 `libthread_db` 相关事件的显示。使用 `1` 启用，`0` 禁用。

- 
    ```gdb
    set debug threads [on|off]
    show debug threads
    ```
    当为 `on` 时，`GDB` 会在创建和删除线程时打印额外消息。

对于某些调试目标，`GDB` 支持访问驻留在线程局部存储（`TLS`）中的变量。`TLS` 变量类似于全局变量，区别在于每个线程有自己的变量副本。虽然常用于多线程程序，`TLS` 变量也可用于没有线程的程序。C 库变量 `errno` 也许是最突出的 `TLS` 变量示例，它经常用于非线程程序。对于 `GDB` 没有良好 `TLS` 支持的目标，直接打印或更改 `errno` 的值可能不可行。

`GNU`/Linux 和 FreeBSD 目标支持访问 `TLS` 变量。在 `GNU`/Linux 上，辅助库 `libthread_db` 用于帮助解析 `TLS` 变量的地址。某些 FreeBSD 和某些 `GNU`/Linux 目标还有 `GDB` 内部的 `TLS` 解析代码。`GNU`/Linux 目标将尝试使用 `libthread_db` 提供的 `TLS` 地址查找功能，但在 `libthread_db` 不可用时会回退到使用其内部 `TLS` 支持。这可能发生在交叉调试场景中，或者调试以某种方式链接的程序时——包括静态链接的程序、链接到早于 2.34 的 `GLIBC` 版本但不链接 `libpthread` 的程序，以及使用其他（非 `GLIBC`）C 库的程序。

- 
    ```gdb
    maint set force-internal-tls-address-lookup
    maint show force-internal-tls-address-lookup
    ```
    打开或关闭强制使用 `GDB` 内部的 `TLS` 地址查找代码。使用 `on` 启用，`off` 禁用。此设置的默认值为 `off`。

    禁用时，`GDB` 将尝试使用辅助 `libthread_db` 库（如果可能），但必要时会回退到使用自己的内部 `TLS` 地址查找机制。

    启用时，`GDB` 将仅使用 `GDB` 内部的 `TLS` 地址查找机制（如果存在）。

    此命令仅适用于 `GNU`/Linux 目标。其主要用途是测试——`GDB` 测试套件中的某些测试使用此命令强制使用内部 TLS 地址查找。

### 4.11 调试 fork

在大多数系统上，`GDB` 对调试使用 `fork` 函数创建额外进程的程序没有特殊支持。当程序 fork 时，`GDB` 会继续调试父进程，子进程将不受阻碍地运行。如果你在子进程随后执行的任何代码中设置了断点，子进程会收到 `SIGTRAP` 信号，该信号（除非它捕获该信号）将导致其终止。

然而，如果你想调试子进程，有一个不太痛苦的变通方法。在子进程 fork 后执行的代码中放入对 `sleep` 的调用。仅当设置了某个环境变量或存在某个文件时才休眠可能有用，这样当你不想在子进程上运行 `GDB` 时就不必发生延迟。当子进程休眠时，使用 `ps` 程序获取其进程 ID。然后告诉 `GDB`（如果你也在调试父进程，则使用新的 `GDB` 调用）附加到子进程（参见“附加”）。从那时起，你可以像调试任何其他已附加的进程一样调试子进程。

在某些系统上，`GDB` 提供对调试使用 `fork` 或 `vfork` 函数创建额外进程的程序的支持。在 `GNU`/Linux 平台上，此特性在内核版本 2.5.46 及更高版本中受支持。

fork 调试命令在本机模式下以及以 `target remote` 模式或 `target extended-remote` 模式连接到 `gdbserver` 时受支持。

默认情况下，当程序 fork 时，`GDB` 会继续调试父进程，子进程将不受阻碍地运行。

如果你想跟随子进程而不是父进程，使用命令 `set follow-fork-mode`。

- `set follow-fork-mode mode`  
    设置调试器对程序调用 `fork` 或 `vfork` 的响应。对 `fork` 或 `vfork` 的调用会创建新进程。`mode` 参数可以是：

    - `parent`  
        fork 后调试原始进程。子进程不受阻碍地运行。这是默认值。

    - `child`  
        fork 后调试新进程。父进程不受阻碍地运行。

- `show follow-fork-mode`  
    显示调试器对 `fork` 或 `vfork` 调用的当前响应。

在 Linux 上，如果你想同时调试父进程和子进程，使用命令 `set detach-on-fork`。

- `set detach-on-fork mode`  
    告诉 gdb 在 fork 后是否分离其中一个进程，还是保留对两者的调试器控制。

    - `on`  
        子进程（或父进程，取决于 `follow-fork-mode` 的值）将被分离并允许独立运行。这是默认值。

    - `off`  
        两个进程都将处于 `GDB` 的控制之下。一个进程（子进程或父进程，取决于 `follow-fork-mode` 的值）照常调试，而另一个被挂起。

- `show detach-on-fork`  
    显示 detach-on-fork 模式是开还是关。

如果你选择将 `detach-on-fork` 模式设置为 off，则 `GDB` 将保留对所有 fork 进程（包括嵌套 fork）的控制。你可以使用 `info inferiors` 命令列出 `GDB` 控制下的 fork 进程，并使用 `inferior` 命令从一个 fork 切换到另一个（参见“调试多个 inferior、连接和程序”）。

要退出调试某个 fork 进程，你可以使用 `detach inferiors` 命令分离它（允许其独立运行），或使用 `kill inferiors` 命令终止它。参见“调试多个 inferior、连接和程序”。

如果你请求调试子进程，并且 `vfork` 后跟 `exec`，`GDB` 会执行新目标，直到新目标中的第一个断点。如果你在原始程序的 `main` 上设置了断点，该断点也会设置在子进程的 `main` 上。

在某些系统上，当子进程由 `vfork` 生成时，在 `exec` 调用完成之前，你无法调试子进程或父进程。

如果在 `exec` 调用执行后向 `GDB` 发出 `run` 命令，新目标会重新启动。要重新启动父进程，使用以父可执行文件名为参数的 `file` 命令。默认情况下，在 `exec` 调用执行后，`GDB` 会丢弃前一个可执行映像的符号。你可以使用 `set follow-exec-mode` 命令更改此行为。

- `set follow-exec-mode mode`  
    设置调试器对程序调用 `exec` 的响应。`exec` 调用会替换进程的程序映像。

    `follow-exec-mode` 可以是：

    - `new`  
        `GDB` 创建一个新 inferior，并将进程重新绑定到这个新 inferior。进程在 `exec` 调用之前运行的程序可以在之后通过重新启动原始 inferior 来重新启动。

        例如：

        ```gdb
        (gdb) info inferiors
        (gdb) info inferior
          Id   Description   Executable
        * 1    <null>        prog1
        (gdb) run
        process 12020 is executing new program: prog2
        Program exited normally.
        (gdb) info inferiors
          Id   Description   Executable
          1    <null>        prog1
        * 2    <null>        prog2
        ```

    - `same`  
        `GDB` 将进程保持绑定到同一个 inferior。新可执行映像替换 inferior 中先前加载的可执行文件。在 `exec` 调用之后重新启动 inferior（例如使用 `run` 命令），会重新启动进程在 `exec` 调用之后运行的可执行文件。这是默认模式。

        例如：

        ```gdb
        (gdb) info inferiors
          Id   Description   Executable
        * 1    <null>        prog1
        (gdb) run
        process 12020 is executing new program: prog2
        Program exited normally.
        (gdb) info inferiors
          Id   Description   Executable
        * 1    <null>        prog2
        ```

`follow-exec-mode` 在本机模式和 `target extended-remote` 模式下受支持。

你可以使用 `catch` 命令让 `GDB` 在发生 `fork`、`vfork` 或 `exec` 调用时停止。参见“设置捕获点”。

### 4.12 设置*书签*以便稍后返回

在某些操作系统上[^4]，`GDB` 能够保存程序状态的*快照*，称为*检查点*，并在稍后返回到它。

返回到检查点实际上会撤销自保存检查点以来程序中发生的所有事情。这包括内存、寄存器，甚至（在某些限制内）系统状态的变化。实际上，这就像回到保存检查点的那一刻。

因此，如果你正在单步执行程序，并且认为接近出错点，可以保存一个检查点。然后，如果你不小心走得太远而错过了关键语句，不必从头重新启动程序，只需返回到检查点并从那里重新开始。

如果到达你认为缺陷发生的点需要大量时间或步骤，这可能特别有用。

要使用 `checkpoint`/`restart` 调试方法：

- `checkpoint`  
    保存被调试程序当前执行状态的快照。`checkpoint` 命令不接受参数，但每个检查点都被分配一个小整数 ID，类似于断点 ID。

- `info checkpoints`  
    列出当前调试会话中已保存的检查点。对于每个检查点，将列出以下信息：

    - `Checkpoint ID`
    - `Active state indicator`
    - `Process ID`
    - `Code Address`
    - `Source line, or label`

    检查点 ID 将显示为非负整数或 `i.n` 形式，其中 `i` 是 inferior 编号（正整数，如 `info inferiors` 命令所示），`n` 是该 inferior 的非负整数检查点编号。当只有一个 inferior 时使用单个非负整数形式。当有多个 inferior 时使用 `i.n` 形式。

    活动状态指示符是单个字母，`y` 或 `n`，表示是或否。每个 inferior 一次只能有一个活动检查点。当前 inferior 中的活动检查点还会在行首用 `*` 显示。活动状态为 `n` 的检查点可以使用 `restart` 命令切换，或使用 `delete checkpoint` 命令删除。

- `restart checkpoint-id`  
    恢复保存为检查点编号 `checkpoint-id` 的程序状态。所有程序变量、寄存器、栈帧等都将返回到保存检查点时的值。本质上，gdb 会将“时钟倒拨”到保存检查点的时间点。检查点编号 `checkpoint-id` 的指定形式与 `info checkpoints` 命令输出的形式相同。

    注意，断点、`GDB` 变量、命令历史等不受恢复检查点的影响。一般来说，检查点只恢复驻留在被调试程序中的内容，而不恢复调试器中的内容。

- `delete checkpoint checkpoint-id`  
    删除由 `checkpoint-id` 标识的先前保存的检查点。

返回到先前保存的检查点将恢复被调试程序的用户状态，以及系统（OS）状态的很大一部分，包括文件指针。它不会“取消写入”文件中的数据，但会将文件指针回退到先前位置，以便可以覆盖先前写入的数据。对于以读模式打开的文件，指针也会被恢复，以便可以再次读取先前读取的数据。

当然，已发送到打印机（或其他外部设备）的字符无法“收回”，从例如串行设备接收的字符可以从内部程序缓冲区中移除，但无法将它们“推回”串行管道以便再次接收。类似地，已更改文件的实际内容目前无法恢复。

然而，在这些限制内，你实际上可以将程序“倒回”到先前保存的时间点，并再次开始调试它——而且你可以改变事件进程，以便这次调试不同的执行路径。

最后，有一点内部程序状态在返回到检查点时会不同——程序的进程 ID。每个检查点将有一个唯一的进程 ID（或 `pid`），并且每个都将不同于程序的原始 `pid`。如果你的程序保存了其进程 ID 的本地副本，这可能会带来问题。

#### 4.12.1 使用检查点的一个不明显好处

在某些系统（例如 `GNU`/Linux）上，出于安全原因，会对新进程执行地址空间随机化。这使得如果你必须重新启动程序，就很难或不可能在绝对地址上设置断点或观察点，因为符号的绝对位置会从一次执行到下一次执行发生变化。

然而，检查点是进程的*相同*副本。因此，如果你在（例如）`main` 开头创建检查点，并简单地返回到该检查点而不是重新启动进程，就可以避免地址随机化的影响，你的符号都将留在同一位置。

