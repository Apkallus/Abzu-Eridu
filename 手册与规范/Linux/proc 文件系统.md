https://docs.kernel.org/filesystems/proc.html

# /proc 文件系统

| | | |
|---|---|---|
| `/proc/sys` | Terrehon Bowden <terrehon@pacbell.net>、Bodo Bauer <bb@ricochet.net> | 1999 年 10 月 7 日 |
| 2.4.x 更新 | Jorge Nerin <comandante@zaralinux.com> | 2000 年 11 月 14 日 |
| 移动 `/proc/sys` | Shen Feng <shen@cn.fujitsu.com> | 2009 年 4 月 1 日 |
| 修复/更新第 1.1 部分 | Stefani Seibold <stefani@seibold.net> | 2009 年 6 月 9 日 |

## 序言

### 0.1 引言/致谢

我们要感谢 Alan Cox、Rik van Riel 和 Alexey Kuznetsov 以及许多其他人在编写本文档时提供的帮助。我们还要特别感谢 Andi Kleen 提供的文档，我们在创建本文档时大量依赖了这些文档，也感谢他提供的额外信息。感谢所有为 Linux 内核贡献源代码或文档、帮助创建了这个伟大软件的人…… :)

本文档的最新版本可在线获取：<https://www.kernel.org/doc/html/latest/filesystems/proc.html>

### 0.2 法律声明

我们不保证本文档的正确性，如果你因为文档错误而把系统搞砸了来找我们抱怨，我们不会觉得有责任……

## 第 1 章：收集系统信息

### 本章内容

- 研究伪文件系统 `/proc` 的属性及其提供运行中 Linux 系统信息的能力
- 检查 `/proc` 的结构
- 揭示关于内核和系统上运行进程的各种信息

---

`proc` 文件系统充当内核内部数据结构的接口。它可用于获取系统信息，并在运行时更改某些内核参数（sysctl）。

首先，我们来看 `/proc` 的只读部分。在第 2 章中，我们将展示如何使用 `/proc/sys` 更改设置。

### 1.1 进程特定子目录

目录 `/proc` 包含（除其他内容外）系统上运行的每个进程的一个子目录，以进程 ID（PID）命名。

链接 `self` 指向正在读取文件系统的进程。每个进程子目录具有表 1-1 中列出的条目。

进程无需额外权限即可从 `/proc/PID/*` 读取自己的信息。读取其他进程的 `/proc/PID/*` 信息时，读取进程需要具有带 `PTRACE_MODE_READ` 访问权限的 `CAP_SYS_PTRACE` 能力，或者具有 `CAP_PERFMON` 能力。这适用于所有只读信息，如 `maps`、`environ`、`pagemap` 等。唯一例外是 `mem` 文件，由于其读写性质，它需要带更高 `PTRACE_MODE_ATTACH` 权限的 `CAP_SYS_PTRACE` 能力；`CAP_PERFMON` 能力不会授予访问其他进程 `/proc/PID/mem` 的权限。

请注意，指向 `/proc/<pid>` 或其包含的任何文件或子目录的已打开文件描述符，并不能阻止 `<pid>` 在退出后被内核用于其他进程。对对应于已死亡进程的已打开 `/proc/<pid>` 文件描述符的操作，永远不会作用于内核可能偶然也分配了进程 ID `<pid>` 的任何新进程。相反，对这些 FD 的操作通常以 `ESRCH` 失败。

**表 1-1：/proc 中的进程特定条目**

| 文件 | 内容 |
|---|---|
| `clear_refs` | 清除 `smaps` 输出中显示的页引用位 |
| `cmdline` | 命令行参数 |
| `cpu` | 当前及上次执行所在的 CPU（2.4）（smp） |
| `cwd` | 指向当前工作目录的链接 |
| `environ` | 环境变量的值 |
| `exe` | 指向此进程可执行文件的链接 |
| `fd` | 包含所有文件描述符的目录 |
| `maps` | 到可执行文件和库文件的内存映射（2.4） |
| `mem` | 此进程持有的内存 |
| `root` | 指向此进程根目录的链接 |
| `stat` | 进程状态 |
| `statm` | 进程内存状态信息 |
| `status` | 人类可读形式的进程状态 |
| `wchan` | 在 `CONFIG_KALLSYMS=y` 时存在：显示任务阻塞所在的内核函数符号——如果未阻塞则为 `0`。 |
| `pagemap` | 页表 |
| `stack` | 报告完整栈回溯，通过 `CONFIG_STACKTRACE` 启用 |
| `smaps` | 基于 `maps` 的扩展，显示每个映射的内存消耗及与之关联的标志 |
| `smaps_rollup` | 进程所有映射的累计 `smaps` 统计。这可以从 `smaps` 推导，但更快、更方便 |
| `numa_maps` | 基于 `maps` 的扩展，显示每个映射的内存局部性和绑定策略以及内存使用量（以页计）。 |

例如，要获取进程的状态信息，你只需读取文件 `/proc/PID/status`：

```console
> cat /proc/self/status
Name:   cat
State:  R (running)
Tgid:   5452
Pid:    5452
PPid:   743
TracerPid:      0                                             (2.4)
Uid:    501     501     501     501
Gid:    100     100     100     100
FDSize: 256
Groups: 100 14 16
Kthread:    0
VmPeak:     5004 kB
VmSize:     5004 kB
VmLck:         0 kB
VmHWM:       476 kB
VmRSS:       476 kB
RssAnon:             352 kB
RssFile:             120 kB
RssShmem:              4 kB
VmData:      156 kB
VmStk:        88 kB
VmExe:        68 kB
VmLib:      1412 kB
VmPTE:        20 kb
VmSwap:        0 kB
HugetlbPages:          0 kB
CoreDumping:    0
THP_enabled:    1
Threads:        1
SigQ:   0/28578
SigPnd: 0000000000000000
ShdPnd: 0000000000000000
SigBlk: 0000000000000000
SigIgn: 0000000000000000
SigCgt: 0000000000000000
CapInh: 00000000fffffeff
CapPrm: 0000000000000000
CapEff: 0000000000000000
CapBnd: ffffffffffffffff
CapAmb: 0000000000000000
NoNewPrivs:     0
Seccomp:        0
Speculation_Store_Bypass:       thread vulnerable
SpeculationIndirectBranch:      conditional enabled
voluntary_ctxt_switches:        0
nonvoluntary_ctxt_switches:     1
```

这向你展示了几乎与用 `ps` 命令查看时相同的信息。事实上，`ps` 使用 `proc` 文件系统来获取信息。但通过读取文件 `/proc/PID/status`，你可以获得更详细的进程视图。其字段在表 1-2 中描述。

`statm` 文件包含有关进程内存使用情况的更详细信息。其七个字段在表 1-3 中解释。`stat` 文件包含有关进程本身的详细信息。其字段在表 1-4 中解释。

（面向 SMP 配置用户）

为使统计可伸缩，RSS 相关信息以异步方式处理，值可能不十分精确。要查看某一时刻的精确快照，可以查看 `/proc/<pid>/smaps` 文件并扫描页表。它很慢但非常精确。

**表 1-2：status 字段内容（截至 4.19）**

| 字段 | 内容 |
|---|---|
| `Name` | 可执行文件的文件名 |
| `Umask` | 文件模式创建掩码 |
| `State` | 状态（R 表示运行，S 表示睡眠，D 表示不可中断睡眠等待，Z 表示僵尸，T 表示被跟踪或已停止） |
| `Tgid` | 线程组 ID |
| `Ngid` | NUMA 组 ID（无则为 0） |
| `Pid` | 进程 ID |
| `PPid` | 父进程的进程 ID |
| `TracerPid` | 跟踪此进程的进程 PID（未跟踪则为 0，或跟踪器在当前 PID 命名空间之外） |
| `Uid` | 真实、有效、保存集和文件系统 UID |
| `Gid` | 真实、有效、保存集和文件系统 GID |
| `FDSize` | 当前分配的文件描述符槽数 |
| `Groups` | 补充组列表 |
| `NStgid` | 后代命名空间线程组 ID 层级 |
| `NSpid` | 后代命名空间进程 ID 层级 |
| `NSpgid` | 后代命名空间进程组 ID 层级 |
| `NSsid` | 后代命名空间会话 ID 层级 |
| `Kthread` | 内核线程标志，1 为是，0 为否 |
| `VmPeak` | 峰值虚拟内存大小 |
| `VmSize` | 程序总大小 |
| `VmLck` | 锁定内存大小 |
| `VmPin` | 固定内存大小 |
| `VmHWM` | 峰值常驻集大小（“高水位标记”） |
| `VmRSS` | 内存部分大小。包含以下三部分（`VmRSS = RssAnon + RssFile + RssShmem`） |
| `RssAnon` | 常驻匿名内存大小 |
| `RssFile` | 常驻文件映射大小 |
| `RssShmem` | 常驻 shmem 内存大小（包括 SysV shm、tmpfs 映射和共享匿名映射） |
| `VmData` | 私有数据段大小 |
| `VmStk` | 栈段大小 |
| `VmExe` | 文本段大小 |
| `VmLib` | 共享库代码大小 |
| `VmPTE` | 页表条目大小 |
| `VmSwap` | 匿名私有数据使用的交换空间量（不包括 shmem 交换使用量） |
| `HugetlbPages` | hugetlb 内存部分大小 |
| `CoreDumping` | 进程内存当前正在转储（杀死进程可能导致核心文件损坏） |
| `THP_enabled` | 进程允许使用 THP（在进程上设置 `PR_SET_THP_DISABLE` 以完全禁用 THP 而不仅是部分禁用时返回 0） |
| `Threads` | 线程数 |
| `SigQ` | 已排队信号数/队列最大数 |
| `SigPnd` | 线程待处理信号的位图 |
| `ShdPnd` | 进程共享待处理信号的位图 |
| `SigBlk` | 被阻塞信号的位图 |
| `SigIgn` | 被忽略信号的位图 |
| `SigCgt` | 被捕获信号的位图 |
| `CapInh` | 可继承能力的位图 |
| `CapPrm` | 许可能力的位图 |
| `CapEff` | 有效能力的位图 |
| `CapBnd` | 能力边界集的位图 |
| `CapAmb` | 环境能力的位图 |
| `NoNewPrivs` | `no_new_privs`，类似 `prctl(PR_GET_NO_NEW_PRIV, ...)` |
| `Seccomp` | seccomp 模式，类似 `prctl(PR_GET_SECCOMP, ...)` |
| `Speculation_Store_Bypass` | 推测存储绕过缓解状态 |
| `SpeculationIndirectBranch` | 间接分支推测模式 |
| `Cpus_allowed` | 此进程可在其上运行的 CPU 掩码 |
| `Cpus_allowed_list` | 同上，但为“列表格式” |
| `Mems_allowed` | 允许此进程使用的内存节点掩码 |
| `Mems_allowed_list` | 同上，但为“列表格式” |
| `voluntary_ctxt_switches` | 自愿上下文切换次数 |
| `nonvoluntary_ctxt_switches` | 非自愿上下文切换次数 |

**表 1-3：statm 字段内容（截至 2.6.8-rc3）**

