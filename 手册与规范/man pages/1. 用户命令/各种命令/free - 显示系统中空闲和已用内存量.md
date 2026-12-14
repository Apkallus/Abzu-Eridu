https://www.man7.org/linux/man-pages/man1/free.1.html

# `free(1)` — Linux 手册页

## 名称

`free` - 显示系统中空闲和已用内存量

## 概要

```sh
free [option ...]
```

## 描述

`free` 显示系统中物理内存和交换内存的总空闲量与已用量，以及内核使用的缓冲区和缓存。信息通过解析 `/proc/meminfo` 收集。显示的列包括：

- `total`  
    总可用内存（`/proc/meminfo` 中的 `MemTotal` 和 `SwapTotal`）。这包括物理内存和交换内存减去一些保留位和内核二进制代码。

- `used`  
    已使用或不可用内存（计算为 `total - available`）。

- `free`  
    未使用内存（`/proc/meminfo` 中的 `MemFree` 和 `SwapFree`）。

- `shared`  
    主要由 tmpfs 使用的内存（`/proc/meminfo` 中的 `Shmem`）。

- `buffers`  
    内核缓冲区使用的内存（`/proc/meminfo` 中的 `Buffers`）。

- `cache`  
    页缓存和 slab 使用的内存（`/proc/meminfo` 中的 `Cached` 和 `SReclaimable`）。

- `buff/cache`  
    `buffers` 与 `cache` 之和。

- `available`  
    估计可用于启动新应用程序而无需交换的内存量。与 `cache` 或 `free` 字段提供的数据不同，此字段考虑页缓存，并且并非所有可回收内存 slab 都会因项目正在使用而被回收（`/proc/meminfo` 中的 `MemAvailable`，在 3.14 内核上可用，在 2.6.27+ 内核上模拟，否则与 `free` 相同）。

## 选项

- `-b`, `--bytes`  
    以字节显示内存量。

- `-k`, `--kibi`  
    以 kibibyte 显示内存量。这是默认值。

- `-m`, `--mebi`  
    以 mebibyte 显示内存量。

- `-g`, `--gibi`  
    以 gibibyte 显示内存量。

- `--tebi`  
    以 tebibyte 显示内存量。

- `--pebi`  
    以 pebibyte 显示内存量。

- `--kilo`  
    以 kilobyte 显示内存量。隐含 `--si`。

- `--mega`  
    以 megabyte 显示内存量。隐含 `--si`。

- `--giga`  
    以 gigabyte 显示内存量。隐含 `--si`。

- `--tera`  
    以 terabyte 显示内存量。隐含 `--si`。

- `--peta`  
    以 petabyte 显示内存量。隐含 `--si`。

- `-h`, `--human`  
    显示所有输出字段，自动缩放到最短的三位单位，并显示打印输出的单位。使用以下单位：`B` = 字节，`Ki` = kibibyte，`Mi` = mebibyte，`Gi` = gibibyte，`Ti` = tebibyte，`Pi` = pebibyte。如果缺少单位，并且你有 exbibyte 的 RAM 或交换空间，则数字以 tebibyte 为单位，列可能与标题不对齐。

- `-w`, `--wide`  
    切换到宽模式。宽模式产生的行超过 80 个字符。在此模式下，`buffers` 和 `cache` 分别报告在两个单独的列中。

- `-c`, `--count count`  
    显示结果 `count` 次。需要 `-s` 选项。

- `-l`, `--lohi`  
    显示详细的低端和高端内存统计。

- `-L`, `--line`  
    在单行上显示输出，常与 `-s` 选项一起使用以重复显示内存统计。

- `-s`, `--seconds delay`  
    连续显示结果，间隔 `delay` 秒。实际上可以为 `delay` 指定任何浮点数，使用 `.` 或 `,` 作为小数点。`usleep(3)` 用于微秒分辨率延迟时间。

- `--si`  
    使用 kilo、mega、giga 等（1000 的幂）而不是 kibi、mebi、gibi（1024 的幂）。

- `-t`, `--total`  
    显示一行，给出列总计。

- `-v`, `--committed`  
    显示一行，给出内存提交限制和已提交/未提交内存量。此行中的 `total` 列将显示内存提交限制。如果禁用了内存过量提交，此行相关。在启用内存过量提交的系统上，`free` 值可能暂时显示为负。这不是 bug，而是过量提交的效果，因为系统承诺的内存超过其虚拟地址空间总量。负值表示系统内存过量分配的幅度。

- `--help`  
    打印帮助。

- `-V`, `--version`  
    显示版本信息。

## 文件

`/proc/meminfo`  
内存信息

## 缺陷

`shared` 列的值在 2.6.32 之前的内核中不可用，并显示为零。

请将错误报告发送至 ⟨procps@freelists.org⟩。

## 另请参见

`ps(1)`、`slabtop(1)`、`top(1)`、`vmstat(8)`。

## 尾注

本页是 *procps-ng*（/proc 文件系统工具）项目的一部分。项目信息可在 ⟨<https://gitlab.com/procps-ng/procps>⟩ 找到。如果对本手册页有错误报告，请参见 ⟨<https://gitlab.com/procps-ng/procps/blob/master/Documentation/bugs.md>⟩。本页于 2026-12-13 从项目的上游 Git 仓库 ⟨<https://gitlab.com/procps-ng/procps.git>⟩ 获取。（当时，仓库中找到的最新提交日期为 2026-12-11。）如果你发现本页的 HTML 版本存在渲染问题，或认为存在更好或更新的页面来源，或对 COLOPHON 中的信息有更正或改进（*并非*原始手册页的一部分），请发送邮件至 man-pages@man7.org

procps-ng 2023-05-02 `FREE(1)`