https://code.visualstudio.com/docs/remote/vscode-web

> AI 代理：有关文档发现和导航，请参阅 “llms.txt”。

# Visual Studio Code for the Web

Visual Studio Code for the Web 提供免费、零安装的 Microsoft Visual Studio Code 体验，完全在浏览器中运行，让你能够快速、安全地浏览源代码存储库并进行轻量级代码更改。要开始使用，请在浏览器中转到 [https://vscode.dev](https://vscode.dev)。

VS Code for the Web 具备你喜爱的 VS Code 桌面版的许多功能，包括浏览和编辑时的搜索与语法突出显示，以及扩展支持，可用于处理代码库并进行更简单的编辑。除了从 GitHub 和 Azure Repos 等源代码管理提供程序打开存储库、分支和拉取请求外，你还可以处理存储在本地计算机上的代码。

VS Code for the Web 完全在 Web 浏览器中运行，因此与桌面体验相比存在某些限制，你可以在[下文](#limitations)中了解更多信息。

以下视频简要概述了 Visual Studio Code for the Web。

[![在 YouTube 上观看 Visual Studio Code for the Web 简介（在新选项卡中打开）。](images/vscode-web/youtube-2sdXMJZKLJE.jpg)](https://www.youtube.com/watch?v=2sdXMJZKLJE)

## 与 VS Code 桌面版的关系

VS Code for the Web 提供基于浏览器的体验，用于浏览文件和存储库以及提交轻量级代码更改。但是，如果你需要访问运行时来运行、构建或调试代码，想要使用终端等平台功能，或者想要运行 Web 中不支持的扩展，我们建议将工作转移到桌面应用程序、[GitHub Codespaces](https://github.com/features/codespaces)，或使用 [Remote - Tunnels](#use-your-own-compute-instance-with-remote-tunnels) 以获得 VS Code 的完整功能。此外，VS Code 桌面版允许你使用不受浏览器限制的完整键盘快捷方式。

当你准备好切换时，只需单击几下即可[“升级”](#continue-working-in-a-different-environment)到完整的 VS Code 体验。

你还可以通过选择齿轮图标，然后选择 **切换到 Insiders 版本...**，或直接导航到 [https://insiders.vscode.dev](https://insiders.vscode.dev)，在 VS Code for the Web 的 Stable 和 Insiders 版本之间切换。

## 打开项目

通过导航到 [https://vscode.dev](https://vscode.dev)，你可以创建新的本地文件或项目、处理现有本地项目，或访问托管在其他位置的源代码存储库，例如 GitHub 和 Azure Repos（Azure DevOps 的一部分）。

你可以像在 VS Code 桌面版环境中一样，通过命令面板（`kbstyle(F1)`）中的 **文件** > **新建文件** 在 Web 中创建新的本地文件。

## GitHub 存储库

你可以直接从 URL 在 VS Code for the Web 中打开 GitHub 存储库，格式为：`https://vscode.dev/github/<organization>/<repo>`。以 [VS Code 存储库](https://github.com/microsoft/vscode)为例，如下所示：`https://vscode.dev/github/microsoft/vscode`。

此体验在自定义 `vscode.dev/github` URL 中提供，由 [GitHub Repositories](https://marketplace.visualstudio.com/items?itemName=GitHub.remotehub) 扩展（它是更广泛的 [Remote Repositories](https://marketplace.visualstudio.com/items?itemName=ms-vscode.remote-repositories) 扩展的一部分）提供支持。

GitHub Repositories 允许你从编辑器内部远程浏览和编辑存储库，而无需将代码拉取到本地计算机。你可以在我们的 “GitHub Repositories” 指南中详细了解该扩展及其工作方式。

> **注意**：[GitHub Repositories](https://marketplace.visualstudio.com/items?itemName=GitHub.remotehub) 扩展也可在 VS Code 桌面版中工作，以提供快速的存储库浏览和编辑。安装该扩展后，你可以使用 **GitHub Repositories: Open Repository...** 命令打开存储库。

你还可以通过为 Chrome 和 Edge 安装 `vscode.dev` [扩展](https://chrome.google.com/webstore/detail/vs-code/kobakmhnkfaghloikphojodjebdelppk)，从浏览器的搜索栏（也称为 omnibox）在 `vscode.dev` 中打开 GitHub 存储库。然后，输入 `code` 激活 omnibox，后跟存储库名称。建议由你的浏览器搜索历史填充，因此如果要查找的存储库未出现，你还可以输入完全限定的 `<owner>/<repo>` 名称来打开它，例如 `microsoft/vscode`。

![在浏览器中输入 `code` 并搜索 GitHub 存储库以在 vscode.dev 中打开](images/vscode-web/chrome-omnibox-extension.png)

如果你已经位于 [https://vscode.dev](https://vscode.dev) 的 VS Code for the Web 中，也可以通过 [Remote Repositories](https://marketplace.visualstudio.com/items?itemName=ms-vscode.remote-repositories) 扩展命令导航到不同存储库。选择状态栏左下角的远程指示器，你将看到 **打开远程存储库...** 命令。

![GitHub Repositories](images/vscode-web/remote-repositories.png)

## Azure Repos

你可以像在 VS Code for the Web 中打开 GitHub 存储库一样打开 Azure Repos。

当你导航到格式为 `https://vscode.dev/azurerepos/<organization>/<project>/<repo>` 的 URL 时，你将能够读取、搜索存储库中的文件，并将更改提交到 Azure Repos。你可以获取、拉取和同步更改，并查看分支。

你可以通过将 `vscode.dev` 前缀添加到 Azure Repos URL，在 VS Code for the Web 中打开 Azure Repos 中的任何存储库、分支或标记。

或者，当你位于 Azure DevOps 存储库或拉取请求上时，可以按（`kbstyle(.)`）在 VS Code for the Web 中打开它。

## 更多自定义 URL

与桌面版一样，你可以通过丰富的扩展生态系统自定义 VS Code for the Web，这些扩展支持几乎所有的后端、语言和服务。`vscode.dev` 包含提供常见体验快捷方式的 URL。

我们已经探索了几个 URL（`vscode.dev/github` 和 `vscode.dev/azurerepos`）。以下是更完整的列表：

| 服务 | URL 结构 | 文档 |
| --- | --- | --- |
| GitHub | `/github/<org>/<repo>` | “更多信息见上文” |
| Azure Repos | `/azurerepos/<org>/<project>/<repo>` | “更多信息见上文” |
| Visual Studio Live Share | `/editor/liveshare/<sessionId>` | “更多信息见下文” |
| Visual Studio Marketplace | `/editor/marketplace/<marketplacePublisher>`<br>`/<extensionId>/<extensionVersion>` | [示例路由](https://insiders.vscode.dev/editor/marketplace/Brigit/devcontainer-image-convert/0.0.1) 到编辑[此扩展](https://marketplace.visualstudio.com/items?itemName=Brigit.devcontainer-image-convert) |
| Power Pages | `/power/pages` | [Power Pages 文档](https://learn.microsoft.com/power-pages/configure/visual-studio-code-editor) |
| 配置文件 | `/editor/profile/github/<GUID>` | “Profiles 文档” |
| 主题 | `/editor/theme/<extensionId>` | “更多信息见下文” |
| MakeCode | `/edu/makecode` | [MakeCode 文档](https://arcade.makecode.com/vscode) |
| VS Code for Education | `/edu` | [VS Code for Education 登录页](https://vscodeedu.com/) |
| Azure Machine Learning (AML) | `/+ms-toolsai.vscode-ai-remote-web` | [AML 文档](https://learn.microsoft.com/azure/machine-learning/how-to-launch-vs-code-remote?view=azureml-api-2&tabs=vscode-web) |
| Azure | `/azure` | [VS Code for Azure](https://code.visualstudio.com/docs/azure/vscodeforweb) |

请注意，某些 URL 必须以特定方式输入（例如，`vscode.dev/editor/liveshare` 需要活动的 Live Share 会话）。请查看每个服务的文档以了解具体的访问和使用信息。

下面提供了其中一些 URL 的更多信息。

### 主题

你可以通过 URL 格式 `https://vscode.dev/editor/theme/<extensionId>`，在 VS Code for the Web 中共享和体验颜色主题。

例如，你可以转到 [https://vscode.dev/editor/theme/sdras.night-owl](https://vscode.dev/editor/theme/sdras.night-owl)，无需经过下载和安装过程即可体验 [Night Owl 主题](https://marketplace.visualstudio.com/items?itemName=sdras.night-owl)。

> 注意：颜色主题 URL 格式适用于完全声明式（无代码）的主题。

一个扩展可以定义多个主题。你可以使用格式 `/editor/theme/<extensionId>/<themeName>`。如果未指定 `themeName`，VS Code for the Web 将采用第一个主题。

作为主题作者，你可以将以下徽章添加到扩展 readme，以便用户轻松地在 VS Code for the Web 中试用你的主题（将 `<extensionId>` 替换为你的主题扩展的唯一标识符）：

```markdown
[![Preview in vscode.dev](https://img.shields.io/badge/preview%20in-vscode.dev-blue)](https://vscode.dev/editor/theme/<extensionId>)
```

### Visual Studio Live Share

[Live Share](https://marketplace.visualstudio.com/items?itemName=MS-vsliveshare.vsliveshare) 来宾会话可通过 `https://vscode.dev/editor/liveshare` URL 在浏览器中使用。`sessionId` 将传递给扩展，以提供无缝的加入体验。

## 在其他环境中继续工作

在某些情况下，你会希望访问能够运行代码的其他环境。你可以切换到支持本地文件系统以及完整语言和开发工具的开发环境中处理存储库。

GitHub Repositories 扩展使你能够轻松地将存储库克隆到本地、在桌面版中重新打开它，或为当前存储库创建 GitHub codespace（如果你已安装 [GitHub Codespaces](https://marketplace.visualstudio.com/items?itemName=GitHub.codespaces) 扩展并有权创建 GitHub codespaces）。为此，请使用命令面板（`kbstyle(F1)`）中的 **继续工作于...** 命令，或单击状态栏中的远程指示器。

## 保存和共享工作

在 Web 中处理本地文件时，如果你启用了 “自动保存”，你的工作会自动保存。你也可以像在桌面版 VS Code 中一样手动保存（例如 **文件** > **保存**）。

处理远程存储库时，你的工作会保存在浏览器的本地存储中，直到你提交。如果你使用 GitHub Repositories 打开存储库或拉取请求，可以在源代码管理视图中推送更改，以保留任何新工作。

你还可以通过[继续工作于](#continue-working-in-a-different-environment)在其他环境中继续工作。

首次对有未提交更改使用 **继续工作于** 时，你可以选择使用 **云更改** 将编辑带到所选开发环境，这会使用 VS Code 服务存储你待处理的更改。这在 “GitHub Repositories” 文档中有进一步描述。

## 使用 Remote Tunnels 使用自己的计算实例

你可以使用 [Remote - Tunnels](https://marketplace.visualstudio.com/items?itemName=ms-vscode.remote-server) 扩展，在 VS Code for the Web 中针对另一台计算机进行开发。

Remote - Tunnels 扩展允许你通过安全隧道连接到远程计算机，例如台式 PC 或虚拟机（VM）。然后，你可以从任何位置安全地连接到该计算机，而无需 SSH。这使你能够将“自己的计算”带到 vscode.dev，从而支持在浏览器中运行代码等其他场景。

你可以在其[文档](/docs/remote/tunnels.md)中详细了解 Remote - Tunnels。

## 安全探索

VS Code for the Web 完全在 Web 浏览器的沙盒中运行，并提供非常有限的执行环境。

从远程存储库访问代码时，Web 编辑器不会“克隆”存储库，而是通过直接从浏览器调用服务的 API 来加载代码；这进一步减少了克隆不受信任存储库时的攻击面。

处理本地文件时，VS Code for the Web 通过浏览器的文件系统访问 API 加载它们，这限制了浏览器可以访问的范围。

## 随处运行

与 “GitHub Codespaces” 类似，VS Code for the Web 可以在平板电脑（如 iPad）上运行。

## 语言支持

在 Web 上，语言支持（包括代码编辑、导航和浏览）稍微更复杂一些。桌面体验通常由期望文件系统、运行时和计算环境的语言服务和编译器提供支持。在浏览器中，这些体验由在浏览器中运行的语言服务提供支持，这些服务提供源代码标记化和语法着色、补全以及许多单文件操作。

一般来说，体验分为以下类别：

- **良好**  
    对于大多数编程语言，VS Code for the Web 为你提供代码语法着色、基于文本的补全和括号对颜色化。通过 [anycode 扩展](https://marketplace.visualstudio.com/items?itemName=ms-vscode.anycode)使用 [Tree-sitter](https://tree-sitter.github.io/tree-sitter) 语法树，我们能够为 C/C++、C#、Java、PHP、Rust 和 Go 等流行语言提供其他体验，例如 **大纲/转到符号** 和 **符号搜索**。

- **更好**  
    TypeScript、JavaScript 和 Python 体验均由在浏览器中原生运行的语言服务提供支持。使用这些编程语言，你将获得“**良好**”体验，以及丰富的单文件补全、语义突出显示、语法错误等。

- **最佳**  
    对于许多“Web 类”语言，例如 JSON、HTML、CSS 和 LESS 等，vscode.dev 中的编码体验几乎与桌面版相同（包括 Markdown 预览！）。

你可以通过状态栏中的语言状态指示器确定当前文件中的语言支持级别：

![语言状态指示器](images/vscode-web/status-indicator.png)

## 限制

由于 VS Code for the Web 完全在浏览器中运行，因此与桌面应用相比，某些体验自然会受到更多限制。例如，终端和调试器不可用，这是合理的，因为你无法在浏览器沙盒中编译、运行和调试 Rust 或 Go 应用程序。

### 扩展

只有一部分扩展可以在浏览器中运行。你可以使用扩展视图在 Web 中安装扩展，无法安装的扩展将显示警告图标和 **了解原因** 链接。我们预计随着时间的推移，会有更多扩展可用。

![有限的扩展支持](images/vscode-web/extension-limit.png)

安装扩展后，它会保存在浏览器的本地存储中。你可以通过启用“设置同步”确保扩展在 VS Code 实例（包括不同浏览器甚至桌面版）之间同步。

当扩展包包含无法在浏览器沙盒中运行的扩展时，你将收到一条信息消息，并可选择查看该包中包含的扩展。

![Python 扩展包限制](images/vscode-web/python-extension-limit.png)

当扩展在浏览器沙盒中执行时，它们受到更多限制。纯声明式扩展（例如大多数主题、代码片段或语法）可以未经修改地运行，并且无需扩展作者进行任何修改即可在 VS Code for the Web 中使用。运行代码的扩展需要更新以支持在浏览器沙盒中运行。你可以在“Web 扩展作者指南”中详细了解在浏览器中支持扩展所涉及的内容。

还有一些扩展在浏览器中仅部分支持。一个很好的例子是语言扩展，其 “限制其支持” 仅限于单个文件或当前打开的文件。

### 文件系统 API

Edge 和 Chrome 目前支持 [File System API](https://developer.mozilla.org/docs/Web/API/File_System_Access_API)，允许网页访问本地文件系统。如果你的浏览器不支持 File System API，则无法在本地打开文件夹，但可以打开文件。

### 浏览器支持

你可以在最新版本的 Chrome、Edge、Firefox 和 Safari 中使用 VS Code for the Web。每个浏览器的较旧版本可能无法工作——我们仅保证支持最新版本。

> **提示：** 检查兼容浏览器版本的一种方法是查看当前用于测试 VS Code 的 [Playwright](https://playwright.dev/) 版本，并查看其支持的浏览器版本。你可以在 VS Code 存储库的 [package.json](https://github.com/microsoft/vscode/blob/main/package.json) 文件中 `devDependencies/@playwright/test` 下找到当前使用的 Playwright 版本。了解 Playwright 版本（例如 `1.37`）后，你可以查看其[发行说明](https://playwright.dev/docs/release-notes)中的 **浏览器版本** 部分。

Webview 在 Firefox 和 Safari 中可能显示不同或出现一些意外行为。你可以在 VS Code GitHub 存储库中查看问题查询，以跟踪与特定浏览器相关的问题，例如 [Safari 标签](https://github.com/microsoft/vscode/labels/safari)和 [Firefox 标签](https://github.com/microsoft/vscode/labels/firefox)。

你还可以采取其他步骤来改善使用 VS Code for the Web 的浏览器体验。查看 “其他浏览器设置” 部分以获取更多信息。

### 移动设备支持

你可以在移动设备上使用 VS Code for the Web，但较小的屏幕可能存在某些限制。

### 键盘快捷方式

某些键盘快捷方式在 Web 中也可能以不同方式工作。

问题, 原因

- `kb(workbench.action.showCommands)` 在 Firefox 中无法启动命令面板。  
    `kb(workbench.action.showCommands)` 在 Firefox 中保留。  
    作为变通，使用 `kbstyle(F1)` 启动命令面板。

- `kb(workbench.action.files.newUntitledFile)` 用于新建文件在 Web 中不起作用。  
    `kb(workbench.action.files.newUntitledFile)` 会改为打开新窗口。  
    作为变通，你可以使用 `kbstyle(Ctrl+Alt+N)`（macOS 上为 `kbstyle(Cmd+Alt+N)`）。

- `kb(workbench.action.closeActiveEditor)` 用于关闭编辑器在 Web 中不起作用。  
    `kb(workbench.action.closeActiveEditor)` 会关闭浏览器中的当前选项卡。  
    作为变通，你可以使用 `kbstyle(Ctrl+Shift+Alt+N)`（macOS 上为 `kbstyle(Cmd+Shift+Alt+N)`）。

- `kb(workbench.action.tasks.build)` 不会切换浏览器中的收藏夹栏。  
    VS Code for the Web 会覆盖此行为，并重定向到命令面板中的 "Build" 菜单。

- `kbstyle(Alt+Left)` 和 `kbstyle(Alt+Right)` 应在编辑器内导航，但可能会错误触发选项卡历史导航。  
    如果焦点在编辑器外，这些快捷方式会改为触发选项卡历史导航。

## 其他浏览器设置

在浏览器中使用 VS Code 时，你可以采取其他浏览器配置步骤。

### 打开新选项卡和窗口

在某些情况下，在 VS Code for the Web 中工作时，你可能需要打开新选项卡或窗口。VS Code 在读取剪贴板时可能会请求访问权限。根据你的浏览器，你可以通过不同方式授予剪贴板访问权限或允许弹出窗口：

- Chrome、Edge、Firefox：在浏览器设置中搜索 "site permissions"，或查看地址栏右侧的以下选项：

![允许浏览器中的剪贴板访问](images/vscode-web/allow-clipboard-access.png)

- Safari：在 Safari 浏览器中，转到 **偏好设置...** > **网站** > **弹出式窗口** > 你正在访问的域（例如 `vscode.dev`），然后从下拉列表中选择 **允许**。