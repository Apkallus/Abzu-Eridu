## passwd - 密码文件

https://man7.org/linux/man-pages/man5/passwd.5.html

`/etc/passwd` 文件是一个文本文件，用于描述系统的用户登录账户。它应对所有用户允许读权限（许多工具，如 [`ls(1)`] 用它把用户 ID 映射到用户名），但只对超级用户允许写权限。

文件的每一行描述单个用户，并包含七个以冒号分隔的字段：

```text
name:password:UID:GID:GECOS:directory:shell

root:x:0:0:root:/root:/bin/bash
```

> 当 `/etc/passwd` 拥有哈希密码而不为`x`时，将直接使用 `passwd` 而避免访问 `shadow`
> DES 哈希密码 `U6aMy0wojraho` 按下回车即登录


`$1$foo$3858f62230ac3c915f300c664312c63f`

## crypt(3) 

https://www.man7.org/linux/man-pages/man3/crypt.3.html

如果 `salt` 是以字符 `$id$` 开头、后跟可选以 `$` 结尾的字符串的字符串，则结果形式为：

```
$id$salt$hashed
```

## crypt(5)

https://man.archlinux.org/man/crypt.5.en

包含详细格式

### md5crypt

基于 MD5 算法的哈希

- 前缀  
    `$1$`

- 散列口令格式  
    `\$1\$[^$:\n]{1,8}\$[./0-9A-Za-z]{22}`

- 哈希大小  
    128 位

- 盐大小  
    6 到 48 位

- 处理成本参数  
    1000

## openssl-passwd - 计算口令散列

https://docs.openssl.org/master/man1/openssl-passwd/

```sh
# passwd 的 md5 加盐哈希，盐值为 foo，密码为 bar
openssl passwd -1 -salt foo bar
# $1$foo$te5SBM.7C25fFDu6bIRbX1
```