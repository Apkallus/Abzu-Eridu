# `warp-cli tunnel` - 配置隧道设置

## 用法

```sh
warp-cli.exe tunnel [OPTIONS] <COMMAND>
```

## 命令

- `dump`  
    获取拆分隧道路由转储。对于仅包含模式，这显示未包含的路由

- `host`  
    配置拆分隧道主机

- `ip`  
    配置拆分隧道 IP

- `stats`  
    获取当前隧道连接的统计信息

- `rotate-keys`  
    生成新的密钥对，保留当前注册

- `endpoint`  
    强制客户端连接到指定的 `IP:PORT` 端点（Zero Trust 客户必须以特权用户身份运行此命令）

- `protocol`  
    修改首选的隧道协议（仅消费者版）

- `lan-override`  
    配置不受限制的 LAN 包含覆盖路由（仅消费者版）

- `masque-options`  
    修改 MASQUE 隧道协议选项（仅消费者版）

- `netbt`  
    在接口上配置 NetBT

- `help`  
    输出此消息或给定子命令的帮助

## 选项

- `--no-paginate`  
    禁用自动分页

- `-h`, `--help`  
    输出帮助