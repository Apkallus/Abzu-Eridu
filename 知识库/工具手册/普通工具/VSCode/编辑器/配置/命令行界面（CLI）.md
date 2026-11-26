https://code.visualstudio.com/docs/configure/command-line

> AI 代理：有关文档发现和导航，请参阅“llms.txt”。

# 命令行界面（CLI）

Visual Studio Code 内置了强大的命令行界面，可让你控制编辑器的启动方式。你可以通过命令行选项（开关）打开文件、安装扩展、更改显示语言以及输出诊断信息。

![命令行示例](images/command-line/hero.png)

如果你要查找如何在 VS Code 内运行命令行工具，请参阅“集成终端”。

## 命令行帮助

要获取 VS Code 命令行界面的概览，请打开终端或命令提示符并输入 `code --help`。你将看到版本、用法示例以及命令行选项列表。

![命令行帮助](images/command-line/command-line-help.png)

## 从命令行启动

你可以从命令行启动 VS Code，以快速打开文件、文件夹或项目。通常，你会在某个文件夹的上下文中打开 VS Code。为此，请在打开的终端或命令提示符中导航到项目文件夹，然后输入 `code .`：

![启动 VS Code](images/command-line/launch-vscode.png)

> [!NOTE]
> 在 macOS 上，首先运行 `Shell Command: Install 'code' and optionally 'copilot' commands in PATH`，将 VS Code 可执行文件添加到 `PATH` 环境变量中。安装 GitHub Copilot CLI 是可选的。请阅读“macOS 命令行设置说明”以获取帮助。

Windows 和 Linux 安装应将 VS Code 二进制文件位置添加到系统路径中。如果不是这样，你可以手动将该位置添加到 `Path` 环境变量（Linux 上为 `$PATH`）。例如，在 Windows 上，默认的 VS Code 二进制文件位置是 `AppData\Local\Programs\Microsoft VS Code\bin`。要查看特定于平台的设置说明，请参阅“安装”。

> [!NOTE]
> 如果你使用的是 VS Code “Insiders”预览版，请使用 `code-insiders` 启动 Insiders 版本。

## 核心 CLI 选项

以下是通过 `code` 在命令行启动 VS Code 时可以使用的可选参数：

参数, 描述

- `-h` 或 `--help`  
    打印用法

- `-v` 或 `--version`  
    打印 VS Code 版本（例如 1.22.2）、GitHub 提交 ID 和体系结构（例如 x64）。

- `-n` 或 `--new-window`  
    打开新的 VS Code 会话，而不是恢复上一个会话（默认）。

- `-r` 或 `--reuse-window`  
    强制在最后一个活动窗口中打开文件或文件夹。

- `-`  
    从 stdin 读取并在 VS Code 中打开（例如 `echo Hello World | code.exe -`）。

- `-g` 或 `--goto`  
    与 `file:line{:character}` 一起使用时，在指定行和可选字符位置打开文件。提供此参数是因为某些操作系统允许文件名中包含 `:`。

- `-d` 或 `--diff <file1> <file2>`  
    打开文件差异编辑器。需要两个文件路径作为参数。

- `-m` 或 `--merge <path1> <path2> <base> <result>`  
    通过提供文件的两个修改版本的路径、两个修改版本的共同来源以及用于保存合并结果的输出文件来执行三方合并。

- `-w` 或 `--wait`  
    等待文件关闭后再返回。

- `--locale <locale>`  
    设置 VS Code 会话的“显示语言”（区域设置）（例如 `en-US` 或 `zh-TW`）。

![使用区域设置启动](images/command-line/launch-locale.png)

## 打开文件和文件夹

有时你会想要打开或创建文件。如果指定的文件不存在，VS Code 会为你创建它们以及任何新的中间文件夹：

```sh
code index.html style.css documentation\readme.md
```

对于文件和文件夹，你都可以使用绝对路径或相对路径。相对路径相对于你运行 `code` 时命令提示符的当前目录。

如果你在命令行中指定多个文件，VS Code 只会打开单个实例。

如果你在命令行中指定多个文件夹，VS Code 会创建一个包含每个文件夹的“多根工作区”。

参数, 描述

