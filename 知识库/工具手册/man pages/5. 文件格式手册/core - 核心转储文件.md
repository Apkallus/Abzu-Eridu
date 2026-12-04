https://man7.org/linux/man-pages/man5/core.5.html

## NAME

`core` - 核心转储文件

## DESCRIPTION

某些信号的默认动作是使进程终止并产生一个*核心转储文件*，即一个包含终止时进程内存映像的文件。该映像可在调试器（例如 `“gdb(1)”`）中使用，以检查程序终止时的状态。导致进程转储核心的信号列表可在 `“signal(7)”` 中找到。

进程可以设置其软 `RLIMIT_CORE` 资源限制，以便对它在收到“核心转储”信号时将产生的核心转储文件大小设置上限；详情参见 `“getrlimit(2)”`。

有多种情况不会产生核心转储文件：

- 进程没有写入核心文件的权限。（默认情况下，核心文件名为 `core` 或 `core.pid`，其中 `pid` 是转储核心的进程 ID，并在当前工作目录中创建。关于命名的详情见下文。）如果要创建核心文件的目录不可写，或者存在同名文件但该文件不可写或不是常规文件（例如，它是目录或符号链接），则写入核心文件会失败。

- 将用于核心转储的同名（可写、常规）文件已经存在，但该文件有多个硬链接。

- 将要创建核心转储文件的文件系统已满；或 inode 已耗尽；或以只读方式挂载；或用户已达到该文件系统的配额。

- 将要创建核心转储文件的目录不存在。

- 进程的 `RLIMIT_CORE`（核心文件大小）或 `RLIMIT_FSIZE`（文件大小）资源限制被设置为零；参见 `“getrlimit(2)”` 以及 shell 的 `ulimit` 命令（`csh(1)` 中为 `limit`）的文档。然而，如果系统配置为将核心转储通过管道传递给某个程序，则 `RLIMIT_CORE` 将被忽略。

- 进程正在执行的二进制文件未启用读权限。（这是一项安全措施，确保内容不可读的可执行文件不会产生—可能可读的—包含该可执行文件映像的核心转储。）

- 进程正在执行一个 set-user-ID（set-group-ID）程序，该程序的所有者（组）不是进程的真实用户（组）ID，或者进程正在执行一个具有文件能力的程序（参见 `“capabilities(7)”`）。（不过，参见 `“prctl(2)”` 中 `PR_SET_DUMPABLE` 操作的描述，以及 `“proc(5)”` 中 `/proc/sys/fs/suid_dumpable` 文件的描述。）

- `/proc/sys/kernel/core_pattern` 为空，且 `/proc/sys/kernel/core_uses_pid` 包含值 0。（这些文件在下文描述。）注意，如果 `/proc/sys/kernel/core_pattern` 为空，且 `/proc/sys/kernel/core_uses_pid` 包含值 1，则核心转储文件名将采用 `.pid` 形式，除非使用 `“ls(1)”` 的 `-a` 选项，否则此类文件是隐藏的。

- （自 Linux 3.7 起）内核配置时未启用 `CONFIG_COREDUMP` 选项。

此外，如果使用了 `“madvise(2)”` 的 `MADV_DONTDUMP` 标志，核心转储可能会排除进程地址空间的一部分。

在使用 `“systemd(1)”` 作为 `init` 框架的系统上，核心转储可能改为放置在由 `“systemd(1)”` 确定的位置。详情见下文。

### 核心转储文件的命名

默认情况下，核心转储文件名为 `core`，但可以设置 `/proc/sys/kernel/core_pattern` 文件（自 Linux 2.6 和 2.4.21 起）来定义一个用于命名核心转储文件的模板。该模板可以包含 `%` 说明符，在创建核心文件时，它们会被以下值替换：

- `%%`  
    单个 `%` 字符。

- `%c`  
    崩溃进程的核心文件大小软资源限制（自 Linux 2.6.24）。

