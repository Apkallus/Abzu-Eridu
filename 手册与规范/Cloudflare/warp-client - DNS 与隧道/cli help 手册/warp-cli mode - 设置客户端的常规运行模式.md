# `warp-cli mode` - 设置客户端的常规运行模式

## 用法

```sh
warp-cli mode [OPTIONS] <MODE>
```

## 参数

- `<MODE>`  
    可能值：

    - `warp`  
        建立隧道并使用普通 `UDP` `DNS` 代理。

    - `doh`  
        不建立隧道。仅通过 `DoH` 代理 `DNS`。

    - `warp+doh`  
        建立隧道并使用 `DoH` 进行 `DNS`。

    - `dot`  
        不建立隧道。仅通过 `DoT` 代理 `DNS`。

    - `warp+dot`  
        建立隧道并使用 `DoT` 进行 `DNS`。

    - `proxy`  
        建立隧道以供 `SOCKS5` 代理使用。

    - `tunnel_only`  
        建立隧道且不代理 `DNS`。

## 选项

- `--no-paginate`  
    禁用自动分页。

- `-h`, `--help`  
    打印帮助（使用 `-h` 查看摘要）。