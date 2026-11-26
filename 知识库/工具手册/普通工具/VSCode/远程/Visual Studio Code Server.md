https://code.visualstudio.com/docs/remote/vscode-server

# Visual Studio Code Server

Visual Studio Code Server 是一项可在远程开发计算机（例如台式 PC 或虚拟机（VM））上运行的服务。它允许你通过本地 VS Code 客户端从任何位置安全地连接到该远程计算机，而无需 SSH。

## 什么是 VS Code Server？

在 VS Code 中，我们希望用户能够无缝利用最能提高生产力的环境。“VS Code 远程开发扩展”允许你直接在 VS Code 中在适用于 Linux 的 Windows 子系统（WSL）、通过 SSH 的远程计算机以及开发容器中工作。这些扩展会在远程环境中安装服务器，使本地 VS Code 能够顺畅地与远程源代码和运行时交互。

我们现在提供一个独立的 “VS Code Server”，它是基于远程扩展所使用的同一底层服务器构建的服务，并增加了一些额外功能，例如交互式 CLI 以及促进与 `vscode.dev` 的安全连接。

![vscode.dev 连接到 VS Code Server](images/vscode-server/server-connected.png)

## 架构

无论你如何使用编辑器——本地还是远程、桌面版还是浏览器——我们都希望提供统一的 VS Code 体验。

对 VS Code Server 的访问已内置于现有的 “`code` CLI” 中。

CLI 会在 VS Code 客户端与远程计算机之间建立隧道。隧道可安全地将数据从一个网络传输到另一个网络。

![VS Code Server 架构](images/vscode-server/server-arch-latest.png)

VS Code Server 体验包括几个组件：

- VS Code Server：使 VS Code 远程体验成为可能的后端服务器。
- “Remote - Tunnels 扩展”：在本地 VS Code 客户端中自动加载，便于连接到远程计算机。

## 场景

VS Code Server 允许你以新方式使用 VS Code，例如：

- 在 SSH 支持可能有限，或需要基于 Web 的访问的远程计算机上进行开发。
- 在不支持安装 VS Code 桌面版的计算机（例如 iPad/平板电脑或 Chromebook）上进行开发。
- 体验客户端安全优势：所有代码都可以在浏览器沙盒中执行。

## 入门

你可以选择两种启用隧道的路径，其各自文档内容中有更详细的描述：

- “在 `code` CLI 中运行 `tunnel` 命令”
- “通过 VS Code UI 启用隧道”

## 可尝试的操作

### 许可和其他命令

首次运行 VS Code Server 时，系统会提示你接受许可证条款。你可以在[此处](https://aka.ms/vscode-server-license)查看 VS Code Server 的许可证。

```bash
* Visual Studio Code Server
*
* By using the software, you agree to
* the Visual Studio Code Server License Terms (https://aka.ms/vscode-server-license) and
* the Microsoft Privacy Statement (https://privacy.microsoft.com/en-US/privacystatement).
```

你可以通过运行 `code -h` 探索 CLI 的其他命令，并通过运行 `code tunnel -help` 专门探索隧道命令：

![隧道帮助 CLI 命令的输出](images/vscode-server/tunnel-help.png)

### 扩展命令

与 CLI 一样，VS Code Remote Tunnels 扩展还提供了其他命令，你可以在 VS Code 中打开命令面板（`F1`）并键入 `Remote Tunnels` 来探索这些命令。你可以在“Remote Tunnels 文档”中了解更多。

## 遥测

如果要禁用遥测，可以在启动 VS Code Server 时传入 `--disable-telemetry`：`code tunnel --disable-telemetry`。或者，如果你希望指定初始遥测级别（例如仅收集错误），可以传入 `--telemetry-level`，后跟级别（例如 `error`）。

如果未通过 CLI 禁用遥测，则 VS Code Server 在成功连接后将开始遵循客户端遥测设置（你在 `vscode.dev` 或桌面版中的遥测设置）。

## 常见问题

### VS Code Server 是否设计为允许多个用户访问同一远程实例？

否，服务器实例设计为供单个用户访问。

### 我可以将 VS Code Server 作为服务托管吗？

不可以，如 [VS Code Server 许可证](https://aka.ms/vscode-server-license) 所规定，不允许将其作为服务托管。

### 是否有 VS Code Server 使用的终结点列表？

如果你在受限环境中工作，可能需要确保 VS Code Server 有权访问以下文章中列出的终结点：

- “设置网络常见主机名”
- “VS Code Server 的连接要求”

### 还有其他扩展限制吗？

使用基于 Web 的 VS Code 实例时，不支持纯 UI 扩展；你可以在扩展作者的“远程开发”指南中了解更多。

### 有浏览器限制吗？

在浏览器中工作时，有一些限制和配置步骤需要考虑。你可以在“VS Code for the Web”文档中了解更多。

### 如何让 VS Code Server 保持最新？

如果更新可用，连接远程计算机时你会在 VS Code 中收到通知，并且可以通过此通知直接更新。

### 我看到有关 keyring 存储的错误。我该怎么办？

设置同步需要针对设置同步服务器进行身份验证。相应的密钥会持久保存在服务器上。这需要在服务器上设置 keyring。未设置 keyring 时，VS Code Server 会回退到存储在服务器上的内存密钥。在这种情况下，密钥仅在服务器生命周期内持久保存。

[此问题](https://github.com/microsoft/vscode-remote-release/issues/8628)提供了更多上下文，并可能帮助排查。如果仍遇到问题，请随时在 [VS Code Remote GitHub 仓库](https://github.com/microsoft/vscode-remote-release/issues)中提交新问题。

### 我可以在哪里提供反馈或报告问题？

如果你有任何问题或反馈，请在 [VS Code Remote GitHub 仓库](https://github.com/microsoft/vscode-remote-release/issues)中提交问题。提交问题时，请包含详细日志；你可以通过使用 `-v` 标志启动 VS Code Server 来启用详细日志：`code -v tunnel`。

你可以使用 [`code-server` 标签](https://github.com/microsoft/vscode-remote-release/issues?q=is%3Aissue+is%3Aopen+label%3Acode-server)仅筛选 VS Code Server 问题。