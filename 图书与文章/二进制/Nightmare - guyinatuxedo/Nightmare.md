[静态站点 HTML](https://guyinatuxedo.github.io/index.html)
- 提取目录

[github md](https://github.com/guyinatuxedo/nightmare/tree/master) 
- 提取 md 文件

# Nightmare

Nightmare 是一门围绕 CTF 题目展开的二进制漏洞利用 / 逆向工程入门课程。我之所以这么叫它，是因为被武器化的 0day 打中是很多人的噩梦，而这些技能可以直接转化为从事那类工作的能力（另外，这也是一首很酷的歌）。

## Nightmare 有什么不同？

确实，外面已经有很多学习二进制漏洞利用 / 逆向工程技能的资源，那这个课程有什么不同？

- 内容量大  
  本课程内容非常多（目前超过 90 道题），并按线性顺序编排。

- writeup 详尽  
  每道题都配有详尽的 writeup，讲解如何从拿到二进制文件开始，一路做到 exploit 开发。

- 每个主题多道题  
  大多数模块都有多道不同的题目。你可以先用一道题学会攻击的原理，再应用到其他题上。而且同一问题的不同变体，也会涉及各自解题所需的知识。

- 全部使用开源工具  
  这里用到的所有工具都是免费且开源的，不需要去找 IDA 的盗版种子。

- 有地方提问  
  如果你有个问题已经卡了好几天、毫无进展（而且 Google 也帮不上忙），可以在这里提问。

我发现，能同时具备上述多数优点的资源少之又少。结果就是学这些技能会变得很困难：你并不清楚该学什么，也不知道该怎么学。这个项目本质上就是我为解决其中一些问题所做的一次尝试。

## 静态站点

如果你愿意，这里还有一个静态的 GitHub Pages 站点，大家都说它看起来更好：https://guyinatuxedo.github.io/

如果你想手动构建站点，我用的就是 `mdbook`。安装好 Rust 和 Cargo 之后，用 `sudo cargo install mdbook` 安装 `mdbook`，然后运行 `mdbook build` 即可。

## GitHub

这里列出的所有题目，都可以在 GitHub 上找到：https://github.com/guyinatuxedo/nightmare

## 特别感谢

特别感谢这些人：

- noopnoop  
  感谢他忍受我。

- digitalcold  
  让我看到 Nightmare 用 mdbook 能有多好看。

- 各位 nerd  
  感谢你们来看这个项目。

## Discord

如果你在某个问题上连续卡了好几个小时，Google 也回答不了，可以试着来 Discord 里问问（或者你只是想聊聊很酷的安全话题也行）。链接在这里：https://discord.gg/p5E3VZF

另外，如果你发现任何笔误或错误，欢迎在 Discord 里指出来。这里内容这么多，肯定至少有一处。

## 索引

这里是本课程全部内容的索引。你可以完整走一遍，也可以只做其中一部分（别让我来对你的人生指手画脚）。至于模块内题目的做题顺序，我建议从第一道开始。

### 入门篇：Departure

#### 0.) 项目介绍

#### 1.) 汇编入门

- 汇编入门
- 汇编逆向示例题

#### 2.) 工具入门

- `gdb-gef`
- `pwntools`
- `ghidra`

#### 3.) 逆向入门

- `pico18_strings`
- `helithumper_re`
- `csaw18_tourofx86pt1`
- `csaw19_beleaf`

### 栈篇 0：Stack Tendencies

#### 4.) 变量缓冲区溢出

- `Csaw18/boi`
- `TokyoWesterns17/just_do_it`
- `Tamu19_pwn1`

#### 5.) 缓冲区溢出：调用函数

- `Csaw18_getit`
- `Tu17_vulnchat`
- `Csaw16_warmup`

#### 5.1) ASLR/PIE 简介

- ASLR/PIE 快速讲解

#### 6.) 缓冲区溢出：执行 shellcode

- `Tamu19_pwn3`
- `Csaw17_pilot`
- `Tu18_shelleasy`

#### 6.1) NX 简介

- NX 讲解

#### 7.) 静态编译的 ROP 链

- `dcquals19_speedrun1`
- `bkp16_simplecalc`
- `dcquals16_feedme`

#### 7.1) stack canary 简介

- stack canary 介绍

#### 7.2) RELRO 简介

- RELRO 介绍

#### 8.) 动态编译的 ROP

- `csaw17_svc`
- `fb19_overfloat`
- `hs19_storytime`
- `csaw19_babyboi`
- `utc19_shellme`

### 综合篇 0：Stardust 挑战

#### 9.) 糟糕的随机种子

- `h3_time`
- `hsctf19_tuxtalkshow`
- `sunshinectf17_prepared`

#### 10.) 格式化字符串

- `backdoor17_bbpwn`
- `twesterns16_greeting`
- `pico_echo`
- `watevr19_betstar`

#### 11.) 数组索引

- `dcquals16_xkcd`
- `sawmpctf19_dreamheaps`
- `sunshinectf2017_alternativesolution`

#### 12.) Z3

- `tokyowesterns17_revrevrev`
- `tuctf_future`
- `hsctf19_abyte`

#### 13.) Angr

- `securityfest_fairlight`
- `plaid19_icancount`
- `defcamp15_r100`

### 栈篇 1：Return to Stack，真正的完美游戏

#### 14.) Ret2system

- `asis17_marymorton`
- `hxp18_poorcanary`
- `tu_guestbook`

#### 15.) 部分覆盖

- `Tu17_vulnchat2`
- `Tamu19_pwn2`
- `hacklu15_stackstuff`

#### 16.) SROP

- `backdoorctf_funsignals`
- `inctf17_stupiddrop`
- `swamp19_syscaller`
- `csaw19_smallboi`

#### 17.) 栈迁移 / 部分覆盖

- `defconquals19_speedrun4`
- `insomnihack18_onewrite`
- `xctf16_b0verfl0w`

#### 18.) Ret2Csu / Ret2dl

- `ropemporium_ret2csu`
- `0ctf 2018 babystack`

### 综合篇 1：Armstrong 挑战

#### 19.) Shellcoding 第 1 部分

- `defconquals19_s3`
- `Csaw18_shellpointcode`
- `defconquals19_s6`

#### 20.) 补丁 / 跳转

- `dcquals18_elfcrumble`
- `plaid19_plaid_part_planning_III`
- `csaw16_gametime`

#### 21.) .NET 逆向

- `csaw13_dotnet`
- `csaw13_bikinibonanza`
- `whitehat18_re06`

#### 22.) Movfuscation

- `sawmpctf19_future`
- `asis18quals_babyc`
- `other_movfuscated`

#### 23.) 自定义架构

- `h3_challenge0`
- `h3_challenge1`
- `h3_challenge2`
- `h3_challenge3`

### 堆篇 0：rip Angel Beats

#### 24.) 基础堆溢出

- `protostar_heap1`
- `protostar_heap0`
- `protostar_heap2`

#### 25.) 堆利用与 binning 入门

- 原理讲解

#### 26.) Heap Grooming

- 原理讲解
- `swamp19_heapgolf`
- `pico_areyouroot`

#### 27.) 编辑已释放 chunk（纯讲解）

- Use After Free
- Double Free
- Null Byte 堆合并

#### 28.) Fastbin 攻击

- 原理讲解
- `0ctf18_babyheap`
- `csaw17_auir`

#### 29.) tcache

- 原理讲解
- `dcquals19_babyheap`
- `plaid19_cpp`

#### 30.) unlink

- 原理讲解
- `hitcon14_stkof`
- `zctf16_note`

#### 31.) Unsorted Bin 攻击

- 原理讲解
- `hitcon_magicheap`
- `0ctf16_zer0storage`

#### 32.) Large Bin 攻击

- `largebin0_explanation`
- `largebin1_explanation`

#### 33.) 自定义 malloc

- `csawquals17_minesweeper`
- `csawquals18_AliensVSSamurai`
- `csawquals19_traveller`

### 综合篇 2：量产异世界 `#367`

#### 34.) Qemu / 模拟目标

- `csaw18_tour_of_x86_pt_2`
- `csaw15_hackingtime`
- `csaw17_realism`

#### 35.) 整数利用

- `puzzle`
- `int_overflow_post`
- `signed_unsigned_int_expl`

#### 36.) 混淆逆向

- `csaw15_wyvern`
- `csaw17_prophecy`
- `bkp16_unholy`

#### 37.) 文件系统利用

- `swamp19_badfile`

#### 38.) 大杂烩

- `csaw18_doubletrouble`
- `hackim19_shop`
- `unit_vars_expl`
- `csaw19_gibberish`

### 堆篇 1：heap x heap

#### 39.) House of Spirit

- 原理讲解
- `hacklu14_oreo`

#### 40.) House of Lore

- 原理讲解

#### 41.) House of Force

- 原理讲解
- `bkp16_cookbook`

#### 42.) House of Einherjar

- 原理讲解

#### 43.) House of Orange

- 原理讲解

#### 44.) 更多 tcache

- `csaw19_poppingCaps0`
- `csaw19_poppingCaps1`

#### 45.) 自动化 exploit 生成

- `csaw20_rop`

## 结语文档

- 参考资料
- 接下来做什么