| 字段 | 内容 | |
|---|---|---|
| `size` | 程序总大小（页） | （与 status 中的 `VmSize` 相同） |
| `resident` | 内存部分大小（页） | （与 status 中的 `VmRSS` 相同） |
| `shared` | 共享页数 | （即由文件支撑，与 status 中的 `RssFile+RssShmem` 相同） |
| `trs` | 属于“代码”的页数 | （不包括库；已损坏，包含数据段） |
| `lrs` | 库的页数 | （在 2.6 上始终为 0） |
| `drs` | 数据/栈的页数 | （包括库；已损坏，包含库文本） |
| `dt` | 脏页数 | （在 2.6 上始终为 0） |

**表 1-4：stat 字段内容（截至 2.6.30-rc7）**

| 字段 | 内容 |
|---|---|
| `pid` | 进程 ID |
| `tcomm` | 可执行文件的文件名 |
| `state` | 状态（R 表示运行，S 表示睡眠，D 表示不可中断睡眠等待，Z 表示僵尸，T 表示被跟踪或已停止） |
| `ppid` | 父进程的进程 ID |
| `pgrp` | 进程的 `pgrp` |
| `sid` | 会话 ID |
| `tty_nr` | 进程使用的 tty |
| `tty_pgrp` | tty 的 `pgrp` |
| `flags` | 任务标志 |
| `min_flt` | 次要缺页次数 |
| `cmin_flt` | 子进程的次要缺页次数 |
| `maj_flt` | 主要缺页次数 |
| `cmaj_flt` | 子进程的主要缺页次数 |
| `utime` | 用户态 jiffies |
| `stime` | 内核态 jiffies |
| `cutime` | 子进程的用户态 jiffies |
| `cstime` | 子进程的内核态 jiffies |
| `priority` | 优先级 |
| `nice` | nice 级别 |
| `num_threads` | 线程数 |
| `it_real_value` | （已过时，始终为 0） |
| `start_time` | 系统启动后进程开始的时间 |
| `vsize` | 虚拟内存大小 |
| `rss` | 常驻集内存大小 |
| `rsslim` | rss 的当前限制（字节） |
| `start_code` | 程序文本可运行的最小地址 |
| `end_code` | 程序文本可运行的最大地址 |
| `start_stack` | 主进程栈起点的地址 |
| `esp` | ESP 的当前值 |
| `eip` | EIP 的当前值 |
| `pending` | 待处理信号的位图 |
| `blocked` | 被阻塞信号的位图 |
| `sigign` | 被忽略信号的位图 |
| `sigcatch` | 被捕获信号的位图 |
| `0` | （占位符，曾为 wchan 地址，请改用 `/proc/PID/wchan`） |
| `0` | （占位符） |
| `0` | （占位符） |
| `exit_signal` | 退出时发送给父线程的信号 |
| `task_cpu` | 任务调度所在的 CPU |
| `rt_priority` | 实时优先级 |
| `policy` | 调度策略（`man sched_setscheduler`） |
| `blkio_ticks` | 等待块 I/O 所花费的时间 |
| `gtime` | 任务的客户机时间（jiffies） |
| `cgtime` | 任务子进程的客户机时间（jiffies） |
| `start_data` | 程序 data+bss 放置的最小地址 |
| `end_data` | 程序 data+bss 放置的最大地址 |
| `start_brk` | 程序堆可通过 `brk()` 扩展的最小地址 |
| `arg_start` | 程序命令行放置的最小地址 |
| `arg_end` | 程序命令行放置的最大地址 |
| `env_start` | 程序环境放置的最小地址 |
| `env_end` | 程序环境放置的最大地址 |
| `exit_code` | 线程的退出码，形式与 `waitpid` 系统调用报告的一致 |

`/proc/PID/maps` 文件包含当前映射的内存区域及其访问权限。

格式为：

```
address           perms offset  dev   inode      pathname

08048000-08049000 r-xp 00000000 03:00 8312       /opt/test
08049000-0804a000 rw-p 00001000 03:00 8312       /opt/test
0804a000-0806b000 rw-p 00000000 00:00 0          [heap]
a7cb1000-a7cb2000 ---p 00000000 00:00 0
a7cb2000-a7eb2000 rw-p 00000000 00:00 0
a7eb2000-a7eb3000 ---p 00000000 00:00 0
a7eb3000-a7ed5000 rw-p 00000000 00:00 0
a7ed5000-a8008000 r-xp 00000000 03:00 4222       /lib/libc.so.6
a8008000-a800a000 r--p 00133000 03:00 4222       /lib/libc.so.6
a800a000-a800b000 rw-p 00135000 03:00 4222       /lib/libc.so.6
a800b000-a800e000 rw-p 00000000 00:00 0
a800e000-a8022000 r-xp 00000000 03:00 14462      /lib/libpthread.so.0
a8022000-a8023000 r--p 00013000 03:00 14462      /lib/libpthread.so.0
a8023000-a8024000 rw-p 00014000 03:00 14462      /lib/libpthread.so.0
a8024000-a8027000 rw-p 00000000 00:00 0
a8027000-a8043000 r-xp 00000000 03:00 8317       /lib/ld-linux.so.2
a8043000-a8044000 r--p 0001b000 03:00 8317       /lib/ld-linux.so.2
a8044000-a8045000 rw-p 0001c000 03:00 8317       /lib/ld-linux.so.2
aff35000-aff4a000 rw-p 00000000 00:00 0          [stack]
ffffe000-fffff000 r-xp 00000000 00:00 0          [vdso]
```

其中“address”是它在进程中所占的地址空间，“perms”是一组权限：

```
r = 读
w = 写
x = 执行
s = 共享
p = 私有（写时复制）
```

“offset”是映射内的偏移，“dev”是设备（主:次），“inode”是该设备上的 inode。0 表示没有 inode 与该内存区域关联，比如 BSS（未初始化数据）的情况。“pathname”显示此映射关联的文件名。如果映射不与文件关联：

| | |
|---|---|
| `[heap]` | 程序的堆 |
| `[stack]` | 主进程的栈 |
| `[vdso]` | “虚拟动态共享对象”，内核系统调用处理程序 |
| `[anon:<name>]` | 已被用户空间命名的私有匿名映射 |
| `[anon_shmem:<name>]` | 已被用户空间命名的匿名共享内存映射 |

或者如果为空，则该映射是匿名的。

从 6.11 内核开始，`/proc/PID/maps` 提供了一种基于 ioctl() 的替代 API，能够灵活且高效地查询和过滤各个 VMA。此接口是二进制的，旨在实现更高效、更简单的程序化使用。在 `linux/fs.h` UAPI 头文件中定义的 `struct procmap_query` 作为 `PROCMAP_QUERY` ioctl() 命令的输入/输出参数。有关查询语义、支持的标志、返回数据以及通用 API 用法信息的详情，参见 `linux/fs.h` UAPI 头文件中的注释。

`/proc/PID/smaps` 是基于 maps 的扩展，显示进程每个映射的内存消耗。对于每个映射（又称虚拟内存区域，或 VMA），都有一系列如下所示的行：

```
08048000-080bc000 r-xp 00000000 03:02 13130      /bin/bash

Size:               1084 kB
KernelPageSize:        4 kB
MMUPageSize:           4 kB
Rss:                 892 kB
Pss:                 374 kB
Pss_Dirty:             0 kB
Shared_Clean:        892 kB
Shared_Dirty:          0 kB
Private_Clean:         0 kB
Private_Dirty:         0 kB
Referenced:          892 kB
Anonymous:             0 kB
KSM:                   0 kB
LazyFree:              0 kB
AnonHugePages:         0 kB
FilePmdMapped:         0 kB
ShmemPmdMapped:        0 kB
Shared_Hugetlb:        0 kB
Private_Hugetlb:       0 kB
Swap:                  0 kB
SwapPss:               0 kB
Locked:                0 kB
THPeligible:           0
VmFlags: rd ex mr mw me dw
```

其中第一行显示的信息与 `/proc/PID/maps` 中为该映射显示的信息相同。后续行显示映射大小（`Size`）；在支撑 VMA 时分配的最小可能页大小（`KernelPageSize`），即可执行 VMA 修改的粒度；MMU 在支撑 VMA 时可能使用的最小可能页大小（`MMUPageSize`）；当前常驻 RAM 的映射量（`RSS`）；进程对此映射的比例份额（`PSS`）；以及映射中干净和脏的共享与私有页数。

“KernelPageSize”始终与“MMUPageSize”对应，除非在 MMU 使用较小页大小的系统上仿真了较大的内核页大小，例如某些使用 hugetlb 的 PPC64 配置。此外，“KernelPageSize”和“MMUPageSize”始终对应 VMA 在其生命周期内可能遇到的最小可能粒度（回退）。这些值不受透明大页生效或任何使用较大 MMU 页大小（无论是通过体系结构大页映射还是 MMU 执行的其他显式/隐式虚拟范围合并）的影响。“AnonHugePages”、“ShmemPmdMapped”和“FilePmdMapped”提供对 PMD 级体系结构大页映射使用情况的洞察。

进程的“比例集大小”（PSS）是它在内存中所拥有页数的计数，其中每页除以共享它的进程数。因此，如果一个进程有 1000 页完全归其自己，另有 1000 页与另一个进程共享，则其 PSS 为 1500。“Pss_Dirty”是 PSS 中由脏页组成的部分。（不包含“Pss_Clean”，但可以通过从“Pss”中减去“Pss_Dirty”来计算。）

传统上，如果一页恰好被映射一次，则计为“私有”；如果一页被映射多次，即使在同一进程中多次映射，也计为“共享”。请注意，此统计与 `MAP_SHARED` 无关。

在某些内核配置中，属于较大分配（例如 THP）的页的语义可能不同：如果相应大分配的所有页都*确实*映射在同一进程中，则即使该页在该进程中被映射多次，也计为“私有”。如果较大分配的任何页*可能*映射在不同进程中，则该页计为“共享”。在某些情况下，即使已不再如此，较大分配也可能被视为“可能由多个进程映射”。

某些内核配置不跟踪较大分配中某一页被映射的精确次数。在这种情况下，计算 PSS 时，可能使用该较大分配中每页的平均映射数作为该页映射数的近似值。此时 PSS 计算将不精确。

“Referenced”表示当前标记为被引用或访问的内存量。

“Anonymous”显示不属于任何文件的内存量。即使与文件关联的映射也可能包含匿名页：当使用 `MAP_PRIVATE` 且页被修改时，文件页会被私有匿名副本替换。

“KSM”报告有多少页是 KSM 页。注意不包括 KSM 放置的零页，仅包括实际的 KSM 页。

“LazyFree”显示由 `madvise(MADV_FREE)` 标记的内存量。内存不会立即通过 `madvise()` 释放。如果内存是干净的，它会在内存压力下被释放。请注意，由于当前实现中使用的优化，打印值可能低于实际值。如果这不理想，请提交错误报告。

“AnonHugePages”、“ShmemPmdMapped”和“FilePmdMapped”显示当前由 PMD 级体系结构大页映射所映射的、由透明大页支撑的内存量。“AnonHugePages”对应不属于文件的内存，“ShmemPmdMapped”对应共享内存（shmem/tmpfs），“FilePmdMapped”对应文件支撑的内存（不包括 shmem/tmpfs）。

对于未由 PMD 级体系结构大页映射所映射的透明大页（或类似概念），没有专门的条目。

“Shared_Hugetlb”和“Private_Hugetlb”显示由 hugetlbfs 页支撑的内存

### 1.2 内核数据

与进程条目类似，内核数据文件提供关于运行中内核的信息。用于获取这些信息的文件包含在 `/proc` 中，列于表 1-5。并非所有这些文件都会出现在你的系统中。哪些文件存在、哪些缺失取决于内核配置和已加载的模块。

