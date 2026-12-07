## 2 进入和退出 `GDB`

本章讨论如何启动 `GDB` 以及如何退出它。要点如下：

- 输入 `gdb` 启动 `GDB`。
- 输入 `quit`、`exit` 或 `Ctrl-d` 退出。

- “调用 `GDB`”  
    如何启动 `GDB`

- “退出 `GDB`”  
    如何退出 `GDB`

- “Shell 命令”  
    如何在 `GDB` 内使用 shell 命令

- “记录输出”  
    如何将 `GDB` 的输出记录到文件

### 2.1 调用 `GDB`

通过运行程序 `gdb` 来调用 `GDB`。启动后，`GDB` 会从终端读取命令，直到你告诉它退出。

你也可以带各种参数和选项运行 `gdb`，以便在开始时指定更多调试环境。

这里描述的命令行选项旨在覆盖多种情况；在某些环境中，其中一些选项可能实际上不可用。

启动 `GDB` 最常见的方式是带一个参数，指定可执行程序：

```sh
gdb program
```

你也可以同时指定可执行程序和核心文件来启动：

```sh
gdb program core
```

或者，如果你想调试一个正在运行的进程，可以把进程 ID 作为第二个参数指定，或使用选项 `-p`：

```sh
gdb program 1234
gdb -p 1234
```

这会将 `GDB` 附加到进程 `1234`。使用选项 `-p` 时可以省略 `program` 文件名。

利用第二个命令行参数需要相当完整的操作系统；当你把 `GDB` 用作附加到裸板上的远程调试器时，可能不存在“进程”的概念，而且通常也无法获得核心转储。如果 `GDB` 无法附加或无法读取核心转储，它会警告你。

你可以选择让 `gdb` 使用 `--args` 或 `--no-escape-args` 把可执行文件之后的任何参数传递给 inferior。这些选项会停止选项处理。

```sh
gdb --args gcc -O2 -c foo.c
```

这会让 `gdb` 调试 `gcc`，并把 `gcc` 的命令行参数（参见 “参数”）设置为 `-O2 -c foo.c`。关于 `--args` 与 `--no-escape-args` 的区别，参见 “`--args` 和 `--no-escape-args`”。

你可以通过指定 `--silent`（或 `-q`/`--quiet`）来运行 `gdb`，而不打印描述 `GDB` 无担保声明的前置材料：

```sh
gdb --silent
```

你还可以使用命令行选项进一步控制 `GDB` 如何启动。`GDB` 本身可以提醒你有哪些可用选项。

输入

```sh
gdb -help
```

可显示所有可用选项并简要说明其用途（`gdb -h` 是更短的等价形式）。

你提供的所有选项和命令行参数都会按顺序处理。使用 `-x` 选项时，顺序会产生影响。

- “文件选项”  
    选择文件

- “模式选项”  
    选择模式

- “启动”  
    `GDB` 在启动期间做什么

- “初始化文件”  
    初始化文件

#### 2.1.1 选择文件

`GDB` 启动时，会把除选项之外的任何参数读取为指定可执行文件和核心文件（或进程 ID）。这等同于分别用 `-se` 和 `-c`（或 `-p`）选项指定这些参数。（`GDB` 会把第一个没有关联选项标志的参数读取为等同于 `-se` 选项后跟该参数；第二个没有关联选项标志的参数（如果有）等同于 `-c`/`-p` 选项后跟该参数。）如果第二个参数以十进制数字开头，`GDB` 会首先尝试把它作为进程附加，如果失败，再尝试把它作为核心文件打开。如果你有一个名称以数字开头的核心文件，可以通过在前面加上 `./` 来防止 `GDB` 将其视为 pid，例如 `./12345`。

如果 `GDB` 未配置为包含核心文件支持（例如对大多数嵌入式目标），那么它会对第二个参数报错并忽略它。

对于 `-s`、`-e` 和 `-se` 选项及其长形式等价项，用于在文件系统中搜索符号文件和/或可执行文件的方法与 `file` 命令使用的方法相同。参见 “file”。

