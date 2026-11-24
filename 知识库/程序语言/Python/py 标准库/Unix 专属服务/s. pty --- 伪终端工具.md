https://docs.python.org/zh-cn/3/library/pty.html

# pty --- 伪终端工具

pty 模块定义了一些处理“伪终端”概念的操作：启动另一个进程并能以程序方式在其控制终端中进行读写。

可用性: Unix.

## pty.spawn()

```py
pty.spawn(argv[, master_read[, stdin_read]])
```

生成一个进程，并将其控制终端连接到当前进程的标准 io。这常被用来应对坚持要从控制终端读取数据的程序。在 `pty` 背后生成的进程预期最终将会终止，而且当它终止时 `spawn` 将会返回。

将当前进程的 `STDIN` 拷贝到子进程并将从子进程接收的数据拷贝到当前进程的 `STDOUT` 的循环。如果当前进程的 `STDIN` 关闭则它不会向子进程发信号。

`argv: str | Iterable[str]`
- 单参数字符串，或多参数迭代


