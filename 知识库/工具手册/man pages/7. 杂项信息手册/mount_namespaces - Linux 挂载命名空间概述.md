https://man7.org/linux/man-pages/man7/mount_namespaces.7.html

# `mount_namespaces` - Linux 挂载命名空间概述

## 描述

有关命名空间的概述，请参见 “namespaces(7)”。

挂载命名空间提供每个命名空间实例中进程所见的挂载列表的隔离。因此，每个挂载命名空间实例中的进程将看到不同的单目录层次结构。

由 `/proc/pid/mounts`、`/proc/pid/mountinfo` 和 `/proc/pid/mountstats` 文件（均在 “proc(5)” 中描述）提供的视图对应于 PID 为 `pid` 的进程所在的挂载命名空间。（所有位于同一挂载命名空间中的进程将在这些文件中看到相同的视图。）

新的挂载命名空间使用 “clone(2)” 或 “unshare(2)” 并带 `CLONE_NEWNS` 标志创建。创建新挂载命名空间时，其挂载列表按如下方式初始化：

- 如果命名空间使用 “clone(2)” 创建，则子命名空间的挂载列表是父进程挂载命名空间中挂载列表的副本。
- 如果命名空间使用 “unshare(2)” 创建，则新命名空间的挂载列表是调用者先前挂载命名空间中挂载列表的副本。

任一挂载命名空间中对挂载列表的后续修改（“mount(2)” 和 “umount(2)”）默认不会影响另一命名空间中看到的挂载列表（但请参见下面关于共享子树的讨论）。

## 共享子树

在挂载命名空间的实现完成后，经验表明它们提供的隔离在某些情况下过于严格。例如，为了使新加载的光盘在所有挂载命名空间中可用，需要在每个命名空间中执行挂载操作。针对此用例及其他用例，Linux 2.6.15 引入了共享子树功能。此功能允许在命名空间之间（更准确地说，在作为对等组成员、彼此传播事件的挂载之间）自动、受控地传播 “mount(2)” 和 “umount(2)” *事件*。

每个挂载（通过 “mount(2)”）被标记为具有以下*传播类型*之一：

- `MS_SHARED`  
  此挂载与对等组成员共享事件。此挂载正下方的 “mount(2)” 和 “umount(2)” 事件将传播到作为对等组成员的其它挂载。此处的*传播*意味着相同的 “mount(2)” 或 “umount(2)” 将自动在对等组中的所有其他挂载下发生。反过来，在对等挂载下发生的 “mount(2)” 和 “umount(2)” 事件将传播到此挂载。

- `MS_PRIVATE`  
  此挂载是私有的；它没有对等组。“mount(2)” 和 “umount(2)” 事件不会传播进入或离开此挂载。

- `MS_SLAVE`  
  “mount(2)” 和 “umount(2)” 事件从（主）共享对等组传播进入此挂载。此挂载下的 “mount(2)” 和 “umount(2)” 事件不会传播到任何对等方。
  
  请注意，一个挂载可以在作为某个对等组成员并与之共享 “mount(2)” 和 “umount(2)” 事件的同时，成为另一个对等组的从属挂载。（更准确地说，一个对等组可以是另一个对等组的从属。）

- `MS_UNBINDABLE`  
  这类似于私有挂载，此外此挂载不能被绑定挂载。尝试绑定挂载此挂载（使用 `MS_BIND` 标志的 “mount(2)”）将失败。
  
  当对目录子树执行递归绑定挂载（使用 `MS_BIND` 和 `MS_REC` 标志的 “mount(2)”）时，子树中的任何绑定挂载在复制该子树以生成目标子树时会被自动修剪（即不复制）。

关于分配给新挂载的传播类型的讨论，请参见“注意”。

传播类型是按挂载点设置；某些挂载可能被标记为共享（每个共享挂载是不同对等组的成员），而其他挂载则是私有的（或从属的或不可绑定的）。

请注意，挂载的传播类型决定的是*紧邻该挂载下方*的挂载的 “mount(2)” 和 “umount(2)” 是否被传播。因此，传播类型不影响孙级及更远后代挂载的事件的传播。如果挂载本身被卸载，会发生什么由该挂载的*父*挂载生效的传播类型决定。

当挂载被标记为共享并且满足以下条件之一时，成员会被添加到*对等组*：

(a) 在创建新挂载命名空间期间该挂载被复制；或

(b) 从该挂载创建新的绑定挂载。

在这两种情况下，新挂载加入现有挂载所属的对等组。

当在标记为共享的现有挂载下创建子挂载时，也会创建一个新的对等组。在这种情况下，新的子挂载也被标记为共享，并且所得对等组由在父挂载的对等方下复制的所有挂载组成。

