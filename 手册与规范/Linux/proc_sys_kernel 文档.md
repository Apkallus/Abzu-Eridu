https://docs.kernel.org/admin-guide/sysctl/kernel.html

# `/proc/sys/kernel/` 文档

版权所有 (c) 1998, 1999, Rik van Riel <riel@nl.linux.org>

版权所有 (c) 2009, Shen Feng <shen@cn.fujitsu.com>

关于一般信息和法律声明，请参见“/proc/sys 文档”。

---

本文件包含 `/proc/sys/kernel/` 中 sysctl 文件的文档。

此目录中的文件可用于调优和监控 Linux 内核操作中的杂项和一般事项。由于某些文件*可能*被用来搞砸你的系统，建议在实际进行调整之前同时阅读文档和源代码。

## `acct`

```
highwater lowwater frequency
```

如果启用了 BSD 风格的进程记账，这些值控制其行为。如果日志所在文件系统上的空闲空间降到 `lowwater`% 以下，记账暂停。如果空闲空间升到 `highwater`% 以上，记账恢复。`frequency` 决定我们检查空闲空间的频率（值以秒计）。默认值：

```
4 2 30
```

也就是说，如果空闲空间降到 2% 以下则暂停记账；如果升到至少 4% 则恢复；认为有关空闲空间量的信息在 30 秒内有效。

## `acpi_video_flags`

参见“S3 恢复时的视频问题”。这允许设置视频恢复模式，方式类似于 `acpi_sleep` 内核参数，通过组合以下值：

| 值 | 名称 |
|---|---|
| `1` | `s3_bios` |
| `2` | `s3_mode` |
| `4` | `s3_beep` |

## `arch`

机器硬件名称，输出与 `uname -m` 相同（例如 `x86_64` 或 `aarch64`）。

## `auto_msgmni`

此变量无效，并可能在未来的内核发行版中被移除。读取它始终返回 0。直到 Linux 3.17，它启用/禁用在内存添加/移除或 IPC 命名空间创建/移除时自动重新计算 `msgmni`。向此文件回显 `1` 启用 `msgmni` 自动重新计算。回显 `0` 关闭它。默认值为 1。

## `bootloader_type`（仅 x86）

此文件给出引导加载程序报告的引导加载程序类型号，左移 4 位，并与引导加载程序版本的低四位进行 OR 运算。这种编码的原因是为了与内核头中的 `type_of_loader` 字段匹配；该编码被保留以保持向后兼容。也就是说，如果完整引导加载程序类型号为 `0x15`，完整版本号为 `0x234`，则此文件将包含值 340 = `0x154`。

有关更多信息，参见“The Linux/x86 Boot Protocol”中的 `type_of_loader` 和 `ext_loader_type` 字段。

## `bootloader_version`（仅 x86）

完整的引导加载程序版本号。在上例中，此文件将包含值 564 = `0x234`。

有关更多信息，参见“The Linux/x86 Boot Protocol”中的 `type_of_loader` 和 `ext_loader_ver` 字段。

## `bpf_stats_enabled`

控制内核是否应收集 BPF 程序的统计信息（运行所花的总时间、运行次数……）。启用统计信息会导致每个程序运行时性能略有降低。可使用 `bpftool` 查看统计信息。

| 值 | 含义 |
|---|---|
| `0` | 不收集统计信息（默认）。 |
| `1` | 收集统计信息。 |

## `cad_pid`

这是重启时将收到信号的 pid（特别是通过 Ctrl-Alt-Delete）。向此文件写入不对应正在运行的进程的值将导致 `-ESRCH`。

另请参见 `ctrl-alt-del`。

## `cap_last_cap`

运行中内核的最高有效能力。从内核导出 `CAP_LAST_CAP`。

## `core_pattern`

`core_pattern` 用于指定核心转储文件模式名称。

- 最大长度 127 个字符；默认值为 `core`
- `core_pattern` 用作输出文件名的模式模板；某些字符串模式（以 `%` 开头）会被替换为其实际值。
- 与 `core_uses_pid` 的向后兼容性：

    > 如果 `core_pattern` 不包含 `%p`（默认不包含）且设置了 `core_uses_pid`，则会将 `.PID` 附加到文件名后。

- corename 格式说明符：

    | 说明符 | 含义 |
    |---|---|
    | `%<NUL>` | 丢弃 `%` |
    | `%%` | 输出一个 `%` |
    | `%p` | pid |
    | `%P` | 全局 pid（init PID 命名空间） |
    | `%i` | tid |
    | `%I` | 全局 tid（init PID 命名空间） |
    | `%u` | uid（初始用户命名空间中） |
    | `%g` | gid（初始用户命名空间中） |
    | `%d` | 转储模式，匹配 `PR_SET_DUMPABLE` 和 `/proc/sys/fs/suid_dumpable` |
    | `%s` | 信号编号 |
    | `%t` | 转储的 UNIX 时间 |
    | `%h` | 主机名 |
    | `%e` | 可执行文件名（可能被缩短，可被 prctl 等更改） |
    | `%f` | 可执行文件名 |
    | `%E` | 可执行文件路径 |
    | `%c` | 按资源限制 `RLIMIT_CORE` 的核心文件最大大小 |
    | `%C` | 任务运行所在的 CPU |
    | `%F` | pidfd 号 |
    | `%<OTHER>` | 两者都丢弃 |

- 如果模式的第一个字符是 `|`，内核将把模式的其余部分视为要运行的命令。核心转储将写入该程序的标准输入，而不是文件。

## `core_pipe_limit`

此 sysctl 仅在 `core_pattern` 配置为将核心文件管道到用户空间助手时适用（即 `core_pattern` 的第一个字符为 `|`，见上文）。当通过管道向应用程序收集核心时，收集应用程序从崩溃进程的 `/proc/pid` 目录收集数据有时很有用。为了安全地做到这一点，内核必须等待收集进程退出，以免过早移除崩溃进程的 proc 文件。这反过来产生了一种可能性：行为不端的用户空间收集进程可以通过从不退出来阻塞崩溃进程的回收。此 sysctl 对此进行防御。它定义可以并行管道到用户空间应用程序的并发崩溃进程数。如果超过此值，则超过该值的那些崩溃进程将通过内核日志记录，并且它们的核心被跳过。0 是特殊值，表示可以并行捕获无限数量的进程，但不会进行任何等待（即不保证收集进程能访问 `/proc/<crashing pid>/`）。此值默认为 0。

## `core_sort_vma`

默认的核心转储按地址顺序写入 VMA。通过将 `core_sort_vma` 设为 1，VMA 将按大小从小到大写入。已知这会破坏至少 elfutils，但在处理非常大的（且被截断的）核心转储时可能很方便，其中更有用的调试细节包含在较小的 VMA 中。

## `core_uses_pid`

