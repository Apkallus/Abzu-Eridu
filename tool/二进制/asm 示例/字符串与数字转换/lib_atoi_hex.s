.intel_syntax noprefix

/**

编译共享库
gcc -shared -fPIC lib_atoi_hex.s -o lib_atoi_hex.so

*/

/*
atoi_hex_digit(
    字符串指针 : rdi
) -> 字符对应数字 : rax
*/
.global atoi_hex_digit
atoi_hex_digit:
    # 输入字符串指针，取1字节，转为16进制数字

    # 初始化结果寄存器
    xor eax, eax 
    
    # 取1字节到 r8b，并计算
    mov r8b, BYTE PTR [rdi]

    # 若为数字字符 0-9
    mov al, r8b
    sub al, '0'
    cmp al, 9
    jbe byte_done

    # 若为小写字母 a-f
    mov al, r8b
    sub al, 'a'
    cmp al, 6
    jb alpha

    # 若为大写字母 A-F
    mov al, r8b
    sub al, 'A'
    cmp al, 6
    jb alpha

    # 字母额外添加 10
    alpha:
    add al, 10

    byte_done:

    ret

/*
atoi_hex(
    字符串指针 : rdi
    长度 : rsi
) -> 组装后的数字 : rax
*/
.global atoi_hex
atoi_hex:
    # 输入字符串指针，调用解码单个字符的函数，移动指针并组装数字

    # 保存寄存器
    push rbx
    push rbp
    push r12

    # 保存长度参数
    mov r12, rsi

    # 逐渐递增的参数指针
    mov rbp, rdi

    # 结果寄存器
    xor rbx, rbx

    /* 循环调用单字节转换函数 */
    atoi_hex_loop:
        /* 循环终止条件 */
        # 使用长度参数作为循环计数器
        cmp r12, 0
        je atoi_hex_done
       
        # 调用转换函数，得到 16进制数字
        mov rdi, rbp
        call atoi_hex_digit
        
        # 添加到结果寄存器，16进制计算
        shl rbx, 4
        or rbx, rax

        # 更新字符串指针与循环计数器
        dec r12
        inc rbp
        jmp atoi_hex_loop

    atoi_hex_done:

    # 返回结果
    mov rax, rbx

    # 还原寄存器
    pop r12
    pop rbp
    pop rbx
    ret
