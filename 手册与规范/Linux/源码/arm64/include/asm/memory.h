// https://elixir.bootlin.com/linux/v7.3.6/source/arch/arm64/include/asm/memory.h

/* SPDX-License-Identifier: GPL-2.0-only */
/*
 * 基于 arch/arm/include/asm/memory.h
 *
 * Copyright (C) 2000-2002 Russell King
 * Copyright (C) 2012 ARM Ltd.
 *
 * 注意：此文件不应被非 asm/.h 文件包含
 */
#ifndef __ASM_MEMORY_H
#define __ASM_MEMORY_H

#include <linux/const.h>
#include <linux/sizes.h>
#include <asm/page-def.h>

/*
 * PCI I/O 空间的大小。它必须保持为 2 的幂，以便
 * IO_SPACE_LIMIT 作为 I/O 地址低位的掩码。
 */
#define PCI_IO_SIZE		SZ_16M

/*
 * VMEMMAP_SIZE - 允许整个线性区域被一个 struct page 数组覆盖
 *
 * 如果配置为 52 位内核 VA，那么我们的 VMEMMAP_SIZE
 * 需要覆盖从 52 位 PAGE_OFFSET 开始一直到 48 位 PAGE_END 的
 * 内存区域。这允许我们保持恒定的 PAGE_OFFSET，并在硬件不支持
 * 52 位时“回退”到使用 VMEMMAP 的较高端。
 */
#define VMEMMAP_RANGE	(_PAGE_END(VA_BITS_MIN) - PAGE_OFFSET)
#define VMEMMAP_SIZE	((VMEMMAP_RANGE >> PAGE_SHIFT) * sizeof(struct page))

/*
 * PAGE_OFFSET - 线性映射起点的虚拟地址，位于 TTBR1 地址空间的起点。
 * PAGE_END - 线性映射的终点，所有其他内核映射从这里开始。
 * KIMAGE_VADDR - 内核镜像起点的虚拟地址。
 * VA_BITS - 虚拟地址的最大位数。
 */
#define VA_BITS			(CONFIG_ARM64_VA_BITS)
#define _PAGE_OFFSET(va)	(-(UL(1) << (va)))
#define PAGE_OFFSET		(_PAGE_OFFSET(VA_BITS))
#define KIMAGE_VADDR		(MODULES_END)
#define MODULES_END		(MODULES_VADDR + MODULES_VSIZE)
#define MODULES_VADDR		(_PAGE_END(VA_BITS_MIN))
#define MODULES_VSIZE		(SZ_2G)
#define VMEMMAP_START		(VMEMMAP_END - VMEMMAP_SIZE)
#define VMEMMAP_END		(-UL(SZ_1G))
#define PCI_IO_START		(VMEMMAP_END + SZ_8M)
#define PCI_IO_END		(PCI_IO_START + PCI_IO_SIZE)
#define FIXADDR_TOP		(-UL(SZ_8M))

#if VA_BITS > 48
#ifdef CONFIG_ARM64_16K_PAGES
#define VA_BITS_MIN		(47)
#else
#define VA_BITS_MIN		(48)
#endif
#else
#define VA_BITS_MIN		(VA_BITS)
#endif

#define _PAGE_END(va)		(-(UL(1) << ((va) - 1)))

#define KERNEL_START		_text
#define KERNEL_END		_end

/*
 * 通用和基于软件的标签 KASAN 模式分别需要内核虚拟地址空间的
 * 1/8 和 1/16 用于存储影子内存。
 *
 * 虚拟内存地址与其对应的影子内存地址之间的映射基于以下公式定义：
 *
 *     shadow_addr = (addr >> KASAN_SHADOW_SCALE_SHIFT) + KASAN_SHADOW_OFFSET
 *
 * 其中 KASAN_SHADOW_SCALE_SHIFT 是映射到单个影子字节的位数阶数，
 * KASAN_SHADOW_OFFSET 是偏移该映射的常量。注意 KASAN_SHADOW_OFFSET
 * 并不指向影子内存区域的起点。
 *
 * 基于此映射，我们定义两个常量：
 *
 *     KASAN_SHADOW_START：影子内存区域的起点；
 *     KASAN_SHADOW_END：影子内存区域的终点。
 *
 * 首先定义 KASAN_SHADOW_END，它是根据映射公式对应于可能的虚拟内核
 * 内存地址上界 UL(1) << 64 的影子地址。
 *
 * 其次基于 KASAN_SHADOW_END 定义 KASAN_SHADOW_START。影子内存起点
 * 必须映射到最低可能的虚拟内核内存地址，因此它取决于地址空间的实际位数。
 *
 * 由于 KASAN 在栈变量之间插入红区，这会显著增加栈内存使用量。
 * 因此，我们将（最小）栈大小加倍。
 */
