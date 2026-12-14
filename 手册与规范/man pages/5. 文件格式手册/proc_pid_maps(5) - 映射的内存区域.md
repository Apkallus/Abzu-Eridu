https://man7.org/linux/man-pages/man5/proc_pid_maps.5.html

# `proc_pid_maps(5)` — Linux 手册页

## 名称

`/proc/pid/maps` - 映射的内存区域

## 描述

`/proc/pid/maps`  
包含当前映射的内存区域及其访问权限的文件。关于内存映射的更多信息，参见 `mmap(2)`。

访问此文件的权限由 `CAP_PERFMON`（自 Linux 6.15 起）或 ptrace 访问模式 `PTRACE_MODE_READ_FSCREDS` 检查管辖；参见 `ptrace(2)`。

文件格式为：

```log
address           perms offset  dev   inode       pathname
00400000-00452000 r-xp 00000000 08:02 173521      /usr/bin/dbus-daemon
00651000-00652000 r--p 00051000 08:02 173521      /usr/bin/dbus-daemon
00652000-00655000 rw-p 00052000 08:02 173521      /usr/bin/dbus-daemon
00e03000-00e24000 rw-p 00000000 00:00 0           [heap]
00e24000-011f7000 rw-p 00000000 00:00 0           [heap]
...
35b1800000-35b1820000 r-xp 00000000 08:02 135522  /usr/lib64/ld-2.15.so
35b1a1f000-35b1a20000 r--p 0001f000 08:02 135522  /usr/lib64/ld-2.15.so
35b1a20000-35b1a21000 rw-p 00020000 08:02 135522  /usr/lib64/ld-2.15.so
35b1a21000-35b1a22000 rw-p 00000000 00:00 0
35b1c00000-35b1dac000 r-xp 00000000 08:02 135870  /usr/lib64/libc-2.15.so
35b1dac000-35b1fac000 ---p 001ac000 08:02 135870  /usr/lib64/libc-2.15.so
35b1fac000-35b1fb0000 r--p 001ac000 08:02 135870  /usr/lib64/libc-2.15.so
35b1fb0000-35b1fb2000 rw-p 001b0000 08:02 135870  /usr/lib64/libc-2.15.so
...
f2c6ff8c000-7f2c7078c000 rw-p 00000000 00:00 0    [stack:986]
...
7fffb2c0d000-7fffb2c2e000 rw-p 00000000 00:00 0   [stack]
7fffb2d48000-7fffb2d49000 r-xp 00000000 00:00 0   [vdso]
```

`address` 字段是映射在进程中所占的地址空间。`perms` 字段是一组权限：

- `r` = 读
- `w` = 写
- `x` = 执行
- `s` = 共享
- `p` = 私有（写时复制）

`offset` 字段是到文件/其他对象的偏移；`dev` 是设备（主:次）；`inode` 是该设备上的 inode。0 表示没有 inode 与该内存区域关联，比如 `BSS`（未初始化数据）的情况。

`pathname` 字段通常是支撑该映射的文件。对于 ELF 文件，你可以通过查看 ELF 程序头中的 `Offset` 字段（`readelf -l`）轻松与 `offset` 字段对应。

还有一些有帮助的伪路径：

- `[stack]`  
    初始进程（也称为主线程）的栈。

- `[stack:tid]`（从 Linux 3.4 到 Linux 4.4）  
    线程的栈（其中 `tid` 是线程 ID）。它对应于 `/proc/pid/task/tid/` 路径。此字段在 Linux 4.5 中被移除，因为为具有大量线程的进程提供此信息开销很大。

- `[vdso]`  
    虚拟动态链接共享对象。参见 `vdso(7)`。

- `[heap]`  
    进程的堆。

- `[anon:name]`（自 Linux 5.17 起）  
    命名的私有匿名映射。通过 `prctl(2)` 的 `PR_SET_VMA_ANON_NAME` 设置。

- `[anon_shmem:name]`（自 Linux 6.2 起）  
    命名的共享匿名映射。通过 `prctl(2)` 的 `PR_SET_VMA_ANON_NAME` 设置。

如果 `pathname` 字段为空，则这是通过 `mmap(2)` 获得的匿名映射。除了通过 `gdb(1)`、`strace(1)` 或类似工具运行之外，没有简单方法将其对应回进程的源代码。

`pathname` 除换行字符外均未转义显示，换行字符会被替换为八进制转义序列。因此，无法确定原始路径名包含的是换行字符还是字面量 `\012` 字符序列。

如果映射是文件支撑的且文件已被删除，则字符串 `(deleted)` 会附加到路径名后。请注意，这也是有歧义的。

在 Linux 2.0 下，没有给出路径名的字段。

## 另请参见

`proc(5)`

## 尾注

本页是 *man-pages*（Linux 内核和 C 库用户空间接口文档）项目的一部分。项目信息可在 ⟨<https://www.kernel.org/doc/man-pages/>⟩ 找到。如果对本手册页有错误报告，请参见 ⟨<https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING>⟩。本页于 2026-12-13 从 ⟨<https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/>⟩ 获取的 `man-pages-6.20.tar.gz` 压缩包中获得。如果你发现本页的 HTML 版本存在渲染问题，或认为存在更好或更新的页面来源，或对 COLOPHON 中的信息有更正或改进（*并非*原始手册页的一部分），请发送邮件至 man-pages@man7.org

Linux man-pages 6.20 2026-09-17 `proc_pid_maps(5)`