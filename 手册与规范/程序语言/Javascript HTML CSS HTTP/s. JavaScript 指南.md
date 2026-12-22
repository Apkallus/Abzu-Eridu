https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide

# 指南

## 正则表达式

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Guide/Regular_expressions

正则表达式中的特殊字符 

- `^`  
    匹配输入的开始。

- `$`  
    匹配输入的结束。

- `?`  
    匹配前面一个表达式 0 次或者 1 次。等价于 `{0,1}`

- `x(?=y)`  
    先行断言：匹配 `x` 仅当 `x` 后面跟着 `y`

- `(?<=y)x`  
    后行断言：匹配 `x` 仅当 `x` 前面是 `y`

- `x|y`  
    匹配 `x` 或者 `y`。

- `[xyz]`  
    一个字符集合。匹配方括号中的任意字符，包括转义序列。

- `[^xyz]`  
    一个反向字符集。

- `\b`  
    匹配一个词的边界。