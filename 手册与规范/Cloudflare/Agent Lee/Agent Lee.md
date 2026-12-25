https://developers.cloudflare.com/agent-lee/

# Agent Lee

最后更新：2026 年 11 月 18 日

内置于 Cloudflare 控制台的 AI 副驾驶。可用自然语言提出账户相关问题、执行操作并运行诊断。

> **Beta**
>
> Agent Lee 目前处于 beta 阶段，面向 Free 计划账户及部分 Enterprise 客户提供。功能与行为可能变更。
>
> 若使用 Enterprise 计划并希望获得访问权限，请联系账户团队。

借助 Agent Lee，可以：

- 提出账户配置相关问题，并获得基于实际数据的回答。
- 附加截图、PDF 以及日志或配置文件，供 Agent Lee 读取。
- 修改 DNS 记录、zone 设置与安全规则，任何操作执行前均需经批准。
- 撤销 Agent Lee 在本次对话中先前所做的更改。
- 运行 DNS 查询、证书检查等网络诊断。
- 根据账户分析数据生成图表与可视化。
- 为某项任务定位对应的控制台页面。
- 回顾先前与 Agent Lee 的对话。
- 在账户符合条件时提交 Cloudflare Support 工单。

开始使用时，登录 [Cloudflare 控制台](https://dash.cloudflare.com)，并在任意控制台页面右上角选择 **Ask AI**。

Agent Lee 此前称为 Cloudflare Agent。

---

## 功能

### 账户感知回答

Agent Lee 基于实际账户数据作答，而非仅依据文档。收到问题时，会先获取 zone 配置、DNS 记录与安全设置，再给出回答。

它还能告知账户是否有权使用某项 Cloudflare 功能，以及当前所处的计划层级，从而在配置之前即可确认某项能力是否可用。

### 附件

为消息附加文件，Agent Lee 会将其作为问题的一部分读取。可选择消息框旁的曲别针图标、粘贴图片，或将文件拖入聊天面板。

| 文件类型 | 格式 | 大小限制 |
|---|---|---|
| 图像 | PNG、JPEG、WebP | 每个 3.5 MiB，单边不超过 8,192 像素，总计不超过 40 百万像素 |
| 文档 | PDF | 每个 5 MiB |
| 文本文件 | `.txt`、`.log`、`.csv`、`.md` | 不超过 100 MiB，发送前裁剪至 1 MiB |
| 结构化文本 | `.json`、`.har`、`.yaml`、`.yml`、`.toml`、`.xml` | 不超过 100 MiB，发送前裁剪至 2 MiB |

每条消息最多附加四个文件，裁剪后合计不超过 14 MiB。不支持 SVG 与 GIF 图像。

Agent Lee 读取各类文件的方式：

- 图像  
    交给具备视觉能力的模型，可读取截图中的文字、错误信息与布局。

- PDF  
    转换为文本。仅含扫描图像、没有文字层的 PDF 无法读取。对于较长的 PDF，Agent Lee 从文档开头读取。

- 文本文件  
    在可容纳时完整读取。对于日志等长文件，Agent Lee 读取开头与结尾，错误通常出现在这两处。

超过 1 MiB 的文本文件（结构化文本为 2 MiB）在发送前由浏览器裁剪，保留首行与末行。HAR 文件在发送前始终会压缩：移除请求与响应正文及 cookie，并将 `Authorization`、`Cookie`、`X-Auth-Key` 等凭据头的值替换为 `[redacted]`。

Agent Lee 会保留最近几条消息中的附件。较早的附件会从对话中移除，重新附加即可恢复。

示例请求：

- “这是我打开站点时遇到的错误截图。哪里出了问题？”
- “这个 HAR 文件来自一次加载缓慢的页面。哪些请求耗时最长？”
- “这是我的 Worker 错误日志。这些失败是由什么引起的？”

### 写操作

可用自然语言要求 Agent Lee 创建、更新或删除账户中的资源。每次写操作在执行前均需明确批准，Agent Lee 会准确展示计划执行的内容并等待确认。

若希望 Agent Lee 完全不更改任何内容，可授予其“只读访问”，此时提问与诊断功能仍然可用。

示例请求：

- “为 blog.example.com 添加一条指向 192.0.2.10 的 A 记录。”
- “为我的 zone 启用 Always Use HTTPS。”
- “将 example.com 的 SSL 模式设置为 Full (strict)。”
- “部署一个名为 hello-world 的 Worker，返回 'Hello, world'。”

### 构建与部署代码

Agent Lee 可为小型项目编写并运行代码，随后以 Worker 形式部署到账户。部署属于写操作，因此 Agent Lee 会先等待批准。此功能需要 Workers Scripts 的写权限：**Full access** 模板已包含该权限，在 **Custom** 下则需为 Workers Scripts 开启写权限。若要在本地继续处理代码，可“导出源代码”。

### 撤销更改

若希望还原 Agent Lee 在本次对话中先前所做的更改，可要求其撤销该更改。Agent Lee 会推导出逆向操作，并作为待执行的写操作提交，批准方式与其他更改相同。撤销并非自动进行，也无法还原在 Agent Lee 之外所做的更改。

### 网络诊断

运行诊断命令，以排查连接性与配置问题：

- DNS 查询  
    查询任意域名的 DNS 记录

- 证书检查  
    检查 TLS/SSL 证书

- 域名信息  
    查询 WHOIS 与 RDAP 注册数据

### 生成式 UI

Agent Lee 根据账户分析数据构建图表、表格与指标摘要。多数可视化以卡片形式出现在聊天面板中，选择卡片即可打开全屏视图。

示例请求：

- “显示过去 7 天流量的图表。”
- “过去 24 小时的错误率如何？”

### 控制台导航

Agent Lee 检索控制台的页面索引，而非猜测 URL，因此能定位到某项任务对应的确切页面。链接会在当前所选账户下打开。

示例请求：

- “在哪里配置 example.com 的 Page Rules？”
- “打开我的 R2 存储桶设置。”

### 对话历史

Agent Lee 可列出、搜索并总结先前的对话，从而在无需重复上下文的情况下继续之前的工作。

示例请求：

- “上周我们关于 SSL 设置做了什么决定？”
- “总结我上一次的对话。”

Agent Lee 将过往对话上下文视为补充信息。作答前会重新读取实时账户数据，而非依赖早前会话中的状态。

### 支持工单转交

若 Agent Lee 无法解决问题，且账户符合工单式支持的条件，它可代为准备 Cloudflare Support 工单。Agent Lee 始终会展示工单内容，并在提交任何内容前等待确认——绝不会静默开单。

是否符合条件取决于支持权益，而非仅看计划名称。Free 计划账户可提交账单争议，例如重复扣费或取消后仍被扣费。Agent Lee 对每个账户在 24 小时内可开启的工单数量设有上限。

### 产品知识

Agent Lee 内置了针对各项 Cloudflare 产品的指引——包括 DNS、SSL/TLS、R2、Workers、Cloudflare Tunnel、Gateway、Access 与 WARP——并在需要更多细节时检索 Cloudflare 开发者文档与 changelog。以已发布的 changelog 为依据，意味着当所询问的产品并不存在时，Agent Lee 会如实告知，而不是凭空编造。

---

## 数据访问与隐私

### Agent Lee 可访问的内容

- Zone 设置、DNS 记录、防火墙与 WAF 规则
- Workers 脚本、路由与绑定
- R2 存储桶名称、Cloudflare Tunnel 配置、缓存规则
- Registrar 域名数据、账户计划与用量元数据

当问题需要时，Agent Lee 按需获取这些数据。

### Agent Lee 无法访问的内容

- 支付方式、账单历史或发票明细
- 账户密码、登录凭据或 API token
- 原始日志数据或 Logpush 数据集
- 其他 Cloudflare 账户的数据

### 对话存储

对话按用户使用“Durable Objects”存储。依据 Cloudflare 的数据保留政策，对话数据保留一年，自最后一次发送消息起算，因此仍在使用的对话不会在处理过程中被清除。

Agent Lee 可列出、搜索并总结与其进行过的对话，但无法读取其他用户的对话。

附加的文件与对话一同存储。附件过期后，会从已存储的对话中移除。请勿附加包含密码、API token 或其他机密信息的文件。

### 数据使用

Agent Lee 目前不会将对话、提示词或账户数据用于训练 AI 模型，我们也不会与其他 Cloudflare 客户共享这些数据。若未来这些做法发生变化，我们将提前通知。Cloudflare 关于数据处理具有约束力的承诺，请参阅 [Cloudflare 隐私政策](https://www.cloudflare.com/privacypolicy/)。

---

## 限制

Agent Lee 无法：

- 替代 [Cloudflare Support](https://support.cloudflare.com) 处理账户恢复或服务中断（可代为准备支持工单，但仅在账户符合条件且经确认时）
- 访问支付方式、账单历史或 API token
- 跨多个账户操作：会话限定在已认证的账户内
- 查询原始日志数据或 Logpush 数据集
- 读取没有文字层的扫描版 PDF，或 SVG 与 GIF 图像
- 在未经明确批准的情况下执行写操作

Agent Lee 完全可选。若不打开 Ask AI 面板，任何数据都不会被发送至或由其处理。

---

## 基于 Cloudflare 构建

Agent Lee 构建于 Cloudflare 自身的开发者平台之上，使用的是任何 Cloudflare 开发者都可获得的相同基础组件。

| 组件 | 作用 |
|---|---|
| “Agents SDK” | 智能体生命周期、状态管理与调度 |
| “Durable Objects” | 按用户存储对话，以及写操作批准门禁 |
| “Workers AI” | LLM 推理 |
| “AI Gateway” | 模型请求路由、日志与分析 |
| “Cloudflare MCP server” | Cloudflare API 操作的工具定义 |

---

## 相关资源

- “导出生成的代码”
- “管理访问与权限”
- “Agents SDK”
- “Human in the Loop”
- “Workers AI”
- [博客文章：Introducing Agent Lee](https://blog.cloudflare.com/introducing-agent-lee)