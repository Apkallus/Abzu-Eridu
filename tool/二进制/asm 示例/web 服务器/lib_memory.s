.intel_syntax noprefix

/**

汇编目标文件
gcc -c lib_memory.s -o lib_memory.o

编译共享库
gcc -shared -fPIC lib_memory.s -o lib_memory.so

*/



/*
void *memchr(size_t n;
             const void s[n], int c, size_t n);

`memchr`() 扫描由 `s` 指向的内存区域的前 `n` 个字节，
查找 `c` 的首次出现。

lib_memchr(
    *s : rdi # 内存区域
    c : rsi # 字符
    n : rdx # 内存区域大小
) ->

`memchr`() 返回指向匹配字节的指针；
如果该字符未出现在给定内存区域中，则返回 `NULL`。

*/

.global lib_memchr
lib_memchr:

    /* 若内存区域大小为0，则查找失败 */
    mov rax, 0
    test rdx, rdx
    jz lib_memchr_faile

    /*
    repne scasb(
        内存区域 : rdi
        字符 : rax
        rep 计数器 : rcx
        搜索方向 : DF # 内存方向递增
    )
    */

    # 使用参数 rdi
    mov rax, rsi
    mov rcx, rdx
    cld
    repne scasb # 逐字节查找

    # 清空返回寄存器
    mov rax, 0 

    # 若查找后仍为 ne，则查找失败，返回 0
    jne lib_memchr_faile

    # 下落时成功找到，当前指针位于字符 +1偏移处，需 -1 后返回指针
    dec rdi
    mov rax, rdi

    lib_memchr_faile:

    ret


/*
void *mempcpy(size_t n;
              void dest[restrict n], const void src[restrict n],
              size_t n);

`mempcpy()` 函数从内存区域 `src` 复制 `n` 个字节到内存区域 `dest`。
这些内存区域不得重叠。如果内存区域确实重叠，应使用 `memmove(3)`。

lib_mempcpy(
    *dest : rdi
    *src : rsi
    n : rdx
) ->

`mempcpy()` 函数返回指向最后一个写入字节之后一个位置的指针 `dest + n`。

*/

.global lib_mempcpy
lib_mempcpy:

    /**
    rep movsb(
        目的内存地址: rdi 
        源内存地址: rsi
        rep 计数器: rcx
        方向: DF # 内存方向递增
    )
    */

    # 使用参数 rdi
    # 使用参数 rsi
    mov rcx, rdx
    cld 
    rep movsb

    # 返回 `dest + n`
    mov rax, rdi
    ret



/*
void *memmem(size_t hsize, size_t nsize;
             const void haystack[hsize], size_t hsize,
             const void needle[nsize], size_t nsize);

在大小为 `hsize` 的内存区域 `haystack` 中，
查找大小为 `nsize` 的子字符串 `needle` 首次出现的起始位置。

lib_memmem(
    *haystack : rdi # 内存区域
    hsize : rsi  # 内存区域大小
    *needle : rdx # 子串指针
    nsize : rcx # 子串大小
) -> 

返回指向该子字符串起始位置的指针；
如果未找到该子字符串，则返回 `NULL`。

*/

.global lib_memmem
lib_memmem:

    push r12
    push r13
    push r14
    push r15

    # 保存参数
    mov r12, rdi
    mov r13, rsi
    mov r14, rdx
    mov r15, rcx

    # 计算内存区域搜索上限：内存区域基址 + 内存区域大小 - 子串大小
    add r13, r12
    sub r13, r15

    # 内存区域指针匹配循环内递增，初始 -1
    dec r12 

    /* 循环调用内存比较 */
    lib_memmem_loop:

        # 内存指针递增 1字节
        inc r12

    /**
    repe cmpsb(
        内存区域 : rdi
        子串指针 : rsi
        rep 计数器: rcx # 子串大小
        搜索方向 : DF # 内存方向递增
    )
    */

        mov rdi, r12
        mov rsi, r14
        mov rcx, r15
        cld 
        repe cmpsb # 相等时继续比较下一字节

        # 查看计数器是否完全消耗为 0
        test rcx, rcx
        jz lib_memmem_find

        /* 若未找到 */
        # 未到达内存区域上限时，继续查找
        cmp r12, r13
        jl lib_memmem_loop

        # 否则查找失败，返回 0
        mov rax, 0
        jmp lib_memmem_faile

    # 下落时搜索完成，返回指向该子字符串起始位置的指针
    lib_memmem_find:
        mov rax, rdi
        sub rax, r15

    lib_memmem_faile:

    pop r15
    pop r14
    pop r13
    pop r12

    ret

