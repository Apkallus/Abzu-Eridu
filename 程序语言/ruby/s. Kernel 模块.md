
# Kernel 模块

https://docs.ruby-lang.org/en/master/Kernel.html

## Public Class Methods

### puts() → nil 

```rb
puts(*objects) → nil 
```

等效于

```rb
$stdout.puts(objects)
```

### exec()

```rb
exec([env, ] command_line, options = {})
exec([env, ] exe_path, *args, options = {})
```

通过以下方式替换当前进程： 
- 将字符串 `command_line` 传递给 `shell`。 
- 调用位于 `exe_path` 的可执行文件。

```rb
# 两种特权 shell 形式
# 传递到 shell
exec '/bin/bash -p'
# 调用可执行文件
exec '/bin/bash', '-p'
```