.intel_syntax noprefix

/**

汇编目标文件
gcc -c lib_itoa.s -o lib_itoa.o

编译共享库
gcc -shared -fPIC lib_itoa.s -o lib_itoa.so

*/

/*
itoa_digit(
    10进制个位数字 : rdi
) -> 10进制数字对应 ASCII 码 : rax
*/
.global itoa_digit
itoa_digit:
    # 10进制个位数字，输出 ASCII 码，转为 int + 0x30

    # 初始化结果寄存器
    xor eax, eax 
    
    # 计算
    or rdi, 0x30
    mov rax, rdi

    ret

/*
itoa(
    整个10进制数字 : rdi
    字符串 buf: rsi
) -> 10进制对应的字符串 buf : rax
*/
.global itoa
itoa:
    # 输入10进制数字，调用解码个位数字的函数，移动拆分位并存入 buf

    # 保存寄存器
    push rbx
    push rbp
    push r12
    push r13
    push r14
    
    # 保存参数
    mov rbx, rdi
    mov r13, rsi

    # 除数（分母）
    mov r12, 10

    # 符号标记
    mov rbp, 0

    # 中转逆序 t_buf_end 地址
    # 从后向前逆序写（个位在高地址，最高位在低地址），最终内存复制
    lea r14, [rip + t_buf_end]

    /* 若为负数 */
    cmp rbx, 0
    jge is_pos

    # 反转符号，保存符号标记（之后条件写入）
    neg rbx
    mov rbp, 1

    is_pos:

    /* 循环调用个位数字转换函数 */
    itoa_loop:
        # 取10进制数字最的个位，直到整个数字为 0     
        # 0 执行一轮转换，在末尾退出  
        # rdx:rax / 10
        xor rdx, rdx
        mov rax, rbx
        div r12

        # 使用商 rax 更新数字，取余数 rdx 作为个位参数
        mov rbx, rax
        mov rdi, rdx

        # 调用转换函数，得到 ASCII 码
        call itoa_digit

        # 更新中转 buf 指针，指向可写位置
        dec r14

        # 添加到中转 buf
        mov BYTE PTR [r14], al

        /* 循环终止条件 */
        # 若数字为 0 则退出循环
        cmp rbx, 0
        je itoa_done

        jmp itoa_loop

    itoa_done:

    # 若为负数，设置符号到中转
    cmp rbp, 1 
    jne no_neg_flag

    dec r14
    mov BYTE PTR [r14], '-'

    no_neg_flag:

    /* 从逆序写入的中转 t_buf 复制到参数 buf  */

    # 设置内存地址与递增方向
    mov rdi, r13
    mov rsi, r14
    cld

    # 更新后的中转 t_buf 指针 r14，末尾地址 rdx (rip + t_buf_end)
    lea rdx, [rip + t_buf_end]  
    mov rcx, rdx
    sub rcx, r14 # 字节数量

    rep movsb # 执行内存复制指令

    # 当前指针位于 +1 处，直接添加 buf 字符串末尾终止符
    mov BYTE PTR [rdi], 0

    # 返回写入长度，计算指针距离
    mov rax, rdi
    sub rax, r13

    # 还原寄存器
    pop r14
    pop r13
    pop r12
    pop rbp
    pop rbx
    ret

# 0 初始化的内存块，作为字符串逆序 buf。或使用栈
.section .bss
.align 16
t_buf:
    .zero 128
t_buf_end:
