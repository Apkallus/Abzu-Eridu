# Windows 11

[Windows 11 下载](https://www.microsoft.com/en-us/software-download/windows11)

安装前在bios的“安全”选项卡中开启TPM选项，见 [微软TPM介绍](https://support.microsoft.com/zh-cn/windows/%E5%9C%A8%E7%94%B5%E8%84%91%E4%B8%8A%E5%90%AF%E7%94%A8-tpm-2-0-1fd5a332-360d-4f46-a1e7-ae6b0c90645c#ID0EDF)

设置
- 个性化
    - 锁屏界面
        - 个性化锁屏界面
            - 从 “windows 聚焦” 修改为 “图片”

## Windows KMS

[KMS 激活服务器与密钥](https://kms.cx/)
- 打开“终端管理员”，输入的命令：  
    1. `slmgr /skms 服务器地址`：设置 KMS 服务器地址 
    2. `slmgr /ipk 密钥`：设置密钥
    3. `slmgr /ato`：连接 KMS 服务器，进行激活  
    4. `slmgr /xpr`：查询激活状态  

## 运行时库与驱动

[Visual C++ 运行时库下载](https://learn.microsoft.com/zh-cn/cpp/windows/latest-supported-vc-redist?view=msvc-170)

[AMD 驱动下载](https://www.amd.com/zh-cn/support/download/drivers.html)
- [设置指南](https://www.techspot.com/guides/3144-amd-software/)
- `设置 - 首选项`
    关闭广告，设置语言为中文
- `性能 - 调整 - 导入文件`
    导入显卡自定义配置文件 
- `设置 - 显示器 - 显示选项`
    - `可变刷新率` 启用，记得同时在显示器本身的设置中开启 FreeSync
    - `GPU缩放` 关闭
    - `颜色深度` 设置为原生的8bcp，关闭8抖10
    - `像素格式` RGB444 全RGB
- `游戏 - 显卡`
    - `帧数目标控制` 启用，设置响应的最大 FPS
    - `各向异性过滤` 启用，各向异性过滤级别8或16
    - `表面格式优化` 启用
    
[Intel 驱动下载](https://www.intel.cn/content/www/cn/zh/download-center/home.html)

[华擎主板 BIOS 镜像](https://botflakes.de/asrockwiki/bios/)
- 包含之后被删除的版本

[JDK 下载](https://www.oracle.com/cn/java/technologies/downloads)

[罗技驱动](https://www.logitechg.com/zh-cn/software/ghub)
- 或 windows 自带鼠标驱动，在个性化中关闭光效

## 系统设置

- `时间&语言 - 语言&区域 - 中文 - 语言选项 - 键盘` 
    设置中文输入法，或安装 rime
    - ps 命令强制应用语言设置
        ```powershell
        Install-Language zh-CN
        ```
- `系统 - 屏幕 - 高级显示器设置 - 选择刷新率`
    调整显示器刷新率 120hz，若144hz则更可能花屏
- `控制面板 - 硬件和声音 - 电源选项 - 系统设置 - 更改当前不可用的设置 - 关机设置`
    关闭快速启动 
- `个性化 - 动态光效`
    关闭鼠标等设备光效


## 任务项

自启动
- 任务计划程序 
    `%windir%\system32\taskschd.msc`
    - 设置任务项（开机自启项为任务项子类）
        - 设置启动延迟 
            `触发器 - 高级设置 延迟任务时间`

- 注册表 
    `regedit`
    - 用户注册表                
        `HKCU\Software\Microsoft\Windows\CurrentVersion\Run`
    - 系统注册表          
        `HKLM\Software\Microsoft\Windows\CurrentVersion\Run`
- 服务
    `services.msc`
    - 设置服务启动类型

复制注册表的程序路径与参数到任务计划中，并删除注册表项，以精确控制启动时延

延后同步/备份程序