- `%C`  
    任务运行所在的 CPU（自 Linux 6.2）。

- `%d`  
    转储模式——与 `“prctl(2)”` 的 `PR_GET_DUMPABLE` 返回的值相同（自 Linux 3.7）。

- `%e`  
    进程或线程的 `comm` 值，通常与可执行文件名相同（不含路径前缀，且截断到最多 15 个字符），但可能已被修改为其他内容；参见 `“proc(5)”` 中关于 `/proc/pid/comm` 和 `/proc/pid/task/tid/comm` 的讨论。

- `%E`  
    可执行文件的路径名，其中斜杠（`/`）替换为感叹号（`!`）（自 Linux 3.0）。

- `%f`  
    可执行文件的实际文件名，可能与 `%e` 不同（自 Linux 5.9）。

- `%F`  
    被转储进程的 PIDFD（自 Linux 6.16）。

- `%g`  
    被转储进程的数字真实 GID。

- `%h`  
    主机名（与 `“uname(2)”` 返回的 `nodename` 相同）。

- `%i`  
    触发核心转储的线程的 TID，以该线程所在的 PID 命名空间中的视角表示（自 Linux 3.18）。

- `%I`  
    触发核心转储的线程的 TID，以初始 PID 命名空间中的视角表示（自 Linux 3.18）。

- `%p`  
    被转储进程的 PID，以该进程所在的 PID 命名空间中的视角表示。

- `%P`  
    被转储进程的 PID，以初始 PID 命名空间中的视角表示（自 Linux 3.12）。

- `%s`  
    导致转储的信号编号。

- `%t`  
    转储时间，表示为自 Epoch（1970-01-01 00:00:00 +0000 (UTC)）以来的秒数。

- `%u`  
    被转储进程的数字真实 UID。

模板末尾的单个 `%` 会从核心文件名中丢弃，`%` 后跟上述列表之外的任何字符的组合也会被丢弃。模板中的所有其他字符都会成为核心文件名的字面部分。模板可以包含 `/` 字符，它们被解释为目录名的分隔符。生成的核心文件名最大大小为 128 字节（Linux 2.6.19 之前为 64 字节）。此文件中的默认值为 `core`。为了向后兼容，如果 `/proc/sys/kernel/core_pattern` 不包含 `%p`，且 `/proc/sys/kernel/core_uses_pid`（见下文）非零，则 `.PID` 将追加到核心文件名中。

路径根据崩溃进程当前生效的设置进行解释。这意味着崩溃进程的挂载命名空间（参见 `“mount_namespaces(7)”`）、其当前工作目录（通过 `“getcwd(2)”` 找到）及其根目录（参见 `“chroot(2)”`）。

自 Linux 2.4 起，Linux 还提供了一种更原始的控制核心转储文件名的方法。如果 `/proc/sys/kernel/core_uses_pid` 文件包含值 0，则核心转储文件简单地命名为 `core`。如果此文件包含非零值，则核心转储文件名中包含进程 ID，形式为 `core.PID`。

自 Linux 3.6 起，如果 `/proc/sys/fs/suid_dumpable` 设置为 2（`“suidsafe”`），则模式必须是绝对路径名（以 `/` 字符开头）或管道，如下文所定义。

### 将核心转储通过管道传递给程序

自 Linux 2.6.19 起，Linux 支持 `/proc/sys/kernel/core_pattern` 文件的另一种语法。如果此文件的第一个字符是管道符号（`|`），则该行的其余部分被解释为要执行的用户空间程序（或脚本）的命令行。

自 Linux 5.3.0 起，管道模板在模板参数展开*之前*按空格拆分为参数列表。在较早的内核中，模板参数先展开，然后将结果字符串按空格拆分为参数列表。这意味着在较早的内核中，由 `%e` 和 `%E` 模板参数添加的可执行文件名可能会被拆分为多个参数。因此，核心转储处理程序需要将可执行文件名放在最后一个参数，并确保使用空格连接可执行文件名的所有部分。包含多个空格的可执行文件名在较早的内核中无法正确表示，这意味着核心转储处理程序需要使用机制来查找可执行文件名。

