# VSCode 

[官网下载](https://code.visualstudio.com/Download)

旧版 linux 安装

    ```sh
    sudo apt install --only-upgrade snapd -y
    sudo systemctl restart snapd snapd.socket
    sudo snap install --classic code # 安装 vscode
    ```

[文档](https://code.visualstudio.com/docs/)

## 自定义

### 排障

- 若代码无补全或说明信息，尝试切换语言的解析器

- 若提示无法访问浏览器粘贴板，在浏览器中设置权限或关闭跟踪保护。在搜索栏左侧的盾形图标

- [SSH 远程排障 wiki](https://github.com/microsoft/vscode-remote-release/wiki/Remote-SSH-troubleshooting)

- 当 VSCode 版本更新后，每次 SSH 连接均在远端下载完整新版

### 使用

界面
- 终端可移动到标签页

功能
- 上方“快速访问”中查找文件
- md 预览与预览模式编辑，使用 vscode 右上角自带预览或编辑
- 版本差异
    - 文件左侧的行号处高亮修改，点击即查看详情
    - “资源管理器 - 时间线” 查看各版本差异

编辑
- 右键
    - “重命名符号” 在当前作用域内修改变量
    - “格式化文档” 快速格式化。如 JSON、HTML

- 取色器点击上方边框切换类型（`rgba()`、`#`）

### 查找与替换，搜索

https://code.visualstudio.com/docs/editing/codebasics#_find-and-replace

支持正则表达式匹配，支持捕获组 `(foo)` `$1`

### 网页版

- 在资源栏按下右键，包含上传与下载功能
- 若右键菜单仅显示“粘贴”，按下 `Esc` 后显示菜单

### 设置

设置，在 `Settings` 中搜索或编辑 `settings.json`
- 字体大小，字体发虚时微调
    ```json
    {
        "editor.fontSiz": 18,
        "markdown.preview.fontSize": 18,
        "terminal.integrated.fontSize": 16,
    }
    ```
- 字体集 `Font Family` 设置中英文等宽字体（注意，设置字体集，而不含字体变种）
    - `'JetBrains Maple Mono'`
- `Window: Zoom Level` 缩放设置，但通常仅调整字体大小
- `workbench.colorCustomization` 配置文件调整终端配色方案（但无语法高亮）  
    - [终端配色项目 github](https://glitchbone.github.io/vscode-base16-term/#/) 

### 扩展

若添加语言扩展，根据其 `功能-编程语言` 的支持或许使 md 的对应代码块自动应用高亮
- md 预览，VSCode 已整合扩展。直接使用内置预览
- NASM Code Lens - maziac
- Rainbow CSV

VSCode界面的中文支持：
- Chinese (Simplified) (简体中文) Language Pack for Visual Studio Code

远程桌面
- Remote Development 远程桌面，用于 WSL

md 表格：
- Markdown Table - Takumi Ishii
    - 从 csv 格式转换为表格： 
        在设置中 `markdowntable.showMenu.csvToTable` 开启此功能
        选中逗号分隔的 csv 格式内容后右键转换为表格
    - 添加新表格行：
        在列表末尾按 `Tab` 键

文件模板：
- File Template - rhangai
    1. 创建 ./vscode/templates 文件夹
    2. 将模板文件放入此文件夹中
    3. 在资源管理器栏的新建文件的预期路径，右键 - Create from template
    4. 在顶部弹窗中点击选择模板文件，之后输入新文件名并按下回车

编码：
- URL Encode
    在文件名中包含空格时，需编码为 URL 格式。
    安装后右键菜单新增 URL 编码解码功能。

测试服务器：
- Live Server - Ritwick Dey
    本地开启服务器，可模拟 CSRF
    - 设置中开启 `CORS`
        `"liveServer.settings.cors": true,`




### SSH 设置

物理机 vscode 客户端连接虚拟机 SSH 服务器 
- [vscode 文档](https://code.visualstudio.com/docs/remote/ssh)。
- [教程](https://umatechnology.org/how-to-enable-ssh-in-vmware-workstation/)

步骤
- 物理机 vscode 安装 `Remote - SSH` 插件
- 虚拟机
    - 终端命令
        ```sh
        # 安装 ssh 服务器
        sudo apt-get install openssh-server

        # 启用 ssh 服务
        sudo systemctl enable --now ssh
        sudo systemctl status ssh

        # 若 UFW 启用则允许 ssh 服务连接
        sudo ufw status
        sudo ufw allow ssh
        ```

- 在物理机测试虚拟机的连接 
    - 连接虚拟机
        `ssh 虚拟机用户名@主机名` 

    - 显示确认提示后输入 yes
        `Are you sure you want to continue connecting (yes/no/[fingerprint])? yes`

    - 输入密码后连接到虚拟机

- 使用物理机 ssh 密钥
    - 物理机创建密钥
        `ssh-keygen -f key -N '密码'`
        - key 为私钥
        - key.pub 为公钥
    - 查看公钥
        `type key.pub`
    - 复制物理机公钥到虚拟机 ssh 授权配置文件
        `echo '公钥内容' >> ./.ssh/authorized_keys`
    - 使用 ssh 私钥连接虚拟机
        `ssh -i key 虚拟机用户名@主机名`
- 设置虚拟机的服务器 ssh 配置文件 
    `/etc/ssh/sshd_config`

    ```log
    # 开启公钥验证
    PubkeyAuthentication yes
    # 关闭密码登录
    PasswordAuthentication no
    # 关闭 root 登录
    PermitRootLogin no
    ```
    - 重启 ssh 服务以应用修改
        `sudo systemctl restart ssh`

- 设置物理机的客户端 ssh 配置文件
    - vscode 的远程资源管理器中打开 ssh 配置文件并设置参数
        `~/.ssh/config`
        - `HostName 主机名`
        - `User 用户名`
        - `IdentityFile 私钥文件`
- 此时物理机 vscode 的 ssh 客户端成功连接到虚拟机 ssh 服务器
- 之后在 vmware 中手动启动并在后台运行，或使用 vmrun 命令行工具指定虚拟机后台运行

### 快捷键功能

终端面板
- ``Ctrl + ` `` 打开终端
- `Ctrl + J` 打开面板（终端作为面板的一部分）

搜索与替换
- `Ctrl + F` 搜索后点击搜索框左侧的 `>` 箭头以展开“替换”功能面板。也适用于跨文件搜索的 `Ctrl + Shift + F` 

专注模式
- `Ctrl + K => Z`
    `Ctrl + K` 组合键后按下 `Z` 进入隐藏其他界面的专注模式（Zen）

markdown 预览
- `Ctrl + V => K`

### 语言

#### javascript

[支持 JSDoc](https://code.visualstudio.com/docs/languages/javascript#_jsdoc-support)

## 配置

### 用户和工作区设置

https://code.visualstudio.com/docs/configure/settings

VS Code 为设置提供了不同的范围：

- 用户设置  
    全局应用于你打开的任何 VS Code 实例的设置。

- 工作区设置  
    存储在工作区中，仅在打开该工作区时应用的设置。

VS Code 将设置值存储在设置 JSON 文件中。你可以通过编辑设置 JSON 文件，或使用提供图形界面管理设置的“设置编辑器”来更改设置值。

### 命令行界面（CLI）

#### 高级 CLI 选项

有多个 CLI 选项有助于重现错误和高级设置。

参数, 描述

- `--extensions-dir <dir>`  
    设置扩展的根路径。  
    在“便携模式”中会被 `data` 文件夹覆盖。

- `--user-data-dir <dir>`  
    指定保存用户数据的目录。可用于运行多个具有独立环境、设置和扩展的隔离 VS Code 实例。在以 root 身份运行时也很有用。  
    在“便携模式”中会被 `data` 文件夹覆盖。

### 扩展

#### 扩展市场

异常

```log
Error: ENOENT: no such file or directory, mkdir '/nix/store/foo-vscode-extensions/share/vscode/extensions/.bar'
```
- 靶场扩展目录路径已被设置，需手动指定

```sh
# 创建用户扩展目录
mkdir -p ~/.vscode/extensions

# 设置扩展的路径，并安装扩展到目录
code --extensions-dir ~/.vscode/extensions \
--install-extension ~/user_conf/ms-python.vscode-pylance-2026.4.1.vsix

# 查看自定义目录下的扩展列表
code --list-extensions --extensions-dir ~/.vscode/extensions
```
- 扩展显示在扩展 UI 的“推荐”中，作为“工作区扩展”，点击安装后出现在“已安装”。重启后再次回到“推荐”。
    - 但实际无效，扩展功能并未启用，且无法修改配置

    - `.vscode/extensions` 即为[工作区扩展推荐的目录](https://github.com/microsoft/vscode/blob/main/src/vs/workbench/contrib/extensions/browser/workspaceRecommendations.ts)


```console
# 查找 vscode 服务器进程
$ ps aux | grep -E 'code-server'
hacker       146  0.0  0.0 1126008 71732 ?       Sl   09:19   0:00 /nix/store/q25n2pi3aa9dgk2map29cn9qqkyjhbrl-nodejs-22.23.2/bin/node /nix/store/yw1jzqiag1d318597gr3q0z10vv3cbc0-code-server-4.115.0-patched/libexec/code-server/out/node/entry.js --extensions-dir /nix/store/cav2gh9qpb75d7qyc6ygpcrnjh7j246l-vscode-extensions/share/vscode/extensions --auth=none --bind-addr=0.0.0.0:8080 --trusted-origins=* --disable-telemetry --disable-update-check --disable-getting-started-override --config=/dev/null
# 发现扩展目录选项

# 查看扩展目录信息
$ ls -al /nix/store/cav2gh9qpb75d7qyc6ygpcrnjh7j246l-vscode-extensions/share/vscode/extensions
total 16
dr-xr-xr-x 1 root root 174 Jan  1  1970 .
dr-xr-xr-x 1 root root  20 Jan  1  1970 ..
lrwxrwxrwx 1 root root 106 Jan  1  1970 extensions.json -> /nix/store/22x7hx8jmjgaak09y3ah2z7dvsbp2rqk-vscode-extensions-json/share/vscode/extensions/extensions.json
lrwxrwxrwx 1 root root 166 Jan  1  1970 llvm-vs-code-extensions.vscode-clangd -> /nix/store/gdhx8wijcslx8h46c7mhvp0p3qfyvj0k-vscode-extension-llvm-vs-code-extensions-vscode-clangd-0.4.0/share/vscode/extensions/llvm-vs-code-extensions.vscode-clangd
lrwxrwxrwx 1 root root 127 Jan  1  1970 ms-python.python -> /nix/store/ik34gr0744j31zbcckg439cfl4nmahaw-vscode-extension-ms-python-python-2026.4.0/share/vscode/extensions/ms-python.python
lrwxrwxrwx 1 root root 131 Jan  1  1970 vadimcn.vscode-lldb -> /nix/store/p52pkl81pa19bk3kdq3lni4ccy4vaii1-vscode-extension-vadimcn-vscode-lldb-1.12.1/share/vscode/extensions/vadimcn.vscode-lldb
# 目录不可写，已存在的条目对应靶场 VSCode 已安装的3个扩展
```


##### 安装扩展

###### 从 VSIX 安装

1. 手动安装打包在 `.vsix` 文件中的 VS Code 扩展
2. 在扩展视图命令下拉列表中选择 **从 VSIX 安装**，或在 **命令面板** 中运行 `Extensions: Install from VSIX`
3. 然后选择 `.vsix` 文件。

或使用 VS Code 的 `--install-extension` 命令行开关安装，并提供 `.vsix` 文件的路径。

```sh
code --install-extension myextension.vsix
```

可命令行中多次提供 `--install-extension`，以一次安装多个扩展。

##### 命令行扩展管理

为了更轻松地自动化和配置 VS Code，可以从“命令行”列出、安装和卸载扩展。标识扩展时，请提供 `publisher.extension` 形式的完整名称，例如 `ms-python.python`。

例如，使用以下命令：

- `code --list-extensions`  
  列出已安装的扩展。

- `code --list-extensions --show-versions`  
  包括每个已安装扩展的版本。

- `code --install-extension ms-python.python`  
  按 ID 安装扩展。

- `code --uninstall-extension ms-python.python`  
  按 ID 卸载扩展。

- `code --extensions-dir <directory>`  
  设置扩展的根路径。

你可以在扩展详细信息页的 **市场信息** 下看到扩展 ID。

“显示扩展详细信息页上扩展标识符的截图。”

##### 常见问题

###### 扩展安装在何处？

扩展安装在每用户扩展文件夹中。根据你的平台，位置在以下文件夹中：

- Windows  
  `%USERPROFILE%\.vscode\extensions`

- macOS  
  `~/.vscode/extensions`

- Linux  
  `~/.vscode/extensions`

使用 `--extensions-dir <dir>` 命令行“选项”启动 VS Code 来更改位置。

或者，将 `VSCODE_EXTENSIONS` 环境变量设置为要安装扩展的位置。这在希望集中管理用户计算机上扩展安装位置的企业环境中很有用。

###### 我可以直接从市场下载扩展吗？

要下载扩展
1. 在扩展视图中搜索它
2. 右键单击结果中的扩展
3. 然后选择 **下载 VSIX** 或 **下载特定版本 VSIX**。