当挂载被显式卸载，或当挂载命名空间被移除（因为它没有更多成员进程）而导致挂载被隐式卸载时，该挂载不再是对等组的成员。

挂载命名空间中挂载的传播类型可以通过 `/proc/pid/mountinfo` 中暴露的“可选字段”发现。（有关此文件的详细信息，请参见 “proc(5)”。）该文件中记录的可选字段可以出现以下标签：

- `shared:X`  
  此挂载在对等组 `X` 中共享。每个对等组都有一个由内核自动生成的唯一 ID，同一对等组中的所有挂载将显示相同的 ID。（这些 ID 从值 1 开始分配，并可能在对等组不再有任何成员时被回收。）

- `master:X`  
  此挂载是共享对等组 `X` 的从属挂载。

- `propagate_from:X`（自 Linux 2.6.26 起）  
  此挂载是从属挂载，并从共享对等组 `X` 接收传播。此标签将始终与 `master:X` 标签一起出现。此处，`X` 是进程根目录下最近的主导对等组。如果 `X` 是该挂载的直接主控，或者在同一根目录下没有主导对等组，则仅存在 `master:X` 字段，而不存在 `propagate_from:X` 字段。更多细节请参见下文。

- `unbindable`  
  这是一个不可绑定挂载。

如果上述标签均不存在，则这是一个私有挂载。

### `MS_SHARED` 与 `MS_PRIVATE` 示例

假设在初始挂载命名空间中的终端上，我们将一个挂载标记为共享，另一个标记为私有，然后查看 `/proc/self/mountinfo` 中的挂载：

```console
sh1# mount --make-shared /mntS
sh1# mount --make-private /mntP
sh1# cat /proc/self/mountinfo | grep '/mnt' | sed 's/ - .*//'
77 61 8:17 / /mntS rw,relatime shared:1
83 61 8:15 / /mntP rw,relatime
```

从 `/proc/self/mountinfo` 输出中，我们看到 `/mntS` 是对等组 1 中的共享挂载，而 `/mntP` 没有可选标签，表明它是私有挂载。此文件中每条记录的前两个字段是该挂载的唯一 ID 和父挂载的挂载 ID。我们可以进一步检查此文件，看到 `/mntS` 和 `/mntP` 的父挂载是根目录 `/`，它以私有方式挂载：

```console
sh1# cat /proc/self/mountinfo | awk '$1 == 61' | sed 's/ - .*//'
61 0 8:2 / / rw,relatime
```

在第二个终端上，我们创建一个新的挂载命名空间，在其中运行第二个 shell 并检查挂载：

```console
$ PS1='sh2# ' sudo unshare -m --propagation unchanged sh
sh2# cat /proc/self/mountinfo | grep '/mnt' | sed 's/ - .*//'
222 145 8:17 / /mntS rw,relatime shared:1
225 145 8:15 / /mntP rw,relatime
```

新的挂载命名空间接收了初始挂载命名空间挂载的副本。这些新挂载保持相同的传播类型，但具有唯一的挂载 ID。（`--propagation unchanged` 选项阻止 “unshare(1)” 在创建新挂载命名空间时将所有挂载标记为私有，这是它的默认行为。）

在第二个终端中，我们然后在 `/mntS` 和 `/mntP` 下分别创建子挂载并检查设置：

```console
sh2# mkdir /mntS/a
sh2# mount /dev/sdb6 /mntS/a
sh2# mkdir /mntP/b
sh2# mount /dev/sdb7 /mntP/b
sh2# cat /proc/self/mountinfo | grep '/mnt' | sed 's/ - .*//'
222 145 8:17 / /mntS rw,relatime shared:1
225 145 8:15 / /mntP rw,relatime
178 222 8:22 / /mntS/a rw,relatime shared:2
230 225 8:23 / /mntP/b rw,relatime
```

从上面可以看出，`/mntS/a` 被创建为共享（从其父挂载继承此设置），而 `/mntP/b` 被创建为私有挂载。

回到第一个终端并检查设置，我们看到在共享挂载 `/mntS` 下创建的新挂载传播到了它的对等挂载（在初始挂载命名空间中），但在私有挂载 `/mntP` 下创建的新挂载没有传播：

```console
sh1# cat /proc/self/mountinfo | grep '/mnt' | sed 's/ - .*//'
77 61 8:17 / /mntS rw,relatime shared:1
83 61 8:15 / /mntP rw,relatime
179 77 8:22 / /mntS/a rw,relatime shared:2
```

### `MS_SLAVE` 示例

将挂载设为从属挂载允许它从主共享对等组接收传播的 “mount(2)” 和 “umount(2)” 事件，同时防止它向该主控传播事件。例如，如果我们希望在主共享对等组中挂载光盘时（在另一个挂载命名空间中）接收挂载事件，但希望防止从属挂载下的 “mount(2)” 和 “umount(2)” 事件对其他命名空间产生副作用，这将很有用。

