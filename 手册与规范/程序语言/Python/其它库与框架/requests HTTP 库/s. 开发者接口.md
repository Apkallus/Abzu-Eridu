# 开发者接口

本部分文档涵盖 `Requests` 的所有接口。

## 主接口

`Requests` 的所有功能都可以通过这 7 个方法访问。它们都返回 `Response` 对象的实例。

### requests.request() → Response

```py
requests.request(method: str, url: _t.UriType, **kwargs: Unpack[_t.RequestKwargs]) → Response
```

构造并发送一个 `Request`。

- `allow_redirects`（[`bool`](https://docs.python.org/3/builtins/functions.html#bool)）  
    （可选）布尔值。启用/禁用 `GET`/`OPTIONS`/`POST`/`PUT`/`PATCH`/`DELETE`/`HEAD` 重定向。默认为 `True`。
    > 默认追踪重定向

## Lower-Level Classes

https://requests.readthedocs.io/en/latest/api/#lower-level-classes

### class requests.Request() —— 设置请求字段

```py
class requests.Request(method: str | None = None, url: _t.UriType | None = None, headers: _t.HeadersType = None, files: _t.FilesType = None, data: _t.DataType = None, params: _t.ParamsType = None, auth: _t.AuthType = None, cookies: RequestsCookieJar | CookieJar | dict[str, str] | None = None, hooks: _t.HooksInputType | None = None, json: _t.JsonType = None)
```

用户创建的 [`Request`] 对象。

用于准备 [`PreparedRequest`]，并将其发送到服务器。


- `method`  
    HTTP 方法。

- `url`  
    要发送的 URL。

- `headers`  
    要发送的头部字典。

- `files`  
    用于 multipart 上传的 `{filename: fileobject}` 文件字典。

- `data`  
    附加到请求的正文。如果提供字典或元组列表 `[(key, value)]`，将进行表单编码。

- `json`  
    附加到请求正文的 json（如果未指定 `files` 或 `data`）。

- `params`  
    追加到 URL 的 URL 参数。如果提供字典或元组列表 `[(key, value)]`，将进行表单编码。

- `cookies`  
    要附加到此请求的 cookie 字典或 `CookieJar`。

用法：

```pycon
>>> import requests
>>> req = requests.Request('GET', 'https://httpbin.org/get')
>>> req.prepare()
<PreparedRequest [GET]>
```

#### prepare() → PreparedRequest

构造一个用于传输的 [`PreparedRequest`] 并返回它。

### class requests.Response —— 响应对象

https://requests.readthedocs.io/en/latest/api/#requests.Response

[`Response`] 对象包含服务器对 HTTP 请求的响应。

> 获取数据，并打印调试信息

#### 属性

- `property content: bytes`  
    响应的内容，以字节表示。
    > `b''` 原始字节

- `property text: str`  
    响应的内容，以 Unicode 表示。
    > 自动解码

    如果 `Response.encoding` 为 `None`，则将使用 `charset_normalizer` 或 `chardet` 猜测编码。

## Lower-Lower-Level Classes

https://requests.readthedocs.io/en/latest/api/#lower-lower-level-classes


### class requests.PreparedRequest

完全可变的 `PreparedRequest` 对象，包含将发送到服务器的确切字节。

> 构造 `prepare` 对象时，被规范化（路径遍历立即被合并）。需构造后再次访问字段以修改。例如，构造时 `url` 路径遍历被规范化后，访问 `prepare` 对象的 `url` 属性，再次设置。注意此时需包含查询参数

用法：

```pycon
>>> import requests
>>> req = requests.Request('GET', 'https://httpbin.org/get')
>>> r = req.prepare()
>>> r
<PreparedRequest [GET]>

>>> s = requests.Session()
>>> s.send(r)
<Response [200]>
```

- `body: _t.BodyType`  
    要发送到服务器的请求体。
    > `b''` 原始字节

- `path_url: str`  
    构建要使用的路径 URL。

## 请求会话

### class requests.Session

Requests 会话。

提供 `cookie` 持久化、连接池和配置。

- [自动设置 cookie](https://github.com/psf/requests/blob/3c7baaa05ab4aa49cc819ce3a819d260de19c157/src/requests/sessions.py#L263-L269)

    ```py
    def resolve_redirects(...)
        ...
        # Extract any cookies sent on the response to the cookiejar
        # in the new request. Because we've mutated our copied prepared
        # request, use the old one that we haven't yet touched.
        cookie_jar = cast("CookieJar", prepared_request._cookies)
        extract_cookies_to_jar(cookie_jar, req, resp.raw)
        merge_cookies(cookie_jar, self.cookies)
        prepared_request.prepare_cookies(cookie_jar)
    ```


#### `send()`

```py
send(request: PreparedRequest, **kwargs: Any) → Response
```

发送给定的 `PreparedRequest`。

- 返回类型  
    `requests.Response`

> `PreparedRequest` 本身不包含 `allow_redirects` 这类 flag，在 `requests.Session().send()` 中设置

> Session 的 `cookiejar` 设置其 .get .post 方法的 `PreparedRequest`，并不应用到 send 使用的自定义 PreparedRequest 

```py
session = requests.Session()
res = session.send(pre_req, allow_redirects=False)
```