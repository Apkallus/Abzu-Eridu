https://man.archlinux.org/man/ldconfig.8.en

# ldconfig - 配置动态链接器运行时绑定

## 概要

```sh
/sbin/ldconfig [-nNvVX] [-C cache] [-f conf] [-r root] [-t tunconf] directory ...
/sbin/ldconfig -l [-v] library ...
/sbin/ldconfig -p
```

## 描述

`ldconfig` 为在命令行指定目录、`/etc/ld.so.conf` 文件以及受信任目录 `/lib` 和 `/usr/lib` 中找到的最新共享库创建必要的链接和缓存。在某些 64 位架构（如 x86-64）上，`/lib` 和 `/usr/lib` 是 32 位库的受信任目录，而 `/lib64` 和 `/usr/lib64` 用于 64 位库。

缓存由运行时链接器 `ld.so` 或 `ld-linux.so` 使用。`ldconfig` 在确定应更新哪些版本的链接时，会检查所遇到库的头和文件名。`ldconfig` 通常应由超级用户运行，因为它可能需要对某些 root 拥有的目录和文件具有写权限。

`ldconfig` 仅查看名为 `lib*.so*`（用于常规共享对象）或 `ld-*.so*`（用于动态加载器本身）的文件。其他文件将被忽略。此外，`ldconfig` 期望符号链接按某种模式设置，如下例所示，其中中间文件（此处为 `libfoo.so.1`）是库的 SONAME：

```
libfoo.so -> libfoo.so.1 -> libfoo.so.1.12
```

不遵循此模式可能导致升级后出现兼容性问题。

如果文件 `/etc/tunables.conf` 存在，则其中包含要应用于所有进程的可调项。这些可调项存储在缓存中，并在每个进程启动时应用。

## 选项

- `--format=fmt`, `-c fmt`  
    （自 glibc 2.2 起）使用缓存格式 `fmt`，其值为 `old`、`new` 或 `compat` 之一。自 glibc 2.32 起，默认值为 `new`。在此之前为 `compat`。

- `-C cache`  
    使用 `cache` 代替 `/etc/ld.so.cache`。

- `-f conf`  
    使用 `conf` 代替 `/etc/ld.so.conf`。

- `--ignore-aux-cache`, `-i`  
    （自 glibc 2.7 起）忽略辅助缓存文件。

- `-l`  
    （自 glibc 2.2 起）将每个操作数解释为库名并配置其链接。仅供专家使用。

- `-n`  
    仅处理命令行指定的目录；不处理受信任目录，也不处理 `/etc/ld.so.conf` 中指定的目录。隐含 `-N`。

- `-N`  
    不重建缓存。除非同时指定 `-X`，否则仍更新链接。

- `--print-cache`, `-p`  
    打印当前缓存中存储的目录列表和候选库列表。

- `-r root`  
    切换到并使用 `root` 作为根目录。

- `-t tunconf`  
    使用 `tunconf` 代替 `/etc/tunables.conf`。

- `--verbose`, `-v`  
    详细模式。打印当前版本号、扫描的每个目录名称以及创建的任何链接。覆盖安静模式。

- `--version`, `-V`  
    打印程序版本。

- `-X`  
    不更新链接。除非同时指定 `-N`，否则仍重建缓存。

## 文件

- `/lib/ld.so`  
    是运行时链接器/加载器。

- `/etc/ld.so.conf`  
    参见 “ld.so.conf(5)”。

- `/etc/tunables.conf`  
    参见 “tunables.conf(5)”。

- `/etc/ld.so.cache`  
    包含在 `/etc/ld.so.conf` 指定目录以及受信任目录中找到的库的有序列表，以及 `/etc/tunables.conf` 中列出的任何可调项。

## 参见

“ldd(1)”、“ld.so(8)”、“ld.so.conf(5)”