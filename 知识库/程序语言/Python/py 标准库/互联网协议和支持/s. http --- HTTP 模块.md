https://docs.python.org/zh-cn/3/library/http.html

# http --- HTTP 模块

http 是一个集合了多个用于处理超文本传输协议的模块的包

- `http.client` 是一个底层的 HTTP 协议客户端；对于高层级的 URL 访问请使用 `urllib.request`

- `http.server` 包含基于 `socketserver` 的基本 HTTP 服务类

- `http.cookies` 包含一些用来实现通过 `cookies` 进行状态管理的工具

- `http.cookiejar` 提供了 `cookies` 的持久化

> 仅支持部分 HTTP 方法、状态码