**表 1-5：/proc 中的内核信息**

| 文件 | 内容 |
|---|---|
| `allocinfo` | 内存分配分析信息 |
| `apm` | 高级电源管理信息 |
| `bootconfig` | 从启动配置获得的内核命令行，并且，如果存在来自引导加载程序的内核参数，则有一个“# Parameters from bootloader:”行，后跟一行以“# ”为前缀包含这些参数的内容。（5.5） |
| `buddyinfo` | 内核内存分配器信息（见正文）（2.5） |
| `bus` | 包含总线特定信息的目录 |
| `cmdline` | 内核命令行，来自引导加载程序以及嵌入内核映像中的内容 |
| `cpuinfo` | 关于 CPU 的信息 |
| `devices` | 可用设备（块设备和字符设备） |
| `dma` | 已使用的 DMA 通道 |
| `filesystems` | 支持的文件系统 |
| `driver` | 各种驱动分组于此，目前为 rtc（2.4） |
| `execdomains` | 执行域，与安全相关（2.4） |
| `fb` | 帧缓冲设备（2.4） |
| `fs` | 文件系统参数，目前为 nfs/exports（2.4） |
| `ide` | 包含 IDE 子系统信息的目录 |
| `interrupts` | 中断使用情况 |
| `iomem` | 内存映射（2.4） |
| `ioports` | I/O 端口使用情况 |
| `irq` | IRQ 到 CPU 亲和性的掩码（2.4）（smp？） |
| `isapnp` | ISA PnP（即插即用）信息（2.4） |
| `kcore` | 内核核心映像（可为 ELF 或 A.OUT（2.4 中已废弃）） |
| `kmsg` | 内核消息 |
| `ksyms` | 内核符号表 |
| `loadavg` | 最近 1、5、15 分钟的平均负载；当前可运行（运行中或就绪队列中）的进程数；系统中进程总数；最后创建的 PID。所有字段以一个空格分隔，但“当前可运行的进程数”与“系统中进程总数”以斜杠（`/`）分隔。示例：`0.61 0.61 0.55 3/828 22084` |
| `locks` | 内核锁 |
| `meminfo` | 内存信息 |
| `misc` | 杂项 |
| `modules` | 已加载模块列表 |
| `mounts` | 已挂载的文件系统 |
| `net` | 网络信息（见正文） |
| `pagetypeinfo` | 额外的页分配器信息（见正文）（2.5） |
| `partitions` | 系统已知分区表 |
| `pci` | 已废弃的 PCI 总线信息（新方式 → /proc/bus/pci/，由 lspci 解耦）（2.4） |
| `rtc` | 实时时钟 |
| `scsi` | SCSI 信息（见正文） |
| `slabinfo` | Slab 池信息 |
| `softirqs` | softirq 使用情况 |
| `stat` | 总体统计 |
| `swaps` | 交换空间利用率 |
| `sys` | 参见第 2 章 |
| `sysvipc` | SysVIPC 资源信息（msg、sem、shm）（2.4） |
| `tty` | tty 驱动信息 |
| `uptime` | 自启动以来的挂钟时间，所有 CPU 的累计空闲时间 |
| `version` | 内核版本 |
| `video` | 视频资源的 bttv 信息（2.4） |
| `vmallocinfo` | 显示 vmalloc 区域 |

例如，你可以通过查看文件 `/proc/interrupts` 来检查当前哪些中断正在使用以及它们用于什么：

```console
> cat /proc/interrupts
           CPU0
  0:    8728810          XT-PIC  timer
  1:        895          XT-PIC  keyboard
  2:          0          XT-PIC  cascade
  3:     531695          XT-PIC  aha152x
  4:    2014133          XT-PIC  serial
  5:      44401          XT-PIC  pcnet_cs
  8:          2          XT-PIC  rtc
 11:          8          XT-PIC  i82365
 12:     182918          XT-PIC  PS/2 Mouse
 13:          1          XT-PIC  fpu
 14:    1232265          XT-PIC  ide0
 15:          7          XT-PIC  ide1
NMI:          0
```

在 2.4.* 中，此文件添加了几行 LOC 和 ERR（这次是 SMP 机器的输出）：

```console
> cat /proc/interrupts

           CPU0       CPU1
  0:    1243498    1214548    IO-APIC-edge  timer
  1:       8949       8958    IO-APIC-edge  keyboard
  2:          0          0          XT-PIC  cascade
  5:      11286      10161    IO-APIC-edge  soundblaster
  8:          1          0    IO-APIC-edge  rtc
  9:      27422      27407    IO-APIC-edge  3c503
 12:     113645     113873    IO-APIC-edge  PS/2 Mouse
 13:          0          0          XT-PIC  fpu
 14:      22491      24012    IO-APIC-edge  ide0
 15:       2183       2415    IO-APIC-edge  ide1
 17:      30564      30414   IO-APIC-level  eth0
 18:        177        164   IO-APIC-level  bttv
NMI:    2457961    2457959
LOC:    2457882    2457881
ERR:       2155
```

此处 NMI 递增是因为每个定时器中断都会生成一个 NMI（不可屏蔽中断），NMI 看门狗用它来检测死锁。

LOC 是每个 CPU 内部 APIC 的本地中断计数器。

ERR 在 IO-APIC 总线（在 SMP 系统中连接 CPU 的总线）发生错误时递增。这意味着已检测到错误，IO-APIC 会自动重试传输，所以这应该不是大问题，但你应该阅读 SMP-FAQ。

在 2.6.2* 中，`/proc/interrupts` 再次扩展。这次的目标是让 `/proc/interrupts` 显示系统使用的每个 IRQ 向量，而不仅是那些被认为“最重要”的向量。新向量包括：

- `THR`  
    当机器检查阈值计数器（通常计数内存或缓存的 ECC 纠正错误）超过可配置阈值时引发的中断。仅在某些系统上可用。

- `TRM`  
    当 CPU 温度超过阈值时发生热事件中断。当温度回落到正常时也可能生成此中断。

- `SPU`  
    伪中断是指某些中断在 APIC 能够完全处理之前被某个 IO 设备引发后又撤销。因此 APIC 看到了中断，但不知道它来自哪个设备。对于这种情况，APIC 会生成 IRQ 向量为 `0xff` 的中断。这也可能由芯片组缺陷生成。

- `RES`、`CAL`、`TLB`  
    重新调度、调用和 TLB 刷新中断根据 OS 的需要从一个 CPU 发送到另一个 CPU。通常，内核开发人员和感兴趣的用户使用它们的统计信息来确定给定类型中断的发生情况。

上述 IRQ 向量仅在相关时才显示。例如，阈值向量在 x86_64 平台上不存在。当系统为单处理器时，其他向量会被抑制。截至本文撰写时，只有 i386 和 x86_64 平台支持新的 IRQ 向量显示。

值得关注的是 2.4 中引入了 `/proc/irq` 目录。它可用于设置 IRQ 到 CPU 的亲和性。这意味着你可以将 IRQ“挂钩”到仅一个 CPU，或排除某个 CPU 处理 IRQ。`irq` 子目录的内容是每个 IRQ 一个子目录，以及 `default_smp_affinity`。

例如：

```console
> ls /proc/irq/
0  10  12  14  16  18  2  4  6  8  default_smp_affinity
1  11  13  15  17  19  3  5  7  9
> ls /proc/irq/0/
smp_affinity
```

`smp_affinity` 是一个位掩码，你可以在其中指定哪些 CPU 可以处理该 IRQ。你可以通过以下方式设置：

```console
> echo 1 > /proc/irq/10/smp_affinity
```

这意味着只有第一个 CPU 会处理该 IRQ，但也可以回显 `5`，这意味着只有第一个和第三个 CPU 可以处理该 IRQ。

每个 `smp_affinity` 文件的内容默认相同：

```console
> cat /proc/irq/0/smp_affinity
ffffffff
```

还有一个替代接口 `smp_affinity_list`，它允许指定 CPU 范围而不是位掩码：

```console
> cat /proc/irq/0/smp_affinity_list
1024-1031
```

`default_smp_affinity` 掩码适用于所有非活动 IRQ，即尚未分配/激活、因此缺少 `/proc/irq/[0-9]*` 目录的 IRQ。

在 SMP 系统上，`node` 文件显示使用该 IRQ 的设备报告自己连接到的节点。此硬件局部性信息不包含任何可能的驱动局部性偏好信息。

IRQ 的路由方式由 IO-APIC 处理，它在所有允许处理该 IRQ 的 CPU 之间进行轮询。像往常一样，内核拥有比你更多的信息，并且比你做得更好，因此默认值是几乎所有人的最佳选择。[注意这仅适用于支持“轮询”中断分发的 IO-APIC。]

`/proc` 中还有三个更重要的子目录：`net`、`scsi` 和 `sys`。一般规则是，这些目录的内容甚至存在与否取决于你的内核配置。如果未启用 SCSI，`scsi` 目录可能不存在。`net` 同样如此，只有运行中的内核存在网络支持时它才存在。

`slabinfo` 文件提供 slab 级别的内存使用信息。Linux 在 2.2 版中在页级别之上使用 slab 池进行内存管理。常用对象有自己的 slab 池（例如网络缓冲区、目录缓存等）。

```console
> cat /proc/buddyinfo

Node 0, zone      DMA      0      4      5      4      4      3 ...
Node 0, zone   Normal      1      0      0      1    101      8 ...
Node 0, zone  HighMem      2      0      0      1      1      0 ...
```

外部碎片在某些工作负载下是一个问题，`buddyinfo` 是帮助诊断这些问题的有用工具。`buddyinfo` 将为你提供关于可以安全分配多大区域的线索，或者为什么之前的分配失败了。

每列表示可用的一定阶的页数。在此例中，`ZONE_DMA` 中有 0 个 2^0*PAGE_SIZE 的块，`ZONE_DMA` 中有 4 个 2^1*PAGE_SIZE 的块，`ZONE_NORMAL` 中有 101 个 2^4*PAGE_SIZE 的块可用，等等……

与外部碎片相关的更多信息可在 `pagetypeinfo` 中找到：

```console
> cat /proc/pagetypeinfo
Page block order: 9
Pages per block:  512

Free pages count per migrate type at order       0      1      2      3      4      5      6      7      8      9     10
Node    0, zone      DMA, type    Unmovable      0      0      0      1      1      1      1      1      1      1      0
Node    0, zone      DMA, type  Reclaimable      0      0      0      0      0      0      0      0      0      0      0
Node    0, zone      DMA, type      Movable      1      1      2      1      2      1      1      0      1      0      2
Node    0, zone      DMA, type      Reserve      0      0      0      0      0      0      0      0      0      1      0
Node    0, zone      DMA, type      Isolate      0      0      0      0      0      0      0      0      0      0      0
Node    0, zone    DMA32, type    Unmovable    103     54     77      1      1      1     11      8      7      1      9
Node    0, zone    DMA32, type  Reclaimable      0      0      2      1      0      0      0      0      1      0      0
Node    0, zone    DMA32, type      Movable    169    152    113     91     77     54     39     13      6      1    452
Node    0, zone    DMA32, type      Reserve      1      2      2      2      2      0      1      1      1      1      0
Node    0, zone    DMA32, type      Isolate      0      0      0      0      0      0      0      0      0      0      0

Number of blocks type     Unmovable  Reclaimable      Movable      Reserve      Isolate
Node 0, zone      DMA            2            0            5            1            0
Node 0, zone    DMA32           41            6          967            2            0
```