核心转储不会写入文件，而是作为标准输入提供给该程序。注意以下几点：

- 程序必须使用绝对路径名（或相对于根目录 `/` 的路径名）指定，并且必须紧跟在 `|` 字符之后。

- 命令行参数可以包含上面列出的任何 `%` 说明符。例如，要传递正在被转储的进程的 PID，可在参数中指定 `%p`。

- 为运行该程序而创建的进程以用户和组 `root` 运行。

- 以 `root` 运行不会带来任何特殊的安全绕过。也就是说，LSM（例如 `SELinux`）仍然有效，并可能阻止处理程序通过 `/proc/pid` 访问有关崩溃进程的详细信息。

- 程序路径名相对于初始挂载命名空间解释，因为它总是在那里执行。它不受崩溃进程设置（例如根目录、挂载命名空间、当前工作目录）的影响。

- 该进程在初始命名空间（PID、挂载、用户等）中运行，而不是在崩溃进程的命名空间中运行。如果需要，可以利用 `%P` 等说明符找到正确的 `/proc/pid` 目录，并探测/进入崩溃进程的命名空间。

- 该进程以其当前工作目录作为根目录启动。如果需要，可以通过使用 `%P` 说明符提供的值，通过 `/proc/pid/cwd` 切换到转储进程的工作目录。

- 可以向程序提供命令行参数（自 Linux 2.6.24 起），以空白分隔（总行长度最多 128 字节）。

- 对于通过此机制管道传递给程序的核心转储，不强制执行 `RLIMIT_CORE` 限制。

### `/proc/sys/kernel/core_pipe_limit`

当通过管道将核心转储收集到用户空间程序时，收集程序从崩溃进程的 `/proc/pid` 目录收集有关崩溃进程的数据可能很有用。为了安全地做到这一点，内核必须等待收集核心转储的程序退出，以免过早删除崩溃进程的 `/proc/pid` 文件。这反过来又产生了这样一种可能性：行为不当的收集程序可能仅仅因为永不退出而阻塞崩溃进程的回收。

自 Linux 2.6.32 起，可以使用 `/proc/sys/kernel/core_pipe_limit` 来防止这种可能性。此文件中的值定义了可以并行管道传递给用户空间程序的并发崩溃进程数量。如果超过此值，则超过此值的那些崩溃进程会记录在内核日志中，并跳过它们的核心转储。

此文件中的值 0 是特殊的。它表示可以并行捕获无限数量的进程，但不会进行任何等待（即，不保证收集程序可以访问 `/proc/<crashing-PID>`）。此文件的默认值为 0。

### 控制哪些映射写入核心转储

自 Linux 2.6.23 起，Linux 特有的 `/proc/pid/coredump_filter` 文件可用于控制在对具有相应进程 ID 的进程执行核心转储时，哪些内存段写入核心转储文件。

该文件中的值是内存映射类型的位掩码（参见 `“mmap(2)”`）。如果掩码中设置了某一位，则转储相应类型的内存映射；否则不转储。此文件中的位具有以下含义：

- `bit 0`  
    转储匿名私有映射。

- `bit 1`  
    转储匿名共享映射。

- `bit 2`  
    转储文件支持的私有映射。

- `bit 3`  
    转储文件支持的共享映射。

- `bit 4`  
    （自 Linux 2.6.24）转储 ELF 头。

- `bit 5`  
    （自 Linux 2.6.28）转储私有巨型页。

- `bit 6`  
    （自 Linux 2.6.28）转储共享巨型页。

- `bit 7`  
    （自 Linux 4.4）转储私有 DAX 页。

- `bit 8`  
    （自 Linux 4.4）转储共享 DAX 页。

