https://github.com/slimm609/checksec/blob/main/docs/index.md

# checksec

`checksec` 检查 ELF 可执行文件、运行中进程和 Linux 内核的安全属性——`RELRO`、栈金丝雀、`NX`、`PIE`、控制流完整性（`CFI`）、`FORTIFY_SOURCE` 等。

它最初由 Tobias Klein 于 2011 年编写为 `bash` 脚本（[原始站点](http://www.trapkit.de/tools/checksec.html)）。本项目是用 `Go` 的现代重写，以单个静态二进制文件分发。

除了报告原始缓解态势外，`checksec` 还能推理**该态势未能阻止哪些攻击技术**（“可利用性推理”，`--exploit`），并输出一份**可直接粘贴到 LLM 中的自带依据报告**（`-o llm`）。

## 安装

### 二进制发行版

从[发布页面](https://github.com/slimm609/checksec/releases)下载预构建二进制文件，并将其放到你的 `PATH` 中：

```sh
install -m 0755 checksec /usr/local/bin/checksec
```

### 软件包

`.deb`、`.rpm` 和 `.apk` 包附在每个[发布版](https://github.com/slimm609/checksec/releases)中。

### Docker

```sh
docker run --rm -v "$PWD:/data" slimm609/checksec:latest file /data/your-binary
```

### 从源码

```sh
go install github.com/slimm609/checksec/v3@latest
```

## 快速开始

```sh
# 检查单个二进制文件
checksec file /bin/ls

# 递归检查目录
checksec dir /usr/bin -r

# 按 PID 检查运行中的进程
checksec proc 1

# 检查运行中内核的加固配置
checksec kernel

# 推理该态势未阻止哪些攻击技术
checksec file /bin/ls --exploit

# 输出一份可粘贴到 LLM 助手的自带依据报告
checksec file /bin/ls -o llm
```

示例输出：

```console
$ checksec file /bin/ls
RELRO           STACK CANARY   NX           PIE          RPATH      RUNPATH    FILE
Full RELRO      Canary Found   NX enabled   PIE Enabled  No RPATH   No RUNPATH /bin/ls
```

## 接下来去哪里

- “使用”  
    命令行标志、扫描模式以及输出格式（`CLI`、`CSV`、`JSON`、`XML`、`YAML`）。

- “理解输出”  
    颜色含义，以及如何阅读每个状态值——包括 `Unknown` 和 `N/A`。

- “检查参考”  
    每项检查的说明：它防护什么、如何检测、所有可能值，以及如何启用它。

- “可利用性”  
    `--exploit` 推理缓解态势未能阻止哪些攻击技术——引用证据、诚实分级，绝不声称“可利用”。

- “LLM 输出”  
    `-o llm` 输出一份自带依据的 Markdown 报告，设计用于粘贴到 LLM 助手中，使其依据工具而非记忆进行推理。

> **在找某个具体值的含义？**
>
> 如果你看到类似 `FORTIFY Lvl → Unknown` 的内容，不确定它是什么意思，请先看“理解输出”，然后跳转到相关的“检查参考”页面。