我们可以通过在初始挂载命名空间中首先将两个挂载标记为共享来演示从属挂载的效果：

```console
sh1# mount --make-shared /mntX
sh1# mount --make-shared /mntY
sh1# cat /proc/self/mountinfo | grep '/mnt' | sed 's/ - .*//'
132 83 8:23 / /mntX rw,relatime shared:1
133 83 8:22 / /mntY rw,relatime shared:2
```

在第二个终端上，我们创建一个新的挂载命名空间并检查挂载：

```console
sh2# unshare -m --propagation unchanged sh
sh2# cat /proc/self/mountinfo | grep '/mnt' | sed 's/ - .*//'
168 167 8:23 / /mntX rw,relatime shared:1
169 167 8:22 / /mntY rw,relatime shared:2
```

在新的挂载命名空间中，我们然后将其中一个挂载标记为从属挂载：

```console
sh2# mount --make-slave /mntY
sh2# cat /proc/self/mountinfo | grep '/mnt' | sed 's/ - .*//'
168 167 8:23 / /mntX rw,relatime shared:1
169 167 8:22 / /mntY rw,relatime master:2
```

从上面的输出中，我们看到 `/mntY` 现在是一个从属挂载，它从 ID 为 2 的共享对等组接收传播事件。

继续在新命名空间中，我们在 `/mntX` 和 `/mntY` 下分别创建子挂载：

```console
sh2# mkdir /mntX/a
sh2# mount /dev/sda3 /mntX/a
sh2# mkdir /mntY/b
sh2# mount /dev/sda5 /mntY/b
```

当我们检查新挂载命名空间中的挂载状态时，我们看到 `/mntX/a` 被创建为新的共享挂载（从其父挂载继承“共享”设置），而 `/mntY/b` 被创建为私有挂载：

```console
sh2# cat /proc/self/mountinfo | grep '/mnt' | sed 's/ - .*//'
168 167 8:23 / /mntX rw,relatime shared:1
169 167 8:22 / /mntY rw,relatime master:2
173 168 8:3 / /mntX/a rw,relatime shared:3
175 169 8:5 / /mntY/b rw,relatime
```

回到第一个终端（在初始挂载命名空间中），我们看到挂载 `/mntX/a` 传播到了对等方（共享的 `/mntX`），但挂载 `/mntY/b` 没有传播：

```console
sh1# cat /proc/self/mountinfo | grep '/mnt' | sed 's/ - .*//'
132 83 8:23 / /mntX rw,relatime shared:1
133 83 8:22 / /mntY rw,relatime shared:2
174 132 8:3 / /mntX/a rw,relatime shared:3
```

现在我们在第一个 shell 中在 `/mntY` 下创建一个新挂载：

```console
sh1# mkdir /mntY/c
sh1# mount /dev/sda1 /mntY/c
sh1# cat /proc/self/mountinfo | grep '/mnt' | sed 's/ - .*//'
132 83 8:23 / /mntX rw,relatime shared:1
133 83 8:22 / /mntY rw,relatime shared:2
174 132 8:3 / /mntX/a rw,relatime shared:3
178 133 8:1 / /mntY/c rw,relatime shared:4
```

当我们检查第二个挂载命名空间中的挂载时，我们看到在这种情况下新挂载已传播到从属挂载，并且新挂载本身是一个从属挂载（从属于对等组 4）：

```console
sh2# cat /proc/self/mountinfo | grep '/mnt' | sed 's/ - .*//'
168 167 8:23 / /mntX rw,relatime shared:1
169 167 8:22 / /mntY rw,relatime master:2
173 168 8:3 / /mntX/a rw,relatime shared:3
175 169 8:5 / /mntY/b rw,relatime
179 169 8:1 / /mntY/c rw,relatime master:4
```

### `MS_UNBINDABLE` 示例

不可绑定挂载的主要目的之一是避免在较低级挂载处重复执行较高级子树的绑定挂载时出现“挂载爆炸”问题。以下 shell 会话说明了该问题。

假设我们有一个具有以下挂载的系统：

```console
# mount | awk '{print $1, $2, $3}'
/dev/sda1 on /
/dev/sdb6 on /mntX
/dev/sdb7 on /mntY
```

此外，假设我们希望将根目录递归绑定挂载到几个用户的主目录下。我们为第一个用户执行此操作，并检查挂载：

```console
# mount --rbind / /home/cecilia/
# mount | awk '{print $1, $2, $3}'
/dev/sda1 on /
/dev/sdb6 on /mntX
/dev/sdb7 on /mntY
/dev/sda1 on /home/cecilia
/dev/sdb6 on /home/cecilia/mntX
/dev/sdb7 on /home/cecilia/mntY
```

