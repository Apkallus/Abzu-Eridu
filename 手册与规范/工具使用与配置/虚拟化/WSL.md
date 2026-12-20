# WSL (Windows 的 Linux 子系统)

- [WSL Github releases](https://github.com/microsoft/WSL/releases)

- [wsl ipv6](https://learn.microsoft.com/en-us/windows/wsl/networking#ipv6-access)
    - 设置 WSL 为镜像模式
    - 设置防火墙

    ⚠ 镜像模式下 nmap 的原始套接字 sS 包的接收异常：
    
    WSL 在开启镜像模式时（官网文档中启用 ipv6的方式）:
    - 运行 nmap 的 -sS 时
        - 在物理机运行的流量嗅探总能够得到 SA 响应
        - 但 WSL 运行的流量嗅探偶尔才可得到 SA 响应（nmap 正确根据是否得到 SA 响应标记open或过滤）。
    - 运行 nmap 的 -sT 时，一切正常，物理机与 WSL 得到所有 SA 响应

    wsl 在关闭镜像模式时：
    - 一切正常，物理机与 WSL 得到所有 SA 响应

    即，启用 WSL 网络设置中的镜像模式导致使用原始套接字（-sS）的选项大多时候失灵，仅偶尔可得到 SA 响应。

    WSL 的 github 项目在几年前即存在类似的[报告](https://github.com/microsoft/WSL/issues/12185)，项目组无意修复

WSL 子系统使用物理机的转发 VPN

- [.wslconfig 配置文件](https://learn.microsoft.com/en-us/windows/wsl/wsl-config#wslconfig)

    ```log
    [wsl2]
    # 内存
    memory=4GB
    # CPU
    processors=2
    # 禁用嵌套虚拟化
    nestedVirtualization=false
    ```

## WSL 安装 Linux 分发版

[官网文档](https://learn.microsoft.com/zh-cn/windows/wsl/)
1. ```wsl.exe --install```，在 管理员 PowerShell 中输入此命令，安装 Linux 分发版（默认为 Ubuntu）。
2. 设置 Linux 用户名和密码
- ```wsl.exe -d Ubuntu``` 启动此分发
- [忘记密码指引](https://learn.microsoft.com/zh-cn/windows/wsl/setup/environment#set-up-your-linux-username-and-password)
- ```--unregister <Distro>```
    取消注册分发版并删除根文件系统。

物理机 vscode 安装远程连接扩展后，linux 虚拟机 `code .` 启用服务器以在物理机的 vscode 中远程连接虚拟机桌面
- https://learn.microsoft.com/zh-cn/windows/wsl/tutorials/wsl-vscode

自带对于 GUI 程序的显示窗口
