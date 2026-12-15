[项目 github](https://github.com/slimm609/checksec) 
- [项目 gitpage](https://slimm609.github.io/checksec)

[man.archlinux](https://man.archlinux.org/man/extra/checksec/checksec.1.en)

# checksec

```sh
checksec 	[--help] [--version] [--output table|xml|json|yaml] [--libc path] [--no-banner] [--no-headers] [--no-warnings] [--color auto|always|never] command [command-options]
```

## 描述

`checksec` 检查 ELF 可执行文件、运行中进程和 Linux 内核的安全属性——`RELRO`、栈金丝雀、`NX`、`PIE`、控制流完整性（`CFI`）、`FORTIFY_SOURCE` 等。

除了报告原始缓解态势外，`checksec` 还能推理**该态势未能阻止哪些攻击技术**（“可利用性推理”，`--exploit`），并输出一份**可直接粘贴到 LLM 中的自带依据报告**（`-o llm`）。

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

## 待归档

查看安全属性“声明”
- PIE：
	- 含义：位置无关可执行文件。开启 PIE 后，程序每次加载到内存时，其基地址（包括代码段、数据段等）都是随机的。
	- 影响：这实现了程序的地址空间布局随机化（ASLR）。攻击者无法提前预测任何函数或数据的固定地址，必须首先通过信息泄露来获取一个真实的地址，然后才能计算其他地址。
- Canary：
	- 含义：栈保护（金丝雀）已启用。在函数调用时，会在栈上的返回地址前插入一个随机值（canary），函数返回前会检查该值是否被改变。
	- 影响：如果发生栈溢出并覆盖了返回地址，必然会破坏这个 canary 值，导致程序检测到异常并立即终止。这直接阻止了普通的栈溢出攻击。在 CTF 中，你需要通过信息泄露来获取 canary 的值，或者在溢出时精确地绕过它。
- NX / Stack Executable：
	- 含义：数据执行保护。它通过 CPU 的 NX 位将内存中的数据区（如栈、堆）标记为不可执行。
	- 影响：即使你通过漏洞将恶意代码（shellcode）注入到栈或堆上，CPU 也无法在那里执行指令。这使得传统的“注入并跳转”攻击失效，攻击者必须转向 Ret2libc 或 ROP 等利用已有代码片段的技术。
- RELRO：Full 
	- 含义：重定位表只读。它主要保护程序的 GOT（全局偏移表），防止攻击者通过缓冲区溢出等手段篡改 GOT 表中的函数地址。
	- 影响：Full RELRO 使得 GOT 表在程序启动后完全不可写，这基本封杀了 GOT 表劫持（GOT overwrite）的攻击手法。在 CTF 中，这通常意味着你需要寻找其他利用路径，比如 ROP（Return-Oriented Programming）。
- stripped：
	是否剥离符号表（函数名、变量名等调试信息）

查看 cpu 是否支持此特性：`grep -m1 -oE 'shstk|ibt' /proc/cpuinfo`。  
编译时设置了静态特性，然而运行时内核/硬件不一定支持，支持 CET 的 CPU 消费级硬件出现在 2020 后，服务器级出现在 2021 年后。
- `shstk`
	含义：影子栈（Shadow Stack）。这是 Intel CET（Control-Flow Enforcement Technology）技术的一部分。它会为程序维护一个专门的、受保护的“影子栈”，用于存放返回地址的副本。
	影响：当函数返回时，CPU 会同时从普通栈和影子栈中弹出返回地址并进行比对。如果攻击者修改了普通栈上的返回地址，两个地址会不一致，CPU 会触发异常。这极大地增加了 ROP 攻击的难度。
- `ibt`
	- 含义：间接分支追踪（Indirect Branch Tracking）。同样是 CET 的一部分，它要求所有的间接跳转（如 jmp rax、call rdx）必须跳转到一个以特殊指令（如 ENDBR64）开头的位置。
	- 影响：这可以有效防御 JOP（Jump-Oriented Programming）和 COP（Call-Oriented Programming）等攻击，因为攻击者无法随意跳转到代码段的中间位置，只能跳转到合法的函数入口或指定的跳转板。

