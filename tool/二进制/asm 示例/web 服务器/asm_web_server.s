.intel_syntax noprefix

/*

目标文件型
gcc -nostdlib -no-pie asm_web_server.s lib_atoi.o lib_memory.o -lgcc -o asm_web_server.exe &&
/challenge/run asm_web_server.exe

共享库型
gcc -nostdlib -no-pie asm_web_server.s -L $HOME -l_atoi -l_memory -lgcc -o asm_web_server.exe &&
/challenge/run asm_web_server.exe

*/

msg_buf_size == 5120

.global _start
_start:

    /**
    socket(
        int domain : rdi = 2 # AF_INET
        int type : rsi = 1 # SOCK_STREAM
        int protocol : rdx = 0 # 已为单一协议，不指定协议
        syscall : rax = 41
    ) -> int socket fd
    */

    mov rdi, 2
    mov rsi, 1
    mov rdx, 0
    mov rax, 41
    syscall

    # -1 异常退出
    test rax, rax
    mov rdi, 75
    js exception_exit

    # 保存 socket fd 到 r12
    mov r12, rax

    /**
    struct sockaddr_in {
        uint16_t sin_family = 2     # 0-2, AF_INET
        uint16_t sin_port = 80      # 2-4, 端口号，大端序
        uint32_t sin_addr = 0.0.0.0 # 4-8, IPv4 地址，大端序
        # 8-16, 对齐填充 0
    }
    */
    
    lea rdi, [rip + sockaddr_in]

    mov WORD PTR [rdi], 2
    mov rax, 80
    xchg ah, al
    mov WORD PTR [rdi + 2], ax
    mov rax, 0x00000000
    bswap eax
    mov DWORD PTR [rdi + 4], eax
    mov QWORD PTR [rdi + 8], 0

    /**
    bind(
        int sockfd : rdi # 传递 socket() fd
        struct sockaddr *addr : rsi # *sockaddr_in IPV4 地址族结构指针 
        socklen_t addrlen : rdx = 16 # IPV4 地址族结构大小
        syscall : rax = 49 
    ) -> int 执行状态 flag
    */

    mov rdi, r12
    lea rsi, [rip + sockaddr_in]
    mov rdx, 16
    mov rax, 49
    syscall

    /**
    listen(
        int sockfd : rdi # 传递 fd
        int backlog : rsi = 0 # 最小队列长度
        syscall : rax = 50
    ) -> int 执行状态 flag
    */

    mov rdi, r12
    mov rsi, 0
    mov rax, 50
    syscall

    /* 持续接收连接 */
    accept_loop:

        /**
        accept(
            int sockfd : rdi # 传递 fd
            struct sockaddr *_Nullable restrict addr : rsi = NULL # 省略地址
            socklen_t *_Nullable restrict addrlen : rdx = NULL # 省略地址长度
            syscall : rax = 43
        ) -> int 接受 fd
        */

        mov rdi, r12
        mov rsi, 0
        mov rdx, 0
        mov rax, 43
        syscall

        # -1 异常退出
        test rax, rax
        mov rdi, 79
        js exception_exit

        # 保存接收 fd
        mov r14, rax

        # 得到接收 fd 后，创建子进程
        /**
        fork(
            syscall : rax = 57
        ) -> pid_t 子进程 PID
        */

        mov rax, 57
        syscall

        /* 父子进程分支 */

        # -1 异常退出
        test rax, rax
        mov rdi, 71
        js exception_exit

        # 非0，父进程
        jnz parent_branch

        # 0 子进程
        jmp child_branch


        int3

        # 父：关闭接收 fd，继续接收连接
        parent_branch:
            /**
            close(
                int fd : rdi # 传递 fd
                syscall : rax = 3
            ) -> int 执行状态
            */

            mov rdi, r14
            mov rax, 3
            syscall

            jmp accept_loop

        # 子：关闭监听 fd，使用接收 fd 收发信息
        child_branch:
            /**
            close(
                int fd : rdi # 传递 fd
                syscall : rax = 3
            ) -> int 执行状态
            */

            mov rdi, r12
            mov rax, 3
            syscall

            mov rdi, r14
            call msg_handle

    /**
    exit(
        int status : rdi = 0 或异常
        syscall : rax = 60
    )
    */

    # 普通路径返回 0
    xor rdi, rdi

    # 异常跳转路径返回设置的异常状态码
    exception_exit:

    mov rax, 60
    syscall

