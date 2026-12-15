// https://elixir.bootlin.com/linux/v7.3.6/source/arch/x86/include/asm/elf.h

/* SPDX-License-Identifier: GPL-2.0 */
#ifndef _ASM_X86_ELF_H
#define _ASM_X86_ELF_H

/*
 * ELF 寄存器定义..
 */
#include <linux/thread_info.h>

#include <asm/ia32.h>
#include <asm/ptrace.h>
#include <asm/user.h>
#include <asm/auxvec.h>
#include <asm/fsgsbase.h>

typedef unsigned long elf_greg_t;

#define ELF_NGREG (sizeof(struct user_regs_struct) / sizeof(elf_greg_t))
typedef elf_greg_t elf_gregset_t[ELF_NGREG];

typedef struct user_i387_struct elf_fpregset_t;

#ifdef __i386__

#define R_386_NONE	0
#define R_386_32	1
#define R_386_PC32	2
#define R_386_GOT32	3
#define R_386_PLT32	4
#define R_386_COPY	5
#define R_386_GLOB_DAT	6
#define R_386_JMP_SLOT	7
#define R_386_RELATIVE	8
#define R_386_GOTOFF	9
#define R_386_GOTPC	10
#define R_386_NUM	11

/*
 * 这些用于设置核心转储中的参数。
 */
#define ELF_CLASS	ELFCLASS32
#define ELF_DATA	ELFDATA2LSB
#define ELF_ARCH	EM_386

#else

/* x86-64 重定位类型 */
#define R_X86_64_NONE		0	/* 无重定位 */
#define R_X86_64_64		1	/* 直接 64 位 */
#define R_X86_64_PC32		2	/* PC 相对 32 位有符号 */
#define R_X86_64_GOT32		3	/* 32 位 GOT 条目 */
#define R_X86_64_PLT32		4	/* 32 位 PLT 地址 */
#define R_X86_64_COPY		5	/* 运行时复制符号 */
#define R_X86_64_GLOB_DAT	6	/* 创建 GOT 条目 */
#define R_X86_64_JUMP_SLOT	7	/* 创建 PLT 条目 */
#define R_X86_64_RELATIVE	8	/* 按程序基址调整 */
#define R_X86_64_GOTPCREL	9	/* 32 位有符号 PC 相对
					   GOT 偏移 */
#define R_X86_64_32		10	/* 直接 32 位零扩展 */
#define R_X86_64_32S		11	/* 直接 32 位符号扩展 */
#define R_X86_64_16		12	/* 直接 16 位零扩展 */
#define R_X86_64_PC16		13	/* 16 位符号扩展 PC 相对 */
#define R_X86_64_8		14	/* 直接 8 位符号扩展 */
#define R_X86_64_PC8		15	/* 8 位符号扩展 PC 相对 */
#define R_X86_64_PC64		24	/* 放置相对 64 位有符号 */

/*
 * 这些用于设置核心转储中的参数。
 */
#define ELF_CLASS	ELFCLASS64
#define ELF_DATA	ELFDATA2LSB
#define ELF_ARCH	EM_X86_64

#endif

#include <asm/vdso.h>

extern unsigned int vdso64_enabled;
extern unsigned int vdso32_enabled;

/*
 * 这用于确保我们不会加载针对错误架构的内容。
 */
#define elf_check_arch_ia32(x) \
	(((x)->e_machine == EM_386) || ((x)->e_machine == EM_486))

#include <asm/processor.h>

#ifdef CONFIG_X86_32
#include <asm/desc.h>

#define elf_check_arch(x)	elf_check_arch_ia32(x)

/* SVR4/i386 ABI（第 3-31、3-32 页）指出，当程序启动时，%edx
   包含一个指向函数的指针，该函数可能已通过 `atexit` 注册。
   这为动态链接器提供了一种手段，用于为在代码运行之前已加载的共享库
   调用 DT_FINI 函数。

   值为 0 表示我们没有这样的处理程序。

   我们不妨确保其他所有内容也都被清零（%esp 除外），
   以使事情更具确定性。
 */
