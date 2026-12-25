https://docs.python.org/zh-cn/3/library/http.client.html

# http.client --- HTTP 协议客户端

这个模块定义了实现 HTTP 和 HTTPS 协议客户端的类。它通常不直接使用 --- 模块 `urllib.request` 会用它来处理使用 HTTP 和 HTTPS 的 URL。

## HTTPConnection 对象

HTTPConnection 实例拥有以下方法：

### HTTPConnection.request()

```py
HTTPConnection.request(method, url, body=None, headers={}, *, encode_chunked=False)
```

这将使用 HTTP 请求方法 `method` 和请求 URI `url` 向服务器发送一个请求。

### HTTPConnection.set_debuglevel() - 设置调试

```py
HTTPConnection.set_debuglevel(level)
```

设置调试等级。默认的调试等级为 `0`，意味着不会打印调试输出。任何大于 `0` 的值将使得所有当前定义的调试输出被打印到 `stdout`。 `debuglevel` 会被传给任何新创建的 `HTTPResponse` 对象。
> 可直接访问属性设置 `http.client.HTTPConnection.debuglevel = 1` 
> 作为 python 低层库，各种构建在其之上的标准库与第三方库（`requests`）均有效
> 但不包含响应体