许多选项同时有长形式和短形式；下面的列表会同时显示两者。只要你提供的选项足够长且无歧义，`GDB` 也能识别截断后的长形式。（如果你愿意，可以用 `--` 而不是 `-` 来标记选项参数，不过我们展示的是更常见的约定。）

- `-symbols file`, `-s file`  
    从文件 `file` 读取符号表。

- `-exec file`, `-e file`  
    在适当时使用文件 `file` 作为要执行的可执行文件，并结合核心转储检查纯数据。

- `-se file`  
    从文件 `file` 读取符号表，并将其用作可执行文件。

- `-core file`, `-c file`  
    使用文件 `file` 作为要检查的核心转储。

- `-pid number`, `-p number`  
    连接到进程 ID `number`，与 `attach` 命令类似。

- `-command file`, `-x file`  
    从文件 `file` 执行命令。该文件的内容会完全按照 `source` 命令的方式求值。参见 “命令文件”。

- `-eval-command command`, `-ex command`  
    执行单条 `GDB` 命令。

    此选项可以多次使用，以调用多条命令。也可以按需要与 `-command` 交错使用。

    ```sh
    gdb -ex 'target sim' -ex 'load' \
       -x setbreakpoints -ex 'run' a.out
    ```

- `-init-command file`, `-ix file`  
    在加载 inferior 之前（但在加载 gdbinit 文件之后）从文件 `file` 执行命令。参见 “启动”。

- `-init-eval-command command`, `-iex command`  
    在加载 inferior 之前（但在加载 gdbinit 文件之后）执行单条 `GDB` 命令。参见 “启动”。

- `-early-init-command file`, `-eix file`  
    在初始化过程中非常早的时候、产生任何输出之前，从 `file` 执行命令。参见 “启动”。

- `-early-init-eval-command command`, `-eiex command`  
    在初始化过程中非常早的时候、产生任何输出之前，执行单条 `GDB` 命令。

- `-directory directory`, `-d directory`  
    将 `directory` 添加到搜索源文件和脚本文件的路径中。

- `-r`, `-readnow`  
    立即读取每个符号文件的整个符号表，而不是默认的按需增量读取。这会使启动变慢，但会使后续操作更快。

- `--readnever`  
    不读取每个符号文件的符号调试信息。这会使启动更快，但代价是无法进行符号调试。DWARF 展开信息也不会读取，这意味着回溯可能变得不完整或不准确。一个用途是用户只想执行以下序列：attach、dump core、detach。在这种情况下加载调试信息是不必要的延迟原因。

#### 2.1.2 选择模式

你可以用各种替代模式运行 `GDB`——例如批处理模式或安静模式。

- `-nx`, `-n`  
    不执行在任何初始化文件中找到的命令（参见 “初始化文件”）。

- `-nh`  
    不执行在任何主目录初始化文件中找到的命令（参见 “主目录初始化文件”）。系统范围和当前目录的初始化文件仍会加载。

- `-quiet`, `-silent`, `-q`  
    “安静”。不打印介绍和版权消息。这些消息在批处理模式下也会被抑制。

    这也可以通过 `set startup-quietly on` 启用。默认是 `off`。使用 `show startup-quietly` 查看当前设置。将 `set startup-quietly on` 放入你的早期初始化文件（参见 “初始化文件”），以便未来的 `GDB` 会话安静启动。

- `-batch`  
    以批处理模式运行。处理完用 `-x` 指定的所有命令文件（以及初始化文件中的所有命令，如果未被 `-n` 禁止）后，以状态 `0` 退出。如果在执行命令文件中的 `GDB` 命令时发生错误，则以非零状态退出。批处理模式还会禁用分页，设置无限的终端宽度和高度（参见 “屏幕大小”），并如同 `set confirm off` 生效一样（参见 “消息/警告”）。

    批处理模式可能有助于将 `GDB` 用作过滤器，例如在另一台计算机上下载并运行程序；为了使其更有用，消息

    ```log
    Program exited normally.
    ```

    （通常当 `GDB` 控制下运行的程序终止时会发出）在批处理模式下不会发出。