内核中的碎片避免通过将不同迁移类型的页分组到称为页块的同一连续内存区域来工作。页块通常为默认大页大小，例如 X86-64 上为 2MB。通过根据页的可移动性对页进行分组，内核可以回收页块内的页以满足高阶分配。

`pagetypeinfo` 以页块大小信息开始。然后给出与 `buddyinfo` 相同类型的信息，但按迁移类型细分，最后给出每种类型的页块数量详情。

如果 `min_free_kbytes` 已正确调整（libhugetlbfs 的 `hugeadm` 给出的建议：<https://github.com/libhugetlbfs/libhugetlbfs/>），可以估计在给定时间点可能可以分配的大页数量。所有“可移动”块应可分配，除非内存已被 `mlock()`。一些可回收块也应可分配，尽管可能需要回收大量文件系统元数据才能实现。

#### allocinfo

提供代码库中所有位置的内存分配信息。代码中的每个分配由其源文件、行号、模块（如果源自可加载模块）以及调用分配的函数标识。每个位置分配的字节数和调用次数会被报告。第一行表示文件版本，第二行是列出文件中字段的表头。如果文件版本为 2.0 或更高，则每行可包含额外的 `<key>:<value>` 对，表示关于调用点的额外信息。例如，如果计数器不准确，该行将附加 `accurate:no` 对。

v2 中支持的标记：`accurate:no`

> 此行的计数器绝对值不准确，因为无法分配内存来跟踪此位置所做的某些分配。这些计数器中的增量是准确的，因此计数器可用于跟踪分配大小和计数变化。

示例输出：

```console
 > tail -n +3 /proc/allocinfo | sort -rn
127664128    31168 mm/page_ext.c:270 func:alloc_page_ext
 56373248     4737 mm/slub.c:2259 func:alloc_slab_page
 14880768     3633 mm/readahead.c:247 func:page_cache_ra_unbounded
 14417920     3520 mm/mm_init.c:2530 func:alloc_large_system_hash
 13377536      234 block/blk-mq.c:3421 func:blk_mq_alloc_rqs
 11718656     2861 mm/filemap.c:1919 func:__filemap_get_folio
  9192960     2800 kernel/fork.c:307 func:alloc_thread_stack_node
  4206592        4 net/netfilter/nf_conntrack_core.c:2567 func:nf_ct_alloc_hashtable
  4136960     1010 drivers/staging/ctagmod/ctagmod.c:20 [ctagmod] func:ctagmod_start
  3940352      962 mm/memory.c:4214 func:alloc_anon_folio
  2894464    22613 fs/kernfs/dir.c:615 func:__kernfs_new_node
  ...
```

#### meminfo

提供内存分布和利用率信息。这因体系结构和编译选项而异。此处报告的一些计数器重叠。非重叠计数器报告的内存可能不会加起来等于总内存使用量，某些工作负载的差异可能很大。在许多情况下，还有其他方法可以通过子系统特定接口了解额外内存使用情况，例如用于 TCP 内存分配的 `/proc/net/sockstat`。

示例输出。你可能没有所有这些字段。

```console
> cat /proc/meminfo

MemTotal:       32858820 kB
MemFree:        21001236 kB
MemAvailable:   27214312 kB
Buffers:          581092 kB
Cached:          5587612 kB
SwapCached:            0 kB
Active:          3237152 kB
Inactive:        7586256 kB
Active(anon):      94064 kB
Inactive(anon):  4570616 kB
Active(file):    3143088 kB
Inactive(file):  3015640 kB
Unevictable:           0 kB
Mlocked:               0 kB
SwapTotal:             0 kB
SwapFree:              0 kB
Zswap:              1904 kB
Zswapped:           7792 kB
Dirty:                12 kB
Writeback:             0 kB
AnonPages:       4654780 kB
Mapped:           266244 kB
Shmem:              9976 kB
KReclaimable:     517708 kB
Slab:             660044 kB
SReclaimable:     517708 kB
SUnreclaim:       142336 kB
KernelStack:       11168 kB
PageTables:        20540 kB
SecPageTables:         0 kB
NFS_Unstable:          0 kB
Bounce:                0 kB
WritebackTmp:          0 kB
CommitLimit:    16429408 kB
Committed_AS:    7715148 kB
VmallocTotal:   34359738367 kB
VmallocUsed:       40444 kB
VmallocChunk:          0 kB
Percpu:            29312 kB
EarlyMemtestBad:       0 kB
HardwareCorrupted:     0 kB
AnonHugePages:   4149248 kB
ShmemHugePages:        0 kB
ShmemPmdMapped:        0 kB
FileHugePages:         0 kB
FilePmdMapped:         0 kB
CmaTotal:              0 kB
CmaFree:               0 kB
Unaccepted:            0 kB
Balloon:               0 kB
GPUActive:             0 kB
GPUReclaim:            0 kB
HugePages_Total:       0
HugePages_Free:        0
HugePages_Rsvd:        0
HugePages_Surp:        0
Hugepagesize:       2048 kB
Hugetlb:               0 kB
DirectMap4k:      401152 kB
DirectMap2M:    10008576 kB
DirectMap1G:    24117248 kB
```

- `MemTotal`  
    总可用 RAM（即物理 RAM 减去一些保留位和内核二进制代码）。

- `MemFree`  
    总空闲 RAM。在高内存系统上，为 `LowFree+HighFree` 之和。

- `MemAvailable`  
    估计可用于启动新应用程序而无需交换的内存量。由 `MemFree`、`SReclaimable`、文件 LRU 列表的大小以及每个区域中的低水位线计算得出。该估计考虑了系统需要一些页缓存才能良好运行，以及并非所有可回收 slab 都会可回收，因为某些项正在使用中。这些因素的影响因系统而异。

- `Buffers`  
    原始磁盘块的相对临时存储，不应变得非常大（约 20MB）。

- `Cached`  
    从磁盘读取的文件的内存缓存（页缓存）以及 tmpfs 和 shmem。不包括 `SwapCached`。

- `SwapCached`  
    曾被换出、现已换入但仍存在于交换文件中的内存（如果需要内存，无需再次换出，因为它已在交换文件中。这节省 I/O）。

- `Active`  
    最近使用过的内存，通常除非绝对必要不会被回收。

- `Inactive`  
    最近使用较少的内存。更有可能被回收用于其他目的。

- `Unevictable`  
    为用户空间分配且无法回收的内存，例如 mlocked 页、ramfs 支撑页、secret memfd 页等。

- `Mlocked`  
    用 `mlock()` 锁定的内存。

- `HighTotal`、`HighFree`  
    高内存是物理内存约 860MB 以上的所有内存。高内存区域供用户空间程序或页缓存使用。内核必须使用技巧来访问此内存，使其访问比低内存慢。

- `LowTotal`、`LowFree`  
    低内存是可用于高内存可用的所有用途的内存，但也可供内核用于自己的数据结构。除许多其他用途外，Slab 中的所有内容都在这里分配。低内存耗尽时会发生糟糕的事情。

- `SwapTotal`  
    可用交换空间总量。

- `SwapFree`  
    已从 RAM 逐出并暂时位于磁盘上的内存。

- `Zswap`  
    zswap 后端消耗的内存（压缩后大小）。

- `Zswapped`  
    存储在 zswap 中的匿名内存量（原始大小）。

- `Dirty`  
    等待写回磁盘的内存。

- `Writeback`  
    正在主动写回磁盘的内存。

- `AnonPages`  
    映射到用户空间页表的非文件支撑页。注意某些内核配置可能将较大分配（例如 THP）的所有页视为“已映射”，一旦映射了单个页。

- `Mapped`  
    已被 mmap 的文件，例如库。注意某些内核配置可能将较大分配（例如 THP）的所有页视为“已映射”，一旦映射了单个页。

- `Shmem`  
    共享内存（shmem）和 tmpfs 使用的总内存。

- `KReclaimable`  
    内核在内存压力下将尝试回收的内核分配。包括 `SReclaimable`（见下文）以及其他带收缩器的直接分配。

- `Slab`  
    内核内数据结构缓存。

- `SReclaimable`  
    Slab 的一部分，可能被回收，例如缓存。

- `SUnreclaim`  
    Slab 的一部分，在内存压力下无法回收。

- `KernelStack`  
    所有任务的内核栈消耗的内存。

- `PageTables`  
    用户空间页表消耗的内存。

- `SecPageTables`  
    二级页表消耗的内存，目前在 x86 和 arm64 上包括 KVM mmu 和 IOMMU 分配。

- `NFS_Unstable`  
    始终为零。以前计数已写入服务器但尚未提交到稳定存储的页。

- `Bounce`  
    始终为零。以前用于块设备“反弹缓冲区”的内存。

- `WritebackTmp`  
    始终为零。以前用于 FUSE 临时写回缓冲区的内存。

- `CommitLimit`  
    基于过量提交比率（`vm.overcommit_ratio`），这是系统当前可供分配的内存总量。仅当启用严格过量提交记账时（`vm.overcommit_memory` 中的模式 2）才遵守此限制。

    `CommitLimit` 使用以下公式计算：

    ```
    CommitLimit = ([total RAM pages] - [total huge TLB pages]) *
                   overcommit_ratio / 100 + [total swap pages]
    ```

    例如，在具有 1G 物理 RAM 和 7G 交换空间、`vm.overcommit_ratio` 为 30 的系统上，将产生 7.3G 的 `CommitLimit`。

    更多详情，请参见 mm/overcommit-accounting 中的内存过量提交文档。

- `Committed_AS`  
    当前在系统上分配的内存量。已提交内存是所有进程已分配的内存的 sum，即使它们尚未“使用”它。一个 `malloc()` 了 1G 内存但只触碰了 300M 的进程将显示为使用 1G。这 1G 是 VM 已“提交”的内存，分配应用程序可随时使用。在系统启用严格过量提交时（`vm.overcommit_memory` 中的模式 2），超过 `CommitLimit`（上述）的分配将不被允许。如果需要保证进程在成功分配内存后不会因内存不足而失败，这很有用。

- `VmallocTotal`  
    vmalloc 虚拟地址空间的总大小。

- `VmallocUsed`  
    已使用的 vmalloc 区域量。

- `VmallocChunk`  
    vmalloc 区域中最大的连续空闲块。

- `Percpu`  
    分配给 percpu 分配器的内存，用于支撑 percpu 分配。此统计不包括元数据成本。

- `EarlyMemtestBad`  
    被早期 memtest 识别为损坏的 RAM/内存量（kB）。如果未运行 memtest，则此字段完全不会显示。大小从不向下舍入到 0 kB。这意味着如果报告 0 kB，你可以安全地假设至少有一遍 memtest，且没有一遍发现单个故障 RAM 字节。

- `HardwareCorrupted`  
    内核识别为损坏的 RAM/内存量（KB）。

- `AnonHugePages`  
    映射到用户空间页表的非文件支撑大页。

- `ShmemHugePages`  
    共享内存（shmem）和 tmpfs 使用大页分配的内存。

- `ShmemPmdMapped`  
    使用大页映射到用户空间的共享内存。

- `FileHugePages`  
    使用大页分配的文件系统数据（页缓存）使用的内存。

- `FilePmdMapped`  
    使用大页映射到用户空间的页缓存。

- `CmaTotal`  
    为连续内存分配器（CMA）保留的内存。

- `CmaFree`  
    CMA 保留区中剩余的可用内存。

- `Unaccepted`  
    尚未被客户机接受的内存。

