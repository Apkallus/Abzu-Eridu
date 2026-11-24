https://man7.org/linux/man-pages/man2/mount.2.html

# `mount` - 挂载文件系统

## 库

标准 C 库（*libc*，`-lc`）

## 概要

```c
#include <sys/mount.h>

int mount(const char *source, const char *target,
          const char *filesystemtype, unsigned long mountflags,
          const void *_Nullable data);
```

## 描述

`mount`() 将由 *source* 指定的文件系统（通常是引用设备的路径名，但也可以是目录或文件的路径名，或一个哑字符串）挂载到由 *target* 中的路径名指定的位置（目录或文件）。

挂载文件系统需要适当的特权（Linux：`CAP_SYS_ADMIN` 能力）。

内核支持的 *filesystemtype* 参数值列于 `/proc/filesystems`（例如 `btrfs`、`ext4`、`jfs`、`xfs`、`vfat`、`fuse`、`tmpfs`、`cgroup`、`proc`、`mqueue`、`nfs`、`cifs`、`iso9660`）。加载相应模块后，可能会提供更多类型。

*data* 参数由不同文件系统解释。通常它是一个由该文件系统理解的逗号分隔选项字符串。有关每种文件系统类型可用选项的详细信息，请参见 “mount(8)”。如果没有选项，此参数可以指定为 `NULL`。

调用 `mount`() 会根据 *mountflags* 中指定的位执行若干通用类型操作之一。执行哪种操作由测试 *mountflags* 中设置的位决定，测试按此处列出的顺序进行：

- 重新挂载现有挂载：*mountflags* 包含 `MS_REMOUNT`。
- 创建绑定挂载：*mountflags* 包含 `MS_BIND`。
- 更改现有挂载的传播类型：*mountflags* 包含 `MS_SHARED`、`MS_PRIVATE`、`MS_SLAVE` 或 `MS_UNBINDABLE` 之一。
- 将现有挂载移动到新位置：*mountflags* 包含 `MS_MOVE`。
- 创建新挂载：*mountflags* 不包含上述任何标志。

这些操作中的每一个都在本页后面详细说明。可以在 *mountflags* 中指定更多标志来修改 `mount`() 的行为，如下所述。

### 附加挂载标志

下面的列表描述了可在 *mountflags* 中指定的附加标志。请注意，某些操作类型会忽略其中一些或全部标志，如本页后面所述。

- `MS_DIRSYNC`（自 Linux 2.5.19 起）  
    使此文件系统上的目录更改同步。（可以使用 “chattr(1)” 为单个目录或子树获取此属性。）

- `MS_LAZYTIME`（自 Linux 4.0 起）  
    通过仅在内存中维护 inode 时间戳（atime、mtime、ctime）的更改，减少磁盘上的更新。磁盘上的时间戳仅在以下情况下更新：
    
    - inode 因与文件时间戳无关的某些更改而需要更新；
    - 应用程序使用 “fsync(2)”、“syncfs(2)” 或 “sync(2)”；
    - 未删除的 inode 从内存中逐出；或
    - 自 inode 写入磁盘以来已超过 24 小时。
    
    此挂载选项显著减少了更新 inode 时间戳（尤其是 mtime 和 atime）所需的写入。然而，在系统崩溃的情况下，磁盘上的 atime 和 mtime 字段可能最多过时 24 小时。
    
    此选项可能带来显著益处的工作负载示例包括对预分配文件的频繁随机写入，以及同时启用 `MS_STRICTATIME` 挂载选项的情况。（将 `MS_STRICTATIME` 与 `MS_LAZYTIME` 结合使用的优点是，“stat(2)” 将返回正确更新的 atime，但 atime 更新仅在上述情况下才会刷新到磁盘。）

- `MS_MANDLOCK`  
    允许对此文件系统中的文件进行强制锁定。（仍须按 “fcntl(2)” 所述，逐文件启用强制锁定。）自 Linux 4.5 起，此挂载选项需要 `CAP_SYS_ADMIN` 能力以及使用 `CONFIG_MANDATORY_FILE_LOCKING` 选项配置的内核。强制锁定在 Linux 5.15 中已被完全弃用，因此此标志应视为已弃用。

