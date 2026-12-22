https://developers.cloudflare.com/fundamentals/reference/cdn-cgi-endpoint/

# `/cdn-cgi/` 端点

最后更新于 2026 年 11 月 25 日

在“将域名添加到 Cloudflare”后，Cloudflare 会向该域名添加 `/cdn-cgi/` 端点（`www.example.com/cdn-cgi/`）。

此端点由 Cloudflare 管理和提供服务，无法修改或自定义。并非所有 Cloudflare 产品都会使用此端点，但某些产品的 URL 中可能包含该端点。

> [!NOTE]
>
> 前往 `/cdn-cgi/` 端点的流量在“Security Analytics”中被归类为 Served by Cloudflare。

部分示例包括（但不限于）：

- “识别为请求提供服务的 Cloudflare 数据中心”  
  有助于故障排查（`https://<YOUR_DOMAIN>/cdn-cgi/trace`）。

- “JavaScript 检测”  
  Cloudflare Bot 产品使用（`example.com/cdn-cgi/challenge-platform/`）。

- “图片转换”  
  用于图片的新 URL（`example.com/cdn-cgi/image/`）。

- “电子邮件地址混淆”  
  用于向恶意 bot 隐藏电子邮件地址（`example.com/cdn-cgi/l/email-protection`）。

- “Web Analytics”  
  用于通过 Cloudflare 代理的网站（`example.com/cdn-cgi/rum`）。此端点返回 `204` HTTP 状态码。

- “Speed Brain”  
  向网页响应添加名为 `Speculation-Rules` 的 HTTP 标头。此标头包含一个托管预设 Speculation-Rules 配置的 URL，用于指示浏览器针对预期的未来导航发起预取请求。

## 推荐排除项

### 从安全扫描器中排除

某些扫描器可能显示错误，因为某些 `/cdn-cgi/` 端点未应用“HSTS 设置”，或存在类似原因。由于此端点由 Cloudflare 管理，可以忽略该错误，无需担心。

为防止扫描器报错，请在安全扫描中排除 `/cdn-cgi/` 端点。

### 使用 `robots.txt` 禁止抓取

`/cdn-cgi/` 也可能导致各种网页爬虫出现问题。

搜索引擎爬虫在“抓取这些端点时出错”；虽然这些错误不会影响站点排名，但可能显示在站长仪表板中。

SEO 及其他网页爬虫也可能误抓取这些端点，并将其视为站点内容的一部分。

最佳实践是更新 `robots.txt` 文件，使其包含 `Disallow: /cdn-cgi/`。

> [!NOTE]
>
> 如果通过“Images”提供转换服务，全面设置 `Disallow: /cdn-cgi/` 会阻止搜索引擎索引从 `/cdn-cgi/image/` 提供的已转换图片。要允许爬虫发现这些图片，请在 `Disallow` 前添加 `Allow` 规则：
>
> ```
> Allow: /cdn-cgi/image/
> Disallow: /cdn-cgi/
> ```
>
> 更具体的 `Allow` 路径优先于更宽泛的 `Disallow`，因此爬虫仍会被阻止访问其他 `/cdn-cgi/` 端点。