- `Balloon`  
    由 VM Balloon 驱动返回给宿主机的内存。

- `GPUActive`  
    分配给活动 GPU 对象的系统内存。

- `GPUReclaim`  
    存储在 GPU 池中以便复用的系统内存。此内存不计入 `GPUActive`。它是保存在复用池中的可收缩回收内存，因为它具有非标准页表属性，如 WC 或 UC。

- `HugePages_Total`、`HugePages_Free`、`HugePages_Rsvd`、`HugePages_Surp`、`Hugepagesize`、`Hugetlb`  
    参见“HugeTLB Pages”。

- `DirectMap4k`、`DirectMap2M`、`DirectMap1G`  
    内核 RAM 恒等映射中使用的页表大小细分。

#### vmallocinfo

提供 vmalloc/vmap 区域的信息。每个区域一行，包含区域的虚拟地址范围、字节大小、创建者的调用者信息，以及取决于区域类型的可选信息：

| | |
|---|---|
| `pages=nr` | 页数 |
| `phys=addr` | 如果指定了物理地址 |
| `ioremap` | I/O 映射（`ioremap()` 及类似函数） |
| `vmalloc` | `vmalloc()` 区域 |
| `vmap` | `vmap()` 映射的页 |
| `user` | `VM_USERMAP` 区域 |
| `vpages` | 页指针缓冲区已 vmalloc（巨大区域） |
| `N<node>=nr` | （仅在 NUMA 内核上）在内存节点 `<node>` 上分配的页数 |

```console
> cat /proc/vmallocinfo
0xffffc20000000000-0xffffc20000201000 2101248 alloc_large_system_hash+0x204 ...
/0x2c0 pages=512 vmalloc N0=128 N1=128 N2=128 N3=128
0xffffc20000201000-0xffffc20000302000 1052672 alloc_large_system_hash+0x204 ...
/0x2c0 pages=256 vmalloc N0=64 N1=64 N2=64 N3=64
0xffffc20000302000-0xffffc20000304000    8192 acpi_tb_verify_table+0x21/0x4f...
phys=7fee8000 ioremap
0xffffc20000304000-0xffffc20000307000   12288 acpi_tb_verify_table+0x21/0x4f...
phys=7fee7000 ioremap
0xffffc2000031d000-0xffffc2000031f000    8192 init_vdso_vars+0x112/0x210
0xffffc2000031f000-0xffffc2000032b000   49152 cramfs_uncompress_init+0x2e ...
/0x80 pages=11 vmalloc N0=3 N1=3 N2=2 N3=3
0xffffc2000033a000-0xffffc2000033d000   12288 sys_swapon+0x640/0xac0      ...
pages=2 vmalloc N1=2
0xffffc20000347000-0xffffc2000034c000   20480 xt_alloc_table_info+0xfe ...
/0x130 [x_tables] pages=4 vmalloc N0=4
0xffffffffa0000000-0xffffffffa000f000   61440 sys_init_module+0xc27/0x1d00 ...
pages=14 vmalloc N2=14
0xffffffffa000f000-0xffffffffa0014000   20480 sys_init_module+0xc27/0x1d00 ...
pages=4 vmalloc N1=4
0xffffffffa0014000-0xffffffffa0017000   12288 sys_init_module+0xc27/0x1d00 ...
pages=2 vmalloc N1=2
0xffffffffa0017000-0xffffffffa0022000   45056 sys_init_module+0xc27/0x1d00 ...
pages=10 vmalloc N0=10
```

#### softirqs

提供自启动以来每个 CPU 服务的 softirq 处理程序计数。

```console
> cat /proc/softirqs
              CPU0       CPU1       CPU2       CPU3
    HI:          0          0          0          0
TIMER:       27166      27120      27097      27034
NET_TX:          0          0          0         17
NET_RX:         42          0          0         39
BLOCK:           0          0        107       1121
TASKLET:         0          0          0        290
SCHED:       27035      26983      26971      26746
HRTIMER:         0          0          0          0
    RCU:      1678       1769       2178       2250
```

### 1.3 /proc/net 中的网络信息

子目录 `/proc/net` 遵循通常的模式。表 1-8 显示了如果配置内核支持 IP 版本 6 时可获得的额外值。表 1-9 列出了文件及其含义。

**表 1-8：/proc/net 中的 IPv6 信息**

| 文件 | 内容 |
|---|---|
| `udp6` | UDP 套接字（IPv6） |
| `tcp6` | TCP 套接字（IPv6） |
| `raw6` | 原始设备统计（IPv6） |
| `igmp6` | 此主机加入的 IP 多播地址（IPv6） |
| `if_inet6` | IPv6 接口地址列表 |
| `ipv6_route` | IPv6 的内核路由表 |
| `rt6_stats` | 全局 IPv6 路由表统计 |
| `sockstat6` | 套接字统计（IPv6） |
| `snmp6` | Snmp 数据（IPv6） |

**表 1-9：/proc/net 中的网络信息**

| 文件 | 内容 |
|---|---|
| `arp` | 内核 ARP 表 |
| `dev` | 带统计信息的网络设备 |
| `dev_mcast` | 设备正在监听的二层多播组（接口索引、标签、引用数、绑定地址数）。 |
| `dev_stat` | 网络设备状态 |
| `ip_fwchains` | 防火墙链链接 |
| `ip_fwnames` | 防火墙链名称 |
| `ip_masq` | 包含伪装表的目录 |
| `ip_masquerade` | 主伪装表 |
| `netstat` | 网络统计 |
| `raw` | 原始设备统计 |
| `route` | 内核路由表 |
| `rpc` | 包含 rpc 信息的目录 |
| `rt_cache` | 路由缓存 |
| `snmp` | SNMP 数据 |
| `sockstat` | 套接字统计 |
| `softnet_stat` | 在线 CPU 的每 CPU 传入数据包队列统计 |
| `tcp` | TCP 套接字 |
| `udp` | UDP 套接字 |
| `unix` | UNIX 域套接字 |
| `wireless` | 无线接口数据（Wavelan 等） |
| `igmp` | 此主机加入的 IP 多播地址 |
| `psched` | 全局数据包调度器参数。 |
| `netlink` | PF_NETLINK 套接字列表 |
| `ip_mr_vifs` | 多播虚拟接口列表 |
| `ip_mr_cache` | 多播路由缓存列表 |

你可以使用此信息查看系统中可用的网络设备以及通过这些设备路由了多少流量：

```console
> cat /proc/net/dev
Inter-|Receive                                                   |[...
 face |bytes    packets errs drop fifo frame compressed multicast|[...
    lo:  908188   5596     0    0    0     0          0         0 [...
  ppp0:15475140  20721   410    0    0   410          0         0 [...
  eth0:  614530   7085     0    0    0     0          0         1 [...

...] Transmit
...] bytes    packets errs drop fifo colls carrier compressed
...]  908188     5596    0    0    0     0       0          0
...] 1375103    17405    0    0    0     0       0          0
...] 1703981     5535    0    0    0     3       0          0
```

此外，每个通道绑定接口都有自己的目录。例如，`bond0` 设备将有一个名为 `/proc/net/bond0/` 的目录。它将包含特定于该绑定的信息，例如绑定的当前从属、从属的链路状态以及从属链路失败的次数。

### 1.4 SCSI 信息

如果你的系统中有 SCSI 或 ATA 主机适配器，你将在 `/proc/scsi` 中找到以该适配器驱动命名的子目录。你还将在 `/proc/scsi` 中看到所有已识别 SCSI 设备的列表：

```console
>cat /proc/scsi/scsi
Attached devices:
Host: scsi0 Channel: 00 Id: 00 Lun: 00
  Vendor: IBM      Model: DGHS09U          Rev: 03E0
  Type:   Direct-Access                    ANSI SCSI revision: 03
Host: scsi0 Channel: 00 Id: 06 Lun: 00
  Vendor: PIONEER  Model: CD-ROM DR-U06S   Rev: 1.04
  Type:   CD-ROM                           ANSI SCSI revision: 02
```

以驱动命名的目录为系统中找到的每个适配器提供一个文件。这些文件包含关于控制器的信息，包括使用的 IRQ 和 IO 地址范围。显示的信息量取决于你使用的适配器。示例显示了 Adaptec AHA-2940 SCSI 适配器的输出：

```console
> cat /proc/scsi/aic7xxx/0

Adaptec AIC7xxx driver version: 5.1.19/3.2.4
Compile Options:
  TCQ Enabled By Default : Disabled
  AIC7XXX_PROC_STATS     : Disabled
  AIC7XXX_RESET_DELAY    : 5
Adapter Configuration:
           SCSI Adapter: Adaptec AHA-294X Ultra SCSI host adapter
                           Ultra Wide Controller
    PCI MMAPed I/O Base: 0xeb001000
 Adapter SEEPROM Config: SEEPROM found and used.
      Adaptec SCSI BIOS: Enabled
                    IRQ: 10
                   SCBs: Active 0, Max Active 2,
                         Allocated 15, HW 16, Page 255
             Interrupts: 160328
      BIOS Control Word: 0x18b6
   Adapter Control Word: 0x005b
   Extended Translation: Enabled
Disconnect Enable Flags: 0xffff
     Ultra Enable Flags: 0x0001
 Tag Queue Enable Flags: 0x0000
Ordered Queue Tag Flags: 0x0000
Default Tag Queue Depth: 8
    Tagged Queue By Device array for aic7xxx host instance 0:
      {255,255,255,255,255,255,255,255,255,255,255,255,255,255,255,255}
    Actual queue depth per device for aic7xxx host instance 0:
      {1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1}
Statistics:
(scsi0:0:0:0)
  Device using Wide/Sync transfers at 40.0 MByte/sec, offset 8
  Transinfo settings: current(12/8/1/0), goal(12/8/1/0), user(12/15/1/0)
  Total transfers 160151 (74577 reads and 85574 writes)
(scsi0:0:6:0)
  Device using Narrow/Sync transfers at 5.0 MByte/sec, offset 15
  Transinfo settings: current(50/15/0/0), goal(50/15/0/0), user(50/15/0/0)
  Total transfers 0 (0 reads and 0 writes)
```

### 1.5 /proc/parport 中的并口信息

目录 `/proc/parport` 包含系统并口的信息。每个端口有一个子目录，以端口号（0、1、2……）命名。

这些目录包含表 1-10 所示的四个文件。

**表 1-10：/proc/parport 中的文件**

| 文件 | 内容 |
|---|---|
| `autoprobe` | 已获取的任何 IEEE-1284 设备 ID 信息。 |
| `devices` | 使用该端口的设备驱动列表。当前正在使用该端口的设备名称旁会出现一个 `+`（可能不会出现在任何设备旁）。 |
| `hardware` | 并口基地址、IRQ 线和 DMA 通道。 |
| `irq` | parport 为该端口使用的 IRQ。它位于单独文件中，以便你可以通过写入新值（IRQ 号或 `none`）来更改它。 |

### 1.6 /proc/tty 中的 TTY 信息

关于可用和实际使用的 tty 的信息可在目录 `/proc/tty` 中找到。你会在此目录中找到驱动和线路规程的条目，如表 1-11 所示。

**表 1-11：/proc/tty 中的文件**

| 文件 | 内容 |
|---|---|
| `drivers` | 驱动及其使用情况列表 |
| `ldiscs` | 已注册的线路规程 |
| `driver/serial` | 单个 tty 线路的使用统计和状态 |

