https://www.man7.org/linux/man-pages/man1/dmesg.1.html

# `dmesg` — 打印或控制内核环形缓冲区

## 概要

```sh
dmesg [options]

dmesg --clear

dmesg --read-clear [options]

dmesg --console-level level

dmesg --console-on

dmesg --console-off
```

## 描述

`dmesg` 用于检查或控制内核环形缓冲区。

默认操作是显示内核环形缓冲区中的所有消息。

## 选项

`--clear`、`--read-clear`、`--console-on`、`--console-off` 和 `--console-level` 选项互斥。

- `-C`, `--clear`  
    清除环形缓冲区。

- `-c`, `--read-clear`  
    先打印环形缓冲区内容，然后清除它。

- `-D`, `--console-off`  
    禁止向控制台打印消息。

- `-d`, `--show-delta`  
    显示时间戳以及消息之间经过的时间差。如果与 `--notime` 一起使用，则只打印时间差而不打印时间戳。

- `-E`, `--console-on`  
    允许向控制台打印消息。

- `-e`, `--reltime`  
    以人类可读格式显示本地时间和时间差。请注意，转换为本地时间可能不准确（更多细节参见 `-T`）。

- `-F`, `--file file`  
    从给定的 `file` 读取 syslog 消息。注意 `-F` 不支持 kmsg 格式的消息。请改用 `-K`。

- `-f`, `--facility list`  
    将输出限制为给定的（逗号分隔的）facility `list`。例如：

    `dmesg --facility=daemon`

    将仅打印来自系统守护进程的消息。所有支持的 facility 请参见 `--help` 输出。

- `-H`, `--human`  
    启用人类可读输出。另请参见 `--color`、`--reltime` 和 `--nopager`。

- `-J`, `--json`  
    使用 JSON 输出格式。时间输出格式仅为 `"sec.usec"` 格式，日志优先级默认不解码（使用 `--decode` 拆分为 facility 和 priority），其他控制输出格式或时间格式的选项会被静默忽略。

- `-K`, `--kmsg-file file`  
    从给定的 `file` 读取 `/dev/kmsg` 消息。不同记录预期由 NULL 字节分隔。

- `-k`, `--kernel`  
    打印内核消息。

- `-L`, `--color[=when]`  
    为输出着色。可选参数 `when` 可以是 `auto`、`never` 或 `always`。如果省略 `when` 参数，默认为 `auto`。颜色可以禁用；当前内置默认值请参见 `--help` 输出。另请参见下面的“颜色”部分。

- `-l`, `--level list`  
    将输出限制为给定的（逗号分隔的）级别 `list`。例如：

    `dmesg --level=err,warn`

    将仅打印错误和警告消息。所有支持的级别请参见 `--help` 输出。

    在级别名后附加加号 `+` 还会包括所有更高级别。例如：

    `dmesg --level=err+`

    将打印级别 `err`、`crit`、`alert` 和 `emerg`。

    在前面加上加号将包括所有更低级别。

- `-n`, `--console-level level`  
    设置向控制台打印消息的 `level`。`level` 是级别编号或级别名称的缩写。所有支持的级别请参见 `--help` 输出。

    例如，`-n 1` 或 `-n emerg` 会阻止除紧急（panic）消息之外的所有消息出现在控制台上。所有级别的消息仍会写入 `/proc/kmsg`，因此仍可使用 `syslogd`(8) 精确控制内核消息出现的位置。使用 `-n` 选项时，`dmesg` *不会*打印或清除内核环形缓冲区。

- `--noescape`  
    出于安全原因，默认可打印和可能不安全的字符（例如损坏的多字节序列、终端控制字符等）会被转义为 `\x<hex>` 格式。此选项完全禁用该特性。例如，可与 `--raw` 一起用于调试目的。请小心，不要默认使用它。

- `-P`, `--nopager`  
    不将输出管道到分页器。对于 `--human` 输出，默认启用分页器。

- `-p`, `--force-prefix`  
    为多行消息的每一行添加 facility、level 或时间戳信息。

- `-r`, `--raw`  
    打印原始消息缓冲区，即不剥离日志级别前缀，但所有不可打印字符仍会被转义（另请参见 `--noescape`）。

    注意，真正的原始格式取决于 `dmesg` 读取内核消息的方法。`/dev/kmsg` 设备使用的格式与 `“syslog(2)”` 不同。为了向后兼容，`dmesg` 始终以 `“syslog(2)”` 格式返回数据。可以通过例如命令 `dd if=/dev/kmsg iflag=nonblock` 从 `/dev/kmsg` 读取真正的原始数据。

- `-S`, `--syslog`  
    强制 `dmesg` 使用 `“syslog(2)”` 内核接口读取内核消息。自内核 3.5.0 起，默认使用 `/dev/kmsg` 而不是 `“syslog(2)”`。

- `-s`, `--buffer-size size`  
    使用大小为 `size` 的缓冲区查询内核环形缓冲区。默认是 16392。（默认内核 syslog 缓冲区大小最初为 4096，自 1.3.54 起为 8192，自 2.1.113 起为 16384。）如果你将内核缓冲区设置得大于默认值，则可以使用此选项查看整个缓冲区。