#if defined(CONFIG_KASAN_GENERIC) || defined(CONFIG_KASAN_SW_TAGS)
#define KASAN_SHADOW_OFFSET	_AC(CONFIG_KASAN_SHADOW_OFFSET, UL)
#define KASAN_SHADOW_END	((UL(1) << (64 - KASAN_SHADOW_SCALE_SHIFT)) + KASAN_SHADOW_OFFSET)
#define _KASAN_SHADOW_START(va)	(KASAN_SHADOW_END - (UL(1) << ((va) - KASAN_SHADOW_SCALE_SHIFT)))
#define KASAN_SHADOW_START	_KASAN_SHADOW_START(vabits_actual)
#define PAGE_END		KASAN_SHADOW_START
#define KASAN_THREAD_SHIFT	1
#else
#define KASAN_THREAD_SHIFT	0
#define PAGE_END		(_PAGE_END(VA_BITS_MIN))
#endif /* CONFIG_KASAN */

#define DIRECT_MAP_PHYSMEM_END	__pa(PAGE_END - 1)

#define MIN_THREAD_SHIFT	(14 + KASAN_THREAD_SHIFT)

/*
 * VMAP 栈按页粒度分配，因此我们必须确保此类栈为页大小的倍数。
 */
#if (MIN_THREAD_SHIFT < PAGE_SHIFT)
#define THREAD_SHIFT		PAGE_SHIFT
#else
#define THREAD_SHIFT		MIN_THREAD_SHIFT
#endif

#if THREAD_SHIFT >= PAGE_SHIFT
#define THREAD_SIZE_ORDER	(THREAD_SHIFT - PAGE_SHIFT)
#endif

#define THREAD_SIZE		(UL(1) << THREAD_SHIFT)

/*
 * 通过将 VMAP 栈对齐到 2 * THREAD_SIZE，我们可以通过检查
 * sp & (1 << THREAD_SHIFT) 来检测溢出，这可以在入口汇编中
 * 以低成本完成。
 */
#define THREAD_ALIGN		(2 * THREAD_SIZE)

#define IRQ_STACK_SIZE		THREAD_SIZE

#define OVERFLOW_STACK_SIZE	SZ_4K

#define NVHE_STACK_SHIFT       PAGE_SHIFT
#define NVHE_STACK_SIZE        (UL(1) << NVHE_STACK_SHIFT)

/*
 * 在 [x29, x30] 的最小帧大小下，hyp 栈与 overflow 栈总大小的
 * 正好一半是保存展开的堆栈跟踪所需的最大大小；再加上一个
 * 额外条目来界定末尾。
 */
#define NVHE_STACKTRACE_SIZE	((OVERFLOW_STACK_SIZE + NVHE_STACK_SIZE) / 2 + sizeof(long))

/*
 * 内核段（例如 .text、.data）的对齐。
 *
 *  4 KB 粒度：16 个 3 级条目，带 contiguous 位
 * 16 KB 粒度： 4 个 3 级条目，不带 contiguous 位
 * 64 KB 粒度： 1 个 3 级条目
 */
#define SEGMENT_ALIGN		SZ_64K

/*
 * 可用的内存类型。
 *
 * 重要：MT_NORMAL 必须为索引 0，因为 vm_get_page_prot() 可能会为
 *        PROT_MTE 映射“或”入 MT_NORMAL_TAGGED 内存类型。注意
 *        protection_map[] 只包含 MT_NORMAL 属性。
 */