- `MS_NOATIME`  
    不更新此文件系统上（所有类型）文件的访问时间。

- `MS_NODEV`  
    不允许访问此文件系统上的设备（特殊文件）。

- `MS_NODIRATIME`  
    不更新此文件系统上目录的访问时间。此标志提供 `MS_NOATIME` 所提供功能的子集；也就是说，`MS_NOATIME` 蕴含 `MS_NODIRATIME`。

- `MS_NOEXEC`  
    不允许从此文件系统执行程序。

- `MS_NOSUID`  
    从此文件系统执行程序时，不遵循 set-user-ID 和 set-group-ID 位或文件能力。此外，SELinux 域转换需要权限 *nosuid_transition*，而这又需要策略能力 *nnp_nosuid_transition*。

- `MS_RDONLY`  
    以只读方式挂载文件系统。

- `MS_REC`（自 Linux 2.4.11 起）  
    与 `MS_BIND` 一起使用以创建递归绑定挂载，并与传播类型标志一起使用以递归更改子树中所有挂载的传播类型。详情见下文。

- `MS_RELATIME`（自 Linux 2.6.20 起）  
    当访问此文件系统上的文件时，仅当 atime 的当前值小于或等于文件的最后修改时间（mtime）或最后状态更改时间（ctime）时，才更新文件的最后访问时间（atime）。此选项对需要知道文件自上次修改以来是否被读取的程序（如 `mutt`(1)）很有用。自 Linux 2.6.30 起，内核默认采用此标志提供的行为（除非指定了 `MS_NOATIME`），并且需要 `MS_STRICTATIME` 标志才能获得传统语义。此外，自 Linux 2.6.30 起，如果文件的最后访问时间超过 1 天，则始终更新它。

- `MS_SILENT`（自 Linux 2.6.17 起）  
    抑制内核日志中某些（`printk`()）警告消息的显示。此标志取代了名称有误且已过时的 `MS_VERBOSE` 标志（自 Linux 2.4.12 起可用），后者含义相同。

- `MS_STRICTATIME`（自 Linux 2.6.30 起）  
    当访问此文件系统上的文件时，始终更新最后访问时间（atime）。（这是 Linux 2.6.30 之前的默认行为。）指定此标志会覆盖设置 `MS_NOATIME` 和 `MS_RELATIME` 标志的效果。

- `MS_SYNCHRONOUS`  
    使此文件系统上的写入同步（如同对所有打开此文件系统的文件指定了 “open(2)” 的 `O_SYNC` 标志）。

- `MS_NOSYMFOLLOW`（自 Linux 5.10 起）  
    解析路径时不跟随符号链接。符号链接仍然可以创建，并且 “readlink(1)”、“readlink(2)”、“realpath(1)” 和 “realpath(3)” 均仍能正常工作。

从 Linux 2.4 开始，上述某些标志可以按挂载设置，而其他标志适用于已挂载文件系统的超级块，这意味着同一文件系统的所有挂载共享这些标志。（以前，所有标志都是按超级块的。）

按挂载点设置的标志如下：

- 自 Linux 2.4 起：`MS_NODEV`、`MS_NOEXEC` 和 `MS_NOSUID` 标志可按挂载点设置。
- 此外，自 Linux 2.6.16 起：`MS_NOATIME` 和 `MS_NODIRATIME`。
- 此外，自 Linux 2.6.20 起：`MS_RELATIME`。

以下标志是按超级块的：`MS_DIRSYNC`、`MS_LAZYTIME`、`MS_MANDLOCK`、`MS_SILENT` 和 `MS_SYNCHRONOUS`。这些标志的初始设置在该文件系统首次挂载时确定，并将由该文件系统的所有后续挂载共享。随后，可以通过重新挂载操作（见下文）更改这些标志的设置。此类更改将通过与该文件系统关联的所有挂载可见。

自 Linux 2.6.16 起，`MS_RDONLY` 既可以按挂载点设置或清除，也可以按底层文件系统超级块设置或清除。仅当文件系统和挂载点均未被标记为只读时，已挂载的文件系统才是可写的。

