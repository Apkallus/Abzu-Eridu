# 库函数

--------------------------
--------------------------

## 密码

### `crypt`, `crypt_r` — 密码散列

https://www.man7.org/linux/man-pages/man3/crypt.3.html

#### 库

密码散列库（`libcrypt`，`-lcrypt`）

#### 概要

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

#### 描述

`crypt()` 是密码散列函数。它基于数据加密标准算法（DES），并做了若干变化（其中包括）以阻碍使用硬件实现进行密钥搜索。

`key` 是用户输入的密码。

`salt` 是从字符集 [`a-zA-Z0-9./`] 中选出的两字符字符串。该字符串用于以 4096 种不同方式之一扰动算法。

通过取 `key` 前八个字符中每个字符的最低 7 位，得到 56 位密钥。该 56 位密钥用于重复加密一个常量字符串（通常是由全零组成的字符串）。返回值指向散列后的密码，即一系列 13 个可打印 ASCII 字符（前两个字符表示 `salt` 本身）。返回值指向静态数据，其内容在每次调用时被覆盖。

DES 算法本身有一些怪癖，使得 `crypt()` 接口除了密码认证之外非常不适合用于任何其他用途。

`crypt_r()` 是 `crypt()` 的可重入版本。`data` 指向的结构用于存储结果数据和簿记信息。除了分配它之外，调用者对此结构唯一需要做的就是在首次调用 `crypt_r()` 之前将 `data->initialized` 设置为零。

#### 返回值

成功时，返回指向散列后密码的指针。出错时，返回 NULL。

#### 错误

- `EINVAL`  
    `salt` 格式错误。

- `ENOSYS`  
    `crypt()` 函数未实现，可能是因为美国出口限制。

- `EPERM`  
    `/proc/sys/crypto/fips_enabled` 具有非零值，且尝试使用弱散列类型，例如 DES。

#### 备注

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

--------------------------
--------------------------

## 字符串搜索与比较


### strcmp - 字符串比较

https://www.man7.org/linux/man-pages/man3/strcmp.3.html

#### 库

标准 C 库（`libc`，`-lc`）

#### 概要

```c
#include <string.h>

int strcmp(const char *s1, const char *s2);
```

#### 描述

`strcmp()` 函数比较两个字符串 `s1` 和 `s2`，如同调用 `memcmp(3)`。

它等价于

```c
memcmp(s1, s2, MIN(strlen(s1),strlen(s2))+1)
```

#### 返回值

参见 `memcmp(3)`。

### strstr - 字符串搜索子字符串

https://www.man7.org/linux/man-pages/man3/strstr.3.html

#### 库

标准 C 库（`libc`，`-lc`）

#### 概要

```c
#include <string.h>

char *strstr(const char *haystack, const char *needle);
```

#### 描述

`strstr`() 查找子字符串 `needle` 在字符串 `haystack` 中首次出现的位置。

不比较终止空字节（`'\0'`）。

它等价于

```c
memmem(haystack, strlen(haystack), needle, strlen(needle))
```

## 返回值

“strstr(3)” 返回指向所定位子字符串起始位置的指针；如果未找到该子字符串，则返回 `NULL`。

如果 `needle` 是空字符串，返回值始终是 `haystack` 本身。


--------------------------
--------------------------

## 内存搜索与比较

https://www.man7.org/linux/man-pages/man3/memmove.3.html

https://www.man7.org/linux/man-pages/man3/mempcpy.3.html

### mempcpy - 返回偏移指针的内存复制

#### 库

标准 C 库（`libc`，`-lc`）

#### 概要

```c
#define _GNU_SOURCE         /* 参见 feature_test_macros(7) */
#include <string.h>  // 参见 memory.h(3head)

void *mempcpy(size_t n;
              void dest[restrict n], const void src[restrict n],
              size_t n);
```

#### 描述

此函数与 `memcpy(3)` 类似，但它返回指向最后一个写入字节之后一个位置的指针。

它等价于

```c
memcpy(dest, src, n) + n
```

#### 返回值

`dest + n`。

### memcpy - 内存复制

#### 库

标准 C 库（`libc`，`-lc`）

#### 概要

```c
#include <string.h>  // 参见 memory.h(3head)

void *memcpy(size_t n;
             void dest[restrict n], const void src[restrict n],
             size_t n);
```

#### 描述

`memcpy()` 函数从内存区域 `src` 复制 `n` 个字节到内存区域 `dest`。这些内存区域不得重叠。如果内存区域确实重叠，请使用 `memmove(3)`。

#### 返回值

`memcpy()` 函数返回指向 `dest` 的指针。

#### 注意事项

未能遵守内存区域不得重叠这一要求，一直是重大缺陷的来源。

### memmem - 在内存中搜索子内存

https://www.man7.org/linux/man-pages/man3/memmem.3.html

#### 库

