https://developers.cloudflare.com/kv/

# Cloudflare Workers KV

最后更新于 2026 年 12 月 6 日

**适用于 Free 与 Paid 套餐**

创建全局、低延迟的键值数据存储。

Workers KV 是一种数据存储，可在全球范围内存储和检索数据。借助 Workers KV，可以构建动态且高性能的 API 与网站，支持高读取量与低延迟。

例如，可将 Workers KV 用于：

- 缓存 API 响应。
- 存储用户配置 / 偏好。
- 存储用户身份验证详情。

可通过“Workers Bindings”从 Cloudflare Workers 访问 Workers KV 命名空间，或通过 REST API 从外部应用访问：

- Workers Binding API  
    **src/index.ts**

    ```ts
    export default {
    	async fetch(request, env, ctx): Promise<Response> {
    		// 写入键值对
    		await env.KV.put('KEY', 'VALUE');

    		// 读取键值对
    		const value = await env.KV.get('KEY');

    		// 列出所有键值对
    		const allKeys = await env.KV.list();

    		// 删除键值对
    		await env.KV.delete('KEY');

    		// 返回 Workers 响应
    		return new Response(
    			JSON.stringify({
    				value: value,
    				allKeys: allKeys,
    			}),
    		);
    	},
    } satisfies ExportedHandler<{ KV: KVNamespace }>;
    ```

    - 以下内容出现两次：先是 Cloudflare CLI（`cf`），然后是 Wrangler。新项目使用 `cf`。在已有项目中，使用该项目已在用的 CLI。
        - Cloudflare CLI  
            **cloudflare.config.ts**

            ```ts
            import { bindings, defineConfig } from "cf/config";
            import * as entrypoint from "./src/index.ts" with { type: "cf-worker" };

            export default defineConfig({
            	worker: {
            		name: "<ENTER_WORKER_NAME>",
            		entrypoint,
            		compatibilityDate: "<COMPATIBILITY_DATE>",
            		observability: {
            			enabled: true,
            		},
            		env: {
            			KV: bindings.kv({ id: "<YOUR_BINDING_ID>" }),
            		},
            	},
            });
            ```

            使用 Cloudflare CLI（cf）

        - Wrangler  
            **wrangler.jsonc**

            ```jsonc
            {
            	"$schema": "node_modules/wrangler/config-schema.json",
            	"name": "<ENTER_WORKER_NAME>",
            	"main": "src/index.ts",
            	"upload_source_maps": true,
            	"compatibility_date": "<COMPATIBILITY_DATE>",
            	"observability": {
            		"enabled": true
            	},
            	"kv_namespaces": [
            		{
            			"binding": "KV",
            			"id": "<YOUR_BINDING_ID>"
            		}
            	]
            }
            ```

            使用 Wrangler

    完整的绑定参考，请参阅“Workers KV binding API”。

- REST API  
    - cURL  
        ```sh
        curl https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/storage/kv/namespaces/$NAMESPACE_ID/values/$KEY_NAME \
        		-X PUT \
        		-H 'Content-Type: multipart/form-data' \
        		-H "X-Auth-Email: $CLOUDFLARE_EMAIL" \
        		-H "X-Auth-Key: $CLOUDFLARE_API_KEY" \
        		-d '{
        			"value": "Some Value"
        		}'

        curl https://api.cloudflare.com/client/v4/accounts/$ACCOUNT_ID/storage/kv/namespaces/$NAMESPACE_ID/values/$KEY_NAME \
        		-H "X-Auth-Email: $CLOUDFLARE_EMAIL" \
        		-H "X-Auth-Key: $CLOUDFLARE_API_KEY"
        ```

    - TypeScript  
        ```ts
        const client = new Cloudflare({
        	apiEmail: process.env['CLOUDFLARE_EMAIL'], // 这是默认值，可以省略
        	apiKey: process.env['CLOUDFLARE_API_KEY'], // 这是默认值，可以省略
        });

        const value = await client.kv.namespaces.values.update('<KV_NAMESPACE_ID>', 'KEY', {
        	account_id: '<ACCOUNT_ID>',
        	value: 'VALUE',
        });

        const value = await client.kv.namespaces.values.get('<KV_NAMESPACE_ID>', 'KEY', {
        	account_id: '<ACCOUNT_ID>',
        });

        const value = await client.kv.namespaces.values.delete('<KV_NAMESPACE_ID>', 'KEY', {
        	account_id: '<ACCOUNT_ID>',
        });

        // 按需自动获取更多页面。
        for await (const namespace of client.kv.namespaces.list({ account_id: '<ACCOUNT_ID>' })) {
        	console.log(namespace.id);
        }
        ```

    关于从外部应用使用 REST API 的详情，请参阅完整的 Workers KV“REST API and SDK reference”，其中包含面向外部 TypeScript、Python 或 Go 应用的预生成 SDK。

“Get started”

---

## 功能

- “Key-value storage”  
    了解 Workers KV 如何存储和检索数据。

    使用键值存储

- 以下内容出现两次：先是 Cloudflare CLI（`cf`），然后是 Wrangler。新项目使用 `cf`。在已有项目中，使用该项目已在用的 CLI。
    - “Cloudflare CLI (cf)”  
        Cloudflare CLI（`cf`）可在终端中“创建”、开发和部署 Workers 项目，并管理 KV 命名空间。

        使用 Cloudflare CLI（cf）

    - “Wrangler”  
        Workers 命令行界面 Wrangler 可“创建”、“测试”和“部署” Workers 项目。

        使用 Wrangler

- “Bindings”  
    绑定使 Workers 能够与 Cloudflare 开发者平台上的资源交互，包括“R2”、“Durable Objects”与“D1”。

    使用绑定

- “Jurisdictions”  
    限制 KV 命名空间，使其仅在特定管辖区内持久存储数据，以帮助满足合规要求。

    使用管辖区

---

## 相关产品

- “R2”  
    Cloudflare R2 Storage 允许开发者存储大量非结构化数据，而无需承担典型云存储服务中昂贵的出站带宽费用。

- “Durable Objects”  
    Cloudflare Durable Objects 允许开发者访问可扩展的计算能力与持久、一致的存储。

- “D1”  
    D1 构建于 SQLite 之上，是 Cloudflare 首个可查询的关系数据库。可通过导入数据，或在 Worker 中、通过 API 定义表并编写查询，来创建完整数据库。

---

### 更多资源

- “Limits”  
    了解 KV 的限制。

- “Pricing”  
    了解 KV 定价。

- [Discord](https://discord.com/channels/595317990191398933/893253103695065128)  
    提问、展示你正在构建的内容，并与其他开发者讨论该平台。

- [Twitter](https://x.com/cloudflaredev)  
    了解产品公告、新教程以及 Cloudflare 开发者平台的新动态。