- `-batch-silent`  
    以批处理模式运行，完全像 `-batch`，但完全静默。所有 `GDB` 到 `stdout` 的输出都会被阻止（`stderr` 不受影响）。这比 `-silent` 安静得多，对交互式会话没有用处。

    例如，当使用会给出 `Loading section` 消息的目标时，这特别有用。

    注意，通过 `GDB` 给出输出（而不是直接写入 `stdout`）的目标也会被静默。

- `-return-child-result`  
    `GDB` 的返回码将是子进程（正在调试的进程）的返回码，但以下情况例外：

    - `GDB` 异常退出。例如，由于参数不正确或内部错误。在这种情况下，退出码与没有 `-return-child-result` 时相同。
    - 用户以显式值退出。例如 `quit 1`。
    - 子进程从未运行，或不被允许终止，此时退出码为 `-1`。

    当 `GDB` 用作远程程序加载器或模拟器接口时，此选项与 `-batch` 或 `-batch-silent` 一起使用很有用。

- `-nowindows`, `-nw`  
    “无窗口”。如果 `GDB` 内置图形用户界面（GUI），此选项告诉 `GDB` 只使用命令行界面。如果没有可用的 GUI，此选项无效。

- `-windows`, `-w`  
    如果 `GDB` 包含 GUI，此选项要求尽可能使用它。

- `-cd directory`  
    使用 `directory` 作为工作目录运行 `GDB`，而不是当前目录。

- `-data-directory directory`, `-D directory`  
    使用 `directory` 作为数据目录运行 `GDB`。数据目录是 `GDB` 搜索其辅助文件的地方。参见 “数据文件”。

- `-binary-output`  
    指示 `GDB` 将其 `stdout`/`stderr` 的转换模式设置为二进制。仅限 `MS-Windows`。对运行 `GDB` 测试套件有用。默认情况下，`GDB` 以文本模式打开 `stdout`/`stderr`，并将 `\n`（LF，单个换行）转换为 `\r\n`（CR-LF，回车换行组合）。如果设置了此选项，则不进行转换。

- `-fullname`, `-f`  
    `GNU Emacs` 在将 `GDB` 作为子进程运行时设置此选项。它告诉 `GDB` 在每次显示栈帧时（包括程序每次停止时）以标准的、可识别的格式输出完整文件名和行号。这种可识别格式看起来像两个 `\032` 字符，后跟用冒号分隔的文件名、行号和字符位置，以及一个换行。Emacs 到 `GDB` 的接口程序使用这两个 `\032` 字符作为信号，以显示该帧的源代码。

- `-annotate level`  
    此选项设置 `GDB` 内部的*注释级别*。其效果与使用 `set annotate level` 相同（参见 “注释”）。注释级别控制 `GDB` 在其提示符、表达式值、源代码行和其他类型输出中一起打印多少信息。级别 0 是正常级别，级别 1 用于 `GDB` 作为 `GNU Emacs` 子进程运行时的场景，级别 3 是适合控制 `GDB` 的程序的最高注释级别，级别 2 已弃用。

    注释机制已在很大程度上被 `GDB/MI` 取代（参见 “GDB/MI”）。

