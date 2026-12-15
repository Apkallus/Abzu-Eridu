https://elixir.bootlin.com/linux/v7.3.6/source/arch/x86/include/asm/elf.h


```c
/*
 * 这是 PIE（带 INTERP 的 ET_DYN）加载的基址位置。在
 * 64 位上，它位于 4GB 以上，以便将整个 32 位地址
 * 空间留给想要将该区域用于 32 位指针的对象。
 */
#define ELF_ET_DYN_BASE		(mmap_is_ia32() ? 0x000400000UL : \
						  (DEFAULT_MAP_WINDOW / 3 * 2))
```
- PIE 基准，页对齐后 `0x555555554000`