#define ELF_PLAT_INIT(_r, load_addr)		\
	do {					\
	_r->bx = 0; _r->cx = 0; _r->dx = 0;	\
	_r->si = 0; _r->di = 0; _r->bp = 0;	\
	_r->ax = 0;				\
} while (0)

/*
 * regs 是 struct pt_regs，pr_reg 是 elf_gregset_t（现在是
 * struct_user_regs，两者不同）
 */

#define ELF_CORE_COPY_REGS(pr_reg, regs)	\
do {						\
	pr_reg[0] = regs->bx;			\
	pr_reg[1] = regs->cx;			\
	pr_reg[2] = regs->dx;			\
	pr_reg[3] = regs->si;			\
	pr_reg[4] = regs->di;			\
	pr_reg[5] = regs->bp;			\
	pr_reg[6] = regs->ax;			\
	pr_reg[7] = regs->ds;			\
	pr_reg[8] = regs->es;			\
	pr_reg[9] = regs->fs;			\
	savesegment(gs, pr_reg[10]);		\
	pr_reg[11] = regs->orig_ax;		\
	pr_reg[12] = regs->ip;			\
	pr_reg[13] = regs->cs;			\
	pr_reg[14] = regs->flags;		\
	pr_reg[15] = regs->sp;			\
	pr_reg[16] = regs->ss;			\
} while (0);

#define ELF_PLATFORM	(utsname()->machine)
#define set_personality_64bit()	do { } while (0)

#else /* CONFIG_X86_32 */

/*
 * 这用于确保我们不会加载针对错误架构的内容。
 */
#define elf_check_arch(x)			\
	((x)->e_machine == EM_X86_64)

#define compat_elf_check_arch(x)					\
	((elf_check_arch_ia32(x) && ia32_enabled_verbose()) ||		\
	 (IS_ENABLED(CONFIG_X86_X32_ABI) && (x)->e_machine == EM_X86_64))

static inline void elf_common_init(struct thread_struct *t,
				   struct pt_regs *regs, const u16 ds)
{
	/* ax 获取 execve 的返回值。 */
	/*regs->ax = */ regs->bx = regs->cx = regs->dx = 0;
	regs->si = regs->di = regs->bp = 0;
	regs->r8 = regs->r9 = regs->r10 = regs->r11 = 0;
	regs->r12 = regs->r13 = regs->r14 = regs->r15 = 0;
	t->fsbase = t->gsbase = 0;
	t->fsindex = t->gsindex = 0;
	t->ds = t->es = ds;
}

#define ELF_PLAT_INIT(_r, load_addr)			\
	elf_common_init(&current->thread, _r, 0)

#define	COMPAT_ELF_PLAT_INIT(regs, load_addr)		\
	elf_common_init(&current->thread, regs, __USER_DS)

void compat_start_thread(struct pt_regs *regs, u32 new_ip, u32 new_sp, bool x32);
#define COMPAT_START_THREAD(ex, regs, new_ip, new_sp)	\
	compat_start_thread(regs, new_ip, new_sp, ex->e_machine == EM_X86_64)

void set_personality_ia32(bool);
#define COMPAT_SET_PERSONALITY(ex)			\
	set_personality_ia32((ex).e_machine == EM_X86_64)

#define COMPAT_ELF_PLATFORM			("i686")

/*
 * regs 是 struct pt_regs，pr_reg 是 elf_gregset_t（现在是
 * struct_user_regs，两者不同）。假定 current 是被转储的进程。
 */