默认情况下，以下位被设置：0、1、4（如果启用了 `CONFIG_CORE_DUMP_DEFAULT_ELF_HEADERS` 内核配置选项）和 5。此默认值可以在启动时使用 `coredump_filter` 启动选项修改。

此文件的值以十六进制显示。（因此默认值显示为 33。）

诸如帧缓冲之类的内存映射 I/O 页永远不会转储，而虚拟 DSO（`“vdso(7)”`）页总是转储，无论 `coredump_filter` 值如何。

通过 `“fork(2)”` 创建的子进程继承其父进程的 `coredump_filter` 值；`coredump_filter` 值在 `“execve(2)”` 后保持不变。

在运行程序之前在父 shell 中设置 `coredump_filter` 可能很有用，例如：

```console
$ echo 0x7 > /proc/self/coredump_filter
$ ./some_program
```

仅当内核使用 `CONFIG_ELF_CORE` 配置选项构建时，才提供此文件。

### 核心转储与 systemd

在使用 `“systemd(1)”` `init` 框架的系统上，核心转储可能放置在由 `“systemd(1)”` 确定的位置。为此，`“systemd(1)”` 使用 `core_pattern` 特性，允许将核心转储通过管道传递给程序。可以通过检查核心转储是否正被管道传递给 `“systemd-coredump(8)”` 程序来验证这一点：

```console
$ cat /proc/sys/kernel/core_pattern
|/usr/lib/systemd/systemd-coredump %P %u %g %s %t %c %e
```

在这种情况下，核心转储将放置在为 `“systemd-coredump(8)”` 配置的位置，通常是 `/var/lib/systemd/coredump/` 目录中的 `“zstd(1)”` 压缩文件。压缩开启或关闭可通过 `“coredump.conf(5)”` 配置。可以使用 `“coredumpctl(1)”` 列出 `“systemd-coredump(8)”` 已记录的核心转储：

```console
$ coredumpctl list | tail -5
Wed 2017-10-11 22:25:30 CEST  2748 1000 1000 3 present  /usr/bin/sleep
Thu 2017-10-12 06:29:10 CEST  2716 1000 1000 3 present  /usr/bin/sleep
Thu 2017-10-12 06:30:50 CEST  2767 1000 1000 3 present  /usr/bin/sleep
Thu 2017-10-12 06:37:40 CEST  2918 1000 1000 3 present  /usr/bin/cat
Thu 2017-10-12 08:13:07 CEST  2955 1000 1000 3 present  /usr/bin/cat
```

为每个核心转储显示的信息包括转储的日期和时间、转储进程的 PID、UID 和 GID、导致核心转储的信号编号，以及被转储进程正在运行的可执行文件的路径名。`“coredumpctl(1)”` 的各种选项允许将指定的核心转储文件从 `“systemd(1)”` 位置提取到指定文件中。例如，要将上面显示的 PID 2955 的核心转储提取到当前目录中名为 `core` 的文件，可以使用：

```console
$ coredumpctl dump 2955 -o core
```

更详细的细节参见 `“coredumpctl(1)”` 手册页。

要（持久地）禁用 `“systemd(1)”` 归档核心转储的机制，恢复到更接近传统 Linux 行为的状态，可以为 `“systemd(1)”` 机制设置覆盖，使用类似以下内容：

```console
# echo "kernel.core_pattern=core.%p" > \
               /etc/sysctl.d/50-coredump.conf
# /lib/systemd/systemd-sysctl
```

也可以使用如下命令临时（即直到下次重启）更改 `core_pattern` 设置（这会使核心转储文件的名称既包含可执行文件名，也包含触发核心转储的信号编号）：

```console
# sysctl -w kernel.core_pattern="%e-%s.core"
```

## NOTES

`“gdb(1)”` 的 `gcore` 命令可用于获取正在运行的进程的核心转储。