默认的核心转储文件名是 `core`。通过将 `core_uses_pid` 设为 1，核心转储文件名变为 `core.PID`。如果 `core_pattern` 不包含 `%p`（默认不包含）且设置了 `core_uses_pid`，则会将 `.PID` 附加到文件名后。

## `ctrl-alt-del`

当此文件中的值为 0 时，ctrl-alt-del 被捕获并发送到 `init(1)` 程序以处理优雅重启。然而，当值 > 0 时，Linux 对 Vulcan Nerve Pinch (tm) 的反应将是立即重启，甚至不同步其脏缓冲区。

> **注意：**
>
> 当程序（如 dosemu）将键盘置于“原始”模式时，ctrl-alt-del 在到达内核 tty 层之前就被程序拦截，由程序决定如何处理它。

## `dmesg_restrict`

此开关指示是否阻止非特权用户使用 `dmesg(8)` 查看内核日志缓冲区中的消息。当 `dmesg_restrict` 设为 0 时没有限制。当 `dmesg_restrict` 设为 1 时，用户必须具有 `CAP_SYSLOG` 才能使用 `dmesg(8)`。

内核配置选项 `CONFIG_SECURITY_DMESG_RESTRICT` 设置 `dmesg_restrict` 的默认值。

## `domainname` 与 `hostname`

这些文件可用于设置 NIS/YP 域名和你机器的主机名，方式与 `domainname` 和 `hostname` 命令完全相同，即：

```sh
# echo "darkstar" > /proc/sys/kernel/hostname
# echo "mydomain" > /proc/sys/kernel/domainname
```

具有与以下相同的效果：

```sh
# hostname "darkstar"
# domainname "mydomain"
```

但请注意，经典的 `darkstar.frop.org` 的主机名为 `darkstar`，DNS（互联网域名服务器）域名为 `frop.org`，不要与 NIS（网络信息服务）或 YP（黄页）域名混淆。这两个域名通常不同。详细讨论请参见 `hostname(1)` 手册页。

## `firmware_config`

参见“回退机制”。

此目录中的条目允许控制固件加载器助手回退：

- `force_sysfs_fallback`，设为 1 时强制使用回退；
- `ignore_sysfs_fallback`，设为 1 时忽略任何回退。

## `ftrace_dump_on_oops`

决定是否应在 oops（或内核 panic）时调用 `ftrace_dump()`。这会将 ftrace 缓冲区的内容输出到控制台。这对于捕获导致崩溃的跟踪并将其输出到串行控制台非常有用。

| 值 | 含义 |
|---|---|
| `0` | 禁用（默认）。 |
| `1` | 转储所有 CPU 的缓冲区。 |
| `2(orig_cpu)` | 转储触发 oops 的 CPU 的缓冲区。 |
| `<instance>` | 转储所有 CPU 上的特定实例缓冲区。 |
| `<instance>=2(orig_cpu)` | 转储触发 oops 的 CPU 上的特定实例缓冲区。 |

也支持多实例转储，实例以逗号分隔。如果全局缓冲区也需要转储，请先为全局缓冲区指定转储模式（1/2/orig_cpu）。

因此，例如要在所有 CPU 上转储“foo”和“bar”实例缓冲区，用户可以：

```sh
echo "foo,bar" > /proc/sys/kernel/ftrace_dump_on_oops
```

要在所有 CPU 上转储全局缓冲区和“foo”实例缓冲区，以及在触发 oops 的 CPU 上转储“bar”实例缓冲区，用户可以：

```sh
echo "1,foo,bar=2" > /proc/sys/kernel/ftrace_dump_on_oops
```

## `ftrace_enabled`、`stack_tracer_enabled`

参见“ftrace - 函数跟踪器”。

## `hardlockup_all_cpu_backtrace`

此值控制硬锁检测器在检测到硬锁条件时是否收集进一步调试信息的行为。如果启用，将启动体系结构特定的全 CPU 栈转储。

| 值 | 含义 |
|---|---|
| `0` | 不做任何事。这是默认行为。 |
| `1` | 检测时捕获更多调试信息。 |

## `hardlockup_panic`

此参数可用于控制检测到硬锁时内核是否 panic。

| 值 | 含义 |
|---|---|
| `0` | 硬锁时不 panic。 |
| `1` | 硬锁时 panic。 |

有关更多信息，参见“软锁检测器和硬锁检测器（又名 nmi_watchdog）”。也可以使用 `nmi_watchdog` 内核参数设置。

## `hotplug`

热插拔策略代理的路径。默认值为 `CONFIG_UEVENT_HELPER_PATH`，其默认值为空字符串。

此文件仅在启用 `CONFIG_UEVENT_HELPER` 时存在。大多数现代系统完全依赖基于 netlink 的 uevent 源，不需要此文件。

## `hung_task_all_cpu_backtrace`

如果设置此选项，内核将在检测到挂起任务时向所有 CPU 发送 NMI 以转储其回溯。如果启用 `CONFIG_DETECT_HUNG_TASK` 和 `CONFIG_SMP`，则显示此文件。

0：检测到挂起任务时不显示所有 CPU 回溯。这是默认行为。

1：检测到挂起任务时将以不可屏蔽方式中断所有 CPU 并转储其回溯。

## `hung_task_panic`

设为非零值时，如果单次扫描期间发现的挂起任务数达到此值，将触发内核 panic。如果启用 `CONFIG_DETECT_HUNG_TASK`，则显示此文件。

| 值 | 含义 |
|---|---|
| `0` | 继续操作。这是默认行为。 |
| `N` | 单次扫描期间发现 N 个挂起任务时 panic。 |

## `hung_task_check_count`

检查的任务数的上限。如果启用 `CONFIG_DETECT_HUNG_TASK`，则显示此文件。

## `hung_task_detect_count`

指示自系统启动或自计数器重置以来检测到的挂起任务总数。写入 0 时计数器归零。

如果启用 `CONFIG_DETECT_HUNG_TASK`，则显示此文件。

## `hung_task_sys_info`

检测到挂起任务时要转储的额外系统信息的逗号分隔列表，例如 `tasks,mem,timers,locks,...`。详情参见下文 `panic_sys_info` 一节。

## `hung_task_timeout_secs`

当处于 D 状态的任务超过此值未被调度时报告警告。如果启用 `CONFIG_DETECT_HUNG_TASK`，则显示此文件。

0 表示无限超时，不进行检查。

可设置的可能值范围为 `{0:LONG_MAX/HZ}`。

## `hung_task_check_interval_secs`

挂起任务检查间隔。如果启用了挂起任务检查（参见 `hung_task_timeout_secs`），则每隔 `hung_task_check_interval_secs` 秒检查一次。如果启用 `CONFIG_DETECT_HUNG_TASK`，则显示此文件。

0（默认）表示使用 `hung_task_timeout_secs` 作为检查间隔。

