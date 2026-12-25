https://developers.cloudflare.com/ai-search/how-to/search-for-agents/

# Search for Agents

最后更新于 2026年12月11日

**适用于所有套餐**

Search for Agents 使网站可被 AI 代理搜索。为域名开启后，会创建 AI Search 实例、索引内容，并在 `https://example.com/.well-known/search` 公开搜索端点。

Cloudflare 会在页面上公布该端点，使代理能够自动发现它。端点以 Markdown 返回相关内容，而不是 AI 生成的答案。代理可将这些内容用于自己的模型和对话。

Search for Agents 可与“Markdown for Agents”一起使用。“Markdown for Agents”按请求将单个页面转换为 Markdown，而 Search for Agents 从站点索引中检索相关内容。

Search for Agents 在所有套餐中均以 beta 形式提供。使用量受“AI Search 定价与套餐限制”约束，包括内容摄取、索引存储和查询。

更多信息请阅读 [Search for Agents 博客文章 ↗︎](https://blog.cloudflare.com/search-for-agents)。

## 开启 Search for Agents

域名必须“已接入 Cloudflare 账户”。仅索引打算公开搜索的内容。搜索端点的请求仍受 AI Crawl Control 和 Web 应用防火墙（WAF）配置约束。

1.  
    在 Cloudflare 仪表板中，选择域名并转到 **Overview**。

    [前往 **Overview** ↗](https://dash.cloudflare.com/?to=/:account/:zone/)

2.  
    在 **Quick Actions** 下，开启 **Search for Agents**。

    *Cloudflare 仪表板中已开启的 Search for Agents 开关，带有 Beta 徽章和功能文档链接。*

3.  
    查看“默认设置”和定价通知，然后确认。

4.  
    运行搜索前，等待 AI Search 抓取并索引内容。

仪表板会在 `default` 命名空间中创建名为 `search-for-agents-<ZONE_ID>` 的实例。该实例使用 `https://<YOUR_DOMAIN>` 作为网站数据源。它使用 **Discover** 解析类型通过站点地图和链接查找页面，无需提供站点地图。有关抓取行为和控件，请参阅“Discover”。

可从域名的 **Overview** 页面或账户中的 **AI Search** 打开该实例。

## 使用 API 开启 Search for Agents

也可使用 Cloudflare API 开启 Search for Agents。这需要两个步骤：开启 `search_for_agents` 区域设置，然后将 AI Search 实例关联到要提供服务的主机名。区域设置会为区域开启端点。关联会告知 Cloudflare 由哪个实例在该主机名上应答 `/.well-known/search`。

开始前，请确保：

-  
    域名“已接入 Cloudflare 账户”。区域必须与实例位于同一账户。

-  
    拥有具有 **AI Search Write** 和 **Zone Settings Write** 权限的 API 令牌。

### 1. 开启区域设置

> **所需的 API 令牌权限**
>
> 至少需要以下“令牌权限”之一：
>
> - `Zone Settings Write`

**编辑区域设置**

```sh
curl "https://api.cloudflare.com/client/v4/zones/$ZONE_ID/settings/search_for_agents" \
	--request PATCH \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"value": "on"
	}'
```

向同一 URL 发送 `GET` 请求以检查当前值（`on` 或 `off`）。

### 2. 关联实例

创建或更新实例时设置 `search_for_agents` 字段。在本步骤的请求体中，将示例区域 ID `023e105f4ecef8ad9ca31a8372d0c353`（包括实例名中的该 ID）替换为区域 ID。要创建与仪表板所用配置相同的实例：

> **所需的 API 令牌权限**
>
> 至少需要以下“令牌权限”之一：
>
> - `AI Search Write`

**创建 AI Search 实例。**

```sh
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/ai-search/namespaces/default/instances" \
	--request POST \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"id": "search-for-agents-023e105f4ecef8ad9ca31a8372d0c353",
		"type": "web-crawler",
		"source": "https://example.com",
		"source_params": {
				"web_crawler": {
						"parse_type": "discover"
				}
		},
		"sync_interval": 86400,
		"search_for_agents": {
				"zone_id": "023e105f4ecef8ad9ca31a8372d0c353",
				"zone_name": "example.com",
				"hostname": "example.com"
		}
	}'
```

任何实例类型均可，包括仅上传实例。要改为关联现有实例，请使用更新请求。

> [!CAUTION]
>
> 当区域设置开启时，关联实例会使其所有已索引内容可通过 `/.well-known/search` 搜索。仅关联已索引内容打算公开搜索的实例。

> **所需的 API 令牌权限**
>
> 至少需要以下“令牌权限”之一：
>
> - `AI Search Write`

**更新 AI Search 实例。**

```sh
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/ai-search/namespaces/default/instances/$INSTANCE_NAME" \
	--request PUT \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"search_for_agents": {
				"zone_id": "023e105f4ecef8ad9ca31a8372d0c353",
				"zone_name": "example.com",
				"hostname": "example.com"
		}
	}'
```

| 字段 | 描述 |
|---|---|
| `zone_id` | 区域 **Overview** 页面显示的 32 字符区域 ID。 |
| `zone_name` | 区域域名，例如 `example.com`。 |
| `hostname` | 要提供服务的主机名。必须为 `zone_name` 或其子域，例如 `docs.example.com`。使用小写主机名，不包含协议、端口、路径或末尾点。 |

创建、更新、获取和列出响应均包含 `search_for_agents` 字段。实例未关联时，该字段为 `null`。

实例索引内容后，端点才会应答。在此之前，它返回 `503` 和 `Retry-After` 头。

### 保留、更改或移除链接

更新实例时：

-  
    省略 `search_for_agents` 以保留现有链接。

-  
    再次发送相同值以不做更改。

-  
    发送不同值以将实例关联到新主机名。

-  
    发送 `null` 以移除链接。

> **所需的 API 令牌权限**
>
> 至少需要以下“令牌权限”之一：
>
> - `AI Search Write`

**更新 AI Search 实例。**

```sh
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/ai-search/namespaces/default/instances/$INSTANCE_NAME" \
	--request PUT \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
	--json '{
		"search_for_agents": null
	}'
```

发送 `null` 会移除一个主机名的链接。移除链接后，实例仍作为标准 AI Search 实例继续工作。

要为整个区域关闭端点，向“步骤 1”中的区域设置 URL 发送 `PATCH` 和 `{"value": "off"}`。无需先移除链接。

### 查找与主机名关联的实例

按主机名筛选实例列表。匹配为精确匹配且不区分大小写。查找仅搜索一个命名空间，因此将 `default` 替换为要搜索的命名空间。

> **所需的 API 令牌权限**
>
> 至少需要以下“令牌权限”之一：
>
> - `AI Search Metadata Read`
> - `AI Search Write`
> - `AI Search Read`

**列出 AI Search 实例。**

```sh
curl "https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/ai-search/namespaces/default/instances?hostname=example.com" \
	--request GET \
	--header "Authorization: Bearer $CLOUDFLARE_API_TOKEN"
```

### 命名空间

Search for Agents 可与任何命名空间中的实例配合使用。每个账户中，一个主机名只能在一个命名空间内关联。

### 错误

| 状态 | 代码 | 原因 | 处理方式 |
|---|---|---|---|
| `400` | `7001` | `search_for_agents` 值无效，例如 `hostname must be a canonical DNS hostname`。 | 修正该值并重试。 |
| `409` | `7106` | `search_for_agents_hostname_used_by_another_namespace`：主机名已关联到另一命名空间中的实例。 | 先移除另一实例上的链接。 |
| `409` | `7124` | 主机名仍被正在删除的实例占用。 | 稍后重试。 |
| `409` | `7131` | `search_for_agents_hostname_claim_conflict`：另一个请求正在同时认领该主机名。 | 重试请求。 |
| `409` | `7133` | `instance_metadata_modified_concurrently_please_retry` | 在 `Retry-After` 头之后重试。 |
| `409` | `7110` | `search_for_agents_metadata_requires_separate_public_endpoint_update` | 将 `search_for_agents` 更改与自定义域名更改或限制访问的公共端点更改分开发送。 |
| `400` | `7134` | `search_for_agents_requires_separate_status_or_tokenizer_update` | 不要将 `search_for_agents` 更改与 `paused` 或会重置关键词索引的分词器更改合并。 |

有关完整请求和响应架构，请参阅“创建”和“更新”实例的 API 参考。

## 默认设置

开启 Search for Agents 时，会接受其建议配置。可随时在 AI Search 实例的 **Settings** 选项卡中更改可配置设置。某些设置（包括嵌入模型和数据源）在创建时固定。有关可更改哪些设置，请参阅“配置”。

Search for Agents 明确选择 **Discover** 抓取和**混合搜索**。其他设置继承 AI Search 默认值。

### 抓取与索引

新的 Search for Agents 实例使用以下抓取与索引设置：

| 设置 | 默认值 |
|---|---|
| “解析类型” | `discover`，同时使用站点地图和链接 |
| “抓取页面限制” | 100,000 页，受实例限制 |
| 抓取深度 | 距源 URL 五个链接跳转 |
| “抓取缓存时长” | 24 小时 |
| “包含子域” | 关闭 |
| “同步间隔” | 24 小时 |
| “搜索模式” | 混合：向量和关键词搜索 |
| “嵌入模型” | `@cf/qwen/qwen3-embedding-0.6b` |
| “分块大小” | 1,024 个令牌 |
| 分块重叠 | 10% |

### 检索与缓存

新的 Search for Agents 实例使用以下检索与缓存设置：

| 设置 | 默认值 |
|---|---|
| “融合方法” | 倒数排名融合（RRF） |
| “最大结果数” | 10 个分块 |
| 匹配阈值 | `0.4` |
| “查询重写” | 关闭 |
| “重排序” | 关闭 |
| “相似度缓存” | 开启 |
| 缓存阈值 | 强（`close_enough`） |
| 缓存时长 | 48 小时 |

`/.well-known/search` 端点检索内容而不生成答案。生成模型设置仅在通过“聊天补全 API”使用实例时适用，不适用于 Search for Agents。

## 发现搜索端点

Cloudflare 会将搜索元数据添加到 HTML 响应的 `<head>` 中：

```html
<meta
	name="agent:instructions"
	content="Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
/>
<meta
	name="agent:endpoint"
	content="https://example.com/.well-known/search?q={query}"
/>
<meta name="agent:method" content="GET" />
<meta
	name="agent:documentation"
	content="https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
/>
```

如果同时开启“Markdown for Agents”，带有 `Accept: text/markdown` 的请求会在 YAML front matter 中收到相同的发现信息：

```yaml
---
agent:
  instructions: "Use this search API to find relevant content across this site with keywords or natural-language queries, instead of crawling individual pages. Results are returned in Markdown."
  endpoint: "https://example.com/.well-known/search?q={query}"
  method: "GET"
  documentation: "https://developers.cloudflare.com/ai-search/how-to/search-for-agents/"
---
```

代理可读取此元数据并查询站点，而不是抓取单个页面。

## 搜索内容

将 `example.com` 替换为域名。可使用关键词或自然语言问题进行搜索。

### `GET` 请求

在 `q` 查询参数中发送搜索文本：

```sh
curl --get "https://example.com/.well-known/search" \
  --data-urlencode "q=How do I verify webhook signatures?"
```

响应包含以 Markdown 返回的检索内容，包括来源引用和相关度分数。

### `QUERY` 请求

端点还支持 HTTP `QUERY` 方法。在纯文本正文中发送 UTF-8 搜索文本：

```sh
curl -X QUERY "https://example.com/.well-known/search" \
  --header "Content-Type: text/plain" \
  --data "How do I verify webhook signatures?"
```

或者，发送带有 `q` 字段的 JSON 对象：

```sh
curl -X QUERY "https://example.com/.well-known/search" \
  --header "Content-Type: application/json" \
  --data '{"q":"How do I verify webhook signatures?"}'
```

两种方法均返回检索内容，而不是生成的答案。

## 在其他位置使用实例

Search for Agents 创建的实例也是标准 AI Search 实例。可通过“Workers 绑定”使用它，开启“公共 REST 与 MCP 端点”，或为人类访客嵌入搜索与聊天组件。

额外的公共端点与 `/.well-known/search` 分离。使用 Search for Agents 无需开启它们。