- `file`  
    要打开的文件名。如果文件不存在，它将被创建并标记为已编辑。你可以通过用空格分隔每个文件名来指定多个文件。

- `file:line[:character]`  
    与 `-g` 参数一起使用。要在指定行和可选字符位置打开的文件名。

- `folder`  
    要打开的文件夹名。你可以指定多个文件夹，并会创建一个新的“多根工作区”。

- `--skip-add-to-recently-opened`  
    阻止将打开的文件和文件夹添加到最近打开列表中。

![转到行和列](images/command-line/goto-line-column.png)

## 选择配置文件

你可以通过 `--profile` 命令行界面选项，使用特定“配置文件”启动 VS Code。在 `--profile` 参数后传递配置文件名称，并使用该配置文件打开文件夹或工作区。下面的命令行使用 "Web Development" 配置文件打开 `web-sample` 文件夹：

`code ~/projects/web-sample --profile "Web Development"`

如果指定的配置文件不存在，则会创建一个具有给定名称的新空配置文件。

## 使用扩展

你可以从命令行安装和管理 VS Code “扩展”。

参数, 描述

- `--install-extension <extension-id> | <extension-vsix-path>`  
    安装或更新扩展。提供完整扩展名 `publisher.extension` 或 VSIX 文件路径作为参数。要安装特定版本，请追加 `@{version}`。例如：`vscode.csharp@1.2.3`。使用 `--force` 参数可避免提示。使用 `--profile` 参数可为特定配置文件安装。

- `--uninstall-extension <extension-id>`  
    卸载扩展。提供完整扩展名 `publisher.extension` 作为参数。使用 `--profile` 参数可为特定配置文件卸载。

- `--disable-extensions`  
    禁用所有已安装的扩展。扩展仍会在扩展视图的 **已禁用** 部分中可见，但永远不会被激活。

- `--list-extensions`  
    列出已安装的扩展。`--profile` 参数可用于列出特定配置文件的扩展。

- `--show-versions`  
    在使用 `--list-extensions` 时显示已安装扩展的版本。

- `--enable-proposed-api <ext>`  
    为扩展启用提议的 API 功能。提供完整扩展名 `publisher.extension` 作为参数。

- `--update-extensions`  
    更新已安装的扩展并退出。

![安装扩展](images/command-line/install-extension.png)

## 从命令行启动聊天

你可以使用 VS Code CLI 中的 `chat` 子命令直接从命令行启动聊天会话。这使你能够在当前工作目录中通过提供的提示打开聊天会话。

例如，以下命令为当前目录打开聊天，并询问 "Find and fix all untyped variables"：

```sh
code chat Find and fix all untyped variables
```

`chat` 子命令具有以下命令行选项：

- `-m`, `--mode <mode>`  
    用于聊天会话的自定义代理。可用选项：`ask`、`edit`、`agent` 或自定义代理的标识符。默认为 `agent`。

- `-a`, `--add-file <path>`  
    将文件作为上下文添加到聊天会话。

- `--maximize`  
    最大化聊天会话视图。

- `-r`, `--reuse-window`  
    使用最后一个活动窗口进行聊天会话。

- `-n`, `--new-window`  
    为聊天会话打开一个空窗口。

`chat` 子命令还支持通过在命令末尾传递 `-` 来从 `stdin` 管道输入。例如：

```sh
python app.py | code chat why does it fail -
```

## 高级 CLI 选项

有多个 CLI 选项有助于重现错误和高级设置。

参数, 描述

- `--extensions-dir <dir>`  
    设置扩展的根路径。  
    在“便携模式”中会被 `data` 文件夹覆盖。

- `--user-data-dir <dir>`  
    指定保存用户数据的目录。可用于运行多个具有独立环境、设置和扩展的隔离 VS Code 实例。在以 root 身份运行时也很有用。  
    在“便携模式”中会被 `data` 文件夹覆盖。

- `-s`, `--status`  
    打印进程使用情况和诊断信息。

- `-p`, `--performance`  
    启动时启用 `Developer: Startup Performance` 命令。

- `--disable-gpu`  
    禁用 GPU 硬件加速。

- `--verbose`  
    打印详细输出（隐含 `--wait`）。

