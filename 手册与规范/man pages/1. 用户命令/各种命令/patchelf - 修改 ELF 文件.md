https://man.archlinux.org/man/extra/patchelf/patchelf.1.en

# `patchelf` - 修改 ELF 文件

## 概要

```sh
patchelf OPTION FILE ...
```

## 描述

PatchELF 是一个用于修改现有 ELF 可执行文件和库的简单工具。它可以更改可执行文件的动态加载器（“ELF 解释器”），并更改可执行文件和库的 RPATH。

## 选项

给定的单个选项作用于每个 `FILE`，原地编辑。

任何接受字符串参数的选项也可以通过给参数加上 `@` 前缀来从文件读取参数。参见“示例”。

- `--page-size SIZE`  
    使用给定的页大小而不是默认值。

- `--set-interpreter INTERPRETER`  
    将给定可执行文件的动态加载器（“ELF 解释器”）更改为 `INTERPRETER`。

- `--print-interpreter`  
    打印可执行文件的 ELF 解释器。

- `--print-os-abi`  
    打印可执行文件的 OS ABI（ELF 文件的 `EI_OSABI` 字段）。

- `--set-os-abi ABI`  
    更改可执行文件的 OS ABI（ELF 文件的 `EI_OSABI` 字段）。`ABI` 参数非常灵活。例如，可以指定为 `"Linux"`、`"linux"` 甚至 `"lInUx"`——所有这些名称都会将 ELF 头的 `EI_OSABI` 字段设置为值 `3`，对应 Linux OS ABI。其他 ABI 名称（System V、FreeBSD、Solaris 等）同样适用。

- `--print-soname`  
    打印 `.dynamic` 节的 `DT_SONAME` 条目。如果 `DT_SONAME` 不存在则引发错误。

- `--set-soname SONAME`  
    将库的 `DT_SONAME` 条目设置为 `SONAME`。

- `--set-rpath RUNPATH`  
    将可执行文件或库的 `DT_RUNPATH` 更改为 `RUNPATH`。

- `--add-rpath RUNPATH`  
    将 `RUNPATH` 添加到可执行文件或库现有的 `DT_RUNPATH`。

- `--remove-rpath`  
    移除可执行文件或库的 `DT_RPATH` 或 `DT_RUNPATH` 条目。

- `--shrink-rpath`  
    从 `DT_RUNPATH` 或 `DT_RPATH` 中移除所有不包含可执行文件或库的 `DT_NEEDED` 字段所引用库的目录。例如，如果可执行文件引用一个库 `libfoo.so`，其 RPATH 为 `/lib:/usr/lib:/foo/lib`，而 `libfoo.so` 只能在 `/foo/lib` 中找到，则新 RPATH 将为 `/foo/lib`。

- `--allowed-rpath-prefixes PREFIXES`  
    与 `--shrink-rpath` 选项结合使用，可用于进一步调整 rpath。例如，如果可执行文件的 RPATH 为 `/tmp/build-foo/.libs:/foo/lib`，可能希望保留 `/foo/lib` 引用而不是 `/tmp` 条目。

- `--print-rpath`  
    打印可执行文件或库的 `DT_RUNPATH` 或 `DT_RPATH`。

- `--force-rpath`  
    强制在文件中使用过时的 `DT_RPATH` 而不是 `DT_RUNPATH`。默认情况下 `DT_RPATH` 会转换为 `DT_RUNPATH`。

- `--add-needed LIBRARY`  
    添加对动态库的声明依赖（`DT_NEEDED`）。此选项可多次给出。

- `--replace-needed LIB_ORIG LIB_NEW`  
    将对动态库的声明依赖替换为另一个（`DT_NEEDED`）。此选项可多次给出。

- `--remove-needed LIBRARY`  
    移除对 `LIBRARY` 的声明依赖（`DT_NEEDED` 条目）。此选项可多次给出。

- `--print-needed`  
    打印可执行文件的所有 `DT_NEEDED` 条目。

- `--no-default-lib`  
    标记对象，使得搜索此对象的依赖项时忽略任何默认库搜索路径。

- `--build-resolution-cache`  
    在补丁时根据对象的运行路径解析每个 `DT_NEEDED` 依赖，并将结果记录在 `.note.nixos.ldcache` 注释中，以便理解该注释的加载器可以在启动时跳过运行路径搜索。无法提前解析的目录（空组件或相对组件、包含 `$ORIGIN` 等动态字符串标记的目录或 `glibc-hwcaps` 子目录，以及因缺失、不是目录或不可访问而无法在补丁时搜索的路径）将存储为搜索提示而不是精确路径。缓存从未打补丁的二进制文件构建一次；此选项不能与 `--force-rpath` 组合。

- `--no-sort`  
    不排序程序头或节头。调试 patchelf 时有用，因为更容易阅读 `readelf -a` 输出的差异。

- `--add-debug-tag`  
    如果 ELF 对象中尚不存在 `DT_DEBUG` 标签，则将其添加到 `.dynamic` 节。共享库（`-shared`）默认不会获得 `DT_DEBUG` 标签。这意味着当共享库有入口点（因此可以作为可执行文件运行）时，调试器无法正确连接，符号也不会解析。

- `--print-execstack`  
    如果存在，打印 `GNU_STACK` 程序头的可执行标志状态。

- `--clear-execstack`  
    清除 `GNU_STACK` 程序头的可执行标志，或添加新头。

- `--set-execstack`  
    设置 `GNU_STACK` 程序头的可执行标志，或添加新头。

- `--rename-dynamic-symbols NAME_MAP_FILE`  
    重命名动态符号。名称映射文件应包含以空格分隔旧名称和新名称的行，如下所示：`old_name new_name`。符号名不包含版本说明符（这些也会显示在 binutils 的 `nm -D` 命令输出中）。因此，不要写 `write@GLIBC_2.2.5`，而只写 `write`。

- `--no-clobber-old-sections`  
    不破坏旧节值。patchelf 默认会用垃圾数据覆盖被替换的头部节，以确保它们不会被意外使用。此选项允许退出该行为，以便尝试从固定偏移读取自身头的二进制文件（例如 Firefox）继续工作。请谨慎少量使用。

- `--output FILE`  
    设置输出文件名。如果未指定，输入将被原地修改。

- `--debug`  
    打印对输入文件所做更改的详细信息。

- `--version`  
    显示 patchelf 的版本。

## 示例

要使用外部文件内容作为参数：

```console
$ patchelf a.out --add-rpath @/tmp/generated-rpath.bin
```

要更改二进制文件的 RPATH。注意 `$ORIGIN` 是加载器使用的特殊符号，因此必须加引号。

```sh
patchelf --set-rpath '$ORIGIN/../lib64' a.out
```

## 作者

Eelco Dolstra <e.dolstra@tudelft.nl>

## 另请参见

`elf(5)`、`ld.so(8)`

2022 年 7 月