当我们为第二个用户重复此操作时，开始看到爆炸问题：

```console
# mount --rbind / /home/henry
# mount | awk '{print $1, $2, $3}'
/dev/sda1 on /
/dev/sdb6 on /mntX
/dev/sdb7 on /mntY
/dev/sda1 on /home/cecilia
/dev/sdb6 on /home/cecilia/mntX
/dev/sdb7 on /home/cecilia/mntY
/dev/sda1 on /home/henry
/dev/sdb6 on /home/henry/mntX
/dev/sdb7 on /home/henry/mntY
/dev/sda1 on /home/henry/home/cecilia
/dev/sdb6 on /home/henry/home/cecilia/mntX
/dev/sdb7 on /home/henry/home/cecilia/mntY
```

在 `/home/henry` 下，我们不仅递归添加了 `/mntX` 和 `/mntY` 挂载，还添加了上一步中在 `/home/cecilia` 下创建的那些目录的递归挂载。对第三个用户重复该步骤后，很明显爆炸是指数级的：

```console
# mount --rbind / /home/otto
# mount | awk '{print $1, $2, $3}'
/dev/sda1 on /
/dev/sdb6 on /mntX
/dev/sdb7 on /mntY
/dev/sda1 on /home/cecilia
/dev/sdb6 on /home/cecilia/mntX
/dev/sdb7 on /home/cecilia/mntY
/dev/sda1 on /home/henry
/dev/sdb6 on /home/henry/mntX
/dev/sdb7 on /home/henry/mntY
/dev/sda1 on /home/henry/home/cecilia
/dev/sdb6 on /home/henry/home/cecilia/mntX
/dev/sdb7 on /home/henry/home/cecilia/mntY
/dev/sda1 on /home/otto
/dev/sdb6 on /home/otto/mntX
/dev/sdb7 on /home/otto/mntY
/dev/sda1 on /home/otto/home/cecilia
/dev/sdb6 on /home/otto/home/cecilia/mntX
/dev/sdb7 on /home/otto/home/cecilia/mntY
/dev/sda1 on /home/otto/home/henry
/dev/sdb6 on /home/otto/home/henry/mntX
/dev/sdb7 on /home/otto/home/henry/mntY
/dev/sda1 on /home/otto/home/henry/home/cecilia
/dev/sdb6 on /home/otto/home/henry/home/cecilia/mntX
/dev/sdb7 on /home/otto/home/henry/home/cecilia/mntY
```

上述场景中的挂载爆炸问题可以通过使每个新挂载不可绑定来避免。这样做的效果是，根目录的递归挂载将不会复制不可绑定挂载。我们为第一个用户创建这样的挂载：

```console
# mount --rbind --make-unbindable / /home/cecilia
```

在进一步之前，我们展示不可绑定挂载确实不可绑定：

```console
# mkdir /mntZ
# mount --bind /home/cecilia /mntZ
mount: wrong fs type, bad option, bad superblock on /home/cecilia,
       missing codepage or helper program, or other error

       In some cases useful info is found in syslog - try
       dmesg | tail or so.
```

现在我们为其他两个用户创建不可绑定的递归绑定挂载：

```console
# mount --rbind --make-unbindable / /home/henry
# mount --rbind --make-unbindable / /home/otto
```

检查挂载列表后，我们看到没有发生挂载爆炸，因为不可绑定挂载没有在每个用户的目录下被复制：

```console
# mount | awk '{print $1, $2, $3}'
/dev/sda1 on /
/dev/sdb6 on /mntX
/dev/sdb7 on /mntY
/dev/sda1 on /home/cecilia
/dev/sdb6 on /home/cecilia/mntX
/dev/sdb7 on /home/cecilia/mntY
/dev/sda1 on /home/henry
/dev/sdb6 on /home/henry/mntX
/dev/sdb7 on /home/henry/mntY
/dev/sda1 on /home/otto
/dev/sdb6 on /home/otto/mntX
/dev/sdb7 on /home/otto/mntY
```

### 传播类型转换

下表显示了应用新传播类型（即 `mount --make-xxxx`）对挂载现有传播类型的影响。行对应现有传播类型，列是新的传播设置。为节省空间，“private” 缩写为 “priv”，“unbindable” 缩写为 “unbind”。

```text
                 make-shared   make-slave      make-priv  make-unbind
─────────────┬───────────────────────────────────────────────────────
shared       │shared        slave/priv [1]  priv       unbind
slave        │slave+shared  slave [2]       priv       unbind
slave+shared │slave+shared  slave           priv       unbind
private      │shared        priv [2]        priv       unbind
unbindable   │shared        unbind [2]      priv       unbind
```

