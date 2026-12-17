https://github.com/NationalSecurityAgency/ghidra/blob/master/README.md

# Ghidra 软件逆向工程框架

Ghidra 是一个软件逆向工程（SRE）框架，由[美国国家安全局][nsa]研究理事会创建并维护。该框架包含一套功能完备的高端软件分析工具，使用户能够分析在 Windows、macOS 和 Linux 等多种平台上编译的代码。其能力包括反汇编、汇编、反编译、图形化和脚本编写，以及数百项其他功能。Ghidra 支持多种处理器指令集和可执行格式，并可在用户交互模式和自动化模式下运行。用户还可以使用 Java 或 Python 开发自己的 Ghidra 扩展组件和/或脚本。

为支持 NSA 的网络安全使命，Ghidra 旨在解决复杂 SRE 工作中的规模化和团队协作问题，并提供可定制、可扩展的 SRE 研究平台。NSA 已将 Ghidra 的 SRE 能力应用于多种问题，包括分析恶意代码，并为希望更好地理解网络和系统中潜在漏洞的 SRE 分析师提供深入洞察。

如果您是美国公民，并对这类项目感兴趣，希望为 NSA 开发 Ghidra 及其他网络安全工具，以帮助保护我们的国家和盟友，请考虑申请[加入我们][career]。

## 安全警告

> **警告：** Ghidra 的某些版本存在已知安全漏洞。在继续之前，请阅读 Ghidra 的[安全公告][security]，以更好地了解您可能受到的影响。

## 安装

要安装官方预构建的多平台 Ghidra 发布版本：

- 安装 [JDK 25 64 位][jdk]
- 下载 Ghidra [发布文件][releases]
  > **注意：** 官方多平台发布文件名为 `ghidra_<version>_<release>_<date>.zip`，可在“Assets”下拉列表中找到。在此步骤中，下载名为“Source Code”的文件是不正确的。
- 解压 Ghidra 发布文件
  > **注意：** 不要解压到现有安装目录之上。
- 启动 Ghidra：`./ghidraRun`（Windows 使用 `ghidraRun.bat`）
  - 或启动“PyGhidra”：`./support/pyghidraRun`（Windows 使用 `support\pyghidraRun.bat`）

有关安装和运行 Ghidra 发布版本的更多信息及故障排除提示，请参阅“Getting Started”文档，该文档位于 Ghidra 安装目录的根目录下。

## 构建

[![构建 Ghidra][build-ghidra-badge]][build-ghidra-action]

要从本源代码仓库为您的平台创建最新开发构建：

##### 安装构建工具：

- [JDK 25 64 位][jdk]
- [Gradle 9.1.0+][gradle]（如果可访问互联网，也可使用提供的 Gradle wrapper）
- [Python3][python3]（版本 3.9 至 3.15），附带 pip
- GCC 或 Clang，以及 make（仅 Linux/macOS）
- [Microsoft Visual Studio][vs] 2017+ 或 [Microsoft C++ Build Tools][vcbuildtools]，并安装以下组件（仅 Windows）：
  - MSVC
  - Windows SDK
  - C++ ATL

##### 下载并解压源代码：

[从 GitHub 下载][master]

```sh
unzip ghidra-master
cd ghidra-master
```

> **注意：** 除了下载压缩的源代码外，您也可以克隆 GitHub 仓库：`git clone https://github.com/NationalSecurityAgency/ghidra.git`

##### 将额外构建依赖下载到源代码仓库：

> **注意：** 如果可访问互联网且您未安装 Gradle，则在下述说明中，可使用 `./gradlew`（或 `gradlew.bat`）命令代替 `gradle` 命令。

```sh
gradle -I gradle/support/fetchDependencies.gradle
```

##### 创建开发构建：

```sh
gradle buildGhidra
```

压缩后的开发构建将位于 `build/dist/`。

有关构建 Ghidra 的更多详细信息，请阅读“Developer's Guide”。

如果遇到构建问题，请查看“Known Issues”部分以获取可能的解决方案。

## 开发

### 用户脚本与扩展

Ghidra 安装支持用户通过 Eclipse 的 *GhidraDev* 插件编写自定义脚本和扩展。该插件及其相应说明可在 Ghidra 发布版本中的 `Extensions/Eclipse/GhidraDev/` 找到，或参见“此链接”。或者，可以使用 Visual Studio Code 编辑脚本：在脚本管理器中单击 Visual Studio Code 图标。可在 Ghidra CodeBrowser 窗口中通过 *工具 -> 创建 VSCode 模块项目* 创建功能完备的 Visual Studio Code 项目。

> **注意：** Eclipse 的 *GhidraDev* 插件和 Visual Studio Code 集成均仅支持针对完整构建的 Ghidra 安装进行开发，这些安装可从[发布版本][releases]页面下载。

### 高级开发

要开发 Ghidra 工具本身，强烈建议使用 Eclipse，Ghidra 开发流程已针对其进行了高度定制。

##### 安装构建与开发工具：

- 遵循上述“构建说明”，使构建无错误完成
- 安装 [Eclipse IDE for Java Developers][eclipse]

##### 准备开发环境：

```sh
gradle prepdev eclipse buildNatives
```

##### 将 Ghidra 项目导入 Eclipse：

- *文件* -> *导入...*
- *常规* | *现有项目到工作空间*
- 选择根目录为已下载或克隆的 Ghidra 源代码仓库
- 勾选 *搜索嵌套项目*
- 单击 *完成*

当 Eclipse 完成项目构建后，可使用提供的 **Ghidra** Eclipse *运行配置*启动并调试 Ghidra。

有关开发 Ghidra 的更多详细信息，请阅读“Developer's Guide”。

## 贡献

如果您希望向 Ghidra 贡献错误修复、改进和新功能，请查看我们的“Contributor's Guide”，了解如何参与这个开源项目。

[build-ghidra-action]: https://github.com/NationalSecurityAgency/ghidra/actions/workflows/build-ghidra.yml
[build-ghidra-badge]: https://github.com/NationalSecurityAgency/ghidra/actions/workflows/build-ghidra.yml/badge.svg
[nsa]: https://www.nsa.gov
[career]: https://www.intelligencecareers.gov/nsa
[releases]: https://github.com/NationalSecurityAgency/ghidra/releases
[jdk]: https://adoptium.net/temurin/releases
[gradle]: https://gradle.org/releases/
[python3]: https://www.python.org/downloads/
[vs]: https://visualstudio.microsoft.com/vs/community/
[vcbuildtools]: https://visualstudio.microsoft.com/visual-cpp-build-tools/
[eclipse]: https://www.eclipse.org/downloads/packages/
[master]: https://github.com/NationalSecurityAgency/ghidra/archive/refs/heads/master.zip
[security]: https://github.com/NationalSecurityAgency/ghidra/security/advisories