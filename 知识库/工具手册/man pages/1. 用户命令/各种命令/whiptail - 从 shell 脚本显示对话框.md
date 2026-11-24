https://manpages.debian.org/unstable/whiptail/whiptail.1.en.html

# `whiptail` - 从 shell 脚本显示对话框

## 概要

```sh
whiptail [ --title title ] [ --backtitle backtitle ] [ --clear ] [ --default-item string ] [ --defaultno ] [ --fb ] [ --nocancel ] [ --yes-button text ] [ --no-button text ] [ --ok-button text ] [ --cancel-button text ] [ --noitem [ ] --output-fd fd ] [ --separate-output ] [ --scrolltext ] [ --topleft ] box-options
```

## 描述

`whiptail` 是一个程序，允许你从 shell 脚本中使用对话框呈现各种问题或显示消息。目前实现了以下类型的对话框：

`yes/no` 框、`menu` 框、`input` 框、`message` 框、`text` 框、`info` 框、`checklist` 框、`radiolist` 框、`gauge` 框和 `password` 框。

## 选项

- `--clear`  
    退出时将屏幕清除为屏幕属性。如果启用了备用屏幕切换，这在 `xterm`（及其后代）中不起作用，因为在这种情况下 `slang` 会写入（并清除）备用屏幕。

- `--defaultno`  
    对话框打开时，光标位于 **No** 按钮上。

- `--default-item` `string`  
    设置菜单框中的默认项。通常框中的第一项是默认项。

- 
    ```
    --fb
    --fullbuttons
    ```
    
    使用完整按钮。（默认情况下，`whiptail` 使用紧凑按钮。）

- `--nocancel`  
    对话框将没有 **Cancel** 按钮。

- `--yes-button` `text`  
    设置 **Yes** 按钮的文本。

- `--no-button` `text`  
    设置 **No** 按钮的文本。

- `--ok-button` `text`  
    设置 **Ok** 按钮的文本。

- `--cancel-button` `text`  
    设置 **Cancel** 按钮的文本。

- `--noitem`  
    菜单、清单和单选列表部件将仅显示标签，而不显示项字符串。菜单部件仍然需要指定一些项，但清单和单选列表只期望标签和状态。

- `--notags`  
    不要在菜单、清单和单选列表部件中显示标签。

- `--separate-output`  
    对于清单部件，每次输出结果一行，且不加引号。这便于另一个程序解析。

- `--output-fd` `fd`  
    将输出定向到给定的文件描述符。大多数 `whiptail` 脚本写入标准错误，但根据你的脚本，错误消息也可能写入那里。

- `--title` `title`  
    指定要在对话框顶部显示的 `title` 字符串。

- `--backtitle` `backtitle`  
    指定要在背景顶部显示的 `backtitle` 字符串。

- `--scrolltext`  
    强制显示垂直滚动条。

- `--topleft`  
    将窗口放在左上角。

- 
    ```
    -h
    --help
    ```
    
    打印帮助消息并退出。

- 
    ```
    -v
    --version
    ```
    
    打印版本信息并退出。

### 框选项

#### `--yesno`

```
--yesno text height width
```

将显示一个大小为 `height` 行、`width` 列的 **yes/no** 对话框。由 `text` 指定的字符串显示在对话框内。如果该字符串太长，无法容纳在一行中，它将在适当位置自动分成多行。`text` 字符串还可以包含子字符串 `"\n"` 或换行符 `\n` 以显式控制换行。此对话框适用于询问需要用户回答是或否的问题。该对话框有一个 **Yes** 按钮和一个 **No** 按钮，用户可以通过按 `TAB` 键在两者之间切换。

#### `--msgbox`

```
--msgbox text height width
```

**message** 框与 **yes/no** 框非常相似。**message** 框与 **yes/no** 框的唯一区别是 **message** 框只有一个 **OK** 按钮。你可以使用此对话框显示任何消息。阅读消息后，用户可以按 `ENTER` 键，这样 `whiptail` 将退出，调用它的 shell 脚本可以继续操作。

#### `--infobox`

```
--infobox text height width
```

**info** 框基本上是一个 **message** 框。但是，在这种情况下，`whiptail` 在向用户显示消息后会立即退出。`whiptail` 退出时不会清除屏幕，因此消息将保留在屏幕上，直到调用它的 shell 脚本稍后清除它。当你想通知用户某些操作正在进行且可能需要一些时间才能完成时，这很有用。

