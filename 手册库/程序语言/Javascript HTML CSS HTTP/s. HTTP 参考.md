
## 参考

### HTTP 标头

#### Set-Cookie

https://developer.mozilla.org/zh-CN/docs/Web/HTTP/Reference/Headers/Set-Cookie

属性
- `SameSite=<samesite-value>` 可选  
    控制 `cookie` 是否随跨站请求一起发送，这样可以在一定程度上防范跨站请求伪造攻击（`CSRF`）。

    - `Lax`  
        仅当满足以下两个条件的跨站请求发送 Cookie：
        1. 顶级导航
        2. 使用“安全方法”，排除 `POST`、`PUT`、`DELETE`

        > 注意：当 `Lax` 作为默认设置时，将使用更宽松的版本。在此较宽松的版本中，只要 `Cookie` 在请求发出前不超过两分钟内被设置，就会包含在 `POST` 请求中。
        > - 即，顶级导航的 POST 在此情景下可携带 cookie