#define MT_NORMAL		0
#define MT_NORMAL_TAGGED	1
#define MT_NORMAL_NC		2
#define MT_DEVICE_nGnRnE	3
#define MT_DEVICE_nGnRE		4

/*
 * 当 HCR_EL2.FWB=0 时 Stage-2 转换的内存类型。关于这些属性如何
 * 与 Stage-1 组合的细节，参见 R_HMNDG、R_TNHFM、R_GQFSF 和 I_MCQKW。
 */
#define MT_S2_NORMAL		0xf
#define MT_S2_NORMAL_NC		0x5
#define MT_S2_DEVICE_nGnRE	0x1
#define MT_S2_AS_S1		MT_S2_NORMAL

/*
 * 当 HCR_EL2.FWB=1 时 Stage-2 转换的内存类型。Stage-2 强制
 * Normal-WB 和 Device-nGnRE，除非我们主动声明 S1 优先。细节见
 * R_VRJSW 和 R_RHWZM。
 */
#define MT_S2_FWB_NORMAL	6
#define MT_S2_FWB_NORMAL_NC	5
#define MT_S2_FWB_DEVICE_nGnRE	1
#define MT_S2_FWB_AS_S1		7

#ifdef CONFIG_ARM64_4K_PAGES
#define IOREMAP_MAX_ORDER	(PUD_SHIFT)
#else
#define IOREMAP_MAX_ORDER	(PMD_SHIFT)
#endif

/*
 *  展开写为 (swapper_pg_dir - reserved_pg_dir)，因为这无法在
 *  链接时之前计算。
 */
#define RESERVED_SWAPPER_OFFSET	(PAGE_SIZE)

/*
 *  展开写为 (swapper_pg_dir - tramp_pg_dir)，因为这无法在
 *  链接时之前计算。
 */
#define TRAMP_SWAPPER_OFFSET	(2 * PAGE_SIZE)

#ifndef __ASSEMBLER__

#include <linux/bitops.h>
#include <linux/compiler.h>
#include <linux/mmdebug.h>
#include <linux/types.h>
#include <asm/boot.h>
#include <asm/bug.h>
#include <asm/sections.h>
#include <asm/sysreg.h>

static inline u64 __pure read_tcr(void)
{
	u64  tcr;

	// read_sysreg() 使用 asm volatile，因此在此处避免使用它
	asm("mrs %0, tcr_el1" : "=r"(tcr));
	return tcr;
}

#if VA_BITS > 48
// 由于 #include 地狱的原因，我们无法在此处使用 TCR_T1SZ_OFFSET/TCR_T1SZ_MASK
#define vabits_actual		(64 - ((read_tcr() >> 16) & 63))
#else
#define vabits_actual		((u64)VA_BITS)
#endif

extern s64			memstart_addr;
/* PHYS_OFFSET - 内存起点的物理地址。 */
#define PHYS_OFFSET		({ VM_BUG_ON(memstart_addr & 1); memstart_addr; })

/* 内核虚拟映射与物理映射之间的偏移 */
extern u64			kimage_voffset;

static inline unsigned long kaslr_offset(void)
{
	return (u64)&_text - KIMAGE_VADDR;
}

#ifdef CONFIG_RANDOMIZE_BASE
void kaslr_init(void);
static inline bool kaslr_enabled(void)
{
	extern bool __kaslr_is_enabled;
	return __kaslr_is_enabled;
}
#else
static inline void kaslr_init(void) { }
static inline bool kaslr_enabled(void) { return false; }
#endif

/*
 * 在发现阶段允许所有内存。我们稍后将其裁剪。
 */
#define MIN_MEMBLOCK_ADDR	0
#define MAX_MEMBLOCK_ADDR	U64_MAX

/*
 * PFN 用于描述任何物理页；这意味着
 * PFN 0 == 物理地址 0。
 *
 * 这是内核直接映射视图中第一个 RAM 页的 PFN。
 * 我们也假定它是 mem_map 中的第一个 RAM 页。
 */