- `--args`  
    更改对命令行的解释，使可执行文件之后的参数作为命令行参数传递给 inferior。此选项停止选项处理。

    使用 `--args` 提供的参数将应用反斜杠来转义任何特殊 shell 字符。这确保 inferior 启动时收到的参数与 `GDB` 收到的完全一致。

    例如，考虑在 shell 下运行以下命令：

    ```console
    $ gdb --args ls *.c
    ```

    在这种情况下，shell 会在调用 `GDB` 时展开 `*.c`，而不是在调用 inferior 时展开。因此，如果在 `GDB` 启动之后、inferior 启动之前创建了额外的 `.c` 文件，那么 inferior 的输出不会显示该文件；匹配文件列表在 `GDB` 启动时就已经确定。

    如果你给 `GDB` 命令行参数中使用的 `*` 字符加引号，这会阻止启动 `GDB` 的 shell 展开 `*.c` 模式，然而，这个引号也会传递给 `GDB` 为启动 inferior 而调用的 shell（参见 “set startup-with-shell”），这也会阻止此时展开 `*.c` 模式：

    ```console
    $ gdb --args ls '*.c'
    (gdb) show args
    Argument list to give program being debugged when it is started is "\*.log".
    ```

    如果这种引号行为不能满足你的需求，可以改用下面描述的 `--no-escape-args`。

- `--no-escape-args`  
    更改对命令行的解释，使可执行文件之后的参数作为命令行参数传递给 inferior。此选项停止选项处理。

    与 `--args` 不同，可执行文件名之后的参数不会应用任何转义。因此，任何未被调用 `GDB` 的 shell 展开的特殊 shell 字符，将由 `GDB` 用来启动 inferior 的 shell 展开。

    ```console
    $ gdb --no-escape-args ls '*.c'
    (gdb) show args
    Argument list to give program being debugged when it is started is "*.log".
    ```

- `-baud bps`, `-b bps`  
    设置 `GDB` 用于远程调试的任何串行接口的线路速度（波特率或每秒位数）。

- `-l timeout`  
    设置 `GDB` 用于远程调试的任何通信的超时时间（以秒为单位）。

- `-tty device`, `-t device`  
    使用 `device` 作为程序的标准输入和输出运行。

- `-tui`  
    启动时激活*文本用户界面*。文本用户界面在终端上管理几个文本窗口，显示源代码、汇编、寄存器和 `GDB` 命令输出（参见 “`GDB` 文本用户界面”）。如果你从 Emacs 运行 `GDB`，不要使用此选项（参见 “在 `GNU Emacs` 下使用 `GDB`”）。

- `-interpreter interp`  
    使用解释器 `interp` 与 controlling program 或设备接口。此选项旨在由使用 `GDB` 作为后端的程序设置。参见 “命令解释器”。

    `--interpreter=mi`（或 `--interpreter=mi3`）会使 `GDB` 使用自 `GDB` 9.1 版起包含的 *`GDB/MI` 接口*版本 3（参见 “`GDB/MI` 接口”）。`GDB` 6.0 中包含的 `GDB/MI` 版本 2（`mi2`）和 `GDB` 5.3 中包含的版本 1（`mi1`）也可用。较旧的 `GDB/MI` 接口不再支持。

- `-write`  
    以读写方式打开可执行文件和核心文件。这等同于在 `GDB` 内使用 `set write on` 命令（参见 “打补丁”）。

- `-statistics`  
    此选项使 `GDB` 在完成每条命令并返回提示符后，打印关于时间和内存使用的统计信息。

- `-version`  
    此选项使 `GDB` 打印其版本号和无担保声明，然后退出。

- `-configuration`  
    此选项使 `GDB` 打印关于其构建时配置参数的详细信息，然后退出。在报告 `GDB` 缺陷时，这些详细信息可能很重要（参见 “GDB 缺陷”）。

#### 2.1.3 `GDB` 在启动期间做什么

以下是 `GDB` 在会话启动期间所做工作的描述：

1. 执行初始化基本内部状态所需的最小设置。

2. 从主目录中的早期初始化文件（如果有）读取命令。只有一组受限的命令可以放入早期初始化文件，详情参见 “初始化文件”。

3. 按指定顺序执行由 `-eiex` 和 `-eix` 命令行选项指定的命令和命令文件。`-eiex` 和 `-eix` 只能使用一组受限的命令，详情参见 “初始化文件”。

4. 按命令行指定设置命令解释器（参见 “解释器”）。