- `--prof-startup`  
    在启动期间运行 CPU 探查器。

- `--upload-logs`  
    将当前会话的日志上传到安全端点。

- `--remote <authority>`  
    连接到远程开发环境。`authority` 指定“WSL”（`wsl+<distro name> <path in WSL>`）或“SSH”（`ssh-remote+<remote_server> <path on remote>`）的远程连接。

**多根工作区**

- `--add <dir>`  
    将文件夹添加到多根工作区的最后一个活动窗口。

- `--remove <dir>`  
    从多根工作区的最后一个活动窗口中移除文件夹。

## 隔离 VS Code 实例

默认情况下，VS Code 实例通过以下方式共享环境变量：

- 如果这是第一个 VS Code 实例，则从父进程继承环境变量。
- 如果这不是第一个 VS Code 实例，则从已在运行的 VS Code 实例继承环境变量。

当你需要为不同项目或构建配置使用不同环境变量时，此行为可能会导致问题。例如，如果你正在处理两个需要不同版本 Node.js 或不同 `PATH` 设置的项目。

要使用单独的环境变量运行 VS Code 实例，请使用 `--user-data-dir` 选项为每个实例指定唯一的用户数据目录：

```sh
# 具有自己环境的第一个实例
code ~/project1 --user-data-dir ~/vscode-data-project1

# 具有不同环境的第二个实例
code ~/project2 --user-data-dir ~/vscode-data-project2
```

每个使用不同 `--user-data-dir` 的实例都会维护自己的：

- 环境变量
- 设置和首选项
- 已安装的扩展
- UI 状态和布局

> [!NOTE]
> 使用 `--user-data-dir` 时，你需要为每个用户数据目录重新安装扩展，因为扩展是单独存储的。

## 创建远程隧道

VS Code 与其他“远程环境”集成，从而变得更加强大和灵活。我们的目标是提供一种连贯的体验，让你通过一个统一的 CLI 管理本地和远程计算机。

