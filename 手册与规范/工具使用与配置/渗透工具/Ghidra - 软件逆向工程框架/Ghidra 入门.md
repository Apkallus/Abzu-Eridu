# Ghidra 入门

本文档提供的信息截至 Ghidra 12.2 有效，并可能随未来版本而变化。

## 目录

1. 支持的平台
2. 最低要求
    * 硬件
    * 软件
3. 安装 Ghidra
    * 安装说明
    * Java 说明
    * 调试器说明
4. Ghidra 安装目录布局
5. 构建原生组件
6. 运行 Ghidra
    * GUI 模式
    * Ghidra 服务器
    * 无头（批处理）模式
    * 单 Jar 模式
    * PyGhidra 模式
    * 行为相似性（BSim）
7. 扩展
    * Ghidra 扩展说明
8. Ghidra 开发
9. 升级说明
    * 通用升级说明
    * 服务器升级说明
10. 故障排除与帮助
    * 启动 Ghidra
    * 使用 Ghidra
11. 已知问题
    * 所有平台
    * Windows
    * Linux
    * macOS

## 支持的平台

* Windows 10（内部版本 1809 或更高版本）
* Linux
* macOS 10.13 或更高版本

__注意：__ 所有 32 位操作系统安装现已弃用。如果您有特定需求，请联系 Ghidra 团队。

## 最低要求

### 硬件

* 4 GB 内存
* 1 GB 存储空间（用于安装的 Ghidra 二进制文件）
* 强烈建议使用双显示器

### 软件