5. 读取系统范围初始化文件和系统范围初始化目录中的文件，参见 “系统范围初始化文件”。

6. 读取主目录中的初始化文件（如果有）并执行该文件中的所有命令，参见 “主目录初始化文件”。

7. 按指定顺序执行由 `-iex` 和 `-ix` 选项指定的命令和命令文件。通常应改用 `-ex` 和 `-x` 选项，但这种方式可以在 `GDB` 初始化文件执行之前、inferior 加载之前应用设置。

8. 处理命令行选项和操作数。

9. 只要 `set auto-load local-gdbinit` 设置为 `on`（参见 “当前目录中的初始化文件”），就从当前工作目录中的初始化文件（如果有）读取并执行命令。仅当当前目录与你的主目录不同时才这样做。因此，你可以有多个初始化文件：一个在主目录中的通用文件，另一个在调用 `GDB` 的目录中、针对你正在调试的程序的特定文件。参见 “启动期间当前目录中的初始化文件”。

10. 如果命令行指定了要调试的程序、要附加的进程或核心文件，`GDB` 会加载为该程序或其已加载共享库提供的任何自动加载脚本。参见 “自动加载”。

    如果你希望在启动期间禁用自动加载，必须执行类似以下操作：

    ```console
    $ gdb -iex "set auto-load python-scripts off" myprogram
    ```

    选项 `-ex` 不起作用，因为那时关闭自动加载已经太晚。

11. 按指定顺序执行由 `-ex` 和 `-x` 选项指定的命令和命令文件。关于 `GDB` 命令文件的更多细节，参见 “命令文件”。

12. 读取记录在*历史文件*中的命令历史。关于命令历史以及 `GDB` 记录它的文件的更多细节，参见 “命令历史”。

#### 2.1.4 初始化文件

在启动期间（参见 “启动”），`GDB` 会从几个初始化文件执行命令。这些初始化文件使用与*命令文件*相同的语法（参见 “命令文件”），并由 `GDB` 以相同方式处理。

要显示 `GDB` 在启动时加载的初始化文件列表及其加载顺序，可以使用 `gdb --help`。

*早期初始化*文件在 `GDB` 初始化过程中非常早的时候加载，在解释器（参见 “解释器”）初始化之前，以及在默认目标（参见 “目标”）初始化之前。早期初始化文件中只应放置 `set` 或 `source` 命令，并且只能使用那些控制 `GDB` 如何启动的 `set` 命令。

可以放入早期初始化文件的命令将在本手册中如此记录。任何未记录为适合早期初始化文件的命令都应改为放入一般初始化文件。传递给 `--early-init-command` 或 `-eix` 的命令文件也是早期初始化文件，具有相同的命令限制。只有可以出现在早期初始化文件中的命令才应传递给 `--early-init-eval-command` 或 `-eiex`。

相比之下，*一般初始化*文件处理得更晚，在 `GDB` 完成其自身内部初始化过程之后，这些文件中可以使用任何有效命令。

在本文档其余部分中，术语*初始化文件*指的是某个一般初始化文件，而不是早期初始化文件。任何关于早期初始化文件的讨论都会特别说明正在讨论的是早期初始化文件。

由于系统范围和主目录初始化文件在大多数命令行选项之前处理，对设置的更改（例如 `set complaints`）可能影响命令行选项和操作数的后续处理。

以下各节描述 `GDB` 在哪里查找早期初始化文件和初始化文件，以及搜索这些文件的顺序。

##### 2.1.4.1 主目录早期初始化文件

`GDB` 最初在用户主目录[^1]中查找早期初始化文件。`GDB` 会在主目录中搜索多个位置，这些位置按顺序搜索，`GDB` 会加载它找到的第一个文件，后续位置将不再检查。

在非 `macOS` 主机上，搜索的位置是：

