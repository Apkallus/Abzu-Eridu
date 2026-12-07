[官网文档](https://www.perl.org/docs.html)

## 命令行

```sh
perl [ -gsTtuUWX ] [ -h?v ] [ -V[:configvar] ] [ -cw ] [ -d[t][:debugger] ] [ -D[number/list] ] [ -pna ] [ -Fpattern ] [ -l[octal] ] [ -0[octal/hexadecimal] ] [ -Idir ] [ -m[-]module ] [ -M[-]'module...' ] [ -f ] [ -C [number/list] ] [ -S ] [ -x[dir] ] [ -i[extension] ] [ [-e|-E] 'command' ] [ -- ] [ programfile ] [ argument ]...
```

示例

```sh
# 打印文件
perl -ne 'print' /flag
perl -e 'while (<>) { print }' /flag
```

```sh
# 获取 shell，需设置环境路径
perl -e '$ENV{PATH}=""; exec "/bin/bash","-p"'
perl -e '$ENV{PATH}="/bin:/usr/bin"; exec "/bin/bash", "-p"'
```



- `-n`  
    将代码放入到 while 循环内

- `-e, -E 'code'`  
    执行 perl 代码


## 变量

https://perldoc.perl.org/variables

- `$ARG, $_`  
    默认的输入和模式搜索空间

    ```pl
    while (<>) {...}    # equivalent only in while!
    while (defined($_ = <>)) {...}
    ```

    一批函数默认使用 `$_` 作为参数

## 运算符

https://perldoc.perl.org/perlop

- `<>`  
    用于从文件句柄输入记录。

    空文件句柄 `<>`（有时称为菱形操作符）具有特殊功能：它可以用来模拟 sed 和 awk 的行为，以及任何其他接受文件名列表的 Unix 过滤程序，对来自所有文件的每一行输入进行相同处理。`<>` 的输入可以来自标准输入，也可以来自命令行中列出的每个文件。

## 安全

https://perldoc.perl.org/perlsec

### 清理路径

对于 `Insecure $ENV{PATH}` 需设置 `$ENV{'PATH'}` 为安全的绝对路径或清空

## tbd

- 管道符 `|`
    `open` 函数的第二个参数添加前置或后置管道符时将其余参数转为命令
    [图书](https://docstore.mik.ua/orelly/perl3/prog/ch16_03.htm#:~:text=Perl%27s%20open%20function%20opens%20a%20pipe%20instead%20of,pipe%20symbol%20to%20the%20second%20argument%20to%20open.)

