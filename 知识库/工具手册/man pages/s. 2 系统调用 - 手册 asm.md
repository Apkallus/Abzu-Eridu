# 系统调用

## rename、renameat、renameat2 - 更改文件的名称或位置

https://man7.org/linux/man-pages/man2/rename.2.html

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

## unlink、unlinkat - 删除一个名称，可能还会删除该名称所引用的文件

https://man7.org/linux/man-pages/man2/unlink.2.html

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

## exit - 终止调用线程

- https://man7.org/linux/man-pages/man2/exit.2.html
- https://syscall.sh/x64/exit/

### 库

标准 C 库（`libc`，`-lc`）

### 概要

```c
#include <sys/syscall.h>  /* SYS_* 常量的定义 */
#include <unistd.h>

[[noreturn]] long syscall(SYS_exit, int status);
```

```asm
mov rdi, 0
mov rax, 60
syscall
```

### 描述

`exit()` 终止调用线程。

与 “_exit(3)” 相比，`exit()` 系统调用仅终止调用线程；仅当这是线程组中的最后一个线程时，才会执行诸如重新设置子进程的父进程或将 `SIGCHLD` 发送给父进程等操作。

### 返回值

`exit()` 不会返回。
