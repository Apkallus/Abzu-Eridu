[规范](https://specifications.freedesktop.org/desktop-entry/latest-single/)

[速查与示例 wiki](https://wiki.archlinux.org/title/Desktop_entries)

# 桌面条目规范

## 使用

```sh
# 创建用户桌面条目文件
touch ~/.local/share/applications/Ghidra.desktop
```

```ini
# 桌面条目文件

# 组头 #
[Desktop Entry]

# 键 #

## 必选 #

## 桌面条目类型
Type=Application

## 应用程序的特定名称
Name=Ghidra

## 可选 #

## 可执行程序，可带参数
Exec=/可执行程序绝对路径

## 在文件管理器、菜单等中显示的图标（绝对路径）
Icon=/图标绝对路径.ico

## 程序是否在终端窗口中运行（GUI 应用禁用终端）
Terminal=false
```

## 2 文件命名

桌面条目文件应具有 `.desktop` 扩展名

### 2.1 桌面文件 ID

每个表示应用程序的桌面条目都通过其*桌面文件 ID* 进行标识，该 ID 基于其文件名。

要确定桌面文件的 ID，请使其完整路径相对于安装该桌面文件的 `$XDG_DATA_DIRS` 组件，移除 `applications/` 前缀，并将 `/` 转换为 `-`。

例如，`/usr/share/applications/foo/bar.desktop` 的桌面文件 ID 为 `foo-bar.desktop`。

如果多个文件具有相同的桌面文件 ID，则使用 `$XDG_DATA_DIRS` 优先级顺序中的第一个。
> 用户路径为 `~/.local/share/applications/应用.desktop`

## 3 文件基本格式

### 3.1 注释

以 `#` 开头的行和空行被视为注释并将被忽略，但在读取和写入桌面条目文件时应保留它们。

### 3.2 组头

名称为 `groupname` 的组头是以下格式的行：

```
[groupname]
```

组名可以包含除 `[` 和 `]` 以及控制字符之外的所有 ASCII 字符。

多个组不能具有相同名称。

组头之后直到新组头之前的所有 `{key,value}` 对都属于该组。

桌面条目文件的基本格式要求存在一个名为 `Desktop Entry` 的组头。该组还应作为自动 MIME 类型检测的“魔数键”。在桌面条目文件中，此组之前不应有任何内容，但可以有一条或多条注释。

### 3.3 条目

文件中的条目是以下格式的 `{key,value}` 对：

```
Key=Value
```

等号前后的空格应被忽略；`=` 是实际分隔符。

键名中只能使用字符 `A-Za-z0-9-`。

由于大小写敏感，键 `Name` 和 `NAME` 不等价。

同一组中的多个键不能具有相同名称。不同组中的键可以具有相同名称。