可设置的可能值范围为 `{0:LONG_MAX/HZ}`。

## `hung_task_warnings`

要报告的最大警告数。在检查间隔期间，如果检测到挂起任务，内部警告预算减 1。当此预算达到 0 时，不再报告更详细的警告。未发现挂起任务时，警告预算重置为配置的限制。如果启用 `CONFIG_DETECT_HUNG_TASK`，则显示此文件。

-1：报告无限数量的警告。

## `hyperv_record_panic_msg`

控制是否应将 panic kmsg 数据报告给 Hyper-V。

| 值 | 含义 |
|---|---|
| `0` | 不报告 panic kmsg 数据。 |
| `1` | 报告 panic kmsg 数据。这是默认行为。 |

## `ignore-unaligned-usertrap`

在非对齐访问导致陷阱且支持此功能的体系结构上（`CONFIG_SYSCTL_ARCH_UNALIGN_NO_WARN`；目前为 `arc`、`parisc` 和 `loongarch`），控制是否记录所有非对齐陷阱。

| 值 | 含义 |
|---|---|
| `0` | 记录所有非对齐访问。 |
| `1` | 仅在进程首次陷阱时警告。这是默认设置。 |

另请参见 `unaligned-trap`。

## `io_uring_disabled`

阻止所有进程创建新的 io_uring 实例。启用此选项会缩小内核的攻击面。

| 值 | 含义 |
|---|---|
| `0` | 所有进程可以正常创建 io_uring 实例。这是默认设置。 |
| `1` | 对不在 `io_uring_group` 组中的非特权进程禁用 io_uring 创建（`io_uring_setup()` 将以 `-EPERM` 失败）。现有 io_uring 实例仍可使用。更多信息参见 `io_uring_group` 文档。 |
| `2` | 对所有进程禁用 io_uring 创建。`io_uring_setup()` 始终以 `-EPERM` 失败。现有 io_uring 实例仍可使用。 |

## `io_uring_group`

当 `io_uring_disabled` 设为 1 时，进程必须要么是特权进程（`CAP_SYS_ADMIN`），要么在 `io_uring_group` 组中，才能创建 io_uring 实例。如果 `io_uring_group` 设为 -1（默认），则只有具有 `CAP_SYS_ADMIN` 能力的进程可以创建 io_uring 实例。

## `kernel_sys_info`

检测到软/硬锁时要转储的额外系统信息的逗号分隔列表，例如 `tasks,mem,timers,locks,...`。详情参见下文 `panic_sys_info` 一节。

它充当默认的内核控制旋钮，当内核模块以 `parameter==0` 调用 `sys_info()` 时生效。

## `kexec_load_disabled`

指示 syscall `kexec_load` 和 `kexec_file_load` 是否已被禁用的开关。此值默认为 0（false：启用 `kexec_*load`），但可设为 1（true：禁用 `kexec_*load`）。一旦为 true，kexec 不能再使用，且开关不能设回 false。这允许在禁用 syscall 之前加载 kexec 映像，允许系统设置（并在以后使用）映像而不被更改。通常与 `modules_disabled` sysctl 一起使用。

## `kexec_load_limit_panic`

此参数指定 syscall `kexec_load` 和 `kexec_file_load` 可用于崩溃映像的调用次数限制。它只能设置为比当前值更具限制性的值。

| 值 | 含义 |
|---|---|
| `-1` | 对 kexec 的调用无限制。这是默认设置。 |
| `N` | 剩余调用次数。 |

## `kexec_load_limit_reboot`

功能类似于 `kexec_load_limit_panic`，但针对正常映像。

## `kptr_restrict`

此开关指示是否对通过 `/proc` 和其他接口暴露内核地址施加限制。

当 `kptr_restrict` 设为 0（默认）时，地址在打印前进行哈希。（这等效于 `%p`。）

当 `kptr_restrict` 设为 1 时，使用 `%pK` 格式说明符打印的内核指针将被替换为 0，除非用户具有 `CAP_SYSLOG` 且有效用户和组 ID 等于真实 ID。这是因为 `%pK` 检查在 `read()` 时而非 `open()` 时进行，因此如果在 `open()` 和 `read()` 之间提升了权限（例如通过 setuid 二进制文件），则 `%pK` 不会将内核指针泄漏给非特权用户。注意，这仅是临时解决方案。正确的长期解决方案是在 `open()` 时进行权限检查。如果担心向非特权用户泄漏内核指针值，考虑从使用 `%pK` 的文件中移除全局读权限，并使用 `dmesg_restrict` 来防止在 `dmesg(8)` 中使用 `%pK`。

当 `kptr_restrict` 设为 2 时，使用 `%pK` 打印的内核指针将被替换为 0，无论权限如何。

要在启动时尽早（且一次性）禁用这些安全限制，请改用 `hash_pointers` 启动参数。

## `softlockup_sys_info` 与 `hardlockup_sys_info`

检测到软/硬锁时要转储的额外系统信息的逗号分隔列表，例如 `tasks,mem,timers,locks,...`。详情参见下文 `panic_sys_info` 一节。

## `modprobe`

用于自动加载内核模块的用户模式助手的完整路径，默认为 `CONFIG_MODPROBE_PATH`，其默认值为 `/sbin/modprobe`。当内核请求模块时执行此二进制文件。例如，如果用户空间向 `mount()` 传递未知文件系统类型，则内核将通过执行此用户模式助手自动请求相应的文件系统模块。此用户模式助手应将所需模块插入内核。

此 sysctl 仅影响模块自动加载。它不影响显式插入模块的能力。

此 sysctl 可用于调试模块加载请求：

```sh
echo '#! /bin/sh' > /tmp/modprobe
echo 'echo "$@" >> /tmp/modprobe.log' >> /tmp/modprobe
echo 'exec /sbin/modprobe "$@"' >> /tmp/modprobe
chmod a+x /tmp/modprobe
echo /tmp/modprobe > /proc/sys/kernel/modprobe
```

或者，如果此 sysctl 设为空字符串，则模块自动加载被完全禁用。内核根本不会尝试执行用户模式助手，也不会调用 `kernel_module_request` LSM 钩子。

如果内核配置中设置了 `CONFIG_STATIC_USERMODEHELPER=y`，则配置的静态用户模式助手覆盖此 sysctl，但空字符串仍被接受以如上所述完全禁用模块自动加载。

## `modules_disabled`

指示是否允许在原本模块化的内核中加载模块的开关值。此开关默认为关（0），但可设为 true（1）。一旦为 true，模块既不能加载也不能卸载，且开关不能设回 false。通常与 `kexec_load_disabled` 开关一起使用。

## `msgmax`、`msgmnb` 与 `msgmni`

`msgmax` 是 IPC 消息的最大大小，以字节计。默认为 8192（`MSGMAX`）。

