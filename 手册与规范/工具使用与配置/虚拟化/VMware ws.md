# VMware Workstation

[官网文档](https://techdocs.broadcom.com/us/en/vmware-cis/desktop-hypervisors/workstation-pro/26H1.html)
- 搜索功能自动使用 LLM

[techspot 下载站](https://www.techspot.com/downloads/189-vmware-workstation-for-windows.html)
- 使用软件站，无官网的账户注册


## 虚拟监视器配置

`Edit` -> `Preferences`
- 内存
    - 所有虚拟机保留内存  
        3/4 物理内存

    - `Fit all virtual machine memory into reserved host RAM`  
        禁用内存交换


## 虚拟机配置

创建
1. 创建虚拟机 -> 自定义安装
2. `Installer disk image file` 选择 Ubuntu ISO
3. 处理器/核心：1/2
4. 内存：8GB
5. 控制器与硬盘
    - GUI 安装过程的控制器选项无 `NVMe`：任意 + `NVMe`
        - 或 `Paravirtualized SCSI` + `SCSI`
    

6. 创建磁盘
    - `Allocate all disk space now` 立即分配空间
    - `Store virtual disk as a single file` 单一虚拟硬盘文件

7. 稍后安装系统（固件类型在安装后无法切换）

配置
1. 选项 -> 高级 
    - `Allow memory page trimming`  
        - 靶机，保持默认启用
        - 攻击机，禁用

    - 固件类型  
        设置 `UEFI` 模式
    

安装 OS 与 VMware Tools
- 安装 Ubuntu
- 安装 open-vm-tools
- 虚拟机
    - 硬件 - 显示   
        启用 3D 加速 `Accelerate 3D graphics` 
    - 选项 - 共享文件夹  
        启用共享文件夹

- 修改虚拟机配置文件 `.vmx`
    ```ini
    # 修改网卡驱动 e1000 -> vmxnet3
    ethernet0.virtualDev = "vmxnet3"
    ```

- 移除冗余设备（如，软盘）


### VMware Tools

https://github.com/vmware/open-vm-tools/blob/master/README.md
- 使用新版 open-vm-tools 软件包

进入虚拟机后命令行输入 
```sh
sudo apt update
sudo apt install open-vm-tools open-vm-tools-desktop
```

#### 共享文件夹 - VMware Tools

启用共享文件夹选项
- `VM - 设置 - 选项 - 共享文件夹`  
    启用并选择文件夹位置

https://knowledge.broadcom.com/external/article/313233/how-to-configure-vmware-tools-shared-fol.html

> 对于 VMware Tools - 共享文件夹用户模式的 FUSE 客户端，请使用以下挂载命令：

```sh
sudo /usr/bin/vmhgfs-fuse .host:/ /mnt -o subtype=vmhgfs-fuse,allow_other
```

#### 显示设置 - VMware Tools

https://techdocs.broadcom.com/us/en/vmware-cis/desktop-hypervisors/workstation-pro/26H1/using-vmware-workstation-pro/configuring-virtual-machine-hardware-settings/configuring-display-settings.html

`Accelerate 3D graphics` 

### 网络

启用 ipv6
- 监视器 `Edit` - 虚拟网络编辑器 - 特定条目的设置
    - NAT - 启用 ipv6
    - 桥接 - 若自动网卡选择异常则手动指定

> [!warning] 
> vmware 的 NAT 模式下，虚拟机使用 NMap 时，无法收到 RST 响应（无论 -sS 还是 -sT）。而桥接模式可收到

## 开机启动

监视器
- 管理员权限下 - 虚拟监视器 `File` - 配置虚拟机自动启动 - 选择虚拟机
    - 或需在 `services.msc` 中设置 vmware 的自动启动服务状态为自动

- 注意：自动启动的虚拟机并不在 GUI 界面中显示，需使用 ssh 登录

vmrun
- 命令行可选 GUI 启动

## vmrun 命令控制虚拟机

<https://techdocs.broadcom.com/cn/zh-cn/vmware-cis/desktop-hypervisors/workstation-pro/17-0/using-vmware-workstation-pro/using-the-vmrun-command-to-control-virtual-machines/running-vmrun-commands/syntax-of-vmrun-commands.html>

命令程序位于安装目录下 `vmrun.exe`

- `start [gui|nogui] 虚拟机文件.vmx`
    启动虚拟机，默认使用 gui

## 异常

### 残留虚拟机信息

GUI
1. `View` -> `Customize` -> `Library`
2. 右键 `My Computer` -> `Remove Non-existent Virtual Machines⁠`

手动修改文件
- `C:\Users\用户名\AppData\Roaming\VMware\inventory.vmls`

### 取消安装

由于取消安装或其他原因导致在之后安装时出现异常： `需要 VMware install disk上的文件 'vmnetbridge.dll'` 提示框
- 显示的来源对应之前的安装路径，于是手动选择当前的安装路径即可
- 尝试 `Win + R` 输入 `regedit` 搜索并手动删除注册表，但遇到无权限或拒绝时 [找到 CSDN 文章](https://blog.csdn.net/RookieSiegeLion/article/details/127187844)：
    1. 选择注册表的 `权限 - 高级 - （所有者）更改`
    2. 在 `输入要选择的对象名称` 填入 “Everyone” 点击`检查`并`确定`
    3. 此时可授权从而修改或删除注册表

### 磁盘损坏时导出数据

在虚拟机运行时使用拍摄快照功能，之后虚拟机点击文件夹即导致宿主机崩溃

重启后，再次启动虚拟机时显示 `GNU GRUB` 控制台

```console
# 列出磁盘分区
grub> ls
(memdisk) (proc) (hd0) (hd0,gpt2) (hd0,gpt1)

# 分区损坏
grub> set root=(hd0,gpt2)
grub> ls /boot/grub
error: unknown filesystem.

# 分区可读但无配置
grub> set root=(hd0,gpt1)
grub> ls /boot/grub
error: file /boot/grub' not found.
```

设置启动引导
- vmware 设置 linux iso 到 `CD/DVD`
- `Power` 启动选项使用 `Power On to Firmware`
- UEFI 固件界面使用引导 `EFI VMware Virtual SATA CDROM Drive`
- `Try or Install Ubuntu` 进入系统

#### 终端查看分区信息

```console 
ubuntu@ubuntu :~ $ lsblk -f
# 引导
sr0
# 磁盘
nvme0n1
# 系统分区，可识别
    nvme0n1p1  
        vfat    FAT32
# 根分区，未识别
    nvme0n1p2
```

#### 只读模式查看根分区信息

```console
ubuntu@ubuntu :~ $ sudo e2fsck -n /dev/nvme0n1p2
e2fsck 1.47.2 (1-Jan-2025)
# 魔数异常，使用备份
ext2fs_open2: Bad magic number in super-block
e2fsck: Superblock invalid, trying backup blocks ...
# 异常关闭，未完全清空
Superblock needs_recovery flag is clear, but journal has data.
Recovery flag not set in backup superblock, so running journal anyway.
Clear journal? no

# 异常退出
/dev/nvme0n1p2 was not cleanly unmounted, check forced.
Resize inode not valid. Recreate? no

# 元数据异常
Pass 1: Checking inodes, blocks, and sizes
Inode 7, i_blocks is 106504, should be 8. Fix? no

# 根目录异常
Pass 2: Checking directory structure
Directory inode 2, block #0, offset 0: directory corrupted
Salvage? no

e2fsck: aborted

/dev/nvme0n1p2: ********** WARNING: Filesystem still has errors **********
```

#### 强制检查并尝试修复

```console 
ubuntu@ubuntu :~ $ sudo e2fsck -y -f /dev/nvme0n1p2
/dev/nvme0n1p2: ***** FILE SYSTEM WAS MODIFIED *****
/dev/nvme0n1p2: 592032/3866624 files (0.2% non-contiguous), 9540925/15452928 blocks
```

#### 挂载目录并复制 home 目录

```sh
# 挂载根目录分区
sudo mount /dev/nvme0n1p2 /mnt

# 查看分区内容
sudo ls -la /mnt/lost+found/

# 查找用户名 `/用户名/..`，或直接在文件 UI 中搜索
sudo find /mnt/lost+found/ -name 用户名 -type d
```

#### 导出数据

- 使用各种网络工具创建服务器-客户端带外
- VMware 添加 USB 控制器
    - 菜单栏 `Removable Devices` 或右下角 - `Connect (Disconnect from Host)` 以连接 USB 到虚拟机

### 休眠后虚拟机挂起导致无响应

虚拟机屏幕超时休眠，在输入密码状态时，虚拟机内点击挂起导致无响应
- 强制关闭电源