请注意下表的以下细节：

[1] 如果共享挂载是其对等组中唯一的挂载，将其设为从属挂载会自动使其成为私有挂载。

[2] 将从属挂载设置为非共享挂载对挂载没有影响。

### 绑定（`MS_BIND`）语义

假设执行以下命令：

```sh
mount --bind A/a B/b
```

此处，`A` 是源挂载，`B` 是目标挂载，`a` 是挂载点 `A` 下的子目录路径，`b` 是挂载点 `B` 下的子目录路径。所得挂载 `B/b` 的传播类型取决于挂载 `A` 和 `B` 的传播类型，总结在下表中。

```text
                          source(A)
                  shared  private    slave         unbind
──────────────────┬──────────────────────────────────────────
dest(B)  shared   │shared  shared     slave+shared  invalid
         nonshared│shared  private    slave         invalid
```

请注意，子树的递归绑定遵循与子树中每个挂载上的绑定操作相同的语义。（不可绑定挂载会在目标挂载点自动修剪。）

更多细节请参见内核源代码树中的 `Documentation/filesystems/sharedsubtree.rst`。

### 移动（`MS_MOVE`）语义

假设执行以下命令：

```sh
mount --move A B/b
```

此处，`A` 是源挂载，`B` 是目标挂载，`b` 是挂载点 `B` 下的子目录路径。所得挂载 `B/b` 的传播类型取决于挂载 `A` 和 `B` 的传播类型，总结在下表中。

```text
                          source(A)
                  shared  private    slave         unbind
──────────────────┬─────────────────────────────────────────────
dest(B)  shared   │shared  shared     slave+shared  invalid
         nonshared│shared  private    slave         unbindable
```

注意：移动位于共享挂载下的挂载是无效的。

更多细节请参见内核源代码树中的 `Documentation/filesystems/sharedsubtree.rst`。

### 挂载语义

假设我们使用以下命令创建挂载：

```sh
mount device B/b
```

此处，`B` 是目标挂载，`b` 是挂载点 `B` 下的子目录路径。所得挂载 `B/b` 的传播类型遵循与绑定挂载相同的规则，其中源挂载的传播类型始终被视为私有。

### 卸载语义

假设我们使用以下命令拆除挂载：

```sh
umount A
```

此处，`A` 是 `B/b` 上的挂载，其中 `B` 是父挂载，`b` 是挂载点 `B` 下的子目录路径。如果 `B` 是共享的，则在从挂载 `B` 接收传播且其下没有子挂载的挂载上，最近挂载在 `b` 处的所有挂载都会被卸载。

### `/proc/pid/mountinfo` 的 `propagate_from` 标签

在进程无法看到从属挂载的直接主控（即主控的路径名无法从文件系统根目录到达）从而无法确定其可见挂载之间的传播链的情况下，`propagate_from:X` 标签会显示在 `/proc/pid/mountinfo` 记录的可选字段中。

在以下示例中，我们首先在挂载 `/mnt`、`/tmp/etc` 和 `/mnt/tmp/etc` 之间创建一个两链路的主从链。然后使用 “chroot(1)” 命令使 `/tmp/etc` 挂载点无法从根目录到达，从而造成 `/mnt/tmp/etc` 的主控无法从进程的（新）根目录到达的情况。

首先，我们将根目录绑定挂载到 `/mnt`，然后将 `/proc` 绑定挂载到 `/mnt/proc`，以便在稍后 “chroot(1)” 之后，`proc(5)` 文件系统仍可在 chroot 环境中的正确位置可见。

```console
# mkdir -p /mnt/proc
# mount --bind / /mnt
# mount --bind /proc /mnt/proc
```

接下来，我们确保 `/mnt` 挂载是新的对等组（没有对等方）中的共享挂载：

```console
# mount --make-private /mnt  # 与任何先前的对等组隔离
# mount --make-shared /mnt
# cat /proc/self/mountinfo | grep '/mnt' | sed 's/ - .*//'
239 61 8:2 / /mnt ... shared:102
248 239 0:4 / /mnt/proc ... shared:5
```

接下来，我们将 `/mnt/etc` 绑定挂载到 `/tmp/etc`：

```console
# mkdir -p /tmp/etc
# mount --bind /mnt/etc /tmp/etc
# cat /proc/self/mountinfo | egrep '/mnt|/tmp/' | sed 's/ - .*//'
239 61 8:2 / /mnt ... shared:102
248 239 0:4 / /mnt/proc ... shared:5
267 40 8:2 /etc /tmp/etc ... shared:102
```

