https://manpages.debian.org/unstable/mesa-utils/glxinfo.1.en.html

# glxinfo

显示 GLX 实现的信息。

## 概要

`glxinfo [options]`

## 描述

`glxinfo` 程序显示在给定 X 显示上运行的 OpenGL 和 GLX 实现的信息。

这些信息包括服务器端和客户端 GLX 实现的详细信息、OpenGL 和 GLU 实现，以及可用 GLX visual 的列表。

## 选项

- `-v`  
    以详细形式打印 visual 信息。

- `-t`  
    打印详细表格。

- `-display display`  
    指定要查询的 X 显示。

- `-h`  
    打印用法信息。

- `-i`  
    强制使用间接渲染上下文。

- `-b`  
    查找“最佳” visual 并打印其编号。

- `-l`  
    打印值得关注的 OpenGL 限制。

## 作者

`glxinfo` 由 Brian Paul `<brian.paul@tungstengraphics.com>` 编写。

本手册页由 Thierry Reding `<thierry@gilfi.de>` 为 Debian 项目编写（但也可供其他人使用）。

---

来源文件：`glxinfo.1.en.gz`（来自 [mesa-utils 9.0.0-2+b3](http://snapshot.debian.org/package/mesa-demos/9.0.0-2+b3/)）

来源最后更新：2026-01-20T08:41:29Z

转换为 HTML：2026-10-13T21:08:43Z