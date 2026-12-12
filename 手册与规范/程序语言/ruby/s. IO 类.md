## IO 类

https://docs.ruby-lang.org/en/master/IO.html

### Public Class Methods

#### read() → string or nil 

```rb
read(path, length = nil, offset = 0, **opts) → string or nil 
```

打开流，读取并返回部分或全部内容，然后关闭流；如果未读取任何字节，则返回 `nil`。
> 使用 `File` 类

#### close_on_exec = bool → true or false 

```rb
close_on_exec = bool → true or false 
```

自 Ruby 2.0.0 起，Ruby 默认会为所有文件描述符设置 `close-on-exec` 标志，因此您无需自行设置。此外，如果其他线程使用了 `fork()` 和 `exec()`（例如通过 `system()` 方法），则取消 `close-on-exec` 标志可能导致文件描述符泄漏。如果您确实需要将文件描述符继承给子进程，请使用 `spawn()` 的参数，例如 `fd=>fd`。
> 设置 false 以确保 fd 不被关闭