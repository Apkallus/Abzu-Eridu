https://docs.python.org/zh-cn/3/library/os.html

# os --- 多种操作系统接口

本模块提供了一种使用与操作系统相关的功能的便捷式途径。 

- ```os.walk()``` 
    递归遍历目录
    ```python
    for dirpath, dirnames, filenames in os.walk(path):
        for filename in filenames:
    ```
    ```Iterator[tuple[AnyStr@walk, list[AnyStr@walk], list[AnyStr@walk]]]```
    迭代器返回的三元组均为字符串或字符串列表，搭配 ```os.path.join()``` 拼接路径

- `os.path.join('路径1','路径2','路径N')`
    拼接路径  
    在非空参数间添加路径分隔符号。  
    路径可为目录或文件名，可为仅最后一个生效的绝对路径

- `os.path.relpath(path, startPath)`
    计算基于起始路径的相对路径

- `os.path.dirname(path)`
    返回路径名 path 的目录名

- `os.path.abspath(path)`
    返回路径名 path 的规范化绝对化版本。

- `os.urandom(n)`
    随机字节生成。  
    `secrets.token_bytes(n)` 为对应的安全封装函数

- `os.symlink(src, dst)`
    创建符号链接

- `os.remove(path)`
    删除指定路径的文件。如果指定的路径是一个目录，将抛出OSError。

- `os.rename("old_name.txt", "new_name.txt")`
    重命名文件或目录。src 是原始路径，dst 是新的路径。

- `os.mkdir(path[, mode])`
    以数字权限模式创建目录（单级目录）

- `os.makedirs()`
    创建多级目录，并可设置 `exist_ok=True` 以忽略目录已存在的报错

- `os.open(path, flags, mode=0o777, *, dir_fd=None)`
    打开文件 path，根据 flags 设置各种标志位，并根据 mode 设置其权限状态。当计算 mode 时，会首先根据当前 umask 值将部分权限去除。本方法返回新文件的描述符。新的文件描述符是 不可继承 的。
    - 例 `os.open("example.txt", os.O_RDWR)`



- `os.pread(fd, n, offset, /)`
    从文件描述符 `fd` 的偏移位置 `offset` 处最多读取 `n` 个字节，且不改变文件偏移量。
    返回包含读取字节的字节串。如果已到达 `fd` 所指向文件的末尾，则返回空字节对象。

- `os.pwrite(fd, str, offset, /)`
    将 str 中的字节串 (bytestring) 写入文件描述符 fd 的偏移位置 offset 处，保持文件偏移量不变。
    
- `os.truncate(path, length)`
    截断 path 对应的文件，以使其最大为 length 字节。
    本函数支持 指定文件描述符为参数。

- `os.dup(fd)`
    得到 fd 的副本

- `os.set_inheritable(fd, inheritable)`
    设置指定文件描述符的“可继承”标志位（为布尔值）。

    文件描述符的继承:
    每个文件描述符都有一个 "inheritable"（可继承）标志位，该标志位控制了文件描述符是否可以由子进程继承。从 Python 3.4 开始，由 Python 创建的文件描述符**默认是不可继承的**。

- `os.fork()` 
    创建子进程

    ```py

    print("before fork")
    pid = os.fork()

    if pid == 0:
        print("child in")
        # child

        pass

        print("child out")
        os._exit(0)

    elif pid > 0:
        print("parent in")
        # parent

            pass

        print("parent out, start wait")
        os.waitpid(pid, 0) # 或子进程持续运行，直到父进程使用 os.kill(pid, 9)
        print("parent wait end")
    ```
- `os.wait()`
    等待子进程的完成

- `os._exit(n)`
    以状态码 `n` **退出进程**，不调用清理处理程序，也不刷新 stdio 缓冲区等。

    **注意** 退出的标准方式是 `sys.exit(n)`。`_exit()` 通常只应在 `fork()` 之后的子进程中使用。

    以下退出代码已被定义，可与 `_exit()` 一起使用（尽管并非必须）。这些退出代码通常用于用 Python 编写的系统程序，例如邮件服务器的外部命令投递程序。

- `os.environ` 查看环境变量
    - `os.environ['SUDO_USER']`


- `os.name`  
    导入的依赖特定操作系统的模块的名称。以下名称目前已注册: 'posix', 'nt', 'java'.

## 文件描述符操作

### os.write()

```py
os.write(fd, str, /)
```

将 `str` 中的字节串 `bytestring` 写入文件描述符 `fd`。

返回实际写入的字节数。
> 或短写，仅写入一部分。需循环写入

### os.writev()

```py
os.writev(fd, buffers, /)
```

将缓冲区 `buffers` 的内容写入文件描述符 `fd`。缓冲区 `buffers` 必须是由 “字节类对象” 组成的序列。缓冲区以数组顺序处理。先写入第一个缓冲区的全部内容，再写入第二个缓冲区，照此继续。

