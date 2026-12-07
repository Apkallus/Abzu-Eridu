https://docs.python.org/zh-cn/3/library/http.server.html

# http.server --- HTTP 服务器

这个模块定义了用于实现 HTTP 服务器的类。

HTTPServer 是 `socketserver.TCPServer` 的一个子类。它会创建和侦听 HTTP 套接字，并将请求分发给处理程序。创建和运行 HTTP 服务器的代码类似如下所示:

```py
def run(server_class=HTTPServer, handler_class=BaseHTTPRequestHandler):
    server_address = ('', 8000)
    httpd = server_class(server_address, handler_class)
    httpd.serve_forever()
```

## 命令行接口

也可以直接通过 `-m` 参数调用

```py
python -m http.server [OPTIONS] [port]
```

- `port`  
    服务器默认监听 `8000` 端口。

- `-b, --bind <address>`  
    指定一个它要绑定的特定地址。 同时支持 IPv4 和 IPv6 地址。 默认情况下，服务器会将自身绑定到所有接口。

- `-d, --directory <dir>`  
    指定一个它要提供文件服务的目录。 默认情况下，服务器使用当前工作目录。 
    
- `-p, --protocol <version>`  
    指定服务器所采用的 HTTP 版本。 在默认情况下，服务器会采用 HTTP/1.0。 例如，以下命令将运行一个支持 HTTP/1.1 的服务器：

    ```sh
    python -m http.server --protocol HTTP/1.1
    ```

- `--content-type <content_type>`   

    ```sh
    python -m http.server --content-type text/html
    ```

- `-H, --header <header> <value>`  