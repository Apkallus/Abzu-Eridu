https://learn.microsoft.com/zh-cn/powershell/module/microsoft.powershell.core/?view=powershell-7.6

# Microsoft.PowerShell.Core

## ForEach-Object - 对输入对象集合中的每个项执行作

https://learn.microsoft.com/zh-cn/powershell/module/microsoft.powershell.core/foreach-object?view=powershell-7.6

ScriptBlockSet (默认值) 

```powershell
ForEach-Object
    [-Process] <ScriptBlock[]>
    [-InputObject <PSObject>]
    [-Begin <ScriptBlock>]
    [-End <ScriptBlock>]
    [-RemainingScripts <ScriptBlock[]>]
    [-WhatIf]
    [-Confirm]
    [<CommonParameters>]
```


### 说明

`ForEach-Object` cmdlet 对输入对象集合中的每个项执行作。 可以通过管道将输入对象传递给 cmdlet 或使用 `InputObject` 参数指定。

从 Windows PowerShell 3.0 开始，可通过两种不同的方法来构造 `ForEach-Object` 命令。

- Scriptblock 语法  
    可以使用脚本块。 在 scriptblock 中，使用 `$_` 变量来表示当前对象。 scriptblock 是 `Process` 参数的值。 该脚本块可以包含任何 PowerShell 脚本。

    例如，以下命令获取计算机上的每个进程的 `ProcessName` 属性的值。

    ```powershell
    Get-Process | ForEach-Object {$_.ProcessName}
    ```