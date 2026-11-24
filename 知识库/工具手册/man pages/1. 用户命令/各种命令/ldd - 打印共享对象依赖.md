https://man7.org/linux/man-pages/man1/ldd.1.html

# ldd - 打印共享对象依赖

## 概要

```sh
ldd [option ...] file ...
```

## 描述

`ldd` 打印命令行中每个程序或共享对象所需的共享对象（共享库）。其用法和输出示例如下：

```console
$ ldd /bin/ls;
    linux-vdso.so.1 (0x00007ffcc3563000)
    libselinux.so.1 => /lib64/libselinux.so.1 (0x00007f87e5459000)
    libcap.so.2 => /lib64/libcap.so.2 (0x00007f87e5254000)
    libc.so.6 => /lib64/libc.so.6 (0x00007f87e4e92000)
    libpcre.so.1 => /lib64/libpcre.so.1 (0x00007f87e4c22000)
    libdl.so.2 => /lib64/libdl.so.2 (0x00007f87e4a1e000)
    /lib64/ld-linux-x86-64.so.2 (0x00005574bf12e000)
    libattr.so.1 => /lib64/libattr.so.1 (0x00007f87e4817000)
    libpthread.so.0 => /lib64/libpthread.so.0 (0x00007f87e45fa000)
```

通常情况下，`ldd` 会调用标准动态链接器（参见 “ld.so(8)”），并将 `LD_TRACE_LOADED_OBJECTS` 环境变量设置为 `1`。这会使动态链接器检查程序的动态依赖项，并（根据 “ld.so(8)” 中描述的规则）查找和加载满足这些依赖项的对象。对于每个依赖项，`ldd` 显示匹配对象的位置以及其加载的（十六进制）地址。（`linux-vdso` 和 `ld-linux` 共享依赖项是特殊的；参见 “vdso(7)” 和 “ld.so(8)”）。

### 安全性

请注意，在某些情况下（例如，程序指定的 ELF 解释器不是 `ld-linux.so`），某些版本的 `ldd` 可能会尝试通过直接执行程序来获取依赖信息，这可能导致执行程序 ELF 解释器中定义的任何代码，甚至可能执行程序本身。（在 glibc 2.27 之前，上游 `ldd` 实现就是这样做的，尽管大多数发行版提供了修改过的版本，不会这样做。）

因此，你**绝不应**对不受信任的可执行文件使用 `ldd`，因为这可能导致执行任意代码。处理不受信任的可执行文件时，更安全的替代方法是：

```console
$ objdump -p /path/to/program | grep NEEDED;
```

但请注意，此替代方法只显示可执行文件的直接依赖项，而 `ldd` 显示可执行文件的完整依赖树。

## 选项

- `--version`  
    打印 `ldd` 的版本号。

- `--verbose`、`-v`  
    打印所有信息，包括例如符号版本信息。

- `--unused`、`-u`  
    打印未使用的直接依赖项。（自 glibc 2.3.4 起。）

- `--data-relocs`、`-d`  
    执行重定位并报告任何缺失的对象（仅 ELF）。

- `--function-relocs`、`-r`  
    对数据对象和函数执行重定位，并报告任何缺失的对象或函数（仅 ELF）。

- `--help`  
    用法信息。

## 缺陷

`ldd` 不适用于 `a.out` 共享库。

`ldd` 不适用于某些极旧的 `a.out` 程序，这些程序是在编译器版本添加 `ldd` 支持之前构建的。如果你对其中一个程序使用 `ldd`，该程序将尝试以 `argc` = 0 运行，结果不可预测。

## 另见

“pldd(1)”、“sprof(1)”、“ld.so(8)”、“ldconfig(8)”

## 版本说明

本页是 `man-pages`（Linux 内核和 C 库用户空间接口文档）项目的一部分。有关该项目的信息可在 ⟨[https://www.kernel.org/doc/man-pages/](https://www.kernel.org/doc/man-pages/)⟩ 找到。如果你对本手册页有错误报告，请参见 ⟨[https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING](https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING)⟩。本页于 2026-09-09 从 ⟨[https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/](https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/)⟩ 获取的 `man-pages-6.19.tar.gz` 压缩包获得。如果你发现本页 HTML 版本存在任何渲染问题，或认为有更好或更最新的页面来源，或对本版本说明中的信息有更正或改进（该说明**不是**原始手册页的一部分），请发送邮件至 man-pages@man7.org。

```text
Linux man-pages 6.19            2026-02-08                         ldd(1)
```