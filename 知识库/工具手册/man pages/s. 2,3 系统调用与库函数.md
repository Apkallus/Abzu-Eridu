
## `rename`、`renameat`、`renameat2` - 更改文件的名称或位置

### 库

标准 C 库（`libc`，`-lc`）

### 概要

```c
#include <stdio.h>

int rename(const char *oldpath, const char *newpath);

#include <fcntl.h>           /* AT_* 常量的定义 */
#include <stdio.h>

int renameat(int olddirfd, const char *oldpath,
             int newdirfd, const char *newpath);
int renameat2(int olddirfd, const char *oldpath,
              int newdirfd, const char *newpath, unsigned int flags);
```

`rename()` 重命名文件，必要时在目录之间移动它。

> 仅检查目录权限，而非文件权限

https://man7.org/linux/man-pages/man2/unlink.2.html

## `unlink`、`unlinkat` - 删除一个名称，可能还会删除该名称所引用的文件

### 库

标准 C 库（`libc`，`-lc`）

### 概要

```c
#include <unistd.h>

int unlink(const char *path);

#include <fcntl.h>           /* AT_* 常量的定义 */
#include <unistd.h>

int unlinkat(int dirfd, const char *path, int flags);
```

> 仅检查目录权限，而非文件权限



## `cbreak`、`echo`、`halfdelay`、`intrflush`、`is_cbreak`、`is_echo`、`is_nl`、`is_raw`、`keypad`、`meta`、`nl`、`nocbreak`、`nodelay`、`noecho`、`nonl`、`noqiflush`、`noraw`、`notimeout`、`qiflush`、`raw`、`timeout`、`wtimeout`、`typeahead` — 获取和设置 `curses` 终端输入选项


### cbreak, nocbreak

```c
int cbreak(void);
int nocbreak(void);
```

通常，终端驱动程序会缓冲输入的字符，直到输入换行或回车才将其传递给应用程序。这种规范（“cooked”）线路规程还支持软件流控制、简单的行编辑功能（字符和单词擦除，以及整行擦除或“kill”）和作业控制。

`cbreak` 将终端配置为 `cbreak mode`，该模式禁用行缓冲以及擦除和 kill 字符处理——中断、退出、挂起和流控制字符不受影响——并使用户输入的字符立即可供程序使用。

`nocbreak` 恢复规范（“cooked”）模式。


https://www.man7.org/linux/man-pages/man3/crypt.3.html

## `crypt`, `crypt_r` — 密码散列

### 库

密码散列库（`libcrypt`，`-lcrypt`）

### 概要

```c
#include <unistd.h>

char *crypt(const char *key, const char *salt);

#include <crypt.h>

char *crypt_r(const char *key, const char *salt,
              struct crypt_data *restrict data);
```

glibc 的特性测试宏要求（参见 “feature_test_macros(7)”）：

```c
crypt():
    Since glibc 2.28:
        _DEFAULT_SOURCE
    glibc 2.27 及更早：
        _XOPEN_SOURCE

crypt_r():
    _GNU_SOURCE
```

### 描述

`crypt()` 是密码散列函数。它基于数据加密标准算法（DES），并做了若干变化（其中包括）以阻碍使用硬件实现进行密钥搜索。

`key` 是用户输入的密码。

`salt` 是从字符集 [`a-zA-Z0-9./`] 中选出的两字符字符串。该字符串用于以 4096 种不同方式之一扰动算法。

通过取 `key` 前八个字符中每个字符的最低 7 位，得到 56 位密钥。该 56 位密钥用于重复加密一个常量字符串（通常是由全零组成的字符串）。返回值指向散列后的密码，即一系列 13 个可打印 ASCII 字符（前两个字符表示 `salt` 本身）。返回值指向静态数据，其内容在每次调用时被覆盖。

DES 算法本身有一些怪癖，使得 `crypt()` 接口除了密码认证之外非常不适合用于任何其他用途。

`crypt_r()` 是 `crypt()` 的可重入版本。`data` 指向的结构用于存储结果数据和簿记信息。除了分配它之外，调用者对此结构唯一需要做的就是在首次调用 `crypt_r()` 之前将 `data->initialized` 设置为零。

### 返回值

成功时，返回指向散列后密码的指针。出错时，返回 NULL。

### 错误

- `EINVAL`  
    `salt` 格式错误。

- `ENOSYS`  
    `crypt()` 函数未实现，可能是因为美国出口限制。

- `EPERM`  
    `/proc/sys/crypto/fips_enabled` 具有非零值，且尝试使用弱散列类型，例如 DES。

### 备注

#### glibc 中的特性

glibc 版本的此函数支持额外的散列算法。

如果 `salt` 是以字符 `$id$` 开头、后跟可选以 `$` 结尾的字符串的字符串，则结果形式为：

```
$id$salt$hashed
```

`id` 标识所使用的散列方法（代替默认的 DES），这然后决定如何解释密码字符串的其余部分。支持以下 `id` 值：

- `1`  
    MD5

- `2a`  
    Blowfish（不在主线 glibc 中；在某些 Linux 发行版中添加）

- `5`  
    SHA-256（自 glibc 2.7 起）

- `6`  
    SHA-512（自 glibc 2.7 起）

因此，`$5$salt$hashed` 和 `$6$salt$hashed` 分别包含用基于 SHA-256 和 SHA-512 的函数散列的密码。

“`salt`” 代表 salt 中 `$id$` 之后最多 16 个字符。密码字符串的 “`hashed`” 部分是实际计算的密码。此字符串的大小是固定的：

- MD5  
    22 个字符

- SHA-256  
    43 个字符

- SHA-512  
    86 个字符

“`salt`” 和 “`hashed`” 中的字符取自字符集 [`a-zA-Z0-9./`]。在 MD5 和 SHA 实现中，整个 `key` 都是重要的（而不是 DES 中仅前 8 字节）。

自 glibc 2.7 起，SHA-256 和 SHA-512 实现支持用户提供的散列轮数，默认为 5000。如果 `salt` 中的 `$id$` 字符后跟 `rounds=xxx$`（其中 `xxx` 是整数），则结果形式为

```
$id$rounds=yyy$salt$hashed
```

其中 `yyy` 是实际使用的散列轮数。实际使用的轮数为：如果 `xxx` 小于 1000 则为 1000，如果 `xxx` 大于 999999999 则为 999999999，否则等于 `xxx`。
