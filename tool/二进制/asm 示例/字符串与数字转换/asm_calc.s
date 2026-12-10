.intel_syntax noprefix

/*

汇编目标文件
gcc -c asm_calc.s -o asm_calc.o

输入多个目标文件，编译可执行文件
gcc -nostdlib -no-pie asm_calc.o lib_atoi.o lib_itoa.o -lgcc -o asm_calc.exe

导入 -L 绝对路径 lib*.so 共享库，由于链接步骤包含路径分隔符 `/`，解析依赖时直接定位，而不搜索目录
gcc -nostdlib -no-pie asm_calc.s -L $HOME -l_atoi -l_itoa -lgcc -o asm_calc.exe

导入 -L 相对路径 lib*.so 共享库，ld 设置可执行文件的运行时库搜索路径
gcc -nostdlib -no-pie -Wl,-rpath,"$HOME" asm_calc.s -L . -l_atoi -l_itoa -lgcc -o asm_calc.exe

*/

/*
预期参数格式：
- `prog 1 + 2`
- `prog - 3`

*/

.global _start
_start:

    # rbx 获取参数数量 argc
    mov rbx, [rsp]

    # rbp 从 argv[1] 开始，作为逐渐移动的参数指针的二级指针
    lea rbp, [rsp + 16]

    # 保存操作符
    xor r13, r13

    # 保存计算结果
    xor r12, r12

    /* 初始操作数 */
    # 当参数数量为1（仅剩文件名）时，跳过循环
    cmp rbx, 1
    je main_loop_done

    # 解引用二级指针，取低字节查看
    mov rdi, [rbp]
    mov al, BYTE PTR [rdi]
    sub al, 0x30

    # 当低字节非数字字符时，跳转到一元运算符分支
    cmp al, 9
    jae unary

    # 否则传递参数指针，调用 atoi 字符串转换函数
    call atoi

    # 设置返回的整数
    mov r12, rax

    # 更新循环计数
    dec rbx
    # 移动二级指针
    add rbp, 8

    /* 循环读取（二元操作符，操作数）组合 */
    main_loop:

        /* 操作符 */

        # 当参数数量为1（仅剩文件名）时，完成循环
        # 仅初始操作数时，普通完成。拥有计算序列时继续循环
        cmp rbx, 1
        je main_loop_done

        # 解引用二级指针，获取操作符指针
        # 读取操作符，之后使用分支计算
        mov rdi, [rbp]
        mov r13b, BYTE PTR [rdi]

        # 更新循环计数
        dec rbx
        # 移动二级指针
        add rbp, 8

        /* 操作数2 */

        # 当参数数量为1（仅剩文件名）时，缺乏操作数导致异常 exit(72)
        cmp rbx, 1
        mov rsi, 72
        cmove rdi, rsi
        je exception_exit

        # 解引用二级指针，以传递参数指针。调用 atoi 字符串转换函数
        mov rdi, [rbp]
        call atoi

        /* 使用操作符计算返回值，进入对应计算分支 */

        cmp r13b, '+'
        je do_add

        cmp r13b, '-'
        je do_sub

        cmp r13b, '*'
        je do_imul

        cmp r13b, '^'
        je do_xor

        cmp r13b, '|'
        je do_or

        cmp r13b, '&'
        je do_and

        # 落入无效操作符分支，异常返回 exit(71)
        mov rdi, 71
        jmp exception_exit

        # 加
        do_add:
        add r12, rax
        jmp calculate_done

        # 减
        do_sub:
        sub r12, rax
        jmp calculate_done

        # 乘法
        do_imul:
        imul r12, rax
        jmp calculate_done

        # 异或
        do_xor:
        xor r12, rax
        jmp calculate_done

        # 或
        do_or:
        or r12, rax
        jmp calculate_done

        # 与
        do_and:
        and r12, rax
        jmp calculate_done

        calculate_done:

        # 更新循环计数
        dec rbx
        # 移动二级指针
        add rbp, 8    

        jmp main_loop


    /* 一元操作符分支 */
    unary:

        /* 操作符 */

        # 读取操作符，之后使用分支计算
        mov r13b, BYTE PTR [rdi]

        # 更新循环计数
        dec rbx
        # 移动二级指针
        add rbp, 8

        /* 操作数1 */

        # 当参数数量为1（仅剩文件名）时，缺乏操作数导致异常 exit(82)
        cmp rbx, 1
        mov rsi, 82
        cmove rdi, rsi
        je exception_exit

        # 解引用二级指针，以传递参数指针。调用 atoi 字符串转换函数
        mov rdi, [rbp]
        call atoi

        /* 使用操作符计算返回值，进入对应计算分支 */

        cmp r13b, '-'
        je do_neg

        cmp r13b, '~'
        je do_not

        # 落入无效操作符分支，异常返回 exit(81)
        mov rdi, 81
        jmp exception_exit

        # 负
        do_neg:
        neg rax
        jmp unary_done

        # 非
        do_not:
        not rax
        jmp unary_done

        unary_done:
        mov r12, rax

    /* 二元与一元运算结果汇集点 */
    main_loop_done:

    # 转计算结果为字符串 
    # itoa(值: r12, buf 地址: rip + buf) -> 字符数: rax
    mov rdi, r12
    lea rsi, [rip + buf]
    call itoa

    /** 
    write (
        int fd : rdi = 1 # stdout
        void *buf : rip + buf 
        size_t count : rdx = rax 
        syscall : rax = 1
    ) -> 写入字节数 : rax
    */

    mov rdi, 1  
    lea rsi, [rip + buf]
    mov rdx, rax
    mov rax, 1
    syscall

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

buf:
    .zero 128