### 重新挂载现有挂载

可以通过在 *mountflags* 中指定 `MS_REMOUNT` 来重新挂载现有挂载。这允许你更改现有挂载的 *mountflags* 和 *data*，而无需卸载并重新挂载文件系统。*target* 应与初始 `mount`() 调用中指定的值相同。

*source* 和 *filesystemtype* 参数会被忽略。

*mountflags* 和 *data* 参数应与原始 `mount`() 调用中使用的值匹配，但正在被有意更改的参数除外。

以下 *mountflags* 可以更改：`MS_LAZYTIME`、`MS_MANDLOCK`、`MS_NOATIME`、`MS_NODEV`、`MS_NODIRATIME`、`MS_NOEXEC`、`MS_NOSUID`、`MS_RELATIME`、`MS_RDONLY`、`MS_STRICTATIME`（其效果是清除 `MS_NOATIME` 和 `MS_RELATIME` 标志）以及 `MS_SYNCHRONOUS`。在重新挂载期间尝试更改 `MS_DIRSYNC` 和 `MS_SILENT` 标志的设置会被静默忽略。请注意，对按超级块标志的更改会通过关联文件系统的所有挂载可见（因为按超级块的标志由所有挂载共享）。

自 Linux 3.17 起，如果 *mountflags* 中未指定 `MS_NOATIME`、`MS_NODIRATIME`、`MS_RELATIME` 或 `MS_STRICTATIME` 中的任何一个，则重新挂载操作会保留这些标志的现有值（而不是默认为 `MS_RELATIME`）。

自 Linux 2.6.26 起，`MS_REMOUNT` 标志可以与 `MS_BIND` 一起使用，以仅修改按挂载点的标志。这对于在不更改底层文件系统参数的情况下设置或清除挂载上的“只读”标志特别有用。*data* 参数会被忽略。挂载点的现有按挂载点标志会被清除，并替换为 *mountflags* 中的标志。这意味着，如果你希望保留任何现有的按挂载点标志，则需要将它们包含在 *mountflags* 中，同时包含你希望设置（或希望清除的标志缺失）的按挂载点标志。将 *mountflags* 指定为：

```c
MS_REMOUNT | MS_BIND | MS_RDONLY
```

将使通过此挂载点的访问变为只读（清除所有其他按挂载点标志），而不影响此文件系统的其他挂载。

### 创建绑定挂载

如果 *mountflags* 包含 `MS_BIND`（自 Linux 2.4 起可用），则执行绑定挂载。绑定挂载使文件或目录子树在单目录层次结构中的另一个点可见。绑定挂载可以跨越文件系统边界并跨越 “chroot(2)” 监狱。

*filesystemtype* 和 *data* 参数会被忽略。

*mountflags* 参数中的其余位（除下文所述的 `MS_REC` 外）也会被忽略。（绑定挂载具有与底层挂载相同的挂载选项。）然而，请参见上文关于重新挂载的讨论，了解使现有绑定挂载变为只读的方法。

默认情况下，当目录被绑定挂载时，仅挂载该目录；如果目录树下有任何子挂载，它们不会被绑定挂载。如果还指定了 `MS_REC` 标志，则执行递归绑定挂载操作：*source* 子树下的所有子挂载（不可绑定挂载除外）也会被绑定挂载到 *target* 子树中的对应位置。

### 更改现有挂载的传播类型

如果 *mountflags* 包含 `MS_SHARED`、`MS_PRIVATE`、`MS_SLAVE` 或 `MS_UNBINDABLE` 之一（均自 Linux 2.6.15 起可用），则更改现有挂载的传播类型。如果指定了这些标志中的多个，则会导致错误。

在更改传播类型时，唯一可以指定的其他标志是 `MS_REC`（如下所述）和 `MS_SILENT`（会被忽略）。

*source*、*filesystemtype* 和 *data* 参数会被忽略。

传播类型标志的含义如下：

- `MS_SHARED`  
    使此挂载成为共享挂载。此挂载正下方的挂载和卸载事件会立即传播到作为此挂载对等组成员的其它挂载。此处的传播意味着相同的挂载或卸载将自动在对等组中的所有其他挂载下发生。反过来，在对等挂载下发生的挂载和卸载事件也会传播到此挂载。

