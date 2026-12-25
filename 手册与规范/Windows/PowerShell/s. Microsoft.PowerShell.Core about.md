# about

https://learn.microsoft.com/zh-cn/powershell/module/microsoft.powershell.core/about/about?view=powershell-7.6

## about_Arrays - 描述数组，用于存储项集合的数据结构

https://learn.microsoft.com/zh-cn/powershell/module/microsoft.powershell.core/about/about_arrays?view=powershell-7.6

数组是一种数据结构，旨在存储项集合。这些项可以是同一类型或不同类型的。

### 创建和初始化数组

若要创建和初始化数组，请将多个值分配给变量。 数组中存储的值用逗号 `,` 分隔，并用赋值运算符 `=` 分隔变量名。

以使用范围运算符 `..` 创建和初始化数组。 

### 数组的属性

#### Count、Length 或 LongLength - 指示数组中包含的项数

- `Count`  
    用于确定任何集合中项数的最常见属性，而不仅仅是数组。 它是 `[int32]` 类型值。 在 Windows PowerShell 5.1（及更早版本）中 `CountLength` 别名属性。
    > `(Get-Content "f.txt").Count` 统计文件或命令行数