在最高到并包括 2.6.27 的 Linux 版本中，如果多线程进程（或更准确地说，通过 `“clone(2)”` 的 `CLONE_VM` 标志创建的、与另一个进程共享内存的进程）转储核心，则进程 ID 总是追加到核心文件名中，除非进程 ID 已通过 `/proc/sys/kernel/core_pattern` 中的 `%p` 说明包含在文件名的其他位置。（这主要在使用过时的 `LinuxThreads` 实现时有用，其中进程的每个线程具有不同的 PID。）

## EXAMPLES

下面的程序可用于演示 `/proc/sys/kernel/core_pattern` 文件中管道语法的使用。以下 shell 会话演示了该程序的使用（编译后创建名为 `core_pattern_pipe_test` 的可执行文件）：

```console
$ cc -o core_pattern_pipe_test core_pattern_pipe_test.c
$ su
Password:
# echo "|$PWD/core_pattern_pipe_test %p UID=%u GID=%g sig=%s" > \
    /proc/sys/kernel/core_pattern
# exit
$ sleep 100
^\                     # 输入 control-backslash
Quit (core dumped)
$ cat core.info
argc=5
argc[0]=</home/mtk/core_pattern_pipe_test>
argc[1]=<20575>
argc[2]=<UID=1000>
argc[3]=<GID=100>
argc[4]=<sig=3>
Total bytes in core dump: 282624
```

### 程序源码

```c
/* core_pattern_pipe_test.c */

#define _GNU_SOURCE
#include <sys/stat.h>
#include <fcntl.h>
#include <limits.h>
#include <stdio.h>
#include <stdlib.h>
#include <unistd.h>

#define BUF_SIZE 1024

int
main(int argc, char *argv[])
{
    ssize_t nread, tot;
    char buf[BUF_SIZE];
    FILE *fp;
    char cwd[PATH_MAX];

    /* 将当前工作目录改为崩溃进程的工作目录。 */

    snprintf(cwd, PATH_MAX, "/proc/%s/cwd", argv[1]);
    chdir(cwd);

    /* 将输出写入该目录中的文件 "core.info"。 */

    fp = fopen("core.info", "w+");
    if (fp == NULL)
        exit(EXIT_FAILURE);

    /* 显示传递给 core_pattern 管道程序的命令行参数。 */

    fprintf(fp, "argc=%d\n", argc);
    for (size_t j = 0; j < argc; j++)
        fprintf(fp, "argc[%zu]=<%s>\n", j, argv[j]);

    /* 统计标准输入（核心转储）中的字节数。 */

    tot = 0;
    while ((nread = read(STDIN_FILENO, buf, BUF_SIZE)) > 0)
        tot += nread;
    fprintf(fp, "Total bytes in core dump: %zd\n", tot);

    fclose(fp);
    exit(EXIT_SUCCESS);
}
```

## SEE ALSO

`bash(1)`, `coredumpctl(1)`, `gdb(1)`, `getrlimit(2)`, `mmap(2)`, `prctl(2)`, `sigaction(2)`, `elf(5)`, `proc(5)`, `pthreads(7)`, `signal(7)`, `systemd-coredump(8)`

## COLOPHON

本页是 *man-pages*（Linux 内核和 C 库用户空间接口文档）项目的一部分。有关该项目的信息可在 ⟨https://www.kernel.org/doc/man-pages/⟩ 找到。如果你对本手册页有缺陷报告，请参见 ⟨https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING⟩。本页取自 2026-09-09 从 ⟨https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/⟩ 获取的 `man-pages-6.19.tar.gz` tarball。如果你发现本页 HTML 版本存在任何渲染问题，或者你认为有更好或更及时的页面来源，或者你对本 COLOPHON 中的信息（该信息*并非*原始手册页的一部分）有更正或改进，请发送邮件至 `man-pages@man7.org`。

Linux man-pages 6.19 2026-05-07 `core(5)`