/*

传入连接 fd
1. 读取
2. 写入
3. 关闭

msg_handle(
    连接 fd : rdi
)
*/
msg_handle:

    push r12
    push r13
    push r14
    push r15

    # 保存连接 fd
    mov r13, rdi

    /* 清空连接 fd 的读取缓存，避免未完全读取时发送 RST */
    read_loop:

        # 重置 msg_buf 指针，仅消耗缓冲
        lea r12, [rip + msg_buf]

        /** 
        read ( 
            int fd : rdi # 读取 fd，stdin = 0
            void *buf : rsi # 读取到可写段或栈
            size_t count : rdx # 读取长度
            syscall : rax = 0
        ) -> 读取字节数 : rax
        */

        mov rdi, r13
        mov rsi, r12
        mov rdx, msg_buf_size
        mov rax, 0
        syscall

        # 移动 msg_buf 指针
        add r12, rax

        cmp rax, msg_buf_size
        je read_loop

    # 解析 URI
    lea rdi, [rip + msg_buf]
    lea rsi, [rip + clean_buf]
    mov rdx, msg_buf_size
    call parse_URI

    /* HTTP 方法分支 */
    mov al, BYTE PTR [rip + msg_buf]
    cmp al, 'G'
    je GET_branch

    cmp al, 'P'
    je POST_branch

    int3

    # GET 读取
    GET_branch:
        lea rdi, [rip + clean_buf]
        lea rsi, [rip + file_buf]
        call read_file_to_buf

        # 保存响应文件长度 
        mov r14, rax

        jmp HTTP_done
    
    # POST 写入
    POST_branch:

        # 搜索 CL 头部 `\r\nContent-Length `
        lea rdi, [rip + msg_buf]
        mov rsi, msg_buf_size
        lea rdx, [rip + CL_header]
        mov rcx, CL_header_end - CL_header
        call lib_memmem

        # 移动指针后，传入 CL 数字字符串指针，解析为十进制数字
        mov rdi, rax
        add rdi, CL_header_end - CL_header
        call atoi

        # 保存内容长度
        mov r15, rax

        # 搜索请求体起始 `\r\n\r\n`，返回 +1 指针
        lea rdi, [rip + msg_buf]
        mov rsi, msg_buf_size
        lea rdx, [rip + rnrn_string]
        mov rcx, rnrn_string_end - rnrn_string
        call lib_memmem

        # 从 msg_buf 的请求体位置写入 CL 长度到文件
        lea rdi, [rip + clean_buf] # 文件路径字符串
        mov rsi, rax # buf 指针
        add rsi, rnrn_string_end - rnrn_string # 移动指针
        mov rdx, r15 # 长度
        call write_file_from_buf

        # 设置响应文件长度为 0
        mov r14, 0
        jmp HTTP_done

    HTTP_done:

    /* 向连接 fd 写入响应头部，再写入文件内容 */
    /** 
    write (
        int fd : rdi = 1 # fd
        void *buf : rsi # 栈或可读段
        size_t count : rdx # 固定或编译器标签计算
        syscall : rax = 1
    ) -> 写入字节数 : rax
    */

    mov rdi, r13  
    lea rsi, [rip + response_header]
    mov rdx, response_header_end - response_header
    mov rax, 1
    syscall

    # 若响应文件长度非0，则写入
    test r14, r14
    jz response_done

    mov rdi, r13  
    lea rsi, [rip + file_buf]
    mov rdx, r14
    mov rax, 1
    syscall

    response_done:

    /**
    close(
        int fd : rdi # 传递 fd
        syscall : rax = 3
    ) -> int 执行状态
    */

    mov rdi, r13
    mov rax, 3
    syscall

    pop r15
    pop r14
    pop r13
    pop r12
    ret



