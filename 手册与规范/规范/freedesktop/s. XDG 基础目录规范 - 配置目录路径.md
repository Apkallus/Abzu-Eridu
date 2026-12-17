https://specifications.freedesktop.org/basedir/latest/

# XDG 基础目录规范

## 3 环境变量

基础目录的顺序表示其重要性；列出的第一个目录最重要。当同一信息在多个位置定义时，相对于更重要基础目录定义的信息优先。
- 由 `$XDG_DATA_HOME` 定义的基础目录被视为比 `$XDG_DATA_DIRS` 定义的任何基础目录都更重要。
- 由 `$XDG_CONFIG_HOME` 定义的基础目录被视为比 `$XDG_CONFIG_DIRS` 定义的任何基础目录都更重要。
> 用户目录优先于全局目录