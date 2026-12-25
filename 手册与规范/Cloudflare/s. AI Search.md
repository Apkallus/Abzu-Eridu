# AI Search

https://developers.cloudflare.com/ai-search/

## How to

### Search for Agents

https://developers.cloudflare.com/ai-search/how-to/search-for-agents/

Search for Agents 使网站可被 AI 代理搜索。为域名开启后，会创建 AI Search 实例、索引内容，并在 `https://example.com/.well-known/search` 公开搜索端点。

Search for Agents 可与“Markdown for Agents”一起使用。“Markdown for Agents”按请求将单个页面转换为 Markdown，而 Search for Agents 从站点索引中检索相关内容。

#### 发现搜索端点

Cloudflare 会将搜索元数据添加到 HTML 响应的 `<head>` 中：

```html
<meta
	name="..."
    ...
/>
```

如果同时开启“Markdown for Agents”，带有 `Accept: text/markdown` 的请求会在 YAML front matter 中收到相同的发现信息：

```yaml
---
agent:
  ...
---
```