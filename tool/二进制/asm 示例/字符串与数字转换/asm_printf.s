.intel_syntax noprefix

/*

导入库，编译可执行程序
gcc -nostdlib -no-pie asm_printf.s -L $HOME -l_atoi -l_itoa -l_atoi_hex -lgcc -o asm_printf.exe

*/

/*
printf("%d %s %% \\ \n \xNN", ...)
每字节调用 write，无缓存
*/

.global _start
_start:

    # 获取 argv[1] 字符串指针，之后递增
    mov rbp, [rsp + 16]

    # 中转 t_buf 地址
    lea r12, [rip + t_buf]

    # 格式化字符串参数二级指针，初始为 argv[2]
    lea r13, [rsp + 24]
    
    # 每轮打印1字节
    write_loop:

        # 若当前为空字节，则完成循环
        mov dil, BYTE PTR [rbp]
        cmp dil, 0
        je write_loop_done

        /* 字符分支，从参数 buf 读取 1字节 */
        cmp dil, '\\'
        je escape_branch

        cmp dil, '%'
        je format_branch

        /* 普通字符分支，从参数 buf 打印 1字节 */

        # 参数设置 write(_, rsi = rbp, rdx = 1, _)
        mov rsi, rbp # write buf
        mov rdx, 1 # write count

        # 递增字符串指针
        inc rbp

        # 跳转到打印汇集点
        jmp do_write

        /* 转义字符分支，从中转 t_buf 读取 */
        escape_branch:

            # 递增字符串指针
            inc rbp

            /*  被转义字符分支 */
            # 取1字节比较，指针指向下一位置
            mov dil, BYTE PTR [rbp]
            inc rbp 
            cmp dil, 'n'
            je escape_n

            cmp dil, '\\'
            je escape_backslash

            cmp dil, 'x'
            je escape_hex

            # 下落分支不匹配有效被转义字符，异常退出 exit(70)
            mov rdi, 70
            jmp exception_exit

            # 移动参数 buf 指针，写入特殊字符到内存，记录特殊字符长度，之后输出
            escape_n:
                mov BYTE PTR [r12], '\n'
                mov rdx, 1 # write count
                jmp escape_done

            escape_backslash:
                mov BYTE PTR [r12], '\\'
                mov rdx, 1 # write count
                jmp escape_done

            # 2字节 hex 转义
            escape_hex:
                # atoi_hex(buf, count) -> hex num
                mov rdi, rbp
                mov rsi, 2
                call atoi_hex
                mov BYTE PTR [r12], al
                mov rdx, 1 # write count
                add rbp, 2 # 指针移动2字节
                jmp escape_done

            # 转义分支符汇集点
            # 参数设置 write(_, rsi = t_buf, rdx = 分支设置, _)
            escape_done:
                mov rsi, r12

            # 跳转到打印汇集点
            jmp do_write

        /* 格式化分支，从中转 t_buf 读取 */
        format_branch:

            # 递增字符串指针
            inc rbp

            /*  格式化符号分支 */
            # 取1字节比较，指针指向下一位置
            mov dil, BYTE PTR [rbp]
            inc rbp
            cmp dil, '%'
            je format_percent

            cmp dil, 'd'
            je format_d

            cmp dil, 's'
            je format_s

            # 下落分支不匹配格式化符号，异常退出 exit(80)
            mov rdi, 80
            jmp exception_exit

            # 百分号符号
            format_percent:
                mov BYTE PTR [r12], '%'
                mov rdx, 1 # write count
                mov rsi, r12 # write buf
                jmp format_done

            # 十进制字符串
            format_d:
                # 数字字符串转数字，数字转数字字符串到 t_buf，设置输出长度
                mov rdi, QWORD PTR [r13] # 获取参数指针
                call atoi

                mov rdi, rax
                mov rsi, r12
                call itoa
                
                mov rdx, rax # write count

                add r13, 8 # 二级指针指向下一个参数指针
                mov rsi, r12 # write buf
                jmp format_done

            # 字符串
            format_s:

                /** 计算字符串长度
                repne scasb(
                    addr: rdi # 被查找的目标字符串指针
                    direction: DF 
                    count: rcx = -1 # 0xff..ff 循环计数无长度限制，之后反转即得到执行次数
                    value: rax = 0 # 查找 `\x00` 终止符
                )
                */

                mov rdi, QWORD PTR [r13] # 获取参数指针
                cld # 内存指针递增
                mov rcx, -1 
                mov rax, 0 
                repne scasb # 逐字节查找

                not rcx # 反转得到终止符 +1偏移
                mov rdx, rcx
                sub rdx, 1 # write count

                mov rsi, QWORD PTR [r13] # write buf
                add r13, 8 # 二级指针指向下一个参数指针
                jmp format_done

                # 格式化分支汇集点
                format_done:
                    # 跳转到打印汇集点
                    jmp do_write

        /* 打印汇集点 */
        do_write:

        /** 
        write (
            int fd : rdi = 1 # stdout
            void *buf : rsi # 分支设置 buf
            size_t count : rdx # 分支设置长度
            syscall : rax = 1
        ) -> 写入字节数 : rax
        */

        mov rdi, 1  
        mov rax, 1
        syscall

        # 下一轮循环
        jmp write_loop

    write_loop_done:

    /**
    exit(
        int status : rdi = 0 或异常
        syscall : rax = 60
    )
    */

    # 普通路径返回 0
    xor rdi, rdi

    # 异常跳转路径返回设置的异常返回码
    exception_exit:

    mov rax, 60
    syscall
    
.section .bss
.align 16

t_buf:
    .zero 128