返回实际写入的字节总数。

操作系统可能对允许使用的缓冲区数量有限制（使用 `sysconf()` 获取 `'SC_IOV_MAX'` 值）。

可用性: Unix.

### os.isatty()

```py
os.isatty(fd, /)
```

如果文件描述符 `fd` 打开且已连接至 `tty` 设备（或类 `tty` 设备），返回 `True`，否则返回 `False`。

> 在调用 tty、termios 模块前，查看当前 fd 是否对应 tty

### os.lseek

```py
os.lseek(fd, pos, whence, /)
```
> 对应 python 内置 `open` 函数打开的文件对象中的 `f.seek()`

将文件描述符 `fd` 的当前位置设置为由 `whence` 调整后的位置 `pos`，并返回相对于文件开头的新位置（以字节为单位）。`whence` 的有效取值包括：

- `SEEK_SET` 或 `0` – 相对于文件开头设置 `pos`
- `SEEK_CUR` 或 `1` – 相对于当前文件位置设置 `pos`
- `SEEK_END` 或 `2` – 相对于文件末尾设置 `pos`
- `SEEK_HOLE` – 将 `pos` 设置为相对于 `pos` 的下一个数据空洞位置
- `SEEK_DATA` – 将 `pos` 设置为相对于 `pos` 的下一个数据位置

### os.dup2()

```py
os.dup2(fd, fd2, inheritable=True)
```

把文件描述符 `fd` 复制为 `fd2`，必要时先关闭后者。返回 `fd2`。新的文件描述符默认是 *可继承的*，除非在 `inheritable` 为 `False` 时，是不可继承的。

### 查询终端的尺寸

####  os.get_terminal_size()

```py
os.get_terminal_size(fd=STDOUT_FILENO, /)
```

返回终端窗口的尺寸，格式为 `(columns, lines)`，它是类型为 `terminal_size` 的元组。

可选参数 `fd` （默认为 `STDOUT_FILENO` 或标准输出）指定应查询的文件描述符。

作为常规使用的高阶函数 `shutil.get_terminal_size()` 的底层实现

可用性: Unix, Windows.

## 进程管理

下列函数可用于创建和管理进程。

所有 [`exec*`] 函数都接受一个参数列表，用来给新程序加载到它的进程中。在所有情况下，传递给新程序的第一个参数是程序本身的名称，而不是用户在命令行上输入的参数。对于 C 程序员来说，这就是传递给 `main()` 函数的 `argv[0]`。例如，`os.execv('/bin/echo', ['foo', 'bar'])` 只会在标准输出上打印 `bar`，而 `foo` 会被忽略。

#### os.system()

```py
os.system(command)
```

在子外壳程序中执行此命令（一个字符串）。 这是通过调用标准 C 函数 `system()` 来实现的，并受到同样的限制。 对 `sys.stdin` 的更改等不会反映在所执行命令的环境中。 如果 `command` 生成了任何输出，它将被发送到解释器的标准输出流。

#### os.popen() —— 打开一个通往或接受命令 `cmd` 的管道 —— 已废弃

```py
os.popen(cmd, mode='r', buffering=-1)
```

打开一个通往或接受命令 `cmd` 的管道。

> `popen()` 是针对 [`subprocess.Popen`] 的简单包装器。使用 `subprocess.Popen` 或 `subprocess.run()` 来控制编码格式等选项。


#### os.uname()

返回当前操作系统的标识信息。 返回值是一个 `uname_result`。

在 macOS、iOS 和 Android 上，这将返回 “内核” 名称和发行版本

#### os.exec*() - 执行族

```py
os.execl(path, arg0, arg1, ...)
os.execle(path, arg0, arg1, ..., env)
os.execlp(file, arg0, arg1, ...)
os.execlpe(file, arg0, arg1, ..., env)
os.execv(path, args)
os.execve(path, args, env)
os.execvp(file, args)
os.execvpe(file, args, env)
```

这些函数都将执行一个新程序，以替换当前进程。它们没有返回值。在 Unix 上，新程序会加载到当前进程中，且进程号与调用者相同。过程中的错误会被报告为 `OSError` 异常。

当前进程会被立即替换。 打开的文件对象和描述符都不会刷新

`exec*` 函数的变体中
- 如果在编写代码时形参数量是固定的，则 `l` 变体可能是最方便的；单个形参简单地作为传给 `execl*()` 函数的额外形参即可。 
- 当形参数量可变时则 `v` 变体更为好用，参数将以列表或元组的形式作为 `args` 形参传入。 

对于以 `p` 结尾的的变体形式，将使用 `PATH` 环境变量来定位程序 `file`。

对于以 `e` 结尾的变体形式，`env` 参数是一个映射，用于定义新进程的环境变量（代替当前进程的环境变量）。而其他函数会将当前进程的环境变量过继给新进程。