`msgmnb` 是 IPC 队列的最大大小，以字节计。默认为 16384（`MSGMNB`）。

`msgmni` 是 IPC 队列的最大数量。默认为 32000（`MSGMNI`）。

所有这些参数按 ipc 命名空间设置。POSIX 消息队列中的最大字节数受 `RLIMIT_MSGQUEUE` 限制。此限制在每个用户命名空间中按层级被遵守。

## `msg_next_id`、`sem_next_id` 与 `shm_next_id`（System V IPC）

这三个开关允许为下一个分配的 IPC 对象指定所需 id：分别为消息、信号量或共享内存。

默认情况下它们等于 -1，表示通用分配逻辑。可设置的可能值范围为 `{0:INT_MAX}`。

> **注意：**
>
> 1. 内核不保证新对象将具有所需 id。因此，如何处理具有“错误” id 的对象由用户空间决定。
> 2. 具有非默认值的开关将在成功分配 IPC 对象后被内核设回 -1。如果 IPC 对象分配 syscall 失败，值保持不变还是重置为 -1 未定义。

## `ngroups_max`

补充组的最大数量，*即* `setgroups` 将接受的最大大小。从内核导出 `NGROUPS_MAX`。

## `nmi_watchdog`

此参数可用于控制 x86 系统上的 NMI 看门狗（即硬锁检测器）。

| 值 | 含义 |
|---|---|
| `0` | 禁用硬锁检测器。 |
| `1` | 启用硬锁检测器。 |

硬锁检测器监控每个 CPU 响应定时器中断的能力。该机制利用 CPU 性能计数器寄存器，这些寄存器被编程为在 CPU 繁忙时周期性生成不可屏蔽中断（NMI）。因此，别名“NMI 看门狗”。

如果内核作为客户机在 KVM 虚拟机中运行，NMI 看门狗默认禁用。可以通过向客户机内核命令行添加以下内容来覆盖此默认值：

```
nmi_watchdog=1
```

（参见“内核命令行参数”。）

## `nmi_wd_lpm_factor`（仅 PPC）

应用于 NMI 看门狗超时的因子（仅当 `nmi_watchdog` 设为 1 时）。此因子表示在 LPM 期间计算 NMI 看门狗超时时添加到 `watchdog_thresh` 的百分比。软锁超时不受影响。

值为 0 表示无变化。默认值为 200，表示 NMI 看门狗设为 30 秒（基于 `watchdog_thresh` 等于 10）。

## `numa_balancing`

启用/禁用并配置基于自动缺页的 NUMA 内存平衡。内存自动移动到经常访问它的节点。要设置的值可以是以下各项 OR 运算的结果：

| 值 | 名称 |
|---|---|
| `0` | `NUMA_BALANCING_DISABLED` |
| `1` | `NUMA_BALANCING_NORMAL` |
| `2` | `NUMA_BALANCING_MEMORY_TIERING` |

或 `NUMA_BALANCING_NORMAL`，以优化不同 NUMA 节点之间的页放置以减少远程访问。在 NUMA 机器上，如果 CPU 访问远程内存会有性能损失。启用此功能时，内核通过周期性取消映射页并随后捕获缺页来采样哪个任务线程正在访问内存。在缺页时，确定正在访问的数据是否应迁移到本地内存节点。

取消映射页和捕获缺页会带来额外开销，理想情况下由改善的内存局部性来抵消，但没有普遍保证。如果目标工作负载已绑定到 NUMA 节点，则应禁用此功能。

或 `NUMA_BALANCING_MEMORY_TIERING`，以优化不同类型内存（表示为不同 NUMA 节点）之间的页放置，将热页放在快速内存中。这也基于取消映射和缺页实现。

## `numa_balancing_promote_rate_limit_MBps`

不同内存类型之间过高的提升/降级吞吐量可能损害应用程序延迟。这可用于对提升吞吐量进行速率限制。每节点最大提升吞吐量（MB/s）将被限制为不超过设置值。

经验法则是将此设置为小于 PMEM 节点写带宽的 1/10。

## `oops_all_cpu_backtrace`

如果设置此选项，内核将在发生 oops 事件时向所有 CPU 发送 NMI 以转储其回溯。它应作为无法触发 panic（例如保护运行中的 VM）或无法收集 kdump 时的最后手段。如果启用 `CONFIG_SMP`，则显示此文件。

0：检测到 oops 时不显示所有 CPU 回溯。这是默认行为。

1：检测到 oops 事件时将以不可屏蔽方式中断所有 CPU 并转储其回溯。

## `oops_limit`

未设置 `panic_on_oops` 时，内核应在其后 panic 的内核 oops 数量。将其设为 0 禁用计数检查。将其设为 1 与设置 `panic_on_oops=1` 具有相同效果。默认值为 10000。

## `osrelease`、`ostype` 与 `version`

```console
# cat osrelease
2.1.88
# cat ostype
Linux
# cat version
#5 Wed Feb 25 21:49:24 MET 1998
```

文件 `osrelease` 和 `ostype` 应该足够清楚。`version` 需要稍多澄清。`#5` 表示这是从此源代码基础构建的第五个内核，其后的日期表示内核构建的时间。调优这些值的唯一方法是重新构建内核 :-)

## `overflowgid` 与 `overflowuid`

如果你的体系结构并非始终支持 32 位 UID（即 arm、i386、m68k、sh 和 sparc32），则对于使用旧 16 位 UID/GID 系统调用的应用程序，如果实际 UID 或 GID 超过 65535，将返回固定的 UID 和 GID。

这些 sysctl 允许你更改固定 UID 和 GID 的值。默认值为 65534。

## `panic`

此文件中的值决定内核在 panic 时的行为：

- 如果为零，内核将永远循环；
- 如果为负，内核将立即重启；
- 如果为正，内核将在相应秒数后重启。

当你使用软件看门狗时，建议设置为 60。

## `panic_on_io_nmi`

控制 CPU 收到由 IO 错误引起的 NMI 时内核的行为。

| 值 | 含义 |
|---|---|
| `0` | 尝试继续操作（默认）。 |
| `1` | 立即 panic。IO 错误触发了 NMI。这表明可能存在导致 IO 数据损坏的严重系统状况。与其继续，panic 可能是更好的选择。某些服务器在按下转储按钮时发出此类 NMI，你可以使用此选项获取崩溃转储。 |

## `panic_on_oops`

控制遇到 oops 或 BUG 时内核的行为。

| 值 | 含义 |
|---|---|
| `0` | 尝试继续操作。 |
| `1` | 立即 panic。如果 `panic` sysctl 也非零，则机器将重启。 |

## `panic_on_stackoverflow`

控制检测到内核、IRQ 和异常栈（用户栈除外）溢出时内核的行为。如果启用 `CONFIG_DEBUG_STACKOVERFLOW`，则显示此文件。