#define ELF_CORE_COPY_REGS(pr_reg, regs)			\
do {								\
	(pr_reg)[0] = (regs)->r15;				\
	(pr_reg)[1] = (regs)->r14;				\
	(pr_reg)[2] = (regs)->r13;				\
	(pr_reg)[3] = (regs)->r12;				\
	(pr_reg)[4] = (regs)->bp;				\
	(pr_reg)[5] = (regs)->bx;				\
	(pr_reg)[6] = (regs)->r11;				\
	(pr_reg)[7] = (regs)->r10;				\
	(pr_reg)[8] = (regs)->r9;				\
	(pr_reg)[9] = (regs)->r8;				\
	(pr_reg)[10] = (regs)->ax;				\
	(pr_reg)[11] = (regs)->cx;				\
	(pr_reg)[12] = (regs)->dx;				\
	(pr_reg)[13] = (regs)->si;				\
	(pr_reg)[14] = (regs)->di;				\
	(pr_reg)[15] = (regs)->orig_ax;				\
	(pr_reg)[16] = (regs)->ip;				\
	(pr_reg)[17] = (regs)->cs;				\
	(pr_reg)[18] = (regs)->flags;				\
	(pr_reg)[19] = (regs)->sp;				\
	(pr_reg)[20] = (regs)->ss;				\
	(pr_reg)[21] = x86_fsbase_read_cpu();			\
	(pr_reg)[22] = x86_gsbase_read_cpu_inactive();		\
	savesegment(ds, (pr_reg)[23]);				\
	savesegment(es, (pr_reg)[24]);				\
	savesegment(fs, (pr_reg)[25]);				\
	savesegment(gs, (pr_reg)[26]);				\
} while (0);

/* 我不确定这里是否可以使用 '-' */
#define ELF_PLATFORM       ("x86_64")
extern void set_personality_64bit(void);
extern int force_personality32;

#endif /* !CONFIG_X86_32 */

#define CORE_DUMP_USE_REGSET
#define ELF_EXEC_PAGESIZE	4096

/*
 * 这是 PIE（带 INTERP 的 ET_DYN）加载的基址位置。在
 * 64 位上，它位于 4GB 以上，以便将整个 32 位地址
 * 空间留给想要将该区域用于 32 位指针的对象。
 */
#define ELF_ET_DYN_BASE		(mmap_is_ia32() ? 0x000400000UL : \
						  (DEFAULT_MAP_WINDOW / 3 * 2))

/* 这产生一个掩码，用户程序可用它来弄清楚此 CPU 支持什么
   指令集。这可以在用户空间中完成，
   但并不容易，而且我们已在此处完成了。 */

#define ELF_HWCAP		(boot_cpu_data.x86_capability[CPUID_1_EDX])

extern u32 elf_hwcap2;

/*
 * HWCAP2 提供带有内核启用的 CPU 特性的掩码，以便
 * 应用程序可以发现它可以安全地使用它们。
 * 这些位定义在 uapi/asm/hwcap2.h 中。
 */
#define ELF_HWCAP2		(elf_hwcap2)

/* 这产生一个字符串，ld.so 将用它来加载实现
   特定的库以进行优化。这比探测 uname 或 /proc/cpuinfo
   在意图上更为具体。

   目前，我们只有针对 Intel 各代的优化，
   但这可能会改变…… */

#define SET_PERSONALITY(ex) set_personality_64bit()

/*
 * 对于 elf_read_implies_exec() 返回 TRUE 的可执行文件，
 * 将自动设置 READ_IMPLIES_EXEC personality 标志。
 *
 * 确定结果的决策过程为：
 *
 *                 CPU: | 无 NX*    | 有 NX，ia32      | 有 NX，x86_64  |
 * ELF:                 |            |                  |                |
 * ---------------------|------------|------------------|----------------|
 * 缺少 PT_GNU_STACK    | exec-all   | exec-all         | exec-none      |
 * PT_GNU_STACK == RWX  | exec-stack | exec-stack       | exec-stack     |
 * PT_GNU_STACK == RW   | exec-none  | exec-none        | exec-none      |
 *
 *  exec-all  ：除由 noexec 文件系统上的文件支持外，所有 PROT_READ 用户映射都是可执行的。
 *  exec-none ：只有 PROT_EXEC 用户映射是可执行的。
 *  exec-stack：只有栈和 PROT_EXEC 用户映射是可执行的。
 *
 *  *此列没有架构效果：NX 标记被硬件忽略，但当 "wants X" 与
 *   内存权限标志中的 "cannot be X" 约束冲突时，可能会产生行为影响，
 *   如 https://lkml.kernel.org/r/20190418055759.GA3155@mellanox.com 所示
 *
 */
#define elf_read_implies_exec(ex, executable_stack)	\
	(mmap_is_ia32() && executable_stack == EXSTACK_DEFAULT)

struct task_struct;