Visual Studio Code [Remote - Tunnels](https://marketplace.visualstudio.com/items?itemName=ms-vscode.remote-server) 扩展可让你通过安全隧道连接到远程计算机，例如台式 PC 或 VM。隧道可安全地将数据从一个网络传输到另一个网络。然后，你可以从任何位置安全地连接到该计算机，而无需 SSH。

我们已在 `code` CLI 中内置了在远程计算机上启动隧道的功能。你可以运行：

```sh
code tunnel
```

以在远程计算机上创建隧道。你可以通过 Web 或桌面 VS Code 客户端连接到该计算机。

你可以通过运行 `code tunnel -help` 查看其他隧道命令：

![隧道帮助 CLI 命令的输出](images/command-line/tunnel-help.png)

由于你可能需要在无法安装 VS Code Desktop 的远程计算机上运行 CLI，因此 CLI 也可在“VS Code 下载页面”上独立安装。

有关远程隧道的更多信息，你可以查看“远程隧道文档”。

## 使用 URL 打开 VS Code

你还可以使用平台的 URL 处理机制打开项目和文件。使用以下 URL 格式来：

打开项目

```sh
vscode://file/{full path to project}/

vscode://file/c:/myProject/
```

打开文件

```sh
vscode://file/{full path to file}

vscode://file/c:/myProject/package.json
```

打开文件并定位到行和列

```sh
vscode://file/{full path to file}:line:column

vscode://file/c:/myProject/package.json:5:10
```

打开设置编辑器

```sh
vscode://settings/{setting-id}

vscode://settings/editor.wordWrap
```

克隆 Git 仓库

```sh
vscode://vscode.git/clone?url={url-encoded repository URL}

vscode://vscode.git/clone?url=https%3A%2F%2Fgithub.com%2Fmicrosoft%2Fvscode.git
```

在扩展视图中打开扩展

```sh
vscode:extension/{publisher}.{extensionName}

vscode:extension/ms-python.python
```

向扩展发送请求（URI 处理程序）

扩展可以使用 `vscode.window.registerUriHandler` API 注册自定义 URI 处理程序，以处理来自外部网站或工具的传入深层链接，例如 OAuth 身份验证回调。URL authority 与扩展 ID（`{publisher}.{extensionName}`）匹配：

```sh
vscode://{publisher}.{extensionName}/{path}?{query}

vscode://vscode-samples.uri-handler-sample/hello?name=world
```

在“扩展 API 文档”中详细了解如何注册 URI 处理程序。

打开远程资源

```sh
vscode://vscode-remote/{remoteName}+{authority}/{path}
```

例如，在远程工作区中打开远程 SSH 主机或容器路径。

### 准备新的代理会话草稿

使用 `agents/new` URL 打开 Agents 窗口，并准备好可供审阅的提示和工作区：

```text
vscode://agents/new?prompt=<url-encoded-prompt>&workspace=<url-encoded-folder-uri>
```

两个查询参数都是可选的：

- `prompt` 将解码后的文本添加到 **新建会话** 编辑器中。
- `workspace` 选择会话的文件夹 URI。如果省略此参数，草稿将使用 **无工作区**。

对每个查询参数值进行 URL 编码。例如，此 URL 准备一个不带工作区的聊天草稿：

```text
vscode://agents/new?prompt=Explain%20how%20this%20project%20runs%20its%20tests.%20Do%20not%20run%20anything%20yet.
```

打开 URL 不会提交提示。请审阅或编辑草稿，然后在准备好后发送。如果新建会话编辑器已包含草稿，VS Code 会保留它，而不会用 URL 内容替换它。

你可以在浏览器或文件资源管理器等能够解析并重定向 URL 的应用程序中使用该 URL。例如，在 Windows 上，你可以将 `vscode://` URL 直接传递给 Windows 资源管理器，或在命令行中作为 `start vscode://{full path to file}` 传递。

![Windows 资源管理器中的 vscode URL](images/command-line/vscode-url.png)

> [!NOTE]
> 如果你使用的是 VS Code “Insiders”版本，URL 前缀为 `vscode-insiders://`（例如 `vscode-insiders://file/{full path to file}`）。要通过 HTTPS 链接启动桌面应用，请使用 `https://vscode.dev/redirect?url=<url-encoded-vscode-URL>`。

## 后续步骤

继续阅读以了解：

- “集成终端” - 从 VS Code 内部运行命令行工具。
- “基本编辑” - 了解 VS Code 编辑器的基础知识。
- “代码导航” - VS Code 让你快速理解和浏览源代码。

## 常见问题

### `code` 未被识别为内部或外部命令

你的操作系统无法在其路径中找到 VS Code 二进制文件 `code`。VS Code Windows 和 Linux 安装应将 VS Code 安装到你的路径中。请尝试卸载并重新安装 VS Code。如果仍未找到 `code`，请查阅“Windows”和“Linux”的平台特定设置主题。

在 macOS 上，你需要手动运行 `Shell Command: Install 'code' and optionally 'copilot' commands in PATH` 命令（可通过 **命令面板** `kb(workbench.action.showCommands)` 使用）。请查阅“macOS”特定的设置主题以了解详细信息。

### 如何从 VS Code 内部访问命令行（终端）？

VS Code 有一个“集成终端”，你可以在其中从 VS Code 内部运行命令行工具。

### 我能否指定 VS Code 的设置位置以获得便携版本？

不能直接通过命令行指定，但 VS Code 有一个“便携模式”，可让你将设置和数据保存在与安装相同的位置，例如 USB 驱动器上。

### 如何检测 shell 是否由 VS Code 启动？

当 VS Code 启动时，它可能会启动一个 shell，以便加载“shell 环境”来帮助设置工具。这会启动一个**交互式登录** shell 并获取其环境。根据你的 shell 设置，这可能会导致问题。例如，shell 以交互式会话方式启动可能会出乎意料，而 VS Code 需要这种方式来尝试将 `$PATH` 与用户创建的终端中的确切值对齐。

每当 VS Code 启动此初始 shell 时，VS Code 都会将变量 `VSCODE_RESOLVING_ENVIRONMENT` 设置为 `1`。如果你的 shell 或用户脚本需要知道它们是否在此 shell 的上下文中运行，可以检查 `VSCODE_RESOLVING_ENVIRONMENT` 的值。