- `MS_PRIVATE`  
    使此挂载成为私有挂载。挂载和卸载事件不会传播进入或离开此挂载。

- `MS_SLAVE`  
    如果这是一个共享挂载，且属于包含其他成员的对等组，则将其转换为从属挂载。如果这是一个共享挂载，且属于不包含其他成员的对等组，则将其转换为私有挂载。否则，该挂载的传播类型保持不变。
    
    当挂载为从属挂载时，挂载和卸载事件会从其先前所属的（主）共享对等组传播进入此挂载。此挂载下的挂载和卸载事件不会传播到任何对等方。
    
    一个挂载可以在作为某个对等组成员并与之共享挂载和卸载事件的同时，成为另一个对等组的从属挂载。

- `MS_UNBINDABLE`  
    使此挂载不可绑定。这类似于私有挂载，此外此挂载不能被绑定挂载。当对目录子树执行递归绑定挂载（使用 `MS_BIND` 和 `MS_REC` 标志的 `mount`()）时，子树中的任何不可绑定挂载在复制该子树以生成目标子树时会被自动修剪（即不复制）。

默认情况下，更改传播类型仅影响 *target* 挂载。如果 *mountflags* 中还指定了 `MS_REC` 标志，则 *target* 下所有挂载的传播类型也会更改。

有关挂载传播类型（包括分配给新挂载的默认传播类型）的更多细节，请参见 “mount_namespaces(7)”。

### 移动挂载

如果 *mountflags* 包含标志 `MS_MOVE`（自 Linux 2.4.18 起可用），则移动子树：*source* 指定现有挂载，*target* 指定该挂载要重新定位到的新位置。移动是原子的：子树在任何时刻都不会被卸载。

*mountflags* 参数中的其余位会被忽略，*filesystemtype* 和 *data* 参数也会被忽略。

### 创建新挂载

如果 *mountflags* 中未指定 `MS_REMOUNT`、`MS_BIND`、`MS_MOVE`、`MS_SHARED`、`MS_PRIVATE`、`MS_SLAVE` 或 `MS_UNBINDABLE` 中的任何一个，则 `mount`() 执行其默认操作：创建新挂载。*source* 指定新挂载的源，*target* 指定要在其中创建挂载点的目录。

使用 *filesystemtype* 和 *data* 参数，并且可以在 *mountflags* 中指定更多位来修改调用的行为。

## 返回值

成功时返回零。出错时返回 -1，并设置 *errno* 以指示错误。

## 错误

下面给出的错误值来自与文件系统类型无关的错误。每种文件系统类型可能具有自己的特殊错误和自己的特殊行为。详情请参见 Linux 内核源代码。

- `EACCES`  
    路径的某个组件不可搜索。（另请参见 “path_resolution(7)”。）

- `EACCES`  
    在未给出 `MS_RDONLY` 标志的情况下尝试挂载只读文件系统。
    
    文件系统可能因各种原因而只读，包括：它位于只读光盘上；它位于具有物理开关且该开关已被设置为将设备标记为只读的设备上；文件系统实现以只读支持编译；或在初始挂载文件系统时检测到错误，因此被标记为只读，并且无法重新挂载为读写（直到错误被修复）。
    
    某些文件系统在尝试挂载只读文件系统时反而返回错误 `EROFS`。

- `EACCES`  
    块设备 *source* 位于使用 `MS_NODEV` 选项挂载的文件系统上。

- `EBUSY`  
    尝试将新挂载直接堆叠在现有挂载点上，该挂载点是在此挂载命名空间中创建的，且具有相同的 *source* 和 *target*。

- `EBUSY`  
    *source* 无法重新挂载为只读，因为它仍持有以写入方式打开的文件。

- `EFAULT`  
    某个指针参数指向用户地址空间之外。

- `EINVAL`  
    *source* 具有无效的超级块。

- `EINVAL`  
    尝试了重新挂载操作（`MS_REMOUNT`），但 *source* 尚未挂载在 *target* 上。

