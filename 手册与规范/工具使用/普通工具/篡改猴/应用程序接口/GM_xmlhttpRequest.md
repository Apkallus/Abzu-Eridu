https://www.tampermonkey.net/documentation.php?q=GM_xmlhttpRequest

## GM_xmlhttpRequest()

```
GM_xmlhttpRequest(details)
```

`GM_xmlhttpRequest` 允许用户脚本发送 HTTP 请求并处理响应。该函数接受单个参数：一个对象，包含要发送请求的详细信息，以及收到响应时要调用的回调函数。

该对象可以具有以下属性：

- method - *string*  
    通常为 `GET`、`HEAD`、`POST`、`PUT`、`DELETE` 等之一

- url - *string|URL|File|Blob*  
    目标 URL，或 `Blob` 或 `File` 对象（v5.4.6226+）

- headers  
    例如 `user-agent`、`referer` 等（Safari 和 Android 浏览器不支持某些特殊标头）

- data - *string|Blob|File|Object|Array|FormData|URLSearchParams?*  
    通过 POST 请求发送的一些数据

- redirect  
    `follow`、`error` 或 `manual` 之一；控制检测到重定向时发生的行为（build 6180+，强制使用 `fetch` 模式）

- cookie  
    要合并到发送的 Cookie 集合中的 Cookie；同名 Cookie 会被替换（v5.6.6239+）

- cookiePartition（v5.2+）- *object?*  
    包含用于发送和接收[分区 Cookie](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/cookies#storage_partitioning)的分区键

    - topLevelSite - *string?*  
        表示分区 Cookie 的顶层框架站点

    - 在 Chrome 中，如果未指定，则使用发送方标签页或框架的源（v5.6.6239+）

- binary  
    以二进制模式发送数据字符串

- nocache  
    不缓存资源

- revalidate  
    重新验证可能已缓存的内容

- timeout  
    超时时间，单位为毫秒

- context  
    将添加到响应对象的属性

- responseType  
    `arraybuffer`、`blob`、`json` 或 `stream` 之一

- overrideMimeType  
    请求的 MIME 类型

- anonymous  
    请求不发送 Cookie（强制使用 `fetch` 模式）

- fetch  
    使用 `fetch` 而不是 `XMLHttpRequest` 请求（在 Chrome 中，这会导致 `details.timeout` 不生效，并使 `xhr.onreadystatechange` 仅接收 `readyState` 为 `DONE`（==4）的事件）

- proxy（v5.5.6233+ | 仅 Firefox）  
    显式代理配置

    - type - *string*  
        `'direct'` | `'http'` | `'https'` | `'socks'` | `'socks4'`，要使用的代理类型

    - host - *string*  
        代理服务器的主机名

    - port - *number*  
        代理服务器的端口号

    - username - *string?*  
        SOCKS 代理的用户名

    - password - *string?*  
        SOCKS 代理的密码

    - proxyDNS - *boolean?*  
        使用代理进行 DNS 解析（仅适用于 “socks”/“socks4”）

    - failoverTimeout - *number?*  
        故障转移超时时间，单位为秒

    - proxyAuthorizationHeader - *string?*  
        作为 HTTP/HTTPS 代理的 Proxy-Authorization 发送的值

    - connectionIsolationKey - *string?*  
        用于连接隔离的附加键

- user - *string?*  
    用于身份验证的用户名

- password - *string?*  
    密码

- onabort  
    请求中止时执行的回调

- onerror  
    请求最终出错时执行的回调

- onloadstart  
    加载开始时执行的回调；如果 `responseType` 设置为 `stream`，则提供对流对象的访问

- onprogress  
    请求取得一些进展时执行的回调。该事件还会将到目前为止收到的响应数据作为 `responseText` 提供（对于文本响应还提供 `response`），因为响应文本在加载时会分块传递（v5.6.6242+）。`responseType` 为 `arraybuffer` 或 `blob` 的响应仅在 `onload` 时暴露其数据。

- onreadystatechange  
    请求的 `readyState` 更改时执行的回调

- ontimeout  
    请求因超时而失败时执行的回调

- onload  
    请求加载完成时执行的回调。

    ```ts
      function(response) {
          // response 是包含响应详细信息的对象
      }
    ```

    `response` 具有以下属性：

    - finalUrl  
        所有重定向后加载数据的最终 URL

    - readyState  
        请求的 `readyState`

    - status  
        请求的状态

    - statusText  
        请求的状态文本

    - responseHeaders  
        请求的响应标头

    - response  
        如果设置了 `details.responseType`，则为作为对象的响应数据

    - responseXML  
        作为 XML 文档的响应数据

    - responseText  
        作为纯字符串的响应数据

### 网络

`GM_xmlhttpRequest` 由 Tampermonkey 的后台上下文分派。

**代理。** Tampermonkey 不实现自己的代理解析（PAC、WPAD、WinHTTP 或 NO_PROXY）。请求使用浏览器原生网络栈，因此代理设置遵循浏览器的配置。请求详细信息上的 `proxy` 属性允许覆盖此行为，并通过显式代理服务器路由特定请求。

**证书。** 不执行自定义证书或信任存储处理。请求使用浏览器的 TLS 栈，因此它们信任浏览器信任的根证书（例如，Chrome 中的操作系统信任存储，Firefox 中的 Firefox 自身证书数据库）。

**认证质询（401/407）。** HTTP 401 和 407 响应来自目标服务器或代理，发生在 Tampermonkey 可以拦截它们之前。它们必须在浏览器或操作系统代理身份验证级别解决，或通过 `user`/`password` 属性提供凭据。

`GM_xmlhttpRequest` 返回一个具有以下属性的对象：

- abort  
    用于取消此请求的函数

`GM.xmlHttpRequest` 返回一个 promise，该 promise 会解析为响应，并且还具有 `abort` 函数。

以下是 `GM_xmlhttpRequest` 函数在用户脚本中可能的使用示例：

```ts
GM_xmlhttpRequest({
  method: "GET",
  url: "https://example.com/",
  headers: {
    "Content-Type": "application/json"
  },
  onload: function(response) {
    console.log(response.responseText);
  }
});

const r = await GM.xmlHttpRequest({ url: "https://example.com/" }).catch(e => console.error(e));
console.log(r.responseText);
```

**注意：** `details` 中的 `synchronous` 标志不受支持

**重要：**

- 如果要使用此方法，请同时查看有关 `@connect` 的文档
- 此函数基于 promise 的版本称为 `GM.xmlHttpRequest`（“http”中的“h”为大写）