要查看当前正在使用哪些 tty，你可以直接查看文件 `/proc/tty/drivers`：

```console
> cat /proc/tty/drivers
pty_slave            /dev/pts      136   0-255 pty:slave
pty_master           /dev/ptm      128   0-255 pty:master
pty_slave            /dev/ttyp       3   0-255 pty:slave
pty_master           /dev/pty        2   0-255 pty:master
serial               /dev/cua        5   64-67 serial:callout
serial               /dev/ttyS       4   64-67 serial
/dev/tty0            /dev/tty0       4       0 system:vtmaster
/dev/ptmx            /dev/ptmx       5       2 system
/dev/console         /dev/console    5       1 system:console
/dev/tty             /dev/tty        5       0 system:/dev/tty
unknown              /dev/tty        4    1-63 console
```

### 1.7 /proc/stat 中的杂项内核统计

关于内核活动的各种信息可在 `/proc/stat` 文件中获得。此文件中报告的所有数字都是自系统首次启动以来的累计值。快速查看只需 cat 该文件：

```console
> cat /proc/stat
cpu  237902850 368826709 106375398 1873517540 1135548 0 14507935 0 0 0
cpu0 60045249 91891769 26331539 468411416 495718 0 5739640 0 0 0
cpu1 59746288 91759249 26609887 468860630 312281 0 4384817 0 0 0
cpu2 59489247 92985423 26904446 467808813 171668 0 2268998 0 0 0
cpu3 58622065 92190267 26529524 468436680 155879 0 2114478 0 0 0
intr 8688370575 8 3373 0 0 0 0 0 0 1 40791 0 0 353317 0 0 0 0 224789828 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 190974333 41958554 123983334 43 0 224593 0 0 0 <更多 0 已删除>
ctxt 22848221062
btime 1605316999
processes 746787147
procs_running 2
procs_blocked 0
softirq 12121874454 100099120 3938138295 127375644 2795979 187870761 0 173808342 3072582055 52608 224184354
```

最开始的 “cpu” 行汇总了所有其他 “cpuN” 行中的数字。这些数字标识 CPU 已花费在不同类型工作上的时间量。时间单位是 `USER_HZ`（通常为百分之一秒）。各列的含义从左到右如下：

- `user`：在用户模式下执行的普通进程
- `nice`：在用户模式下执行的 niced 进程
- `system`：在内核模式下执行的进程
- `idle`：空闲
- `iowait`：简言之，`iowait` 代表等待 I/O 完成。但存在几个问题：
    1. CPU 不会等待 I/O 完成，`iowait` 是任务等待 I/O 完成的时间。当 CPU 因未完成的任务 I/O 进入空闲状态时，另一个任务将被调度到此 CPU 上。
    2. 在多核 CPU 中，等待 I/O 完成的任务不在任何 CPU 上运行，因此每个 CPU 的 `iowait` 难以计算。
    3. `/proc/stat` 中 `iowait` 字段的值在某些条件下会减少。

    因此，从 `/proc/stat` 读取的 `iowait` 并不可靠。
- `irq`：处理中断
- `softirq`：处理软中断
- `steal`：非自愿等待
- `guest`：运行普通客户机
- `guest_nice`：运行 niced 客户机

“intr” 行给出自启动以来每个可能的系统中断所处理的中断计数。第一列是所有已处理中断的总和，包括未编号的体系结构特定中断；后续每列是该特定编号中断的总和。未编号中断不显示，仅汇总到总计中。

“ctxt” 行给出所有 CPU 上的上下文切换总数。

“btime” 行给出系统启动的时间，以 Unix 纪元以来的秒数表示。

“processes” 行给出创建的进程和线程数，包括（但不限于）通过调用 `fork()` 和 `clone()` 系统调用创建的进程和线程。

“procs_running” 行给出正在运行或准备运行的线程总数（即可运行线程总数）。

“procs_blocked” 行给出当前阻塞、等待 I/O 完成的进程数。

“softirq” 行给出自启动以来每个可能的系统软中断所处理的软中断计数。第一列是所有已处理软中断的总和；后续每列是该特定软中断的总和。

### 1.8 Ext4 文件系统参数

关于已挂载 ext4 文件系统的信息可在 `/proc/fs/ext4` 中找到。每个已挂载文件系统将在 `/proc/fs/ext4` 中有一个基于其设备名的目录（即 `/proc/fs/ext4/hdc` 或 `/proc/fs/ext4/sda9` 或 `/proc/fs/ext4/dm-0`）。每个设备目录中的文件如下表 1-12 所示。

**表 1-12：/proc/fs/ext4/<devname> 中的文件**

| 文件 | 内容 |
|---|---|
| `mb_groups` | 多块分配器空闲块 buddy 缓存的详细信息 |

### 1.9 /proc/consoles

显示已注册的系统控制台线路。

要查看当前哪些字符设备线路用于系统控制台 `/dev/console`，你可以直接查看文件 `/proc/consoles`：

```console
> cat /proc/consoles
tty0                 -WU (ECp)       4:7
ttyS0                -W- (Ep)        4:64
```

各列含义：

| 列 | 含义 |
|---|---|
| `device` | 设备名称 |
| `operations` | <ul><li>`R` = 可执行读操作</li><li>`W` = 可执行写操作</li><li>`U` = 可取消空白</li></ul> |
| `flags` | <ul><li>`E` = 已启用</li><li>`C` = 首选控制台</li><li>`B` = 主启动控制台</li><li>`p` = 用于 printk 缓冲区</li><li>`b` = 不是 TTY 而是盲文设备</li><li>`a` = CPU 离线时使用安全</li></ul> |
| `major:minor` | 设备的主设备号和次设备号，以冒号分隔 |

### 小结

`/proc` 文件系统提供关于运行中系统的信息。它不仅允许访问进程数据，还允许你通过读取层次结构中的文件来请求内核状态。

`/proc` 的目录结构反映了信息类型，并使查找特定数据变得容易（即使不是显而易见）。

## 第 2 章：修改系统参数

### 本章内容

- 通过写入 `/proc/sys` 中的文件来修改内核参数
- 探索修改某些参数的文件
- 回顾 `/proc/sys` 文件树

---

`/proc` 中非常有趣的部分是目录 `/proc/sys`。它不仅是信息来源，还允许你更改内核中的参数。尝试这样做时要非常小心。你可以优化系统，但也可能导致系统崩溃。永远不要在生产系统上更改内核参数。设置一台开发机并测试以确保一切按你希望的方式工作。一旦出错，你可能别无选择只能重启机器。

要更改值，只需将新值 echo 到文件中。你需要是 root 才能这样做。你可以创建自己的启动脚本，以便每次系统启动时执行此操作。

`/proc/sys` 中的文件可用于微调和监控 Linux 内核操作中的杂项和一般事项。由于某些文件可能无意中破坏你的系统，建议在实际进行调整之前阅读文档和源代码。无论如何，在写入任何这些文件时都要非常小心。`/proc` 中的条目在 2.1.* 和 2.2 内核之间可能略有变化，因此如有疑问，请查看 `linux/Documentation` 目录中的内核文档。本章大量基于 2.2 之前内核中包含的文档，并在 Linux 内核 2.2.1 版中成为其一部分。

请参见：`Documentation/admin-guide/sysctl/` 目录以获取这些条目的描述。

### 小结

内核行为的某些方面可以在运行时修改，而无需重新编译内核，甚至无需重启系统。`/proc/sys` 树中的文件不仅可以读取，还可以修改。你可以使用 `echo` 命令将值写入这些文件，从而更改内核的默认设置。

## 第 3 章：每进程参数

### 3.1 `/proc/<pid>/oom_adj` 与 `/proc/<pid>/oom_score_adj`——调整 oom-killer 分数

这些文件可用于调整用于在内存不足（oom）条件下选择哪个进程被终止的 badness 启发式。

badness 启发式为每个候选任务分配一个从 0（从不终止）到 1000（总是终止）的值，以确定目标进程。单位大致是进程根据其当前内存和交换使用估计可从允许内存中分配的比例。例如，如果任务使用了所有允许内存，其 badness 分数为 1000。如果使用了允许内存的一半，其分数为 500。

“允许”内存的量取决于调用 oom killer 的上下文。如果是由于分配给分配任务的 cpuset 的内存耗尽，则允许内存表示分配给该 cpuset 的 mems 集合。如果是由于 mempolicy 的节点耗尽，则允许内存表示 mempolicy 节点集合。如果是由于达到内存限制（或交换限制），则允许内存是所配置的限制。最后，如果是由于整个系统内存不足，则允许内存表示所有可分配资源。

`/proc/<pid>/oom_score_adj` 的值在用于确定终止哪个任务之前会加到 badness 分数上。可接受值范围为 -1000（`OOM_SCORE_ADJ_MIN`）到 +1000（`OOM_SCORE_ADJ_MAX`）。这允许用户空间极化 oom 终止偏好，要么始终偏好某个任务，要么完全禁用它。最低可能值 -1000 等同于完全禁用该任务的 oom 终止，因为它将始终报告 badness 分数为 0。

因此，用户空间定义每个任务要考虑的内存量非常简单。例如，设置 `/proc/<pid>/oom_score_adj` 值为 +500 大致等同于允许共享同一系统、cpuset、mempolicy 或内存控制器资源的其余任务使用至少多 50% 的内存。另一方面，值 -500 大致等同于将该任务允许内存的 50% 从对其评分中折扣掉。

为了与之前内核向后兼容，`/proc/<pid>/oom_adj` 也可用于调整 badness 分数。其可接受值范围为 -16（`OOM_ADJUST_MIN`）到 +15（`OOM_ADJUST_MAX`），特殊值 -17（`OOM_DISABLE`）可完全禁用该任务的 oom 终止。其值与 `/proc/<pid>/oom_score_adj` 线性缩放。

`/proc/<pid>/oom_score_adj` 的值降低不得低于 `CAP_SYS_RESOURCE` 进程最后设置的值。要进一步降低该值需要 `CAP_SYS_RESOURCE`。

### 3.2 `/proc/<pid>/oom_score`——显示当前 oom-killer 分数

此文件可用于检查 oom-killer 当前用于任何给定 `<pid>` 的分数。将其与 `/proc/<pid>/oom_score_adj` 一起使用，以调整在内存不足情况下应终止哪个进程。

请注意，导出的值包含 `oom_score_adj`，因此实际上在范围 [0,2000] 内。

### 3.3 `/proc/<pid>/io`——显示 IO 记账字段

此文件包含每个运行进程的 IO 统计信息。

#### 示例

```console
test:/tmp # dd if=/dev/zero of=/tmp/test.dat &
[1] 3828

test:/tmp # cat /proc/3828/io
rchar: 323934931
wchar: 323929600
syscr: 632687
syscw: 632675
read_bytes: 0
write_bytes: 323932160
cancelled_write_bytes: 0
```

#### 描述

##### rchar

I/O 计数器：读取的字符数  
此任务已导致从存储读取的字节数。这只是此进程传递给 `read()` 和 `pread()` 的字节总和。它包括 tty IO 等，并且不受是否需要实际物理磁盘 IO 的影响（读取可能已由页缓存满足）。

##### wchar

I/O 计数器：写入的字符数  
此任务已导致或将导致写入磁盘的字节数。此处适用与 `rchar` 类似的注意事项。

##### syscr

I/O 计数器：读系统调用  
尝试计数读 I/O 操作的数量，即类似 `read()` 和 `pread()` 的系统调用。

##### syscw

