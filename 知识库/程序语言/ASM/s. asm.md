[intel 软件开发指南](https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html)
- 各种版本拥有相同内容，仅拆分卷数量不同

指令
- [intel 软件开发指南的指令索引](https://intel.github.io/SDM/sdm.html)
- [felixcloutier 社区指令索引 - 停止更新](https://www.felixcloutier.com/x86/)
- [x86asm 社区指令与操作码 - 停止更新](http://ref.x86asm.net/)

汇编器、链接器：伪指令、段
- [gnu as 汇编器文档](https://sourceware.org/binutils/docs/as/index.html)
- [nasm 汇编器文档](https://www.nasm.us/doc/)
- [gnu ld 链接器文档](https://sourceware.org/binutils/docs/ld.html)

系统调用
- [syscall.sh 社区系统调用](https://syscall.sh/) ⭐
    - 几乎所有信息：包含参数、寄存器，以及手册与源码的导航，优先查询
- [linux 系统调用编号](https://github.com/torvalds/linux/blob/master/arch/x86/entry/syscalls/syscall_64.tbl)
    - 仅 linux 内的名称与编号
- [syscalls.mebeim 社区系统调用](https://syscalls.mebeim.net/?table=x86/64/x64/latest)

[microsoft ABI](https://learn.microsoft.com/zh-cn/cpp/build/x64-software-conventions?view=msvc-170)

# asm

## 使用

### 模板伪指令

```asm
.intel_syntax noprefix
.global _start

_start:

汇编代码

```
- 英特尔风格语法，且无前缀
- as 设置 ld 可见符号：作为入口的 `_start`。避免警告
    - gcc 默认添加入口，导致双重 `_start` 异常。若保留手动入口，需添加参数禁用标准库
- 文件末尾空行。避免警告

### 编译命令

```sh
# 汇编 + 链接
as asm_test.s -o asm_test.o
ld asm_test.o -o asm_test.exe

# 编译
gcc -nostdlib -lgcc asm_test.s -o asm_test.exe
```
- 输入文件放在 `-o` 选择前，避免意外被静默覆盖