- `EINVAL`  
    尝试了移动操作（`MS_MOVE`），但 *source* 下的挂载树包含不可绑定挂载，且 *target* 是传播类型为 `MS_SHARED` 的挂载。

- `EINVAL`  
    尝试了移动操作（`MS_MOVE`），但 *source* 挂载的父挂载的传播类型为 `MS_SHARED`。

- `EINVAL`  
    尝试了移动操作（`MS_MOVE`），但 *source* 不是挂载，或者是 `/`。

- `EINVAL`  
    请求了绑定操作（`MS_BIND`），其中 *source* 引用挂载命名空间魔术链接（即 `/proc/pid/ns/mnt` 魔术链接或指向此类链接的绑定挂载），且 *target* 的父挂载的传播类型为 `MS_SHARED`，但请求的绑定挂载的传播可能导致循环依赖，从而可能阻止挂载命名空间被释放。

- `EINVAL`  
    *mountflags* 包含 `MS_SHARED`、`MS_PRIVATE`、`MS_SLAVE` 或 `MS_UNBINDABLE` 中的多个。

- `EINVAL`  
    *mountflags* 包含 `MS_SHARED`、`MS_PRIVATE`、`MS_SLAVE` 或 `MS_UNBINDABLE`，并且还包含除 `MS_REC` 或 `MS_SILENT` 之外的标志。

- `EINVAL`  
    尝试绑定挂载不可绑定挂载。

- `EINVAL`  
    在非特权挂载命名空间（即由非特权用户创建的用户命名空间拥有的挂载命名空间）中，尝试了绑定挂载操作（`MS_BIND`）而未指定（`MS_REC`），这将会揭示正在绑定的目录的某个子挂载下面的文件系统树。

- `ELOOP`  
    路径名解析期间遇到过多链接。

- `ELOOP`  
    尝试了移动操作，且 *target* 是 *source* 的后代。

- `EMFILE`  
    （在不需要块设备的情况下：）哑设备表已满。

- `ENAMETOOLONG`  
    路径名长于 `MAXPATHLEN`。

- `ENODEV`  
    *filesystemtype* 未在内核中配置。

- `ENOENT`  
    路径名为空或包含不存在的组件。

- `ENOMEM`  
    内核无法分配空闲页来复制文件名或数据。

- `ENOSPC`  
    在某些挂载命名空间中，此系统调用后挂载数将超过限制。此限制由 `/proc/sys/fs/mount-max` 控制，有关此限制的详细信息，请参见 “proc_sys_fs(5)”。请注意，此限制既适用于挂载操作发生的挂载命名空间，也适用于挂载将传播到的任何挂载命名空间。有关挂载命名空间和挂载传播的详细信息，请参见 “mount_namespaces(7)”。

- `ENOTBLK`  
    *source* 不是块设备（且需要设备）。

- `ENOTDIR`  
    *target* 或 *source* 的前缀不是目录。

- `ENXIO`  
    块设备 *source* 的主编号超出范围。

- `EPERM`  
    调用者不具有所需特权。

- `EPERM`  
    尝试修改（`MS_REMOUNT`）现有挂载的 `MS_RDONLY`、`MS_NOSUID` 或 `MS_NOEXEC` 标志，或“atime”标志（`MS_NOATIME`、`MS_NODIRATIME`、`MS_RELATIME`）之一，但该挂载已锁定；参见 “mount_namespaces(7)”。

- `EROFS`  
    在未给出 `MS_RDONLY` 标志的情况下尝试挂载只读文件系统。参见上文的 `EACCES`。

## 标准

Linux。

## 历史

`MS_DIRSYNC`、`MS_MOVE`、`MS_PRIVATE`、`MS_REC`、`MS_RELATIME`、`MS_SHARED`、`MS_SLAVE`、`MS_STRICTATIME` 和 `MS_UNBINDABLE` 的定义在 glibc 2.12 中被添加到 glibc 头文件。

自 Linux 2.4 起，单个文件系统可以挂载到多个挂载点，并且多个挂载可以堆叠在同一挂载点上。