I/O 计数器：写系统调用  
尝试计数写 I/O 操作的数量，即类似 `write()` 和 `pwrite()` 的系统调用。

##### read_bytes

I/O 计数器：读取的字节数  
尝试计数此进程确实导致从存储层获取的字节数。在 `submit_bio()` 级别完成，因此对于块支撑的文件系统是准确的。<请稍后添加关于 NFS 和 CIFS 的状态>

##### write_bytes

I/O 计数器：写入的字节数  
尝试计数此进程导致发送到存储层的字节数。这在页变脏时完成。

##### cancelled_write_bytes

此处的大不准确之处是截断。如果进程向文件写入 1MB 然后删除该文件，它实际上不会执行任何写出。但它会被计为已导致 1MB 写入。  
换句话说：此进程通过截断页缓存导致未发生的字节数。任务也可能导致“负”IO。如果此任务截断了一些脏页缓存，另一个任务已记账（在其 `write_bytes` 中）的一些 IO 将不会发生。我们_可以_从截断任务的 `write_bytes` 中减去该值，但这样做会丢失信息。

> **注意**
>
> 在当前实现状态下，这在 32 位机器上有点竞争：如果进程 A 读取进程 B 的 `/proc/pid/io`，而进程 B 正在更新其中一个 64 位计数器，进程 A 可能看到中间结果。

更多相关信息可在 `Documentation/accounting` 中的 taskstats 文档中找到。

### 3.4 `/proc/<pid>/coredump_filter`——核心转储过滤设置

当进程被转储时，只要核心文件大小不受限制，所有匿名内存都会写入核心文件。但有时我们不想转储某些内存段，例如巨大的共享内存或 DAX。相反，有时我们想将文件支撑的内存段保存到核心文件中，而不仅仅是个别文件。

`/proc/<pid>/coredump_filter` 允许你自定义当 `<pid>` 进程被转储时将转储哪些内存段。`coredump_filter` 是内存类型的位掩码。如果位掩码的某位被设置，则转储对应内存类型的内存段，否则不转储。

支持以下 9 种内存类型：

- （位 0）匿名私有内存
- （位 1）匿名共享内存
- （位 2）文件支撑的私有内存
- （位 3）文件支撑的共享内存
- （位 4）文件支撑的私有内存区域中的 ELF 头页（仅当位 2 清除时有效）
- （位 5）hugetlb 私有内存
- （位 6）hugetlb 共享内存
- （位 7）DAX 私有内存
- （位 8）DAX 共享内存

请注意，帧缓冲等 MMIO 页永远不会被转储，而 vDSO 页始终被转储，无论位掩码状态如何。

请注意，位 0-4 不影响 hugetlb 或 DAX 内存。hugetlb 内存仅受位 5-6 影响，DAX 仅受位 7-8 影响。

`coredump_filter` 的默认值为 `0x33`；这意味着所有匿名内存段、ELF 头页和 hugetlb 私有内存都会被转储。

如果你不想转储附加到 pid 1234 的所有共享内存段，请将 `0x31` 写入该进程的 proc 文件：

```console
$ echo 0x31 > /proc/1234/coredump_filter
```

当创建新进程时，该进程从其父进程继承位掩码状态。在程序运行前设置 `coredump_filter` 很有用。例如：

```console
$ echo 0x7 > /proc/self/coredump_filter
$ ./some_program
```

如果使用 coredump 套接字协议，coredump 服务器可以动态选择要包含的内存类型。参见 `include/uapi/linux/coredump.h` 中的 `COREDUMP_MEMORY_TYPES`。

### 3.5 `/proc/<pid>/mountinfo`——关于挂载的信息

此文件包含以下形式的行：

```
36 35 98:0 /mnt1 /mnt2 rw,noatime master:1 - ext3 /dev/root rw,errors=continue
(1)(2)(3)   (4)   (5)      (6)     (n…m) (m+1)(m+2) (m+3)         (m+4)

(1)   mount ID:        挂载的唯一标识符（卸载后可能重用）
(2)   parent ID:       父挂载的 ID（对于挂载树顶部则为自身）
(3)   major:minor:     文件系统上文件的 st_dev 值
(4)   root:            文件系统内挂载的根
(5)   mount point:     相对于进程根的挂载点
(6)   mount options:   每挂载选项
(n…m) optional fields: 零个或多个形式为 "tag[:value]" 的字段
(m+1) separator:       标记可选字段的结束
(m+2) filesystem type: 文件系统类型名称，形式为 "type[.subtype]"
(m+3) mount source:    文件系统特定信息或 "none"
(m+4) super options:   每超级块选项
```

解析器应忽略所有未识别的可选字段。当前可能的可选字段有：

| 字段 | 含义 |
|---|---|
| `shared:X` | 挂载在对等组 X 中共享 |
| `master:X` | 挂载是对等组 X 的从属 |
| `propagate_from:X` | 挂载是从属，并从对等组 X 接收传播 <sup>[1]</sup> |
| `unbindable` | 挂载不可绑定 |

<sup>[1]</sup> X 是进程根下最近的支配对等组。如果 X 是挂载的直接主控，或者同一根下没有支配对等组，则仅存在 `master:X` 字段，而不存在 `propagate_from:X` 字段。

有关挂载传播的更多信息，参见：共享子树

### 3.6 `/proc/<pid>/comm` 与 `/proc/<pid>/task/<tid>/comm`

这些文件提供访问任务 `comm` 值的方法。它还允许任务设置自己或其某个线程兄弟的 `comm` 值。与 `cmdline` 值相比，`comm` 值大小有限，因此写入超过内核 `TASK_COMM_LEN`（当前为 16 个字符，包括 NUL 终止符）的任何内容都会导致 `comm` 值被截断。

### 3.7 `/proc/<pid>/task/<tid>/children`——关于任务子进程的信息

此文件提供一种快速方式，用于检索由 `<pid>/<tid>` 对指向的任务的第一层子进程 pid。格式为以空格分隔的 pid 流。

注意这里的“第一层”——如果子进程有自己的子进程，它们不会在此列出；需要读取 `/proc/<children-pid>/task/<tid>/children` 以获取后代。

由于此接口旨在快速且廉价，它不保证提供精确结果，某些子进程可能被跳过，特别是如果它们在我们打印其 pid 后立即退出，因此如果需要精确结果，需要停止或冻结被检查的进程。

### 3.8 /`proc/<pid>/fdinfo/<fd>`——关于已打开文件的信息

此文件提供与已打开文件关联的信息。常规文件至少有四个字段——`pos`、`flags`、`mnt_id` 和 `ino`。`pos` 表示已打开文件的当前偏移量（十进制形式）[详情参见 `lseek(2)`]，`flags` 表示文件创建时使用的八进制 `O_xxx` 掩码 [详情参见 `open(2)`]，`mnt_id` 表示包含已打开文件的文件系统的挂载 ID [详情参见 3.5 `/proc/<pid>/mountinfo`]。`ino` 表示文件的 inode 号。

典型输出为：

```
pos:    0
flags:  0100002
mnt_id: 19
ino:    63107
```

与文件描述符关联的所有锁也会在其 fdinfo 中显示：

```
lock:       1: FLOCK  ADVISORY  WRITE 359 00:13:11691 0 EOF
```

eventfd、fsnotify、signalfd、epoll 等文件除常规的 pos/flags 对外，还提供特定于它们所表示对象的附加信息。

#### Eventfd 文件

```
pos:    0
flags:  04002
mnt_id: 9
ino:    63107
eventfd-count:  5a
```

其中 `eventfd-count` 是计数器的十六进制值。

#### Signalfd 文件

```
pos:    0
flags:  04002
mnt_id: 9
ino:    63107
sigmask:        0000000000000200
```

其中 `sigmask` 是与文件关联的信号掩码的十六进制值。

#### Epoll 文件

```
pos:    0
flags:  02
mnt_id: 9
ino:    63107
tfd:        5 events:       1d data: ffffffffffffffff pos:0 ino:61af sdev:7
```

其中 `tfd` 是目标文件描述符号（十进制形式），`events` 是被监视的事件掩码，`data` 是与目标关联的数据 [更多详情参见 `epoll(7)`]。

`pos` 是目标文件的当前偏移量（十进制形式）[参见 `lseek(2)`]，`ino` 和 `sdev` 是目标文件所在的 inode 和设备号，均为十六进制格式。

#### Fsnotify 文件

对于 inotify 文件，格式如下：

```
pos:    0
flags:  02000000
mnt_id: 9
ino:    63107
inotify wd:3 ino:9e7e sdev:800013 mask:800afce ignored_mask:0 fhandle-bytes:8 fhandle-type:1 f_handle:7e9e0000640d1b6d
```

其中 `wd` 是监视描述符（十进制形式），即目标文件描述符号，`ino` 和 `sdev` 是目标文件所在的 inode 和设备，`mask` 是事件掩码，均为十六进制形式 [更多详情参见 `inotify(7)`]。

如果内核构建时支持 exportfs，目标文件的路径会编码为文件句柄。文件句柄由三个字段 `fhandle-bytes`、`fhandle-type` 和 `f_handle` 提供，均为十六进制格式。

如果内核构建时不支持 exportfs，则不会打印文件句柄。

如果尚未附加 inotify 标记，则省略 `inotify` 行。

对于 fanotify 文件，格式为：

```
pos:    0
flags:  02
mnt_id: 9
ino:    63107
fanotify flags:10 event-flags:0
fanotify mnt_id:12 mflags:40 mask:38 ignored_mask:40000003
fanotify ino:4f969 sdev:800013 mflags:0 mask:3b ignored_mask:40000000 fhandle-bytes:8 fhandle-type:1 f_handle:69f90400c275b5b4
```

其中 fanotify 的 `flags` 和 `event-flags` 是 `fanotify_init` 调用中使用的值，`mnt_id` 是挂载点标识符，`mflags` 是与标记关联的标志值（与事件掩码分开跟踪）。`ino` 和 `sdev` 是目标 inode 和设备，`mask` 是事件掩码，`ignored_mask` 是要忽略的事件掩码。全部为十六进制格式。`mflags`、`mask` 和 `ignored_mask` 的组合提供 `fanotify_mark` 调用中使用的标志和掩码信息 [详情参见 fsnotify 手册页]。

前三个行是必需的且始终打印，其余为可选，如果尚未创建任何标记则可能省略。

#### Timerfd 文件

```
pos:    0
flags:  02
mnt_id: 9
ino:    63107
clockid: 0
ticks: 0
settime flags: 01
it_value: (0, 49406829)
it_interval: (1, 0)
```

其中 `clockid` 是时钟类型，`ticks` 是已发生的定时器到期次数 [详情参见 `timerfd_create(2)`]。`settime flags` 是用于设置定时器的八进制标志 [详情参见 `timerfd_settime(2)`]。`it_value` 是直到定时器到期的剩余时间。`it_interval` 是定时器的间隔。注意定时器可能使用 `TIMER_ABSTIME` 选项设置，该选项将在 `settime flags` 中显示，但 `it_value` 仍显示定时器的剩余时间。

#### DMA 缓冲区文件

```
pos:    0
flags:  04002
mnt_id: 9
ino:    63107
size:   32768
count:  2
exp_name:  system-heap
```

其中 `size` 是 DMA 缓冲区的大小（字节）。`count` 是 DMA 缓冲区文件的文件计数。`exp_name` 是 DMA 缓冲区导出器的名称。

#### VFIO 设备文件