#### `--inputbox`

```
--inputbox text height width [init]
```

**input** 框适用于询问需要用户输入字符串作为答案的问题。如果提供了 `init`，它将用于初始化输入字符串。输入字符串时，可以使用 `BACKSPACE` 键纠正输入错误。如果输入字符串长于对话框宽度，输入字段将滚动。退出时，输入字符串将打印到 `stderr`。

#### `--passwordbox`

```
--passwordbox text height width [init]
```

**password** 框类似于输入框，只是用户输入的文本不会显示。这在提示输入密码或其他敏感信息时很有用。请注意，如果在 `init` 中传递了任何内容，它将在系统进程表中对随意窥探者可见。此外，向用户提供他们无法看到的默认密码会让他们非常困惑。由于这些原因，强烈不建议使用 `init`。

#### `--textbox`

```
--textbox file height width
```

**text** 框允许你在对话框中显示文本文件的内容。它就像一个简单的文本文件查看器。用户可以使用大多数键盘上可用的 `UP/DOWN`、`PGUP/PGDN` 和 `HOME/END` 键在文件中移动。如果行太长而无法在框中显示，可以使用 `LEFT/RIGHT` 键水平滚动文本区域。为了方便，还提供了向前和向后搜索功能。

#### `--menu`

```
--menu text height width menu-height [ tag item ] ...
```

顾名思义，**menu** 框是一种对话框，可用于以菜单形式呈现选项列表供用户选择。每个菜单项由一个 `tag` 字符串和一个 `item` 字符串组成。`tag` 给该项一个名称，以区别于菜单中的其他项。`item` 是该条目所代表选项的简短描述。用户可以通过按 `UP/DOWN` 键、以 `tag` 的首字母作为热键在菜单项之间移动。一次在菜单中显示 `menu-height` 个条目，但如果条目更多，菜单将滚动。当 `whiptail` 退出时，所选菜单项的 `tag` 将打印到 `stderr`。

#### `--checklist`

```
--checklist text height width list-height [ tag item status ] ...
```

**checklist** 框与 **menu** 框相似，因为以菜单形式呈现多个条目。你可以使用 `SPACE` 键选择或取消选择项。每个条目的初始开/关状态由 `status` 指定。退出时，那些被打开的条目的 `tag` 字符串列表将打印到 `stderr`。

#### `--radiolist`

```
--radiolist text height width list-height [ tag item status ] ...
```

**radiolist** 框与 **menu** 框相似。唯一区别是你可以通过将某个条目的 `status` 设置为 `on` 来指示当前选中哪个条目。

#### `--gauge`

```
--gauge text height width percent
```

**gauge** 框在框底部显示一个仪表。该仪表指示百分比。新的百分比从标准输入读取，每行一个整数。仪表会更新以反映每个新百分比。如果 `stdin` 是 `XXX`，则接下来的第一行是百分比，后续行直到另一个 `XXX` 用于新提示。当在 `stdin` 上到达 `EOF` 时，gauge 退出。

## 说明

`whiptail` 将以短横线 `-` 开头的参数解释为参数。为避免这种情况，并让例如菜单框项中的某些文本以短横线开头，`whiptail` 遵循 `getopt` 约定，接受特殊参数 `--`，这意味着后续所有带短横线的参数都按原样处理，而不会被解析为选项。

如果指定的 `height`、`width` 或 `menu/list-height` 为零，`whiptail` 将按需增加这些值，以显示所有信息。

## 诊断

如果通过按下 **Yes** 或 **OK** 按钮退出 `whiptail`，退出状态为 0；如果按下 **No** 或 **Cancel** 按钮，退出状态为 1。否则，如果 `whiptail` 内部发生错误，或通过按下 `ESC` 键退出 `whiptail`，退出状态为 255。

## 作者

基于由以下人员编写的 “dialog(1)” 手册页：

Savio Lam (lam836@cs.cuhk.hk) - 版本 0.3

Stuart Herbert (S.Herbert@sheffield.ac.uk) - 版本 0.4 的补丁

whiptail 的修改者：

Enrique Zanardi (ezanard@debian.org)

Alastair McKinstry (mckinstry@debian.org)