最初，这两个挂载位于同一对等组中，但我们然后使 `/tmp/etc` 成为 `/mnt/etc` 的从属挂载，然后使 `/tmp/etc` 也成为共享，以便它可以传播事件到链中的下一个从属挂载：

```console
# mount --make-slave /tmp/etc
# mount --make-shared /tmp/etc
# cat /proc/self/mountinfo | egrep '/mnt|/tmp/' | sed 's/ - .*//'
239 61 8:2 / /mnt ... shared:102
248 239 0:4 / /mnt/proc ... shared:5
267 40 8:2 /etc /tmp/etc ... shared:105 master:102
```

然后我们将 `/tmp/etc` 绑定挂载到 `/mnt/tmp/etc`。同样，这两个挂载最初位于同一对等组中，但我们然后使 `/mnt/tmp/etc` 成为 `/tmp/etc` 的从属挂载：

```console
# mkdir -p /mnt/tmp/etc
# mount --bind /tmp/etc /mnt/tmp/etc
# mount --make-slave /mnt/tmp/etc
# cat /proc/self/mountinfo | egrep '/mnt|/tmp/' | sed 's/ - .*//'
239 61 8:2 / /mnt ... shared:102
248 239 0:4 / /mnt/proc ... shared:5
267 40 8:2 /etc /tmp/etc ... shared:105 master:102
273 239 8:2 /etc /mnt/tmp/etc ... master:105
```

从上面可以看出，`/mnt` 是从属挂载 `/tmp/etc` 的主控，而 `/tmp/etc` 又是从属挂载 `/mnt/tmp/etc` 的主控。

然后我们使用 “chroot(1)” 切换到 `/mnt` 目录，这使得 ID 为 267 的挂载无法从（新）根目录到达：

```console
# chroot /mnt
```

当我们检查 chroot 环境内的挂载状态时，看到以下内容：

```console
# cat /proc/self/mountinfo | sed 's/ - .*//'
239 61 8:2 / / ... shared:102
248 239 0:4 / /proc ... shared:5
273 239 8:2 /etc /tmp/etc ... master:105 propagate_from:102
```

上面我们看到，ID 为 273 的挂载是一个从属挂载，其主控是对等组 105。该主控的挂载点不可达，因此显示 `propagate_from` 标签，指示最近的主导对等组（即从属链中最近的可达挂载）是 ID 为 102 的对等组（对应于执行 “chroot(1)” 之前的 `/mnt` 挂载点）。

## 标准

Linux。

## 历史

Linux 2.4.19。

## 注意

分配给新挂载的传播类型取决于父挂载的传播类型。如果挂载有父挂载（即它是非根挂载）且父挂载的传播类型为 `MS_SHARED`，则新挂载的传播类型也是 `MS_SHARED`。否则，新挂载的传播类型为 `MS_PRIVATE`。

尽管新挂载的默认传播类型在许多情况下是 `MS_PRIVATE`，但 `MS_SHARED` 通常更有用。因此，“systemd(1)” 在系统启动时自动将所有挂载重新挂载为 `MS_SHARED`。因此，在大多数现代系统上，默认传播类型实际上是 `MS_SHARED`。

由于当人们使用 “unshare(1)” 创建挂载命名空间时，目标通常是在新命名空间中提供挂载的完全隔离，“unshare(1)”（自 *util-linux* 2.27 起）反过来执行 “systemd(1)” 所执行步骤的逆操作，使新命名空间中的所有挂载变为私有。也就是说，“unshare(1)” 在新挂载命名空间中执行相当于以下操作：

```sh
mount --make-rprivate /
```

为防止这种情况，可以使用 “unshare(1)” 的 `--propagation unchanged` 选项。

直接使用 “clone(2)” 或 “unshare(2)” 创建新挂载命名空间的应用程序可能希望防止挂载事件传播到其他挂载命名空间（正如 “unshare(1)” 所做的那样）。这可以通过使用如下调用将新命名空间中挂载的传播类型更改为 `MS_SLAVE` 或 `MS_PRIVATE` 来实现：

```c
mount(NULL, "/", MS_SLAVE | MS_REC, NULL);
```

有关移动挂载（`MS_MOVE`）和创建绑定挂载（`MS_BIND`）时传播类型的讨论，请参见 `Documentation/filesystems/sharedsubtree.rst`。

### 挂载命名空间的限制

关于挂载命名空间，请注意以下几点：

[1] 每个挂载命名空间都有一个所属用户命名空间。如上所述，创建新挂载命名空间时，其挂载列表被初始化为另一个挂载命名空间挂载列表的副本。如果新命名空间和复制挂载列表的源命名空间属于不同的用户命名空间，则新挂载命名空间被视为*权限较低*。

[2] 创建权限较低的挂载命名空间时，共享挂载会被降级为从属挂载。这确保在权限较低的挂载命名空间中执行的映射不会传播到权限较高的挂载命名空间。