* Java 25 64 位运行时和开发工具包（JDK）（请参阅“Java Notes”）
  * JDK 25 的免费长期支持（LTS）版本由以下提供：
    * [Adoptium Temurin](https://adoptium.net/temurin/releases)
    * [Amazon Corretto](https://docs.aws.amazon.com/corretto/latest/corretto-25-ug/downloads-list.html)
* Python3（3.9 至 3.15）
  * Python 3.7 至 3.14 用于“Debugger support”
  * Python 3.9 至 3.15 用于“PyGhidra support”
  * 可从 [Python.org](https://python.org) 或大多数操作系统的应用商店或软件仓库获取。对于 Linux，建议使用系统软件包仓库安装带有 pip 支持的合适 Python 版本。

## 安装 Ghidra

要安装 Ghidra，只需使用任何解压程序（操作系统内置实用程序、7-Zip、WinZip、WinRAR 等）将 Ghidra 分发文件解压到所需的文件系统目标位置。

__注意：__ 不要将 Ghidra 解压到现有安装之上。

### 安装说明

* Ghidra 不使用传统安装程序。相反，Ghidra 分发文件只是就地解压到文件系统上。这种方法有优点也有缺点。好处是，个人使用安装 Ghidra 不需要管理员权限。此外，因为安装 Ghidra 不会更新任何操作系统配置（例如 Windows 上的注册表），删除 Ghidra 就像删除 Ghidra 安装目录一样简单。缺点是不会自动在桌面创建快捷方式或出现在应用程序启动菜单中。

* 在 macOS 上首次启动 Ghidra 时，macOS Gatekeeper 功能可能会尝试隔离预构建的未签名 Ghidra 原生组件。可以使用两种技术来防止这种情况：
  * 在解压 Ghidra 分发文件之前，从终端运行 `xattr -d com.apple.quarantine ghidra_<version>_<date>.zip`。
  * 在首次启动之前，按照“Building Native Components”部分中的说明操作。

* 将 Ghidra 解压到某些文件系统目标位置（例如 `C:\`）以及将 Ghidra Server 安装为服务可能需要管理员权限。

* Ghidra 依赖其安装目录之外的目录来管理临时缓存文件和更长期存在的缓存文件。Ghidra 尝试使用为此目的设计的标准操作系统目录，以避免若干问题，例如将大量数据存储到漫游配置文件中。如果怀疑这些目录的默认位置导致问题，可以通过修改 `support/launch.properties` 文件中的相关属性来更改它们。

### Java 说明

* Ghidra 需要 PATH 上存在“supported”版本的 Java 运行时和开发工具包，或由 JAVA_HOME 环境变量指定。如果指定了 JAVA_HOME，它将优先于 PATH。如果找到的 Java 版本不满足所需的“minimum version”，它将使用该版本的 Java（如果是 1.8 或更高版本）来协助在系统上定位受支持的版本。如果无法自动定位，将提示用户输入要使用的 Java 主目录路径（Java 主目录是 Java 的 `bin` 目录的父目录）。这最大限度地减少了 Ghidra 对其他软件可能依赖的现有 Java 配置的影响。

* 取决于您的操作系统，可能可以通过包管理器查找并安装“supported”版本的 Java 运行时和开发工具包，而无需设置如下所述的环境变量 Path。

* 如果 Ghidra 因 PATH 上_没有 Java 版本_而无法运行，则应通过 Linux 包管理器（aptitude、yum 等）、Windows 安装程序（*.exe、*.msi）、macOS 安装包（*.pkg）安装“supported”JDK，或手动解压并添加到 PATH。以下步骤概述如何手动解压 JDK 分发并将其添加到操作系统的 PATH。

  * __Windows：__ 将 JDK 分发（.zip 文件）解压到所需位置，并将 JDK 的 `bin` 目录添加到 PATH：
    1. 解压 JDK：
       1. 右键单击 zip 文件并单击 `Extract All...`
       2. 单击 `Extract`
    2. 打开环境变量窗口：
       1. 右键单击 Windows 开始按钮，并单击 `System`
       2. 单击 `Advanced system settings`
       3. 单击 `Environment variables...`
    3. 将 JDK bin 目录添加到 PATH 变量：
       1. 在 `System variables` 下，突出显示 `Path` 并单击 `Edit...`
       2. 在 `Variable value` 字段末尾，添加一个分号，后跟 `<path of extracted JDK dir>\bin`，或使用 `Edit environment variable` 窗口中的 `New` 按钮向 `Path` 添加新条目。
       3. 单击 `OK`
       4. 单击 `OK`
       5. 单击 `OK`
    4. 重启任何打开的命令提示符窗口以使更改生效

  * __Linux 和 macOS（OS X）：__ 将 JDK 分发（.tar.gz 文件）解压到所需位置，并将 JDK 的 bin 目录添加到 PATH：
    1. 解压 JDK：
       ```bash
       tar xvf <JDK distribution .tar.gz>
       ```
    2. 使用您选择的编辑器打开 `~/.bashrc`。例如：
       ```bash
       vi ~/.bashrc
       ```
    3. 在文件最末尾，将 JDK bin 目录添加到 PATH 变量：
       ```bash
       export PATH=<path of extracted JDK dir>/bin:$PATH
       ```
    4. 保存文件
    5. 重启任何打开的终端窗口以使更改生效

* 在某些情况下，您可能希望 Ghidra 使用特定版本的 Java 启动，而不是 Ghidra 自动定位的版本。要强制 Ghidra 使用特定版本的 Java 启动，请设置 `support/launch.properties` 文件中的 `JAVA_HOME_OVERRIDE` 属性。如果此属性设置为不兼容的 Java 版本，Ghidra 将恢复为自动定位兼容版本。请注意，_必须_仍有某个 Java 位于 PATH 上或由 JAVA_HOME 环境变量指定，Ghidra 才能使用 `JAVA_HOME_OVERRIDE` 属性。

### 调试器说明

调试器使用 Python 连接到主机平台的原生调试器。这需要“supported”版本的 Python 以及一些额外包。这些包包含在分发中，但如果您愿意，也可以从 PyPI 安装：

* protobuf>=3.20.3
* Pybag>=2.2.16（用于 WinDbg 支持）

不同的原生调试器有不同要求，因此您不一定需要安装上述所有包。每个连接器都会告知您其特定要求以及必须安装的位置。在某些情况下，您可能需要在目标系统上安装包。有关更多信息，请参阅 `<GhidraInstallDir>/docs/GhidraClass/Debugger/A1-GettingStarted.html`。

## Ghidra 安装目录布局

安装 Ghidra 后，可运行软件会被解压到一个新目录，我们将其称为 `<GhidraInstallDir>`。以下是解压分发文件完成后，在 `<GhidraInstallDir>` 中可以找到的顶层目录和文件的描述。

* __Ghidra：__ Ghidra 分发的基础目录。包含运行 Ghidra 所需的文件。
* __Extensions：__ 可选组件，可扩展 Ghidra 的功能并将 Ghidra 与其他工具集成。有关更多信息，请参阅“Extensions”部分。
* __GPL：__ 独立的 GPL 支持程序。
* __server：__ 包含与“Ghidra Server”安装和管理相关的文件。
* __support：__ 包含对调试 Ghidra、以高级模式运行 Ghidra 以及控制 Ghidra 启动方式有用的文件。
* __docs：__ 包含 Ghidra 文档，例如发行说明、API 文件、教程等。
* __ghidraRun(.bat)：__ 用于启动 Ghidra 的脚本。
* __LICENSE：__ Ghidra 许可证信息。
* __licenses：__ 包含 Ghidra 使用的许可证。
* __bom.json：__ CycloneDX JSON 格式的软件物料清单（SBOM）。

## 构建原生组件

Ghidra 需要存在若干原生二进制文件才能成功运行。官方公开的 Ghidra 发行版包含以下平台的原生二进制文件：

* Windows 10 或更高版本，x86 64 位
* Windows 10 或更高版本，ARM 64 位（使用 x86 模拟）
* Linux x86 64 位

Ghidra 支持在以下额外平台上使用用户构建的原生二进制文件运行：

* macOS x86 64 位
* macOS ARM 64 位
* Linux ARM 64 位
* FreeBSD x86 64 位（无调试器支持）
* FreeBSD ARM 64 位（无调试器支持）
* FreeBSD PowerPC 64 位大端（无调试器支持）
* FreeBSD PowerPC 64 位小端（无调试器支持）
* OpenBSD x86 64 位
* OpenBSD ARM 64 位

对于未提供原生二进制文件的受支持系统，或提供的二进制文件无法正常运行的系统，可能需要构建 Ghidra 原生二进制文件。要为您平台构建原生二进制文件，您需要在系统上安装以下内容：

* “supported”版本的 Java 开发工具包
* [Gradle 9.1.0+](https://gradle.org/releases)（或有互联网连接时提供的 Gradle wrapper）
* 软件 C/C++ 构建工具和库包
  * __macOS：__ _Xcode_ 或简略的 _Command Line Tools for Xcode_。假设您已连接互联网，_Xcode_（包含命令行工具）可直接从 App Store 安装，而 _Command Line Tools for Xcode_ 可使用命令 `xcode-select --install` 安装。
  * __Linux/FreeBSD/OpenBSD：__ 应安装以下包的 64 位版本：
    * GCC 或 Clang
    * make
  * __Windows：__ [Microsoft Visual Studio](https://visualstudio.microsoft.com/vs/community) 2017 或更高版本，或 [Microsoft C++ Build Tools](https://visualstudio.microsoft.com/visual-cpp-build-tools)，并安装以下组件：
      * MSVC
      * Windows SDK
      * C++ ATL

要为您当前平台构建原生二进制文件，请执行以下命令：

```bash
cd <GhidraInstallDir>/support/gradle/
gradle buildNatives
```

如果您已连接互联网且未安装 Gradle，请执行：

```bash
cd <GhidraInstallDir>/support/gradle/
./gradlew(.bat) buildNatives
```

当命令成功完成后，Ghidra 将在相关模块的 `build/os/<platform>/` 子目录中包含新构建的原生二进制文件，Ghidra 将优先使用这些文件，而不是 `os/<platform>/` 子目录中现有的预构建原生二进制文件。

## 运行 Ghidra

### GUI 模式

1. 导航到 `<GhidraInstallDir>`
2. 运行 `ghidraRun.bat`（Windows）或 `ghidraRun`（Linux 或 macOS）

如果 Ghidra 启动失败，请参阅“Troubleshooting”部分。

### Ghidra 服务器

Ghidra 可以支持多个用户在单个项目上协作。各个 Ghidra 用户启动并处理特定 Ghidra 项目的本地副本，但将更改签入一个公共仓库，该仓库包含对该仓库的所有提交。有关安装/配置 Ghidra Server 的详细信息，请参阅 `<GhidraInstallDir>/server/svrREADME.html` 文件。

### 无头（批处理）模式

Ghidra 传统上以 GUI 模式运行。然而，它也可以使用命令行以无头批处理模式运行。有关更多信息，请参阅 `<GhidraInstallDir>/support/analyzeHeadlessREADME.html` 文件。

### 单 Jar 模式

通常，Ghidra 作为完整目录结构安装，允许模块化包含或移除功能集，并提供许多可扩展或配置的文件。然而，有时将全部或部分 Ghidra 压缩为单个 jar 文件会很有用，代价是牺牲配置选项。这使得 Ghidra 更容易从命令行运行以进行无头操作，或作为另一个 Java 应用程序的逆向工程能力库使用。

可以使用 `<GhidraInstallDir>/support/buildGhidraJar` 脚本创建单个 `ghidra.jar` 文件。

### PyGhidra 模式

Ghidra 已集成流行的 Pyhidra 扩展，以开箱即用地启用原生 CPython 3 支持。要启用此支持，必须使用特殊启动脚本从 Python 环境启动 Ghidra。

1. 导航到 `<GhidraInstallDir>/support/`
2. 运行 `pyghidraRun.bat`（Windows）或 `pyghidraRun`（Linux 或 macOS）。

如果尚未安装 `pyghidra` Python 模块，脚本将提供为您安装它及其依赖项。如果您希望手动安装，请执行：

```bash
python3 -m pip install --no-index -f <GhidraInstallDir>/Ghidra/Features/PyGhidra/pypkg/dist pyghidra
```

__注意：__ 如果您愿意，也可以在[虚拟环境](https://docs.python.org/3/tutorial/venv.html)中安装并运行 PyGhidra。

如果 Ghidra 启动失败，请参阅“Troubleshooting”部分。

一旦安装了 PyGhidra，您可以像任何其他 Python 模块一样使用它。您可以从其他 Python 脚本导入它，或使用 `pyghidra` 或 `pyghidraw` 命令启动 PyGhidra。有关使用 PyGhidra 的更多信息，请参阅 `<GhidraInstallDir>/Ghidra/Features/PyGhidra/README.html`。

### 行为相似性（BSim）

BSim 是一个 Ghidra 插件，用于在二进制文件集合中查找结构相似的函数。有关更多信息，请参阅 `<GhidraInstallDir>/docs/GhidraClass/BSim/BSimTutorial_Intro.html`。

## 扩展

扩展是可选组件，可以：

* 使用实验性或用户贡献的 Ghidra 插件或分析器扩展 Ghidra 的功能。
* 将其他工具与 Ghidra 集成，例如 Eclipse 或 IDAPro。

Ghidra 附带以下可供使用的扩展（默认未安装），可在 `<GhidraInstallDir>/Extensions` 目录中找到：

* __Eclipse：__ 用于现有 Eclipse 安装的 `GhidraDev` 和 `GhidraSleighEditor` Eclipse 插件。有关安装和使用 `GhidraDev` Eclipse 插件的信息，请参阅 `<GhidraInstallDir>/Extensions/Eclipse/GhidraDev/README.html`。
* __Ghidra：__ Ghidra 扩展（以前称为 contribs）。有关更多信息，请参阅“Ghidra Extension Notes”。
* __IDAPro：__ 用于与 Ghidra 传输项目的 IDAPro 插件/加载器。

### Ghidra 扩展说明

* Ghidra 扩展设计为从 Ghidra 前端 GUI 安装和卸载：
  1. 单击 `File -> Install Extensions`
  2. 勾选复选框以安装扩展；取消勾选复选框以卸载扩展
  3. 外部扩展通常不会出现在 Ghidra 分发版所包含内部扩展使用的默认位置（Ghidra/Extensions）。要从此 GUI 添加新的外部扩展，请单击绿色加号工具栏按钮以定位并选择外部扩展 zip 文件。
  4. 重启 Ghidra 以使更改生效

* 从 Ghidra 前端 GUI 安装的扩展将安装到 `<UserSettings>/Extensions`，其中 `<UserSettings>` 可在 Ghidra 前端 GUI 中的 `Help -> Runtime Information -> Application Layout -> Settings Directory` 下查找。

* 可以将 Ghidra 扩展直接安装到 Ghidra 安装目录中。如果系统管理员要为使用共享 Ghidra 安装的多个用户管理扩展，则可能需要这样做。如果 Ghidra 安装仅以无头方式使用，以这种方式管理扩展也可能更方便。在这些情况下，要安装扩展，只需将所需的 Ghidra 扩展归档文件解压到 `<GhidraInstallDir>/Ghidra/Extensions` 目录。例如，在 Linux 或 macOS 上：
  1. 将当前目录设置为 Ghidra 已安装扩展目录：
     ```bash
     cd <GhidraInstallDir>/Ghidra/Extensions
     ```
  2. 将所需的扩展归档文件解压到当前目录：
     ```bash
     unzip ../../Extensions/Ghidra/<extension>.zip
     ```
  3. 下次启动 Ghidra 时将安装该扩展。

  要卸载扩展，只需从 `<GhidraInstallDir>/Ghidra/Extensions` 删除已解压的扩展目录。下次启动 Ghidra 时将卸载该扩展。

    __注意：__ 如果要删除的扩展目录上有正在运行的 Ghidra 实例持有文件锁，则可能无法以这种方式卸载扩展。

## Ghidra 开发

用户可以通过开发自定义 Ghidra 脚本、插件、分析器等来扩展 Ghidra 的功能。

Ghidra 通过提供名为 `GhidraDev` 的自定义 Eclipse 插件支持在 Eclipse 中开发，该插件可在 `<GhidraInstallDir>/Extensions/Eclipse` 目录中找到。有关安装和使用 GhidraDev Eclipse 插件的更多信息，请参阅 `<GhidraInstallDir>/Extensions/Eclipse/GhidraDev/README.html`。

__注意：__ Eclipse 不随 Ghidra 提供。`GhidraDev` Eclipse 插件设计为安装到现有的 Eclipse 安装中。

Ghidra 脚本 API javadoc 可在 `<GhidraInstallDir>/docs/GhidraAPI_javadoc.zip` 找到。

## 升级说明

### 通用升级说明

1. __!!!重要!!!__ 首先备份您的旧项目！！
   * 通过手动将任何 Ghidra 项目目录中的 `.rep` 目录和 `.gpr` 文件复制到文件系统上的安全位置来进行备份。
2. 新安装的 Ghidra 默认将使用用户最近版本 Ghidra 保存的配置文件。这允许任何已保存的工具配置自动移植到新项目。然而，在某些情况下，这也可能阻止新的工具选项和功能自动配置。要打开包含最新配置的新工具，用户应从 Project Manager 窗口中选择 `Tools -> Default Tools...`。
3. 当您打开使用先前版本 Ghidra 创建的程序时，系统会提示您在打开之前升级该程序。升级在您保存之前不会覆盖旧文件。如果您保存它（保存到其原始文件），您将无法再使用旧版 Ghidra 打开它。但是，您可以选择执行 `Save As`，创建新文件并保持旧版本不变。升级共享程序文件时要非常小心，因为访问该文件的每个人都必须升级其 Ghidra 安装。

### 服务器升级说明

有关升级 Ghidra Server 的详细信息，请参阅 `<GhidraInstallDir>/server/svrREADME.html` 文件。

## 故障排除与帮助

### 启动 Ghidra

使用 `<GhidraInstallDir>` 和 `<GhidraInstallDir>/support` 中提供的脚本启动 Ghidra 时，您可能会遇到以下错误消息：

* __问题：__ _在 PATH 或 JAVA_HOME 中找不到 'java' 命令。_
  * __解决方案：__ 系统 PATH 上或由 JAVA_HOME 环境变量指定的 Java 安装目录中需要存在 Java 运行时（java/java.exe）。请参阅“requirements”部分，了解 Ghidra 启动必须预安装什么版本的 Java。

* __问题：__ _未能找到受支持的 JDK。_
  * __解决方案：__ Ghidra 启动脚本使用系统 PATH 上的 Java 运行时或由 JAVA_HOME 环境变量指定的 Java 运行时，来查找 Ghidra 完成启动所需的受支持版本的 Java 开发工具包（JDK）。请参阅“requirements”部分，了解 Ghidra 启动必须预安装什么版本的 JDK。

* __问题：__ _退出并报错。请在前台（fg）模式下运行以获取更多详细信息。_
  * __解决方案：__ Ghidra 在后台启动失败，并且描述失败原因的错误消息被抑制。请将您运行的启动脚本中的 `LAUNCH_MODE` 变量设置为 `fg`，以在前台重新运行 Ghidra。或者，您可以使用 `<GhidraInstallDir>/support/ghidraDebug` 脚本以调试模式运行 Ghidra，这也可以让您看到错误消息以及额外的调试输出。__注意：__ 默认情况下，以调试模式运行 Ghidra 会监听 `127.0.0.1:18001`。

### 使用 Ghidra

有几种方式可以获得有关使用 Ghidra 的帮助：

* 教程和其他文档可在 `<GhidraInstallDir>/docs` 中找到。
* 当 Ghidra 运行时，许多主题都有丰富的上下文相关帮助。要访问某个主题的帮助，请将鼠标放在窗口、菜单或组件上并按 `F1`。将显示该窗口/菜单/组件的帮助。
* 当 Ghidra 运行时，可在 `Help -> Topics...` 下找到索引帮助。

## 已知问题

### 所有平台

* 显示指令的正确处理器手册页面需要安装 Adobe Reader 8.0.x 或更高版本。Adobe 破坏了 Reader 7.x 版本中的跳转页面功能。如果未安装较新版本的 Reader，则处理器手册将显示在手册顶部。使用高于 8.0.x 的 Adobe Reader 版本对大多数平台有效，但某些平台和 Reader 版本仍存在问题。
* 某些操作如果运行时间较长，可能会阻塞 GUI 更新线程。
* 项目归档仅存储归档中的私有文件和已签出文件。项目归档不支持基于服务器的仓库。
* 使用 Ghidra 服务器时，所有客户端和服务器必须定义有效的域名服务器（DNS），并且已在网络上正确配置正向和反向查找。
* 映像基址不能更改为落在现有内存块内的地址。
* 语言版本控制和迁移不处理上下文寄存器使用的复杂更改。
* 当 Ghidra 的路径包含 `!` 字符时，Ghidra 将无法启动。这是为了避免 Java 内部库解析这些路径时出现问题（Java 将 `!` 用作 jar 分隔符）。

### Windows

* 如果 Ghidra 分发文件包含任何长度为 0 字节的文件，较旧版本的 7-Zip 可能无法解包该文件。升级到较新版本的 7-Zip 可修复此问题。
* 当 Ghidra 的路径包含 `^` 字符时，Ghidra 将无法启动。

### Linux

* 从使用 32 位色深的 Linux 远程桌面会话运行时，Ghidra 可能无法正确显示。已知将远程桌面应用程序的色深设置为 24 位可改善此问题。
* 一些用户报告在多显示器瘦客户端设置上出现 Ghidra GUI 渲染问题。这些问题归因于 Java 中已报告的缺陷，希望将来会修复。可能需要禁用第 2 或第 3 台显示器来规避该问题。
* 在某些 Linux 配置中，GUI 图标可能无法正确渲染。在 `<GhidraInstallDir>/support/launch.properties` 中将 `VMARGS=-Dsun.java2d.opengl` 设置为 `true` 可能修复此问题。
* 非重父窗口管理器（例如 XMonad 和 Sway）可能会将 Ghidra 窗口渲染为空白。这是一个已知的 Java 问题（<https://bugs.openjdk.org/browse/JDK-8058197>），可以通过取消注释 `<GhidraInstallDir>/support/launch.properties` 中的 `#ENVVARS_LINUX=_JAVA_AWT_WM_NONREPARENTING=1` 来解决。

### macOS

* 在 macOS（OS X）上使用网络驱动器（包括网络映射的主目录）构建新的 Ghidra 模块扩展会抛出 Java 异常。此问题已为 Java/macOS 社区所知，但修复尚未发布。有关从 Eclipse 构建 Ghidra 模块扩展的更多信息，请参阅 `<GhidraInstallDir>/Extensions/Eclipse/GhidraDev/README.html`。