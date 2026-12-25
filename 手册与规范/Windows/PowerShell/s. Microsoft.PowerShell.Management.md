https://learn.microsoft.com/zh-cn/powershell/module/microsoft.powershell.management/?view=powershell-7.6

# Microsoft.PowerShell.Management

本部分包含随 PowerShell `Microsoft.PowerShell.Management` 模块一起安装的 cmdlet 的帮助主题。 管理模块包含 cmdlet，可帮助你在 PowerShell 中管理 Windows。

## Get-Content - 获取位于指定位置的项的内容

https://learn.microsoft.com/zh-cn/powershell/module/microsoft.powershell.management/get-content?view=powershell-7.6

```powershell
Get-Content
    [-Path] <String[]>
    [-ReadCount <Int64>]
    [-TotalCount <Int64>]
    [-Tail <Int32>]
    [-Filter <String>]
    [-Include <String[]>]
    [-Exclude <String[]>]
    [-Force]
    [-Credential <PSCredential>]
    [-Delimiter <String>]
    [-Wait]
    [-Raw]
    [-Encoding <Encoding>]
    [-AsByteStream]
    [-Stream <String>]
    [<CommonParameters>]
```

### 说明

`Get-Content` cmdlet 获取路径所指定位置的项的内容，例如文件中的文本或函数的内容。 对于文件，内容是逐行读取的，并返回一个对象集合，每个对象表示一行内容。

从 PowerShell 3.0 开始，Get-Content 还可以从项的开头或末尾获取指定的行数。

### 示例

```powershell
# 获取文本文件的内容
Get-Content -Path 路径
```

### 参数

- `-Path`  
    指定 `Get-Content` 获取内容的项的路径。 允许使用通配符。 路径必须是项的路径，而不是容器的路径。 例如，必须指定一个或多个文件的路径，而不是目录的路径。