[3] 来自权限较高挂载命名空间的作为单一单元出现的挂载会被锁定在一起，并且不能在权限较低的挂载命名空间中被分离。（“unshare(2)” 的 `CLONE_NEWNS` 操作将原始挂载命名空间的所有挂载作为单一单元带入，并且在挂载命名空间之间传播的递归挂载也作为单一单元传播。）

在此上下文中，“不能分离”意味着挂载被锁定，因此不能单独卸载它们。考虑以下示例：

```console
$ sudo sh
# mount --bind /dev/null /etc/shadow
# cat /etc/shadow       # 不产生输出
```

上述步骤在权限较高的挂载命名空间中执行，创建了一个绑定挂载，遮蔽了影子密码文件 `/etc/shadow` 的内容。出于安全原因，在权限较低的挂载命名空间中不应能够 “umount(2)” 该挂载，因为那将揭示 `/etc/shadow` 的内容。

假设我们现在创建一个由新用户命名空间拥有的新挂载命名空间。新挂载命名空间将继承先前挂载命名空间所有挂载的副本。然而，这些挂载将被锁定，因为新挂载命名空间权限较低。因此，尝试 “umount(2)” 该挂载会失败，如下一步所示：

```console
# unshare --user --map-root-user --mount \
               strace -o /tmp/log \
               umount /etc/shadow
umount: /etc/shadow: not mounted.
# grep '^umount' /tmp/log
umount2("/etc/shadow", 0)     = -1 EINVAL (Invalid argument)
```

来自 “mount(8)” 的错误消息有点令人困惑，但 “strace(1)” 输出显示底层 “umount2(2)” 系统调用失败并返回错误 `EINVAL`，这是内核返回以指示挂载已锁定的错误。

然而请注意，在权限较低的挂载命名空间中，可以在继承的锁定挂载之上堆叠（和取消堆叠）挂载：

```console
# echo 'aaaaa' > /tmp/a    # 要挂载到 /etc/shadow 上的文件
# unshare --user --map-root-user --mount \
    sh -c 'mount --bind /tmp/a /etc/shadow; cat /etc/shadow'
aaaaa
# umount /etc/shadow
```

上面最后的 “umount(8)” 命令在初始挂载命名空间中执行，使原始 `/etc/shadow` 文件再次在该命名空间中可见。

[4] 继第 [3] 点之后，请注意，可以卸载作为单元传播到权限较低挂载命名空间中的整个挂载子树，如以下示例所示。

首先，我们使用 “unshare(1)” 创建新的用户和挂载命名空间。在新挂载命名空间中，所有挂载的传播类型设置为私有。然后我们在 `/mnt` 处创建一个共享绑定挂载，并在该挂载下创建一个小的挂载层次结构。

```console
$ PS1='ns1# ' sudo unshare --user --map-root-user \
                       --mount --propagation private bash
ns1# echo $$        # 稍后需要此 shell 的 PID
778501
ns1# mount --make-shared --bind /mnt /mnt
ns1# mkdir /mnt/x
ns1# mount --make-private -t tmpfs none /mnt/x
ns1# mkdir /mnt/x/y
ns1# mount --make-private -t tmpfs none /mnt/x/y
ns1# grep /mnt /proc/self/mountinfo | sed 's/ - .*//'
986 83 8:5 /mnt /mnt rw,relatime shared:344
989 986 0:56 / /mnt/x rw,relatime
990 989 0:57 / /mnt/x/y rw,relatime
```

继续在同一 shell 会话中，我们然后在一个新的用户命名空间和一个新的（权限较低的）挂载命名空间中创建第二个 shell，并检查以 `/mnt` 为根的传播挂载的状态。

```console
ns1# PS1='ns2# ' unshare --user --map-root-user \
                       --mount --propagation unchanged bash
ns2# grep /mnt /proc/self/mountinfo | sed 's/ - .*//'
1239 1204 8:5 /mnt /mnt rw,relatime master:344
1240 1239 0:56 / /mnt/x rw,relatime
1241 1240 0:57 / /mnt/x/y rw,relatime
```

上述输出中值得注意的是，挂载 `/mnt` 的传播类型已降级为从属挂载，如第 [2] 点所述。这意味着子挂载事件将从 “ns1” 中的主控 `/mnt` 传播，但不会向相反方向传播。

然后，从单独的终端窗口，我们使用 “nsenter(1)” 进入对应于 “ns1” 的挂载和用户命名空间。在该终端窗口中，我们然后将 `/mnt/x` 递归绑定挂载到位置 `/mnt/ppp`。