- `-T`, `--ctime`  
    打印人类可读的时间戳。

    > **注意：时间戳可能不准确！** 用于日志的**时间**源在系统**挂起**/**恢复**后**不会更新**。时间戳会根据 boottime 和 monotonic 时钟之间的当前差值进行调整，这仅对上次恢复后打印的消息有效。

- `--since time`  
    显示指定时间之后的记录。支持亚秒级粒度。时间可以绝对方式指定，也可以相对表示法指定（例如 `'1 hour ago'`）。请注意时间戳可能不准确，更多细节参见 `--ctime`。

- `--until time`  
    显示指定时间之前的记录。支持亚秒级粒度。时间可以绝对方式指定，也可以相对表示法指定（例如 `'1 hour ago'`）。请注意时间戳可能不准确，更多细节参见 `--ctime`。

- `-t`, `--notime`  
    不打印内核时间戳。

- `--time-format format`  
    使用给定的 `format` 打印时间戳，`format` 可以是 `ctime`、`reltime`、`delta`、`iso` 或 `raw`。前三种格式是特定时间格式选项的别名。`raw` 格式使用默认时间戳格式，显示自启动以来的秒数。`iso` 格式是 `dmesg` 对 ISO-8601 时间戳格式的实现。此格式的目的是使两个系统之间的时间戳比较以及任何其他解析变得容易。`iso` 时间戳的定义为：`YYYY-MM-DD<T>HH:MM:SS,<microseconds>←+><timezone offset from UTC>`。

    `iso` 格式与 `ctime` 有相同问题：当系统挂起并恢复时，时间可能不准确。

    `--time-format` 可以多次使用不同的 `format` 值，以输出每个指定的格式。

    如果同时指定，`delta` 总是跟在 `ctime` 或 `raw` 之后。

- `-u`, `--userspace`  
    打印用户空间消息。

- `-w`, `--follow`  
    等待新消息。此特性仅在具有可读 `/dev/kmsg` 的系统上受支持（自内核 3.5.0 起）。

- `-W`, `--follow-new`  
    等待并仅打印新消息。

- `-x`, `--decode`  
    将 facility 和 level（priority）编号解码为人类可读前缀。

- `-h`, `--help`  
    显示帮助文本并退出。

- `-V`, `--version`  
    显示版本并退出。

## 颜色

输出着色由 `“terminal-colors.d(5)”` 功能实现。隐式着色可以通过空文件禁用：

```
/etc/terminal-colors.d/dmesg.disable
```

用于 `dmesg` 命令，或通过以下方式为所有工具禁用：

```
/etc/terminal-colors.d/disable
```

自版本 2.41 起，还支持 `$NO_COLOR` 环境变量来禁用输出着色，除非通过命令行选项显式启用。

用户特定的 `$XDG_CONFIG_HOME/terminal-colors.d` 或 `$HOME/.config/terminal-colors.d` 会覆盖全局设置。

注意，输出着色可能默认启用，在这种情况下 `terminal-colors.d` 目录不必存在。

`dmesg` 支持的逻辑颜色名有：

- `subsys`  
    消息子系统前缀（例如 `"ACPI:"`）。

- `time`  
    消息时间戳。

- `timebreak`  
    在 `--reltime` 或 `--human` 输出中，以短 ctime 格式显示的消息时间戳。

- `alert`  
    具有 alert 日志优先级的消息文本。

- `crit`  
    具有 critical 日志优先级的消息文本。

- `err`  
    具有 error 日志优先级的消息文本。

- `warn`  
    具有 warning 日志优先级的消息文本。

- `segfault`  
    通知段错误的消息文本。

## 退出状态

`dmesg` 可能因权限被拒绝错误而失败。这通常由 `dmesg_restrict` 内核设置引起，更多细节请参见 `“syslog(2)”`。

## 作者

Karel Zak <kzak@redhat.com>

`dmesg` 最初由 Theodore Ts’o <tytso@athena.mit.edu> 编写。

## 另请参阅

`“terminal-colors.d(5)”`，`syslogd`(8)

## 报告缺陷

有关缺陷报告，请使用问题跟踪器 <https://github.com/util-linux/util-linux/issues>。

## 可用性

`dmesg` 命令是 util-linux 包的一部分，可从 Linux Kernel Archive <https://www.kernel.org/pub/linux/utils/util-linux/> 下载。本页是 *util-linux*（一个随机的 Linux 工具集合）项目的一部分。有关该项目的信息，请参见 ⟨<https://www.kernel.org/pub/linux/utils/util-linux/>⟩。如果你对本手册页有缺陷报告，请发送至 util-linux@vger.kernel.org。本页取自项目上游 Git 仓库 ⟨git://git.kernel.org/pub/scm/utils/util-linux/util-linux.git⟩，日期为 2026-08-04。（当时，仓库中找到的最近提交日期为 2026-08-03。）如果你发现本页面的 HTML 版本存在任何渲染问题，或者你认为有更好或更及时的页面来源，或者你对本版本说明中的信息（该说明*并非*原始手册页的一部分）有更正或改进，请发送邮件至 man-pages@man7.org

```
util-linux 2.43.devel-739-eee2e 2026-05-24                       DMESG(1)
```