- 如果定义了环境变量 `XDG_CONFIG_HOME`，则为其指向目录中的文件 `gdb/gdbearlyinit`。
- 如果定义了环境变量 `HOME`，则为其指向目录中的文件 `.config/gdb/gdbearlyinit`。
- 如果定义了环境变量 `HOME`，则为其指向目录中的文件 `.gdbearlyinit`。

相比之下，在 `macOS` 主机上，搜索的位置是：

- 如果定义了环境变量 `HOME`，则为其指向目录中的文件 `Library/Preferences/gdb/gdbearlyinit`。
- 如果定义了环境变量 `HOME`，则为其指向目录中的文件 `.gdbearlyinit`。

可以使用 `-nx` 或 `-nh` 命令行选项阻止加载主目录早期初始化文件，参见 “选择模式”。

##### 2.1.4.2 系统范围初始化文件

有两个位置会搜索系统范围初始化文件。这两个位置总是会被检查：

- `system.gdbinit`  
    这是一个单一的系统范围初始化文件。其位置由 `--with-system-gdbinit` 配置选项指定（参见 “系统范围配置”）。它在 `GDB` 启动时首先加载，在命令行选项处理之前。

- `system.gdbinit.d`  
    这是系统范围初始化目录。其位置由 `--with-system-gdbinit-dir` 配置选项指定（参见 “系统范围配置”）。当 `GDB` 启动时，此目录中的文件会在 `system.gdbinit`（如果启用）之后立即按字母顺序加载，在命令行选项处理之前。文件需要具有可识别的脚本语言扩展名（`.py`/`.scm`），或以 `.gdb` 扩展名命名，才能被解释为常规 `GDB` 命令。`GDB` 不会递归进入此目录的任何子目录。

可以使用 `-nx` 命令行选项阻止加载系统范围初始化文件，参见 “选择模式”。

##### 2.1.4.3 主目录初始化文件

加载系统范围初始化文件后，`GDB` 会在用户主目录[^2]中查找初始化文件。`GDB` 会在主目录中搜索多个位置，这些位置按顺序搜索，`GDB` 会加载它找到的第一个文件，后续位置将不再检查。

在非 `Apple` 主机上，搜索的位置是：

- `$XDG_CONFIG_HOME/gdb/gdbinit`
- `$HOME/.config/gdb/gdbinit`
- `$HOME/.gdbinit`

而在 `Apple` 主机上，搜索的位置是：

- `$HOME/Library/Preferences/gdb/gdbinit`
- `$HOME/.gdbinit`

可以使用 `-nx` 或 `-nh` 命令行选项阻止加载主目录初始化文件，参见 “选择模式”。

`GDB` 的 `DJGPP` 移植版使用名称 `gdb.ini` 而不是 `.gdbinit` 或 `gdbinit`，这是由于 `DOS` 文件系统对文件名的限制。`GDB` 的 `Windows` 移植版使用标准名称，但如果它在你的主目录中找到 `gdb.ini` 文件，会警告你并建议将该文件重命名为标准名称。

##### 2.1.4.4 本地目录初始化文件

`GDB` 会检查当前目录中是否有名为 `.gdbinit` 的文件。它最后加载，在除 `-x` 和 `-ex` 之外的命令行选项处理之后。命令行选项 `-x` 和 `-ex` 最后处理，在 `.gdbinit` 加载之后，参见 “选择文件”。

如果当前目录中的文件已经作为主目录初始化文件加载过，则不会第二次加载。

可以使用 `-nx` 命令行选项阻止加载本地目录初始化文件，参见 “选择模式”。

### 2.2 退出 `GDB`

- 
    ```
    quit [expression]
    exit [expression]
    q
    ```
    
    要退出 `GDB`，请使用 `quit` 命令（缩写为 `q`）、`exit` 命令，或输入文件结束字符（通常是 `Ctrl-d`）。如果你不提供 `expression`，`GDB` 将正常终止；否则它将使用 `expression` 的结果作为错误码终止。