/*
从 msg_buf 解析文件路径到 clean_buf
parse_URI(
    rdi: * msg_buf
    rsi: * clean_buf
    rdx: msg_buf_size
)

预期输入 `任何方法 /tmp/tmpfv7b0rxr HTTP/1.1`
*/
parse_URI:

    push r12
    push r13
    push r14
    push r15

    # 保存参数
    mov r12, rdi # 移动后作为起点
    mov r15, rdi # 保存基址
    mov r13, rsi
    mov r14, rdx

    /* 搜索空格1 */
    # 使用参数 rdi
    mov rsi, ' '
    # 使用参数 rdx
    call lib_memchr

    # +1 指针后作为文件名开头，并继续搜索
    lea r12, [rax + 1]

    /* 搜索空格2 */
    # 从文件开头处搜索
    mov rdi, r12
    mov rsi, ' '
    # 更新内存区域大小 = 原大小 -（新指针 - 基址）
    mov rax, r12
    sub rax, r15
    mov rdx, r14
    sub rdx, rax
    call lib_memchr

    /* 文件路径字符串的内存复制 */
    mov rdi, r13
    mov rsi, r12
    # 计算字符串长度
    mov rdx, rax
    sub rdx, r12
    call lib_mempcpy # 返回字符串末尾 +1 指针

    # 添加字符串终止符
    mov BYTE PTR [rax], 0

    pop r15
    pop r14
    pop r13
    pop r12
    ret

/*
读取文件内容到 file_buf
1. open
2. read
3. close

read_file_to_buf(
    rdi: 文件路径字符串指针
    rsi: *file_buf
) -> 读取字节
*/
read_file_to_buf:

    push r12
    push r13
    push r14
    # 保存参数
    mov r12, rsi

    /**
    open(
        char *path : rdi # 文件路径，argv[1] = rsp + 16
        int flags : rsi # 打开模式，O_RDONLY = 0
        syscall : rax = 2
    ) -> fd
    */

    mov rsi, 0
    mov rax, 2
    syscall

    # -1 异常退出
    test rax, rax
    mov rdi, 70
    js exception_exit

    # 保存文件 fd
    mov r14, rax

    /** 
    read ( 
        int fd : rdi # 读取 fd，stdin = 0
        void *buf : rsi # 读取到可写段或栈
        size_t count : rdx # 读取长度
        syscall : rax = 0
    ) -> 读取字节数 : rax
    */

    mov rdi, r14
    mov rsi, r12
    mov rdx, msg_buf_size
    mov rax, 0
    syscall

    # 保存文件长度
    mov r13, rax

    /**
    close(
        int fd : rdi # 传递 fd
        syscall : rax = 3
    ) -> int 执行状态
    */

    mov rdi, r14
    mov rax, 3
    syscall

    # 返回文件长度
    mov rax, r13

    pop r14
    pop r13
    pop r12
    ret



/*
write_file_from_buf(
    文件路径字符串 : rdi
    buf 指针 : rsi
    长度 : rdx
)
*/
write_file_from_buf:

    push r12
    push r13
    push r14
    push r15

    # 保存参数
    mov r12, rdi
    mov r13, rsi
    mov r14, rdx

    /**
    open(
        char *path : rdi # 文件路径，argv[1] = rsp + 16
        int flags : rsi # 打开模式
        syscall : rax = 2
    ) -> fd
    */

    mov rsi, 0101 # 写入
    mov rdx, 0777
    mov rax, 2
    syscall

    # -1 异常退出
    test rax, rax
    mov rdi, 72
    js exception_exit

    # 保存 fd
    mov r15, rax

    /** 
    write (
        int fd : rdi # 写入 fd，stdout = 1
        void *buf : rsi # 代码段、其他可读段、栈
        size_t count : rdx # 固定或编译器标签计算
        syscall : rax = 1
    ) -> 写入字节数
    */

    mov rdi, rax
    mov rsi, r13
    mov rdx, r14
    mov rax, 1
    syscall

    /**
    close(
        int fd : rdi # 传递 fd
        syscall : rax = 3
    ) -> int 执行状态
    */

    mov rdi, r15
    mov rax, 3
    syscall

    pop r15
    pop r14
    pop r13
    pop r12
    ret

response_header:
    .ascii "HTTP/1.0 200 OK\r\n\r\n"
response_header_end:

CL_header:
    .ascii "\r\nContent-Length: "
CL_header_end:

rnrn_string:
    .ascii "\r\n\r\n"
rnrn_string_end:

.section .bss
.align 16

sockaddr_in:
    .zero 16

msg_buf:
    .zero msg_buf_size

clean_buf:
    .zero msg_buf_size

file_buf:
    .zero msg_buf_size

