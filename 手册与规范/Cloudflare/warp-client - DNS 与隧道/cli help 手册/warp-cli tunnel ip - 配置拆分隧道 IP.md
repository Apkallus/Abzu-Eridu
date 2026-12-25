# `warp-cli tunnel ip` - 配置拆分隧道 IP

## 用法

```sh
warp-cli.exe tunnel ip [OPTIONS] <COMMAND>
```

## 命令

- `list`  
    列出拆分隧道配置中的 IP 范围

- `add`  
    向拆分隧道配置添加 IP（仅消费者版）

- `remove`  
    从拆分隧道配置移除 IP（仅消费者版）

- `add-range`  
    向拆分隧道配置添加 IP 范围（仅消费者版）

- `remove-range`  
    从拆分隧道配置移除 IP 范围（仅消费者版）

- `reset`  
    将拆分隧道配置中的 IP 范围重置为默认值

- `help`  
    输出此消息或给定子命令的帮助

## 选项

- `--no-paginate`  
    禁用自动分页

- `-h`, `--help`  
    输出帮助