| 值 | 含义 |
|---|---|
| `0` | 尝试继续操作。 |
| `1` | 立即 panic。 |

## `panic_on_unrecovered_nmi`

Linux 对内存或未知 NMI 的默认行为是继续操作。对于许多环境（如科学计算），将机器移出并处理错误比让未纠正的奇偶/ECC 错误传播更可取。

少数系统确实会因奇怪随机原因（如电源管理）生成 NMI，因此默认关闭。该 sysctl 的工作方式与该目录中已有的 panic 控制类似。

## `panic_on_warn`

设为 1 时，在 `WARN()` 路径中调用 `panic()`。这在尝试在 `WARN()` 位置进行 kdump 时避免重新构建内核很有用。

| 值 | 含义 |
|---|---|
| `0` | 仅 `WARN()`，默认行为。 |
| `1` | 打印 `WARN()` 位置后调用 `panic()`。 |

## `panic_print`

panic 发生时打印系统信息的位掩码。用户可以选择以下位的组合：

| 位 | 含义 |
|---|---|
| bit 0 | 打印所有任务信息 |
| bit 1 | 打印系统内存信息 |
| bit 2 | 打印定时器信息 |
| bit 3 | 如果 `CONFIG_LOCKDEP` 开启，打印锁信息 |
| bit 4 | 打印 ftrace 缓冲区 |
| bit 5 | 在 panic 结束时在控制台上重放所有内核消息 |
| bit 6 | 打印所有 CPU 回溯（如果体系结构支持） |
| bit 7 | 仅打印处于不可中断（阻塞）状态的任务 |

因此，例如要在 panic 时打印任务和内存信息，用户可以：

```sh
echo 3 > /proc/sys/kernel/panic_print
```

## `panic_sys_info`

panic 时要转储的额外信息的逗号分隔列表，例如 `tasks,mem,timers,...`。它是 `panic_print` 的人类可读替代方案。可能的值有：

| 值 | 含义 |
|---|---|
| `tasks` | 打印所有任务信息 |
| `mem` | 打印系统内存信息 |
| `timers` | 打印定时器信息 |
| `locks` | 如果 `CONFIG_LOCKDEP` 开启，打印锁信息 |
| `ftrace` | 打印 ftrace 缓冲区 |
| `all_bt` | 打印所有 CPU 回溯（如果体系结构支持） |
| `blocked_tasks` | 仅打印处于不可中断（阻塞）状态的任务 |

## `panic_on_rcu_stall`

设为 1 时，在 RCU stall 检测消息之后调用 `panic()`。这对于使用 vmcore 定义 RCU stall 的根本原因很有用。

| 值 | 含义 |
|---|---|
| `0` | RCU stall 发生时不调用 `panic()`，默认行为。 |
| `1` | 打印 RCU stall 消息后调用 `panic()`。 |

## `max_rcu_stall_to_panic`

当 `panic_on_rcu_stall` 设为 1 时，此值决定 RCU 可以 stall 多少次后才调用 `panic()`。

当 `panic_on_rcu_stall` 设为 0 时，此值无效。

## `perf_cpu_time_max_percent`

向内核提示应允许它使用多少 CPU 时间来处理 perf 采样事件。如果 perf 子系统被告知其样本超过此限制，它将降低采样频率以尝试减少 CPU 使用。

某些 perf 采样发生在 NMI 中。如果这些样本意外执行过长时间，NMI 可能堆叠在一起，以至于不允许其他任何内容执行。

| 值 | 含义 |
|---|---|
| `0` | 禁用该机制。不监控也不纠正 perf 的采样率，无论它花费多少 CPU 时间。 |
| `1-100` | 尝试将 perf 的采样率限制到 CPU 的此百分比。注意：内核计算每个采样事件的“预期”长度。此处 100 表示该预期长度的 100%。即使设为 100，如果超过此长度，你仍可能看到采样限流。如果你真的不在乎消耗多少 CPU，请设为 0。 |

## `perf_event_paranoid`

控制非特权用户（没有 `CAP_PERFMON`）对性能事件系统的使用。默认值为 2。

为向后兼容，`CAP_SYS_ADMIN` 特权进程对系统性能监控和可观测性的访问保持开放，但相对于 `CAP_PERFMON` 用例，不鼓励将 `CAP_SYS_ADMIN` 用于安全的系统性能监控和可观测性操作。

| 值 | 含义 |
|---|---|
| `-1` | 允许所有用户使用（几乎）所有事件。忽略没有 `CAP_IPC_LOCK` 时 `perf_event_mlock_kb` 之后的 mlock 限制。 |
| `>=0` | 禁止没有 `CAP_PERFMON` 的用户使用 ftrace 函数跟踪点。禁止没有 `CAP_PERFMON` 的用户访问原始跟踪点。 |
| `>=1` | 禁止没有 `CAP_PERFMON` 的用户访问 CPU 事件。 |
| `>=2` | 禁止没有 `CAP_PERFMON` 的用户进行内核剖析。 |

## `perf_event_max_stack`

控制为（`attr.sample_type & PERF_SAMPLE_CALLCHAIN`）配置的事件复制的最大栈帧数，例如使用 `perf record -g` 或 `perf trace --call-graph fp` 时。

只能在没有任何启用了调用链的事件正在使用时进行，否则写入此文件将返回 `-EBUSY`。

默认值为 127。

## `perf_event_mlock_kb`

控制每 CPU 环形缓冲区的大小，不计入 mlock 限制。

默认值为 512 + 1 页。

## `perf_event_max_contexts_per_stack`

控制为（`attr.sample_type & PERF_SAMPLE_CALLCHAIN`）配置的事件设置的最大栈帧上下文条目数，例如使用 `perf record -g` 或 `perf trace --call-graph fp` 时。

只能在没有任何启用了调用链的事件正在使用时进行，否则写入此文件将返回 `-EBUSY`。

默认值为 8。

## `perf_user_access`（仅 arm64 和 riscv）

控制读取 perf 事件计数器的用户空间访问。

- 对于 arm64  
    默认值为 0（禁用访问）。

    设为 1 时，用户空间可以直接读取性能监控计数器寄存器。

    更多信息参见“Perf”。

- 对于 riscv  
    设为 0 时，禁用用户空间访问。

    默认值为 1，用户空间可以通过 perf 读取性能监控计数器寄存器，任何没有 perf 干预的直接访问都会触发非法指令。

    设为 2 时，启用传统模式（用户空间只能直接访问 cycle 和 instret CSR）。注意此传统值已弃用，一旦所有用户空间应用程序都被修复，它将被移除。

    注意 time CSR 始终可直接被所有模式访问。

## `pid_max`

PID 分配回绕值。当内核的下一个 PID 值达到此值时，它会回绕到最小 PID 值。值等于或大于 `pid_max` 的 PID 不会被分配。