中断（通常是 `Ctrl-c`）不会退出 `GDB`，而是终止任何正在进行的 `GDB` 命令的动作，并返回到 `GDB` 命令级别。任何时候输入中断字符都是安全的，因为 `GDB` 不允许它在其不安全的时候生效。

如果你一直使用 `GDB` 控制附加的进程或设备，可以使用 `detach` 命令释放它（参见 “调试已在运行的进程”）。

### 2.3 Shell 命令

如果你在调试会话期间需要偶尔执行 shell 命令，不必离开或挂起 `GDB`；只需使用 `shell` 命令。

- 
    ```
    shell command-string
    !command-string
    ```
    
    调用 shell 执行 `command-string`。注意 `!` 与 `command-string` 之间不需要空格。在 `GNU` 和 `Unix` 系统上，如果环境变量 `SHELL` 存在，它决定运行哪个 shell。否则 `GDB` 使用默认 shell（在 `GNU` 和 `Unix` 系统上是 `/bin/sh`，在 `MS-Windows` 上是 `cmd.exe`，在 `MS-DOS` 上是 `COMMAND.COM`，等等）。

你也可以从表达式中调用 shell 命令，使用 `$_shell` 便利函数。参见 “`$_shell` 便利函数”。

在开发环境中经常需要 `make` 实用程序。在 `GDB` 中你不必为此使用 `shell` 命令：

- 
    ```
    make make-args
    ```
    
    使用指定参数执行 `make` 程序。这等价于 `shell make make-args`。

- 
    ```
    pipe [command] | shell_command
    | [command] | shell_command
    pipe -d delim command delim shell_command
    | -d delim command delim shell_command
    ```
    
    执行 `command` 并将其输出发送给 `shell_command`。注意 `|` 周围不需要空格。如果未提供 `command`，则重复最后执行的命令。

    如果 `command` 包含 `|`，可以使用选项 `-d delim` 指定替代分隔符字符串 `delim`，用于分隔 `command` 与 `shell_command`。

    示例：

    ```
    (gdb) p var
    $1 = {
      black = 144,
      red = 233,
      green = 377,
      blue = 610,
      white = 987
    }
    (gdb) pipe p var|wc
          7      19      80
    (gdb) |p var|wc -l
    7
    (gdb) p /x var
    $4 = {
      black = 0x90,
      red = 0xe9,
      green = 0x179,
      blue = 0x262,
      white = 0x3db
    }
    (gdb) ||grep red
      red => 0xe9,
    (gdb) | -d ! echo this contains a | char\n ! sed -e 's/|/PIPE/'
    this contains a PIPE char
    (gdb) | -d xxx echo this contains a | char!\n xxx sed -e 's/|/PIPE/'
    this contains a PIPE char!
    (gdb)
    ```

便利变量 `$_shell_exitcode` 和 `$_shell_exitsignal` 可用于检查由 `shell`、`make`、`pipe` 和 `|` 启动的最后一条 shell 命令的退出状态。参见 “便利变量”。

### 2.4 记录输出

你可能想将 `GDB` 命令的输出保存到文件。有几个命令可以控制 `GDB` 的日志记录。

- `set logging enabled [on|off]`  
    启用或禁用日志记录。

- `set logging file file`  
    更改当前日志文件的名称。默认日志文件是 `gdb.txt`。

- `set logging overwrite [on|off]`  
    默认情况下，`GDB` 会追加到日志文件。如果希望 `set logging enabled on` 覆盖日志文件，请设置 `overwrite`。

- `set logging redirect [on|off]`  
    默认情况下，`GDB` 输出会同时发送到终端和日志文件。如果希望输出只发送到日志文件，请设置 `redirect`。

- `set logging debugredirect [on|off]`  
    默认情况下，`GDB` 调试输出会同时发送到终端和日志文件。如果希望调试输出只发送到日志文件，请设置 `debugredirect`。

- `show logging`  
    显示日志记录设置的当前值。

你也可以将 `GDB` 命令的输出重定向到 shell 命令。参见 `pipe`。
