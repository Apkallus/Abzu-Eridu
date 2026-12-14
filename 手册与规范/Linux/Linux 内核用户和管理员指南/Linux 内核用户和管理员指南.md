https://docs.kernel.org/admin-guide/index.html
- 导航页

# Linux 内核用户和管理员指南

以下是一组随时间添加到内核中的面向用户的文档。目前这里整体顺序或组织还很少——这些材料并不是作为单一、连贯的文档编写的！希望情况会随时间迅速改善。

## 内核管理通用指南

本节包含总体信息，包括描述整个内核的 `README` 文件、内核参数文档等。

- Linux 内核发行版 6.x <http://kernel.org/>
- Linux 分配的設備（4.x+ 版本）
- 所有体系结构上的功能状态

内核管理接口的很大一部分是 `/proc` 和 `sysfs` 虚拟文件系统；这些文档描述如何与它们交互。

- 访问 `sysfs` 中信息的规则
- `/proc/sys` 文档
- CPU 拓扑信息如何通过 `sysfs` 导出
- Linux ABI 描述

安全相关文档：

- 硬件漏洞
- Linux 安全模块用法
- Perf 事件与工具安全

## 启动内核

- 启动配置
- 内核命令行参数
- EFI 启动桩
- 使用初始 RAM 磁盘（`initrd`）

## 跟踪定位和识别问题

以下是一组面向试图专门跟踪问题和缺陷的用户的文档。

- 报告问题
- 报告回归
- 如何快速构建精简的 Linux 内核
- 如何验证缺陷并二分回归
- 缺陷查找
- 二分回归
- 受污染的内核
- Ramoops oops/panic 记录器
- 动态调试
- 解释“No working init found.”启动挂起消息
- Kdump 文档——基于 kexec 的崩溃转储解决方案
- 性能监视器支持
- pstore 块 oops/panic 记录器
- 清除 `WARN_ONCE`
- 减少由 per-CPU kthread 引起的 OS 抖动
- 软锁检测器和硬锁检测器（又名 `nmi_watchdog`）
- 可靠性、可用性和可维护性（RAS）
- 错误解码
- 地址转换
- Linux 魔术系统请求键技巧

## 核心内核子系统

这些文档描述几乎在任何系统上都可能关注的核心内核管理接口。

- 控制组 v2
- 控制组版本 1
- CPU 隔离
- CPU 负载
- 内存管理
- 内核模块签名设施
- 命名空间
- NUMA 策略命中/未命中统计
- 电源管理
- 系统调用用户分发

对非原生二进制格式的支持。注意其中一些文档……很旧……

- 内核对杂项二进制格式的支持（`binfmt_misc`）
- 适用于 Linux 的 Java(TM) 二进制内核支持 v1.03
- 适用于 Linux 的 Mono(TM) 二进制内核支持

## 块层和文件系统管理

- 块层缓存（`bcache`）
- Android `binderfs` 文件系统
- 块设备
- CIFS
- 设备映射器
- `ext4` 通用信息
- 使用 `fanotify` 进行文件系统监视
- NFS
- I/O 统计字段
- 适用于 Linux 的 IBM 日志文件系统（JFS）
- RAID 阵列
- 使用 UFS
- SGI XFS 文件系统

## 设备特定指南

如何在 Linux 系统中配置硬件。

- ACPI 支持
- 以太网上的 ATA（AoE）
- 辅助显示器支持
- Linux 盲文控制台
- `btmrvl` 驱动
- Dell 远程 BIOS 更新驱动（`dell_rbu`）
- EDID
- GPIO
- 硬件随机数生成器
- 笔记本电脑驱动
- 并口 LCD/键盘面板支持
- 媒体子系统管理员和用户指南
- Linux NVMe 多路径
- `Parport`
- Linux 即插即用文档
- RapidIO 子系统指南
- 适用于 Linux 的实时时钟（RTC）驱动
- Linux 串行控制台
- 视频模式选择支持 2.13
- 热子系统
- USB4 和 Thunderbolt
- VGA 软件光标
- 视频输出切换器控制

## 工作负载分析

本节开始提供对为安全关键应用分析 Linux 内核的应用程序开发人员和系统集成人员有用的信息。这里会找到支持分析内核与应用程序交互以及关键内核子系统预期的文档。

- 发现工作负载使用的 Linux 内核子系统

## 其他所有内容

一些难以归类且通常已过时的文档。

- LDM - 逻辑磁盘管理器（动态磁盘）
- Unicode 支持