## `ns_last_pid`

当前（使用此 sysctl 的任务所在的）pid 命名空间中最后分配的 pid。在 fork 时为下一个任务选择 pid 时，内核尝试从此值开始分配编号。

## `powersave-nap`（仅 PPC）

如果设置，Linux-PPC 将使用节电的“nap”模式，否则将使用“doze”模式。

---

## `printk`

`printk` 中的四个值分别表示：`console_loglevel`、`default_message_loglevel`、`minimum_console_loglevel` 和 `default_console_loglevel`。

这些值影响 `printk()` 在打印或记录错误消息时的行为。关于不同日志级别的更多信息，参见 `man 2 syslog`。

| 字段 | 含义 |
|---|---|
| `console_loglevel` | 优先级高于此值的消息将打印到控制台 |
| `default_message_loglevel` | 没有显式优先级的消息将以此优先级打印 |
| `minimum_console_loglevel` | `console_loglevel` 可设置的最小（最高）值 |
| `default_console_loglevel` | `console_loglevel` 的默认值 |

## `printk_delay`

将每条 printk 消息延迟 `printk_delay` 毫秒。

允许值范围为 0 - 10000。

## `printk_ratelimit`

某些警告消息受到速率限制。`printk_ratelimit` 指定这些消息之间的最短时间长度（以秒计）。默认值为 5 秒。

值为 0 将禁用速率限制。

## `printk_ratelimit_burst`

虽然长期我们强制每 `printk_ratelimit` 秒一条消息，但我们确实允许突发消息通过。`printk_ratelimit_burst` 指定在速率限制生效之前我们可以发送的消息数。经过 `printk_ratelimit` 秒后，可以再发送一个消息突发。

默认值为 10 条消息。

## `printk_devkmsg`

控制从用户空间到 `/dev/kmsg` 的日志记录：

| 值 | 含义 |
|---|---|
| `ratelimit` | 默认，限速 |
| `on` | 从用户空间到 `/dev/kmsg` 的无限制日志记录 |
| `off` | 禁用到 `/dev/kmsg` 的日志记录 |

内核命令行参数 `printk.devkmsg=` 会覆盖此值，并且是一次性设置直到下次重启：一旦设置，就不能再通过此 sysctl 接口更改。

---

## `pty`

参见“The Devpts Filesystem”。

## `random`

这是一个目录，包含以下条目：

- `boot_id`：首次检索时生成的 UUID，此后不再变化；
- `uuid`：每次检索时都会生成一个 UUID（因此可用于随意生成 UUID）；
- `entropy_avail`：熵池的熵计数，以位计；
- `poolsize`：熵池大小，以位计；
- `urandom_min_reseed_secs`：已过时（曾用于确定 urandom 池重新播种之间的最小秒数）。此文件可写以保持兼容性，但写入它对任何 RNG 行为都没有影响；
- `write_wakeup_threshold`：当熵计数降到低于此值（以位计）时，等待写入 `/dev/random` 的进程被唤醒。此文件可写以保持兼容性，但写入它对任何 RNG 行为都没有影响。

## `randomize_va_space`

此选项可用于选择系统中使用的进程地址空间随机化类型，适用于支持此功能的体系结构。

| 值 | 含义 |
|---|---|
| `0` | 关闭进程地址空间随机化。对于不支持此功能的体系结构以及使用 `norandmaps` 参数启动的内核，这是默认值。 |
| `1` | 使 mmap 基址、栈和 VDSO 页的地址随机化。除其他外，这意味着共享库将加载到随机地址。对于 PIE 链接的二进制文件，代码起始位置也会随机化。如果启用 `CONFIG_COMPAT_BRK` 选项，这是默认值。 |
| `2` | 此外启用堆随机化。如果禁用 `CONFIG_COMPAT_BRK`，这是默认值。 |

还有一些遗留应用程序（例如 1996 年的某些古老版本的 `libc.so.5`）假设 brk 区域紧接在代码+bss 末尾之后开始。当 brk 区域起始位置被随机化时，这些应用程序会崩溃。然而，没有已知的非遗留应用程序会因此损坏，因此对于大多数系统来说，选择完全随机化是安全的。

具有古老和/或损坏二进制文件的系统应配置为启用 `CONFIG_COMPAT_BRK`，这会从进程地址空间随机化中排除堆。

## `reboot-cmd`（仅 SPARC）

??? 这似乎是向 Sparc ROM/Flash 引导加载程序提供参数的一种方式。也许是为了告诉它重启后做什么。???

## `sched_energy_aware`

启用/禁用能量感知调度（EAS）。EAS 在其可运行的平台（即具有非对称 CPU 拓扑且具有可用能量模型的平台）上自动启动。如果你的平台恰好满足 EAS 的要求但你不想使用它，请将此值改为 0。在非 EAS 平台上，写操作失败，读不返回任何内容。

## `task_delayacct`

启用/禁用任务延迟记账（参见“延迟记账”）。启用此功能会在调度器中产生少量开销，但有助于调试和性能调优。某些工具（如 iotop）需要它。

## `sched_schedstats`

启用/禁用调度器统计信息。启用此功能会在调度器中产生少量开销，但有助于调试和性能调优。

## `sched_util_clamp_min`

允许的*最小*利用率上限。

默认值为 1024，即最大可能值。

这意味着任何请求的 `uclamp.min` 值都不能大于 `sched_util_clamp_min`，即它被限制在范围 `[0:sched_util_clamp_min]` 内。

## `sched_util_clamp_max`

允许的*最大*利用率上限。

默认值为 1024，即最大可能值。

这意味着任何请求的 `uclamp.max` 值都不能大于 `sched_util_clamp_max`，即它被限制在范围 `[0:sched_util_clamp_max]` 内。

## `sched_util_clamp_min_rt_default`

默认情况下，Linux 针对性能进行调优。这意味着 RT 任务始终以最高频率和最强大（最高容量）的 CPU 运行（在异构系统中）。

`uclamp` 通过默认将所有 RT 任务的请求 `uclamp.min` 设为 1024 来实现这一点，这有效地提升任务以最高频率运行，并使它们偏向在最大 CPU 上运行。

此旋钮允许管理员在使用 `uclamp` 时更改默认行为。特别是在电池供电设备中，以最大容量和频率运行将增加能耗并缩短电池寿命。

此旋钮仅对用户未通过 `sched_setattr()` 系统调用修改其请求 `uclamp.min` 值的 RT 任务有效。

此旋钮不会逃脱上面定义的 `sched_util_clamp_min` 所施加的范围约束。

例如，如果

```
sched_util_clamp_min_rt_default = 800
sched_util_clamp_min = 600
```

则提升将被限制到 600，因为 800 超出 `[0:600]` 的允许范围。例如，如果省电模式通过修改 `sched_util_clamp_min` 临时限制所有提升，就可能发生这种情况。一旦此限制解除，请求的 `sched_util_clamp_min_rt_default` 将生效。

