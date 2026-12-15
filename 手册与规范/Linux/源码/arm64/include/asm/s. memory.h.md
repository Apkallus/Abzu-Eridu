https://elixir.bootlin.com/linux/v7.3.6/source/arch/arm64/include/asm/memory.h

```c
/*
 * PAGE_OFFSET - 线性映射起点的虚拟地址，位于 TTBR1 地址空间的起点。
 * PAGE_END - 线性映射的终点，所有其他内核映射从这里开始。
 * KIMAGE_VADDR - 内核镜像起点的虚拟地址。
 * VA_BITS - 虚拟地址的最大位数。
 */
#define VA_BITS			(CONFIG_ARM64_VA_BITS)

#if VA_BITS > 48
#ifdef CONFIG_ARM64_16K_PAGES
#define VA_BITS_MIN		(47)
#else
#define VA_BITS_MIN		(48)
#endif
#else
#define VA_BITS_MIN		(VA_BITS)
#endif
```