```
pos:    0
flags:  02000002
mnt_id: 17
ino:    5122
vfio-device-syspath: /sys/devices/pci0000:e0/0000:e0:01.1/0000:e1:00.0/0000:e2:05.0/0000:e8:00.0
```

其中 `vfio-device-syspath` 是对应于 VFIO 设备文件的 sysfs 路径。

### 3.9 `/proc/<pid>/map_files`——关于内存映射文件的信息

此目录包含表示进程正在维护的内存映射文件的符号链接。示例输出：

```
| lr-------- 1 root root 64 Jan 27 11:24 333c600000-333c620000 -> /usr/lib64/ld-2.18.so
| lr-------- 1 root root 64 Jan 27 11:24 333c81f000-333c820000 -> /usr/lib64/ld-2.18.so
| lr-------- 1 root root 64 Jan 27 11:24 333c820000-333c821000 -> /usr/lib64/ld-2.18.so
| ...
| lr-------- 1 root root 64 Jan 27 11:24 35d0421000-35d0422000 -> /usr/lib64/libselinux.so.1
| lr-------- 1 root root 64 Jan 27 11:24 400000-41a000 -> /usr/bin/ls
```

链接名称表示映射的虚拟内存边界，即 `vm_area_struct::vm_start` - `vm_area_struct::vm_end`。

`map_files` 的主要目的是以快速方式检索一组内存映射文件，而不是解析 `/proc/<pid>/maps` 或 `/proc/<pid>/smaps`，二者都包含更多记录。同时，可以从两个进程的列表中 `open(2)` 映射并比较它们的 inode 号，以确定哪些匿名内存区域实际上是共享的。

### 3.10 `/proc/<pid>/timerslack_ns`——任务 timerslack 值

此文件提供任务 `timerslack` 值的纳秒值。此值指定正常定时器可能被推迟的时间量，以便合并定时器并避免不必要的唤醒。

这允许调整任务的交互性与功耗之间的权衡。

向文件写入 0 会将任务的 `timerslack` 设置为默认值。

有效值为 0 - `ULLONG_MAX`。

设置该值的应用程序必须对指定任务具有 `PTRACE_MODE_ATTACH_FSCREDS` 级别权限才能更改其 `timerslack_ns` 值。

### 3.11 `/proc/<pid>/patch_state`——Livepatch 补丁操作状态

当启用 `CONFIG_LIVEPATCH` 时，此文件显示任务的补丁状态值。

值 `-1` 表示没有补丁正在转换。

值 `0` 表示补丁正在转换且任务未打补丁。如果补丁正在启用，则任务尚未被打补丁。如果补丁正在禁用，则任务已经解除补丁。

值 `1` 表示补丁正在转换且任务已打补丁。如果补丁正在启用，则任务已经打补丁。如果补丁正在禁用，则任务尚未解除补丁。

### 3.12 `/proc/<pid>/arch_status`——任务体系结构特定状态

当启用 `CONFIG_PROC_PID_ARCH_STATUS` 时，此文件显示任务的体系结构特定状态。

#### 示例

```console
$ cat /proc/6753/arch_status
AVX512_elapsed_ms:      8
```

#### 描述

##### x86 特定条目

###### AVX512_elapsed_ms

如果机器支持 AVX512，此条目显示自上次记录 AVX512 使用以来经过的毫秒数。记录在任务被调度出去时尽力进行。这意味着该值取决于两个因素：

1. 任务在 CPU 上未被调度出去所花费的时间。在 CPU 隔离和单个可运行任务的情况下，这可能需要几秒钟。
2. 自任务上次被调度出去以来的时间。取决于被调度出去的原因（时间片耗尽、系统调用……），这可能是任意长的时间。

因此，该值不能被视为精确和权威的信息。使用此信息的应用程序必须了解系统上的整体场景，以确定任务是否是真正的 AVX512 用户。精确信息可通过性能计数器获得。

特殊值 `-1` 表示未记录 AVX512 使用，因此任务不太可能是 AVX512 用户，但取决于工作负载和调度场景，也可能是上述假阴性。

### 3.13 `/proc/<pid>/fd`——打开文件的符号链接列表

此目录包含表示进程正在维护的打开文件的符号链接。示例输出：

```
lr-x------ 1 root root 64 Sep 20 17:53 0 -> /dev/null
l-wx------ 1 root root 64 Sep 20 17:53 1 -> /dev/null
lrwx------ 1 root root 64 Sep 20 17:53 10 -> 'socket:[12539]'
lrwx------ 1 root root 64 Sep 20 17:53 11 -> 'socket:[12540]'
lrwx------ 1 root root 64 Sep 20 17:53 12 -> 'socket:[12542]'
```

进程的打开文件数存储在 `/proc/<pid>/fd` 的 `stat()` 输出的 `size` 成员中，以便快速访问。

### 3.14 `/proc/<pid>/ksm_stat`——关于进程 ksm 状态的信息

当启用 `CONFIG_KSM` 时，每个进程都有此文件，显示 ksm 合并状态的信息。

#### 示例

```console
/ # cat /proc/self/ksm_stat
ksm_rmap_items 0
ksm_zero_pages 0
ksm_merging_pages 0
ksm_process_profit 0
ksm_merge_any: no
ksm_mergeable: no
```

#### 描述

##### ksm_rmap_items

使用中的 `ksm_rmap_item` 结构数量。结构 `ksm_rmap_item` 存储虚拟地址的反向映射信息。KSM 将为进程的每个 ksm 扫描页生成一个 `ksm_rmap_item`。

##### ksm_zero_pages

当启用 `/sys/kernel/mm/ksm/use_zero_pages` 时，它表示有多少空页被 KSM 与内核零页合并。

##### ksm_merging_pages

它表示此进程有多少页参与 KSM 合并（不包括 `ksm_zero_pages`）。它与 `/proc/<pid>/ksm_merging_pages` 显示的内容相同。

##### ksm_process_profit

KSM 带来的收益（节省的字节数）。KSM 可以通过合并相同页来节省内存，但也可能消耗额外内存，因为它需要生成许多 `rmap_items` 来保存每个扫描页的简要 rmap 信息。其中一些页可能被合并，但一些在多次检查后可能无法合并，这是无收益的内存消耗。

##### ksm_merge_any

它指定进程的 `mm` 是否通过 `prctl()` 添加到 KSM 候选列表，以及 KSM 扫描是否在进程级别完全启用。

##### ksm_mergeable

它指定进程 `mm` 的任何 VMA 当前是否适用于 KSM。

有关 KSM 的更多信息可在“内核同页合并”中找到。

## 第 4 章：配置 procfs

### 4.1 挂载选项

支持以下挂载选项：

| 选项 | 含义 |
|---|---|
| `hidepid=` | 设置 `/proc/<pid>/` 访问模式。 |
| `gid=` | 设置被授权了解进程信息的组。 |
| `subset=` | 仅显示 procfs 的指定子集。 |
| `pidns=` | 指定此 procfs 使用的命名空间。 |

`hidepid=off` 或 `hidepid=0` 表示经典模式——每个人都可以访问所有 `/proc/<pid>/` 目录（默认）。

`hidepid=noaccess` 或 `hidepid=1` 表示用户不得访问任何 `/proc/<pid>/` 目录，只能访问自己的目录。`cmdline`、`sched*`、`status` 等敏感文件现在受到保护，免受其他用户访问。这使得无法了解任何用户是否运行特定程序（假设该程序不通过其行为暴露自己）。另一个好处是，由于 `/proc/<pid>/cmdline` 对其他用户不可访问，通过程序参数传递敏感信息的编写不良程序现在受到保护，免受本地窃听者攻击。

`hidepid=invisible` 或 `hidepid=2` 表示 `hidepid=1` 加上所有 `/proc/<pid>/` 对其他用户完全不可见。这并不意味着隐藏具有特定 pid 值的进程是否存在的事实（可以通过其他方式了解，例如通过 `kill -0 $PID`），但它隐藏了进程的 uid 和 gid，否则可以通过对 `/proc/<pid>/` 执行 `stat()` 了解。这大大增加了入侵者收集有关运行进程信息的难度，无论某个守护进程是否以提升权限运行、其他用户是否运行某些敏感程序、其他用户是否运行任何程序等。

`hidepid=ptraceable` 或 `hidepid=4` 表示 procfs 应仅包含调用者可以 ptrace 的 `/proc/<pid>/` 目录。

`gid=` 定义一个组，被授权了解否则被 `hidepid=` 禁止的进程信息。如果你使用像 identd 这样需要了解进程信息的守护进程，只需将 identd 添加到此组。

`subset=pid` 隐藏 procfs 中所有与任务无关的顶层文件和目录。此选项不能在现有 procfs 实例上更改，因为在顶层 procfs 条目被隐藏后，更改之前存在的覆盖挂载否则可能仍然可达。

`pidns=` 指定一个 pid 命名空间（可以作为类似 `/proc/$pid/ns/pid` 的字符串路径，或使用 `FSCONFIG_SET_FD` 时的文件描述符），procfs 实例在转换 pid 时将使用该命名空间。默认情况下，procfs 将使用调用进程的活动 pid 命名空间。注意，现有 procfs 实例的 pid 命名空间不能修改（尝试这样做会给出 `-EBUSY` 错误）。

### 4.2 挂载限制

如果使用用户命名空间，内核还会检查挂载者可用的 procfs 实例，并且在以下情况下不允许挂载 procfs：

1. 除非新的 procfs 将使用 `subset=pid` 选项挂载，否则此挂载不完全可见。
    a. 其根目录不是文件系统的根目录。
    b. 如果任何文件或非空 procfs 目录被另一个挂载隐藏。
2. 新挂载覆盖只读选项或 atime 系列中的任何选项。

## 第 5 章：文件系统行为

最初，在 pid 命名空间出现之前，procfs 是一个全局文件系统。这意味着系统中只有一个 procfs 实例。

当添加 pid 命名空间时，每个 pid 命名空间中挂载了一个单独的 procfs 实例。因此，procfs 挂载选项在同一命名空间内的所有挂载点之间是全局的：

```console
# grep ^proc /proc/mounts
proc /proc proc rw,relatime,hidepid=2 0 0

# strace -e mount mount -o hidepid=1 -t proc proc /tmp/proc
mount("proc", "/tmp/proc", "proc", 0, "hidepid=1") = 0
+++ exited with 0 +++

# grep ^proc /proc/mounts
proc /proc proc rw,relatime,hidepid=2 0 0
proc /tmp/proc proc rw,relatime,hidepid=2 0 0
```

只有在重新挂载 procfs 后，挂载选项才会在所有挂载点更改：

```console
# mount -o remount,hidepid=1 -t proc proc /tmp/proc

# grep ^proc /proc/mounts
proc /proc proc rw,relatime,hidepid=1 0 0
proc /tmp/proc proc rw,relatime,hidepid=1 0 0
```

此行为与其他文件系统的行为不同。

新的 procfs 行为更像其他文件系统。每个 procfs 挂载创建一个新的 procfs 实例。挂载选项影响自己的 procfs 实例。这意味着在一个 pid 命名空间中可以有多个 procfs 实例显示具有不同过滤选项的任务：

```console
# mount -o hidepid=invisible -t proc proc /proc
# mount -o hidepid=noaccess -t proc proc /tmp/proc
# grep ^proc /proc/mounts
proc /proc proc rw,relatime,hidepid=invisible 0 0
proc /tmp/proc proc rw,relatime,hidepid=noaccess 0 0
```