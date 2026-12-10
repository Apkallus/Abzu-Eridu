[oracle solaris 链接规范](https://docs.oracle.com/en/operating-systems/solaris/oracle-solaris/11.4/linkers-libraries/index.html)
- [初始化与终止 - 段定义](https://docs.oracle.com/en/operating-systems/solaris/oracle-solaris/11.4/linkers-libraries/initialization-termination-sections.html)
- [初始化与终止 - 段执行](https://docs.oracle.com/en/operating-systems/solaris/oracle-solaris/11.4/linkers-libraries/initialization-termination-routines.html)

## ld.so, ld-linux.so(8) - 动态链接器/加载器

https://www.man7.org/linux/man-pages/man8/ld.so.8.html

### 概要

动态链接器可以通过运行某个动态链接的程序或共享对象来间接运行（在这种情况下，无法向动态链接器传递命令行选项；在 ELF 情况下，会执行存储于程序 `.interp` 节中的动态链接器），也可以通过直接运行以下命令来运行：

```sh
/lib/ld-linux.so.*  [OPTIONS] [PROGRAM [ARGUMENTS]]
```

### 描述

程序 `ld.so` 和 `ld-linux.so*` 查找并加载程序所需的共享对象（共享库），准备程序运行，然后运行它。

Linux 二进制文件需要动态链接（运行时链接），除非在编译期间向 “ld(1)” 提供了 `-static` 选项。

程序 `ld.so` 处理 `a.out` 二进制文件，这是一种很久以前使用的二进制格式。程序 `ld-linux.so*`（libc5 使用 `/lib/ld-linux.so.1`，glibc2 使用 `/lib/ld-linux.so.2`）处理更现代的 ELF 格式的二进制文件。两个程序行为相同，并使用相同的支持文件和程序（“ldd(1)”、“ldconfig(8)” 和 `/etc/ld.so.conf`）。

解析共享对象依赖关系时，动态链接器首先检查每个依赖字符串是否包含斜杠（如果链接时指定了包含斜杠的共享对象路径名，则可能出现这种情况）。如果找到斜杠，则将依赖字符串解释为（相对或绝对）路径名，并使用该路径名加载共享对象。
> `ld -L 路径` 若包含斜杠则被使用 

如果共享对象依赖不包含斜杠，则按以下顺序搜索：

1. 如果存在二进制文件的 `DT_RPATH` 动态节属性且 `DT_RUNPATH` 属性不存在，则使用其中指定的目录。  
    - 作用于依赖树所有对象及其子对象
    > 二进制文件自身内容，无法修改
    
2. 使用环境变量 `LD_LIBRARY_PATH`，除非可执行文件正在安全执行模式下运行（见下文），在这种情况下该变量会被忽略。  
    > 环境变量可修改，但被安全模式忽略
    
3. 如果存在二进制文件的 `DT_RUNPATH` 动态节属性，则使用其中指定的目录。
    - 仅用于查找 `DT_NEEDED`（直接依赖）条目所需的对象，不适用于这些对象的子对象；子对象必须自身具有 `DT_RUNPATH` 条目。
    > 二进制文件自身内容，无法修改

4. 从缓存文件 `/etc/ld.so.cache` 中查找，该文件包含先前在扩充库路径中找到的候选共享对象的编译列表。但是，如果二进制文件使用 `-z nodefaultlib` 链接器选项链接，则跳过默认路径中的共享对象。安装在硬件能力目录（见下文）中的共享对象优先于其他共享对象。  
    > 缓存文件或可修改，但被选项忽略，或可用
    
5. 在默认路径 `/lib` 中查找，然后 `/usr/lib`。 （在某些 64 位架构上，64 位共享对象的默认路径是 `/lib64`，然后 `/usr/lib64`。）如果二进制文件使用 `-z nodefaultlib` 链接器选项链接，则跳过此步骤。


### 动态字符串 token

动态链接器会在多个位置展开动态字符串 token：

- 在环境变量 `LD_LIBRARY_PATH`、`LD_PRELOAD` 和 `LD_AUDIT` 中，
- 在 ELF 二进制文件的动态节标签 `DT_NEEDED`、`DT_RPATH`、`DT_RUNPATH`、`DT_AUDIT` 和 `DT_DEPAUDIT` 的值中，
- 在 `ld.so` 命令行选项 `--audit`、`--library-path` 和 `--preload` 的参数中（见下文），以及
- 在 `dlopen(3)` 和 `dlmopen(3)` 函数的文件名字参数中。

替换的 token 如下：

- `$ORIGIN`（或等价的 `${ORIGIN}`）  
    展开为包含程序或共享对象的目录。因此，位于 `somedir/app` 的应用程序可以用以下命令编译：
    
    ```sh
    gcc -Wl,-rpath,'$ORIGIN/../lib'
    ```
    
    以便无论 `somedir` 位于目录层次结构中的何处，都能在 `somedir/lib` 中找到关联的共享对象。这有助于创建“开箱即用”的应用程序：无需安装到特殊目录，而是可以解包到任意目录并仍能找到自己的共享对象。
    
### 环境

各种环境变量会影响动态链接器的操作。

#### 安全执行模式

出于安全原因，如果动态链接器确定某个二进制文件应在安全执行模式下运行，则某些环境变量的效果会被取消或修改，此外这些环境变量会从环境中剥离，使程序甚至看不到这些定义。

如果辅助向量中的 `AT_SECURE` 条目（参见 “getauxval(3)”）具有非零值，则二进制文件在安全执行模式下执行。该条目可能由于各种原因而具有非零值，包括：

- 进程的实际用户 ID 和有效用户 ID 不同，或者实际组 ID 和有效组 ID 不同。这通常是由于执行 set-user-ID 或 set-group-ID 程序所致。
- 具有非 root 用户 ID 的进程执行了向该进程授予能力的二进制文件。
- Linux 安全模块可能设置了非零值。

#### 环境变量

- `LD_PRELOAD`  
    一个额外的、用户指定的 ELF 共享对象列表，这些对象会在所有其他对象之前加载。此特性可用于有选择地覆盖其他共享对象中的函数。

    指定要预加载的库有多种方法，按以下顺序处理：
    
    1. `LD_PRELOAD` 环境变量。
    2. 直接调用动态链接器时的 `--preload` 命令行选项。
    3. `/etc/ld.so.preload` 文件（如下所述）。
        > 文件，而非在安全模式下被忽略的环境变量

#### 文件

- `/lib/ld.so`  
    a.out 动态链接器/加载器

- `/lib/ld-linux.so.{1,2}`  
    ELF 动态链接器/加载器

- `/etc/ld.so.cache`  
    包含用于搜索共享对象的目录编译列表、候选共享对象的有序列表以及要应用的任何可调项的文件。参见 “ldconfig(8)”。

- `/etc/ld.so.preload`  
    包含以空白分隔的 ELF 共享对象列表的文件，这些对象会在程序之前加载。参见上文关于 `LD_PRELOAD` 的讨论。如果同时使用 `LD_PRELOAD` 和 `/etc/ld.so.preload`，则先预加载 `LD_PRELOAD` 指定的库。`/etc/ld.so.preload` 具有系统范围效果，会使指定库为系统上执行的所有程序预加载。


## ldconfig(8) - 配置动态链接器运行时绑定

https://man.archlinux.org/man/ldconfig.8.en

`ldconfig` 为在命令行指定目录、`/etc/ld.so.conf` 文件以及受信任目录 `/lib` 和 `/usr/lib` 中找到的最新共享库创建必要的链接和缓存。在某些 64 位架构（如 x86-64）上，`/lib` 和 `/usr/lib` 是 32 位库的受信任目录，而 `/lib64` 和 `/usr/lib64` 用于 64 位库。

`ldconfig` 仅查看名为 `lib*.so*`（用于常规共享对象）或 `ld-*.so*`（用于动态加载器本身）的文件。其他文件将被忽略。
> 注意文件名

## gcc

### 6.4.1 常见属性 `__attribute__`

https://gcc.gnu.org/onlinedocs/gcc/Common-Attributes.html

#### constructor, destructor, constructor(), destructor()

```
constructor
destructor
constructor (priority)
destructor (priority)
```

这些属性适用于函数。

`constructor` 属性使函数在进入 `main ()` 之前自动调用。类似地，`destructor` 属性使函数在 `main ()` 完成或调用 `exit ()` 后自动调用。具有这些属性的函数可用于初始化程序执行期间隐式使用的数据。

在大多数目标上，这些属性还接受一个整数参数来指定优先级，以控制 constructor 和 destructor 函数的运行顺序。`priority` 参数是常量整数表达式，范围从 101 到 65535（含）；优先级 0-100 保留给编译器及其运行时库使用。优先级数字较小的 constructor 在优先级数字较大的 constructor 之前运行；destructor 的关系相反。因此，如果有一个分配资源的 constructor 和一个释放同一资源的 destructor，两个函数通常具有相同优先级。注意，不带参数时，`priority` 参数等价于 65535。

## 异常

```log
su
su: /lib/x86_64-linux-gnu/libc.so.6: version `GLIBC_ABI_DT_X86_64_PLT' not found (required by /nix/store/m07h00fl6538s4gavrp66a20ka4hg7fy-glibc-2.42-67/lib/libdl.so.2)
su: /lib/x86_64-linux-gnu/libc.so.6: version `GLIBC_ABI_DT_RELR' not found (required by /nix/store/m07h00fl6538s4gavrp66a20ka4hg7fy-glibc-2.42-67/lib/libdl.so.2)
```
- `/nix/store/m07h00fl6538s4gavrp66a20ka4hg7fy-glibc-2.42-67/lib/libdl.so.2` 未在 `/lib/x86_64-linux-gnu/libc.so.6` 中找到 `GLIBC_ABI_DT_*`