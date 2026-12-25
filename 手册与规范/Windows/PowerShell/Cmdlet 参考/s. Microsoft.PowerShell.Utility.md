https://learn.microsoft.com/zh-cn/powershell/module/microsoft.powershell.utility/?view=powershell-7.6

# Microsoft.PowerShell.Utility

## Measure-Object

https://learn.microsoft.com/zh-cn/powershell/module/microsoft.powershell.utility/measure-object?view=powershell-7.6

计算对象的数值属性，以及字符串对象（如文本文件）中的字符、字词和行。

### 语法

GenericMeasure (默认值) 

```powershell
Measure-Object
    [[-Property] <PSPropertyExpression[]>]
    [-InputObject <PSObject>]
    [-StandardDeviation]
    [-Sum]
    [-AllStats]
    [-Average]
    [-Maximum]
    [-Minimum]
    [<CommonParameters>]
```

TextMeasure 

```powershell
Measure-Object
    [[-Property] <PSPropertyExpression[]>]
    [-InputObject <PSObject>]
    [-Line]
    [-Word]
    [-Character]
    [-IgnoreWhiteSpace]
    [<CommonParameters>]
```

### 使用

```powershell
# 统计文件或命令行数
(Get-Content "file" | Measure-Object -Line).Lines
```

### 说明

`Measure-Object` cmdlet 计算某些类型的对象的属性值。 `Measure-Object` 根据命令中的参数执行三种类型的度量。

### 参数

- `-Line`  
    指示 cmdlet 对输入对象中的行数进行计数。