## `seccomp`

参见“Seccomp BPF（使用过滤器进行安全计算）”。

## `shmall`

此参数设置 ipc 命名空间内可使用的共享内存页总数。共享内存页计数对每个 ipc 命名空间分别进行，且不被继承。因此，`shmall` 应始终至少为 `ceil(shmmax/PAGE_SIZE)`。

如果你不确定你的 Linux 系统上的默认 `PAGE_SIZE`，可以运行以下命令：

```console
# getconf PAGE_SIZE
```

要减少或禁用分配共享内存的能力，你必须创建一个新的 ipc 命名空间，将此参数设为所需值，并禁止在当前用户命名空间中创建新的 ipc 命名空间，或可使用 cgroups。

## `shmmax`

此值可用于查询和设置可创建的共享内存段最大大小的运行时限制。内核现在支持最大 1Gb 的共享内存段。此值默认为 `SHMMAX`。

## `shmmni`

此值确定共享内存段的最大数量。默认为 4096（`SHMMNI`）。

## `shm_rmid_forced`

Linux 允许你通过 `setrlimit(2)` 设置资源限制，包括一个进程可以消耗多少内存。不幸的是，共享内存段被允许存在而不与任何进程关联，因此可能不会被计入任何资源限制。如果启用，当共享内存段的附加计数在分离或进程终止后变为零时，它们会被自动销毁。它还会销毁已创建但从未附加的段，在进程退出时。`IPC_RMID` 唯一剩下的用途是立即销毁未附加的段。当然，这打破了事物定义的方式，因此某些应用程序可能停止工作。请注意，除非你也配置资源限制（特别是 `RLIMIT_AS` 和 `RLIMIT_NPROC`），否则此功能对你没有好处。大多数系统不需要它。

请注意，如果你将此值从 0 改为 1，已创建的、没有用户且原始进程已死的段将被销毁。

## `syscall_user_dispatch`

控制用户空间是否可以通过 `prctl(PR_SET_SYSCALL_USER_DISPATCH, ...)` 或 `PTRACE_SET_SYSCALL_USER_DISPATCH_CONFIG` ptrace 请求来武装系统调用用户分发：

| 值 | 含义 |
|---|---|
| `0` | 武装系统调用用户分发被以 `-EPERM` 拒绝。已经武装它的任务保持它，且始终允许禁用它。 |
| `1` | （默认）允许武装系统调用用户分发。 |

仅在内核使用 `CONFIG_SYSCALL_USER_DISPATCH` 和 `CONFIG_SYSCTL` 构建时存在。

## `sysctl_writes_strict`

控制文件位置如何影响通过 `/proc/sys` 接口更新 sysctl 值的行为：

| 值 | 含义 |
|---|---|
| `-1` | 传统的每写 sysctl 值处理，没有 printk 警告。每个写系统调用必须完全包含要写入的 sysctl 值，对同一 sysctl 文件描述符的多次写入将重写 sysctl 值，无论文件位置如何。 |
| `0` | 与上述行为相同，但对文件位置不为 0 时向 sysctl 文件描述符执行写入的进程发出警告。 |
| `1` | （默认）写入 sysctl 字符串时遵守文件位置。多次写入将追加到 sysctl 值缓冲区。超过 sysctl 值缓冲区最大长度的任何内容将被忽略。对数字 sysctl 条目的写入必须始终在文件位置 0，且值必须完全包含在写系统调用中发送的缓冲区内。 |

## `softlockup_all_cpu_backtrace`

此值控制软锁检测器线程在检测到软锁条件时是否收集进一步调试信息的行为。如果启用，每个 CPU 将收到一个 NMI 并被指示捕获栈回溯。

此功能仅适用于支持 NMI 的体系结构。

| 值 | 含义 |
|---|---|
| `0` | 不做任何事。这是默认行为。 |
| `1` | 检测时捕获更多调试信息。 |

## `softlockup_panic`

此参数可用于控制检测到软锁时内核是否 panic。

| 值 | 含义 |
|---|---|
| `0` | 软锁时不 panic。 |
| `1` | 软锁时 panic。 |

也可以使用 `softlockup_panic` 内核参数设置。

## `soft_watchdog`

此参数可用于控制软锁检测器。

| 值 | 含义 |
|---|---|
| `0` | 禁用软锁检测器。 |
| `1` | 启用软锁检测器。 |

软锁检测器监控 CPU 中是否有线程在不自愿重新调度的情况下霸占 CPU，从而阻止 `migration/N` 线程运行，导致看门狗工作无法执行。该机制依赖于 CPU 响应定时器中断的能力，这是看门狗定时器函数排队看门狗工作所需的，否则 NMI 看门狗——如果启用——可以检测硬锁条件。

## `split_lock_mitigate`（仅 x86）

在 x86 上，每个“split lock”都会造成系统范围的性能损失。在较大的系统上，来自非特权用户的大量 split lock 可能导致对行为良好且可能更重要的用户的服务拒绝。

内核通过检测 split lock 并施加惩罚来缓解这些不良用户：强制它们等待，并一次只允许一个核心执行 split lock。

这些缓解措施可能使那些不良应用程序慢得难以忍受。设置 `split_lock_mitigate=0` 可能恢复某些应用程序性能，但也会增加系统对 split lock 用户拒绝服务攻击的暴露。

| 值 | 含义 |
|---|---|
| `0` | 禁用缓解模式——只在 kernel log 中警告 split lock，并使系统暴露于 split locker 的拒绝服务攻击。 |
| `1` | 启用缓解模式（这是默认值）——通过有意性能降级惩罚 split locker。 |

## `stack_erasing`

此参数可用于控制使用 `CONFIG_KSTACK_ERASE` 构建的内核在系统调用结束时擦除内核栈。

该擦除减少了内核栈泄漏 bug 可以揭示的信息，并阻止某些未初始化栈变量攻击。权衡是性能影响：在单 CPU 系统上内核编译看到 1% 的减速，其他系统和工作负载可能有所不同。

| 值 | 含义 |
|---|---|
| `0` | 禁用内核栈擦除，`KSTACK_ERASE_METRICS` 不更新。 |
| `1` | 启用内核栈擦除（默认），在系统调用结束时返回用户空间之前执行。 |

## `stop-a`（仅 SPARC）

控制 Stop-A：

| 值 | 含义 |
|---|---|
| `0` | Stop-A 无效。 |
| `1` | Stop-A 中断到 PROM（默认）。 |

Stop-A 在 panic 时始终启用，以便用户可以返回引导 PROM。

## `sysrq`

参见“Linux 魔术系统请求键技巧”。

## `tainted`

如果内核已被污染则为非零。数值，可以相互 OR 运算。字母出现在 Oops 报告的“Tainted”行中。