*mountflags* 参数的高 16 位可以包含魔术数字 `0xC0ED`（`MS_MGC_VAL`）。（描述中讨论的所有其他标志占据 *mountflags* 的低 16 位。）在 Linux 2.4 之前需要指定 `MS_MGC_VAL`，但自 Linux 2.4 起不再需要，如果指定则会被忽略。

最初的 `MS_SYNC` 标志在 1.1.69 中更名为 `MS_SYNCHRONOUS`，当时向 `<mman.h>` 添加了不同的 `MS_SYNC`。

在 Linux 2.4 之前，尝试在使用 `MS_NOSUID` 挂载的文件系统上执行 set-user-ID 或 set-group-ID 程序会失败并返回 `EPERM`。自 Linux 2.4 起，在这种情况下 set-user-ID 和 set-group-ID 位只会被静默忽略。

## 注意

### 挂载命名空间

从 Linux 2.4.19 开始，Linux 提供挂载命名空间。挂载命名空间是进程可见的文件系统挂载集合。挂载命名空间可以（并且通常会）在多个进程之间共享，一个进程对命名空间的更改（即挂载和卸载）对共享同一命名空间的所有其他进程可见。（2.4.19 之前的 Linux 情况可以视为系统上的每个进程共享一个命名空间。）

由 “fork(2)” 创建的子进程共享其父进程的挂载命名空间；挂载命名空间在 “execve(2)” 期间保持不变。

进程可以通过以下方式获得私有挂载命名空间：它使用 “clone(2)” 的 `CLONE_NEWNS` 标志创建，在这种情况下，其新命名空间被初始化为调用 “clone(2)” 的进程命名空间的*副本*；或者它使用 `CLONE_NEWNS` 标志调用 “unshare(2)”，这会使调用者的挂载命名空间获得其先前与其他进程共享的命名空间的私有副本，从而使调用者未来的挂载和卸载对其他进程不可见（调用者随后创建的子进程除外），反之亦然。

有关挂载命名空间的更多细节，请参见 “mount_namespaces(7)”。

### 挂载之间的父子关系

每个挂载都有一个父挂载。所有挂载的整体父子关系定义了挂载命名空间内进程所见的单一目录层次结构。

新挂载的父挂载在创建挂载时定义。通常，新挂载的父挂载是包含新挂载所附加到的目录或文件的文件系统的挂载。在新挂载堆叠在现有挂载之上的情况下，新挂载的父挂载是先前堆叠在该位置的挂载。

挂载之间的父子关系可以通过 `/proc/pid/mountinfo` 文件发现（见下文）。

### `/proc/pid/mounts` 与 `/proc/pid/mountinfo`

Linux 特有的 `/proc/pid/mounts` 文件暴露具有指定 ID 的进程的挂载命名空间中的挂载列表。`/proc/pid/mountinfo` 文件暴露有关挂载的更多信息，包括传播类型和挂载 ID 信息，从而可以发现挂载之间的父子关系。有关此文件的详细信息，请参见 “proc(5)” 和 “mount_namespaces(7)”。

## 另请参见

“mountpoint(1)”、“chroot(2)”、“FS_IOC_SETFLAGS(2const)”、“mount_setattr(2)”、“pivot_root(2)”、“umount(2)”、“mount_namespaces(7)”、“path_resolution(7)”、“findmnt(8)”、“lsblk(8)”、“mount(8)”、“umount(8)”

## 版权页

本页面是 *man-pages*（Linux 内核和 C 库用户空间接口文档）项目的一部分。项目信息可在 ⟨<https://www.kernel.org/doc/man-pages/>⟩ 找到。如果你对本手册页有缺陷报告，请参见 ⟨<https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING⟩。本页面取自 `man-pages-6.19.tar.gz` tarball，该 tarball 于 2026-09-09 从 ⟨<https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/>⟩ 获取。如果你发现此 HTML 版本页面存在任何渲染问题，或认为有更好或更新的页面来源，或对版权页中的信息（该信息*不是*原始手册页的一部分）有更正或改进，请发送邮件至 `man-pages@man7.org`

```
Linux man-pages 6.19            2026-02-11                       mount(2)
```