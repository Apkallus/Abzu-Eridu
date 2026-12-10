.intel_syntax noprefix

/**

汇编目标文件
gcc -c lib_atoi.s -o lib_atoi.o

编译共享库
gcc -shared -fPIC lib_atoi.s -o lib_atoi.so

*/

/*
atoi_digit(
    字符串指针 : rdi
) -> 字符对应数字 : rax
*/
.global atoi_digit
atoi_digit:
    # 输入字符串指针，取1字节，转为数字 chr - 0x30

    # 初始化结果寄存器
    xor eax, eax 
    
    # 取1字节，并计算
    mov al, BYTE PTR [rdi]
    sub al, 0x30

    ret

/*
atoi(
    字符串指针 : rdi
) -> 组装后的数字 : rax
*/
.global atoi
atoi:
    # 输入字符串指针，调用解码单个字符的函数，移动指针并组装数字

    # 保存寄存器
    push rbx
    push rbp
    push r12
    push r13

    # 保存参数
    mov rbx, rdi

    # 结果寄存器
    xor rbp, rbp

    /* 查看是否为负数,使用符号寄存器 */
    mov r13, 1
    cmp BYTE PTR [rbx], '-'
    jne is_pos
    
    # 若为负数：移动指针，保存符号
    inc rbx
    mov r13, -1

    is_pos:

    /* 循环调用单字节转换函数，计数器 r12 */
    xor r12, r12
    atoi_loop:
        /* 循环终止条件 */
        # 使用循环计数器
        # cmp r12, 2 
        # 或字符串终止符 `\x00`
        # cmp BYTE PTR [rbx], 0
        # je atoi_done

        # 或任意非数字字符，x - 0x30 后无符号比较 > 9 即超出 0-9
        xor rax, rax
        mov al, BYTE PTR [rbx]
        sub al, 0x30
        cmp al, 9
        ja atoi_done
        

        # 调用转换函数，得到十进制数字
        mov rdi, rbx
        call atoi_digit
        
        # 添加到结果寄存器，注意10进制计算
        imul rbp, 10
        add rbp, rax

        # 更新字符串指针与循环计数器
        inc rbx
        inc r12
        jmp atoi_loop

    atoi_done:

    # 最终结果，应用符号
    mov rax, rbp
    imul rax, r13

    # 还原寄存器
    pop r13
    pop r12
    pop rbp
    pop rbx
    ret