#define PHYS_PFN_OFFSET	(PHYS_OFFSET >> PAGE_SHIFT)

/*
 * 处理数据中止、观察点或指令陷阱时，我们可能最终得到一个
 * 带标签的用户态指针。清除标签以获得一个合理的指针，
 * 例如传递给 access_ok()。
 */
#define __untagged_addr(addr)	\
	((__force __typeof__(addr))sign_extend64((__force u64)(addr), 55))

#define untagged_addr(addr)	({					\
	u64 __addr = (__force u64)(addr);					\
	__addr &= __untagged_addr(__addr);				\
	(__force __typeof__(addr))__addr;				\
})

#if defined(CONFIG_KASAN_SW_TAGS) || defined(CONFIG_KASAN_HW_TAGS)
#define __tag_shifted(tag)	((u64)(tag) << 56)
#define __tag_reset(addr)	__untagged_addr(addr)
#define __tag_get(addr)		(__u8)((u64)(addr) >> 56)
#else
#define __tag_shifted(tag)	0UL
#define __tag_reset(addr)	(addr)
#define __tag_get(addr)		0
#endif /* CONFIG_KASAN_SW_TAGS || CONFIG_KASAN_HW_TAGS */

static inline const void *__tag_set(const void *addr, u8 tag)
{
	u64 __addr = (u64)addr & ~__tag_shifted(0xff);
	return (const void *)(__addr | __tag_shifted(tag));
}

#ifdef CONFIG_KASAN_HW_TAGS
#define arch_enable_tag_checks_sync()		mte_enable_kernel_sync()
#define arch_enable_tag_checks_async()		mte_enable_kernel_async()
#define arch_enable_tag_checks_asymm()		mte_enable_kernel_asymm()
#define arch_enable_tag_checks_write_only()	mte_enable_kernel_store_only()
#define arch_suppress_tag_checks_start()	mte_enable_tco()
#define arch_suppress_tag_checks_stop()		mte_disable_tco()
#define arch_force_async_tag_fault()		mte_check_tfsr_exit()
#define arch_get_random_tag()			mte_get_random_tag()
#define arch_get_mem_tag(addr)			mte_get_mem_tag(addr)
#define arch_set_mem_tag_range(addr, size, tag, init)	\
			mte_set_mem_tag_range((addr), (size), (tag), (init))
#endif /* CONFIG_KASAN_HW_TAGS */

/*
 * 物理与虚拟 RAM 地址空间转换。这些是私有定义，
 * 不应在 memory.h 文件之外使用。请改用
 * virt_to_phys/phys_to_virt/__pa/__va。
 */


/*
 * 检查任意地址是否位于线性映射内，该映射位于
 * 内核 TTBR1 地址范围底部的 [PAGE_OFFSET, PAGE_END) 区间。
 */
#define __is_lm_address(addr)	(((u64)(addr) - PAGE_OFFSET) < (PAGE_END - PAGE_OFFSET))

#define __lm_to_phys(addr)	(((addr) - PAGE_OFFSET) + PHYS_OFFSET)
#define __kimg_to_phys(addr)	((addr) - kimage_voffset)

#define __virt_to_phys_nodebug(x) ({					\
	phys_addr_t __x = (phys_addr_t)(__tag_reset(x));		\
	__is_lm_address(__x) ? __lm_to_phys(__x) : __kimg_to_phys(__x);	\
})

#define __pa_symbol_nodebug(x)	__kimg_to_phys((phys_addr_t)(x))

#ifdef CONFIG_DEBUG_VIRTUAL
extern phys_addr_t __virt_to_phys(unsigned long x);
extern phys_addr_t __phys_addr_symbol(unsigned long x);
#else
#define __virt_to_phys(x)	__virt_to_phys_nodebug(x)
#define __phys_addr_symbol(x)	__pa_symbol_nodebug(x)
#endif /* CONFIG_DEBUG_VIRTUAL */

#define __phys_to_virt(x)	((unsigned long)((x) - PHYS_OFFSET) | PAGE_OFFSET)
#define __phys_to_kimg(x)	((unsigned long)((x) + kimage_voffset))

/*
 * 注意：驱动程序不应使用这些。它们用于转换 DMA 地址是错误的。
 * 请使用驱动 DMA 支持——参见 dma-mapping.h。
 */
#define virt_to_phys virt_to_phys
static inline phys_addr_t virt_to_phys(const volatile void *x)
{
	return __virt_to_phys((unsigned long)(x));
}

#define phys_to_virt phys_to_virt
static inline void *phys_to_virt(phys_addr_t x)
{
	return (void *)(__phys_to_virt(x));
}

/* 此处已需要用于在 virt_to_pfn() 中解析 __phys_to_pfn() */
#include <asm-generic/memory_model.h>

static inline unsigned long virt_to_pfn(const void *kaddr)
{
	return __phys_to_pfn(virt_to_phys(kaddr));
}

/*
 * 驱动程序也不应使用这些。
 */
#define __pa(x)			__virt_to_phys((unsigned long)(x))
#define __pa_symbol(x)		__phys_addr_symbol(RELOC_HIDE((unsigned long)(x), 0))
#define __pa_nodebug(x)		__virt_to_phys_nodebug((unsigned long)(x))
#define __va(x)			((void *)__phys_to_virt((phys_addr_t)(x)))
#define pfn_to_kaddr(pfn)	__va((pfn) << PAGE_SHIFT)
#define sym_to_pfn(x)		__phys_to_pfn(__pa_symbol(x))

/*
 *  virt_to_page(x)	将 _有效的_ 虚拟地址转换为 struct page *
 *  virt_addr_valid(x)	指示虚拟地址是否有效
 */

#if defined(CONFIG_DEBUG_VIRTUAL)
#define page_to_virt(x)	({						\
	__typeof__(x) __page = x;					\
	void *__addr = __va(page_to_phys(__page));			\
	(void *)__tag_set((const void *)__addr, page_kasan_tag(__page));\
})
#define virt_to_page(x)		pfn_to_page(virt_to_pfn(x))
#else
#define page_to_virt(x)	({						\
	__typeof__(x) __page = x;					\
	u64 __idx = ((u64)__page - VMEMMAP_START) / sizeof(struct page);\
	u64 __addr = PAGE_OFFSET + (__idx * PAGE_SIZE);			\
	(void *)__tag_set((const void *)__addr, page_kasan_tag(__page));\
})

#define virt_to_page(x)	({						\
	u64 __idx = (__tag_reset((u64)x) - PAGE_OFFSET) / PAGE_SIZE;	\
	u64 __addr = VMEMMAP_START + (__idx * sizeof(struct page));	\
	(struct page *)__addr;						\
})
#endif /* CONFIG_DEBUG_VIRTUAL */

#define virt_addr_valid(addr)	({					\
	__typeof__(addr) __addr = __tag_reset(addr);			\
	__is_lm_address(__addr) && pfn_is_map_memory(virt_to_pfn(__addr));	\
})

void dump_mem_limit(void);
#endif /* !__ASSEMBLER__ */

/*
 * 鉴于 GIC 架构允许 ITS 实现只能配置一次 LPI 表地址，
 * 具有许多 CPU 的 GICv3 系统在 kexec 之后可能会为其 LPI 表
 * 保留许多不同的区域（每个 CPU 一个），因为我们在 kexec 之后
 * 被迫重用相同的内存（因此事先通过 EFI 持久保留它）
 */
#if defined(CONFIG_EFI) && defined(CONFIG_ARM_GIC_V3_ITS)
# define INIT_MEMBLOCK_RESERVED_REGIONS	(INIT_MEMBLOCK_REGIONS + NR_CPUS + 1)
#endif

/*
 * 标记有 MEMBLOCK_NOMAP 标志的内存区域（例如 EFI_UNUSABLE_MEMORY
 * 类型的内存）可能会将连续内存块分成多个部分。因此，内存区域
 * 的数量很大。
 */
#ifdef CONFIG_EFI
#define INIT_MEMBLOCK_MEMORY_REGIONS	(INIT_MEMBLOCK_REGIONS * 8)
#endif


#endif /* __ASM_MEMORY_H */