```console
$ PS1='ns3# ' sudo nsenter -t 778501 --user --mount
ns3# mount --rbind --make-private /mnt/x /mnt/ppp
ns3# grep /mnt /proc/self/mountinfo | sed 's/ - .*//'
986 83 8:5 /mnt /mnt rw,relatime shared:344
989 986 0:56 / /mnt/x rw,relatime
990 989 0:57 / /mnt/x/y rw,relatime
1242 986 0:56 / /mnt/ppp rw,relatime
1243 1242 0:57 / /mnt/ppp/y rw,relatime shared:518
```

由于父挂载 `/mnt` 的传播类型是共享的，递归绑定挂载将一小部分挂载子树在从属挂载 `/mnt` 下传播到了 “ns2”，可以通过在该 shell 会话中执行以下命令来验证：

```console
ns2# grep /mnt /proc/self/mountinfo | sed 's/ - .*//'
1239 1204 8:5 /mnt /mnt rw,relatime master:344
1240 1239 0:56 / /mnt/x rw,relatime
1241 1240 0:57 / /mnt/x/y rw,relatime
1244 1239 0:56 / /mnt/ppp rw,relatime
1245 1244 0:57 / /mnt/ppp/y rw,relatime master:518
```

虽然在 “ns2” 中无法 “umount(2)” 传播子树的一部分（`/mnt/ppp/y`），但可以 “umount(2)” 整个子树，如下命令所示：

```console
ns2# umount /mnt/ppp/y
umount: /mnt/ppp/y: not mounted.
ns2# umount -l /mnt/ppp | sed 's/ - .*//'      # 成功...
ns2# grep /mnt /proc/self/mountinfo
1239 1204 8:5 /mnt /mnt rw,relatime master:344
1240 1239 0:56 / /mnt/x rw,relatime
1241 1240 0:57 / /mnt/x/y rw,relatime
```

[5] 当从权限较高的挂载命名空间传播到权限较低的挂载命名空间时，“mount(2)” 标志 `MS_RDONLY`、`MS_NOSUID`、`MS_NOEXEC` 以及“atime”标志（`MS_NOATIME`、`MS_NODIRATIME`、`MS_RELATIME`）的设置会被锁定，并且不能在权限较低的挂载命名空间中更改。

以下示例说明了这一点：在权限较高的挂载命名空间中，我们创建一个标记为只读的绑定挂载。出于安全原因，不应能够在权限较低的挂载命名空间中使该挂载可写，内核确实阻止了这一点：

```console
$ sudo mkdir /mnt/dir
$ sudo mount --bind -o ro /some/path /mnt/dir
$ sudo unshare --user --map-root-user --mount \
               mount -o remount,rw /mnt/dir
mount: /mnt/dir: permission denied.
```

[6] 在一个命名空间中是挂载点而在另一个命名空间中不是挂载点的文件或目录，可以在其不是挂载点的挂载命名空间中被重命名、取消链接或移除（“rmdir(2)”）（受常规权限检查约束）。因此，该挂载点在其曾是挂载点的挂载命名空间中被移除。

以前（在 Linux 3.18 之前），尝试取消链接、重命名或移除在另一个挂载命名空间中是挂载点的文件或目录会导致错误 `EBUSY`。该行为存在执行方面的技术问题（例如，对于 NFS），并允许针对权限较高用户的拒绝服务攻击（即，通过在其上绑定挂载来阻止单个文件被更新）。

## 示例

请参见 “pivot_root(2)”。

## 另请参见

“unshare(1)”、“clone(2)”、“mount(2)”、“mount_setattr(2)”、“pivot_root(2)”、“setns(2)”、“umount(2)”、“unshare(2)”、“proc(5)”、“namespaces(7)”、“user_namespaces(7)”、“findmnt(8)”、“mount(8)”、“pam_namespace(8)”、“pivot_root(8)”、“umount(8)”

内核源代码树中的 `Documentation/filesystems/sharedsubtree.rst`。

## 版权页

本页面是 *man-pages*（Linux 内核和 C 库用户空间接口文档）项目的一部分。项目信息可在 ⟨<https://www.kernel.org/doc/man-pages/>⟩ 找到。如果你对本手册页有缺陷报告，请参见 ⟨<https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/tree/CONTRIBUTING⟩。本页面取自 `man-pages-6.19.tar.gz` tarball，该 tarball 于 2026-09-09 从 ⟨<https://mirrors.edge.kernel.org/pub/linux/docs/man-pages/>⟩ 获取。如果你发现此 HTML 版本页面存在任何渲染问题，或认为有更好或更新的页面来源，或对版权页中的信息（该信息*不是*原始手册页的一部分）有更正或改进，请发送邮件至 `man-pages@man7.org`

```
Linux man-pages 6.19            2026-02-08            mount_namespaces(7)
```