#define	ARCH_DLINFO_IA32						\
do {									\
	if (VDSO_CURRENT_BASE) {					\
		NEW_AUX_ENT(AT_SYSINFO,	VDSO_ENTRY);			\
		NEW_AUX_ENT(AT_SYSINFO_EHDR, VDSO_CURRENT_BASE);	\
	}								\
	NEW_AUX_ENT(AT_MINSIGSTKSZ, get_sigframe_size());		\
} while (0)

/*
 * 在 X86_32 上为真，或在 X86_64 上模拟 IA32 时为真
 */
static inline int mmap_is_ia32(void)
{
	return IS_ENABLED(CONFIG_X86_32) ||
	       (IS_ENABLED(CONFIG_COMPAT) &&
		test_thread_flag(TIF_ADDR32));
}

extern unsigned long task_size_32bit(void);
extern unsigned long task_size_64bit(int full_addr_space);
extern unsigned long get_mmap_base(int is_legacy);
extern bool mmap_address_hint_valid(unsigned long addr, unsigned long len);
extern unsigned long get_sigframe_size(void);

#ifdef CONFIG_X86_32

#define __STACK_RND_MASK(is32bit) (0x7ff)
#define STACK_RND_MASK (0x7ff)

#define ARCH_DLINFO		ARCH_DLINFO_IA32

/* 如果 NEW_AUX_ENT 条目数量发生变化，请更新 AT_VECTOR_SIZE_ARCH */

#else /* CONFIG_X86_32 */

/* 64 位为 16GB，32 位为 8MB */
#define __STACK_RND_MASK(is32bit) ((is32bit) ? 0x7ff : 0x3fffff)
#define STACK_RND_MASK __STACK_RND_MASK(mmap_is_ia32())

#define ARCH_DLINFO							\
do {									\
	if (vdso64_enabled)						\
		NEW_AUX_ENT(AT_SYSINFO_EHDR,				\
			    (unsigned long __force)current->mm->context.vdso); \
	NEW_AUX_ENT(AT_MINSIGSTKSZ, get_sigframe_size());		\
} while (0)

/* 作为历史上的一个奇特之处，x32 和 x86_64 的 vDSO 是一起控制的。 */
#define ARCH_DLINFO_X32							\
do {									\
	if (vdso64_enabled)						\
		NEW_AUX_ENT(AT_SYSINFO_EHDR,				\
			    (unsigned long __force)current->mm->context.vdso); \
	NEW_AUX_ENT(AT_MINSIGSTKSZ, get_sigframe_size());		\
} while (0)

#define AT_SYSINFO		32

#define COMPAT_ARCH_DLINFO						\
if (exec->e_machine == EM_X86_64)					\
	ARCH_DLINFO_X32;						\
else if (IS_ENABLED(CONFIG_IA32_EMULATION))				\
	ARCH_DLINFO_IA32

#define COMPAT_ELF_ET_DYN_BASE	(TASK_UNMAPPED_BASE + 0x1000000)

#endif /* !CONFIG_X86_32 */

#define VDSO_CURRENT_BASE	((unsigned long)current->mm->context.vdso)

#define VDSO_ENTRY							\
	((unsigned long)current->mm->context.vdso +			\
	 vdso32_image.sym___kernel_vsyscall)

struct linux_binprm;

#define ARCH_HAS_SETUP_ADDITIONAL_PAGES 1
extern int arch_setup_additional_pages(struct linux_binprm *bprm,
				       int uses_interp);
extern int compat_arch_setup_additional_pages(struct linux_binprm *bprm,
					      int uses_interp, bool x32);
#define COMPAT_ARCH_SETUP_ADDITIONAL_PAGES(bprm, ex, interpreter)	\
	compat_arch_setup_additional_pages(bprm, interpreter,		\
					   (ex->e_machine == EM_X86_64))

extern bool arch_syscall_is_vdso_sigreturn(struct pt_regs *regs);

/* 不要更改这些值。参见 get_align_mask() */
enum align_flags {
	ALIGN_VA_32	= BIT(0),
	ALIGN_VA_64	= BIT(1),
};

struct va_alignment {
	int flags;
	unsigned long mask;
	unsigned long bits;
} ____cacheline_aligned;

extern struct va_alignment va_align;
#endif /* _ASM_X86_ELF_H */