| 值 | 字母 | 含义 |
|---|---|---|
| `1` | `(P)` | 已加载专有模块 |
| `2` | `(F)` | 模块被强制加载 |
| `4` | `(S)` | 内核在规格外的系统上运行 |
| `8` | `(R)` | 模块被强制卸载 |
| `16` | `(M)` | 处理器报告了机器检查异常（MCE） |
| `32` | `(B)` | 引用了坏页或某些意外的页标志 |
| `64` | `(U)` | 用户空间应用程序请求的污染 |
| `128` | `(D)` | 内核最近死亡，即发生了 OOPS 或 BUG |
| `256` | `(A)` | ACPI 表被用户覆盖 |
| `512` | `(W)` | 内核发出警告 |
| `1024` | `(C)` | 已加载 staging 驱动 |
| `2048` | `(I)` | 应用了针对平台固件 bug 的变通方法 |
| `4096` | `(O)` | 已加载外部构建（“树外”）模块 |
| `8192` | `(E)` | 已加载未签名模块 |
| `16384` | `(L)` | 发生软锁 |
| `32768` | `(K)` | 内核已被 live patch |
| `65536` | `(X)` | 辅助污染，由发行版定义和使用 |
| `131072` | `(T)` | 内核使用 `struct randomization` 插件构建 |

更多信息参见“受污染的内核”。

> **注意：**
>
> 如果内核使用命令行选项 `panic_on_taint=<bitmask>,nousertaint` 启动，且写入 `tainted` 的任何 OR 值都与 `panic_on_taint` 上声明的位掩码匹配，则对此 sysctl 接口的写入将以 `EINVAL` 失败。有关该特定内核命令行选项及其可选 `nousertaint` 开关的更多详情，参见“内核命令行参数”。

## `threads-max`

此值控制使用 `fork()` 可以创建的最大线程数。

在初始化期间，内核设置此值，使得即使创建了最大数量的线程，线程结构也只占用可用 RAM 页的一部分（1/8）。

可写入 `threads-max` 的最小值为 1。

可写入 `threads-max` 的最大值由常量 `FUTEX_TID_MASK`（`0x3fffffff`）给出。

如果写入 `threads-max` 的值超出此范围，将发生 `EINVAL` 错误。

## `timer_migration`

设为非零值时，尝试将高分辨率定时器从 nohz 隔离（`nohz_full`）迁移到内务 CPU。参见“CPU 隔离”和“内核命令行参数”。

默认设置为 1。

## `traceoff_on_warning`

设置后，在命中 `WARN()` 时禁用跟踪（参见“ftrace - 函数跟踪器”）。

## `tracepoint_printk`

当跟踪点被发送到 `printk()`（由 `tp_printk` 启动参数启用）时，此条目提供运行时控制：

```sh
echo 0 > /proc/sys/kernel/tracepoint_printk
```

将停止跟踪点被发送到 `printk()`，而：

```sh
echo 1 > /proc/sys/kernel/tracepoint_printk
```

将再次将它们发送到 `printk()`。

这仅在内核使用 `tp_printk` 启用启动时才有效。

参见“内核命令行参数”和“启动时跟踪”。

## `unaligned-trap`

在非对齐访问导致陷阱且支持此功能的体系结构上（`CONFIG_SYSCTL_ARCH_UNALIGN_ALLOW`；目前为 `arc`、`parisc` 和 `loongarch`），控制是否捕获并仿真非对齐陷阱（而不是失败）。

| 值 | 含义 |
|---|---|
| `0` | 不仿真非对齐访问。 |
| `1` | 仿真非对齐访问。这是默认设置。 |

另请参见 `ignore-unaligned-usertrap`。

## `unknown_nmi_panic`

此文件中的值影响处理 NMI 的行为。当值非零时，未知 NMI 被捕获，然后发生 panic。此时，内核调试信息显示在控制台上。

例如，大多数 IA32 服务器具有的 NMI 开关会触发未知 NMI。如果系统挂起，尝试按下 NMI 开关。

## `unprivileged_bpf_disabled`

向此条目写入 1 将禁用对 `bpf()` 的非特权调用；一旦禁用，没有 `CAP_SYS_ADMIN` 或 `CAP_BPF` 调用 `bpf()` 将返回 `-EPERM`。一旦设为 1，就不能再从运行中的内核清除。

向此条目写入 2 也会禁用对 `bpf()` 的非特权调用，但管理员仍可在需要时通过向此条目写入 0 或 1 来稍后更改此设置。

如果内核配置中启用了 `BPF_UNPRIV_DEFAULT_OFF`，则此条目将默认为 2 而不是 0。

| 值 | 含义 |
|---|---|
| `0` | 启用对 `bpf()` 的非特权调用 |
| `1` | 禁用对 `bpf()` 的非特权调用且不可恢复 |
| `2` | 禁用对 `bpf()` 的非特权调用 |

## `warn_limit`

未设置 `panic_on_warn` 时，内核应在其后 panic 的内核警告数量。将其设为 0 禁用警告计数检查。将其设为 1 与设置 `panic_on_warn=1` 具有相同效果。默认值为 0。

## `watchdog`

此参数可用于同时禁用或启用软锁检测器*和* NMI 看门狗（即硬锁检测器）。

| 值 | 含义 |
|---|---|
| `0` | 禁用两个锁检测器。 |
| `1` | 启用两个锁检测器。 |

软锁检测器和 NMI 看门狗也可以分别使用 `soft_watchdog` 和 `nmi_watchdog` 参数禁用或启用。如果读取 `watchdog` 参数，例如执行：

```sh
cat /proc/sys/kernel/watchdog
```

此命令的输出（0 或 1）显示 `soft_watchdog` 和 `nmi_watchdog` 的逻辑 OR。

## `watchdog_cpumask`

此值可用于控制看门狗可在哪些 CPU 上运行。默认 cpumask 是所有可能的核心，但如果内核配置中启用了 `NO_HZ_FULL`，且使用 `nohz_full=` 启动参数指定了核心，则这些核心默认被排除。离线核心可以包含在此掩码中，如果核心稍后上线，看门狗将根据掩码值启动。

通常只有在 `nohz_full` 情况下才会触及此值，以重新启用默认未运行看门狗的核心，如果怀疑这些核心上发生了内核锁。

参数值是 cpumask 的标准 cpulist 格式，因此例如要在核心 0、2、3 和 4 上启用看门狗，你可以说：

```sh
echo 0,2-4 > /proc/sys/kernel/watchdog_cpumask
```

## `watchdog_thresh`

此值可用于控制 hrtimer 和 NMI 事件的频率以及软锁和硬锁阈值。默认阈值为 10 秒。

软锁阈值为（`2 * watchdog_thresh`）。将此可调项设为零将完全禁用锁检测。