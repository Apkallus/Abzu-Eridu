.intel_syntax noprefix

/*

汇编目标文件
gcc -c asm_sum.s -o asm_sum.o

输入多个目标文件，编译可执行文件
gcc -nostdlib -no-pie asm_sum.o lib_atoi.o lib_itoa.o -lgcc -o asm_sum.exe

导入 -L 绝对路径 lib*.so 共享库，由于链接步骤包含路径分隔符 `/`，解析依赖时直接定位，而不搜索目录
gcc -nostdlib -no-pie asm_sum.s -L $HOME -l_atoi -l_itoa -lgcc -o asm_sum.exe

导入 -L 相对路径 lib*.so 共享库，ld 设置可执行文件的运行时库搜索路径
gcc -nostdlib -no-pie -Wl,-rpath,"$HOME" asm_sum.s -L . -l_atoi -l_itoa -lgcc -o asm_sum.exe

*/

/* 
预期输入 `prog 1 2 3`
1. 读取数字字符串参数，并解析为整数 atoi
2. 计算所有参数和
3. 将和作为字符串打印 itoa
*/

.global _start
_start:

    # rbx 获取参数数量 argc
    mov rbx, [rsp]

    # rbp 从 argv[1] 开始，作为逐渐移动的参数指针的二级指针
    lea rbp, [rsp + 16]

    # 保存和
    xor r12, r12

    # 循环转为整数，并计算和
    main_loop:
        # 当参数数量为1（仅剩文件名）时，完成循环
        cmp rbx, 1
        je main_loop_done

        # 解引用二级指针，以传递参数指针。调用 atoi 字符串转换函数
        mov rdi, [rbp]
        call atoi

        # 加返回的整数
        add r12, rax

        # 更新循环计数
        dec rbx
        # 移动二级指针
        add rbp, 8

        jmp main_loop

    main_loop_done:

    # 转累加数为字符串 itoa(值: r12, buf 地址: rip + buf) -> 字符数: rax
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
        int status : rdi = 0
        syscall : rax = 60
    )
    */

    xor rdi, rdi
    mov rax, 60
    syscall
    

.section .bss
.align 16

buf:
    .zero 128