标准 C 库（`libc`，`-lc`）

#### 概要

```c
#define _GNU_SOURCE         /* 参见 feature_test_macros(7) */
#include <string.h>  // 参见 memory.h(3head)

void *memmem(size_t hsize, size_t nsize;
             const void haystack[hsize], size_t hsize,
             const void needle[nsize], size_t nsize);
```

#### 描述

`memmem`() 函数在大小为 `hsize` 的内存区域 `haystack`（干草堆） 中查找大小为 `nsize` 的子字符串 `needle`（针） 首次出现的起始位置。

#### 返回值

`memmem`() 函数返回指向该子字符串起始位置的指针；如果未找到该子字符串，则返回 `NULL`。

### memchr - 内存搜索字符

https://www.man7.org/linux/man-pages/man3/memchr.3.html

#### 库

标准 C 库（`libc`，`-lc`）

#### 概要

```c
#include <string.h>  // 参见 memory.h(3head)

void *memchr(size_t n;
             const void s[n], int c, size_t n);
```

#### 描述

`memchr`() 扫描由 `s` 指向的内存区域的前 `n` 个字节，查找 `c` 的首次出现。

`c` 和由 `s` 指向的内存区域的字节均被解释为 `unsigned char`。

#### 返回值

`memchr`() 返回指向匹配字节的指针；如果该字符未出现在给定内存区域中，则返回 `NULL`。


--------------------------
--------------------------

## 进程操作

### `_exit`、`_Exit`——终止调用进程

https://man7.org/linux/man-pages/man3/_exit.3.html

#### 库

标准 C 库（`libc`，`-lc`）

#### 概要

```c
#include <unistd.h>

[[noreturn]] void _exit(int status);

#include <stdlib.h>

[[noreturn]] void _Exit(int status);
```

#### 描述

`_exit()` 会“立即”终止调用进程。属于该进程的所有打开的文件描述符都会被关闭。该进程的子进程由 `init(1)`（或通过 `prctl(2)` 的 `PR_SET_CHILD_SUBREAPER` 操作定义的最近“subreaper”进程）继承。该进程的父进程会收到 `SIGCHLD` 信号。

值 `status & 0xFF` 作为进程的退出状态返回给父进程，父进程可使用 `wait(2)` 系列调用之一收集该状态。
> 仅最低 1字节作为退出状态

函数 `_Exit()` 等价于 `_exit()`。

#### 返回值

这些函数不返回。

--------------------------
--------------------------

## 类型转换


### `atoi`、`atol`、`atoll` - 将字符串转换为整数

https://www.man7.org/linux/man-pages/man3/atoi.3.html

#### 库

标准 C 库（`libc`，`-lc`）

#### 概要

```c
#include <stdlib.h>

int atoi(const char *nptr);
long atol(const char *nptr);
long long atoll(const char *nptr);
```

glibc 的特性测试宏要求（参见 `feature_test_macros(7)`）：

```
atoll():
    _ISOC99_SOURCE
        || /* glibc <= 2.19: */ _BSD_SOURCE || _SVID_SOURCE
```

#### 描述

`atoi()` 函数将 `nptr` 指向的字符串的初始部分转换为 `int`。其行为与

```c
strtol(nptr, NULL, 10);
```

相同，不同之处在于 `atoi()` 不检测错误。

`atol()` 和 `atoll()` 函数的行为与 `atoi()` 相同，不同之处在于它们将字符串的初始部分转换为返回类型 `long` 或 `long long`。

#### 返回值

转换后的值；出错时为 0。

#### 版本

POSIX.1 未规定 `atoi()` 出错时的返回值。在 glibc、musl libc 和 uClibc 上，出错时返回 0。


--------------------------
--------------------------

--------------------------
--------------------------

## 未分类

### `cbreak`、`echo`、`halfdelay`、`intrflush`、`is_cbreak`、`is_echo`、`is_nl`、`is_raw`、`keypad`、`meta`、`nl`、`nocbreak`、`nodelay`、`noecho`、`nonl`、`noqiflush`、`noraw`、`notimeout`、`qiflush`、`raw`、`timeout`、`wtimeout`、`typeahead` — 获取和设置 `curses` 终端输入选项


#### cbreak, nocbreak

```c
int cbreak(void);
int nocbreak(void);
```

通常，终端驱动程序会缓冲输入的字符，直到输入换行或回车才将其传递给应用程序。这种规范（“cooked”）线路规程还支持软件流控制、简单的行编辑功能（字符和单词擦除，以及整行擦除或“kill”）和作业控制。

`cbreak` 将终端配置为 `cbreak mode`，该模式禁用行缓冲以及擦除和 kill 字符处理——中断、退出、挂起和流控制字符不受影响——并使用户输入的字符立即可供程序使用。

`nocbreak` 恢复规范（“cooked”）模式。


--------------------------
--------------------------