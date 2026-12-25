https://developers.cloudflare.com/workers/get-started/guide/

# CLI

最后更新：2026年11月13日

使用 Wrangler（Cloudflare 开发者平台 CLI）设置并部署第一个 Worker。

本指南将指导完成第一个 Worker 的设置和部署。

## 先决条件

1. 注册 [Cloudflare 账户](https://dash.cloudflare.com/sign-up/workers-and-pages)。
2. 安装 [`Node.js`](https://docs.npmjs.com/downloading-and-installing-node-js-and-npm)。

> **Node.js 版本管理器**
>
> 使用 [Vite+ (`vp env`)](https://viteplus.dev/guide/env) 安装和管理 Node.js 版本。
>
> 有关支持的 Node.js 版本，请参阅“Wrangler 系统要求”。

## 1. 创建新的 Worker 项目

打开终端窗口并运行 C3 以创建 Worker 项目。[C3 (`create-cloudflare-cli`)](https://github.com/cloudflare/workers-sdk/tree/main/packages/create-cloudflare) 是用于帮助设置和部署新应用到 Cloudflare 的命令行工具。

根据使用的包管理器运行以下命令之一：

使用 npm：

```sh
npm create cloudflare@latest -- my-first-worker
```

使用 yarn：

```sh
yarn create cloudflare my-first-worker
```

使用 pnpm：

```sh
pnpm create cloudflare@latest my-first-worker
```

对于设置，选择以下选项：

- 对于“从什么开始？”，选择 `Hello World example`。
- 对于“使用哪个模板？”，选择 `Worker only`。
- 对于“使用哪种语言？”，选择 `JavaScript`。
- 对于“是否使用 git 进行版本控制？”，选择 `Yes`。
- 对于“是否添加 `AGENTS.md` 文件以帮助 AI 编码工具理解 Cloudflare API？”，选择 `Yes`。
- 对于“是否部署应用？”，选择 `No`（部署前还会进行一些更改）。

现在已设置新项目。进入该项目的文件夹：

```sh
cd my-first-worker
```

> **C3 创建了哪些文件？**
>
> 在项目目录中，C3 将生成以下内容：
>
> - `wrangler.jsonc`：Wrangler 配置文件。C3 为 JavaScript 和 TypeScript 项目启用“源映射上传”，以便捕获的异常堆栈指向原始代码。
> - `index.js`（位于 `/src`）：使用“ES 模块”语法编写的最小 `'Hello World!'` Worker。
> - `package.json`：最小 Node 依赖配置文件。
> - `package-lock.json`：参阅 [`npm` 文档中关于 `package-lock.json` 的说明](https://docs.npmjs.com/cli/v9/configuring-npm/package-lock-json)。
> - `node_modules`：参阅 [`npm` 文档中关于 `node_modules` 的说明](https://docs.npmjs.com/cli/v7/configuring-npm/folders#node-modules)。

> **如果已经有一个位于 git 仓库中的项目怎么办？**
>
> 除了从 C3 模板创建新项目外，C3 还支持从现有 Git 仓库创建新项目。要从现有 Git 仓库创建新项目，打开终端并运行：
>
> ```sh
> npm create cloudflare@latest -- --template <SOURCE>
> ```
>
> `<SOURCE>` 可以是以下任意内容：
>
> - `user/repo`（GitHub）
> - `git@github.com:user/repo`
> - `https://github.com/user/repo`
> - `user/repo/some-template`（子目录）
> - `user/repo#canary`（分支）
> - `user/repo#1234abcd`（提交哈希）
> - `bitbucket:user/repo`（Bitbucket）
> - `gitlab:user/repo`（GitLab）
>
> 现有模板文件夹至少必须包含以下文件，以满足 Cloudflare Workers 的要求：
>
> - `package.json`
> - `wrangler.jsonc` “查看示例 Wrangler 配置”
> - `src/`，其中包含从 `wrangler.jsonc` 引用的 worker 脚本

## 2. 使用 Wrangler CLI 开发

C3 默认在 Workers 项目中安装“Wrangler”（Workers 命令行界面）。Wrangler 可用于“创建”、“测试”和“部署” Workers 项目。

创建第一个 Worker 后，在项目目录中运行 `wrangler dev` 命令，以启动用于开发 Worker 的本地服务器。这允许在开发期间本地预览 Worker。

```sh
npx wrangler dev
```

如果从未使用过 Wrangler，它将打开 Web 浏览器以便登录 Cloudflare 账户。

访问 <http://localhost:8787> 查看 Worker。

> **浏览器问题？**
>
> 如果此步骤有问题或无法访问浏览器界面，请参阅 `wrangler login` 文档。

## 3. 编写代码

新项目已生成并运行，可以开始编写和编辑代码。

找到 `src/index.js` 文件。`index.js` 将包含以下代码：

原始 `index.js`：

```js
export default {
	async fetch(request, env, ctx) {
		return new Response("Hello World!");
	},
};
```

> **代码说明**
>
> 此代码块由几个不同部分组成。
>
> 更新后的 `index.js`：
>
> ```js
> export default {
> 	async fetch(request, env, ctx) {
> 		return new Response("Hello World!");
> 	},
> };
> ```
>
> `export default` 是定义“JavaScript 模块”所需的 JavaScript 语法。Worker 必须默认导出一个对象，其属性对应于 Worker 应处理的事件。
>
> `index.js`：
>
> ```js
> export default {
> 	async fetch(request, env, ctx) {
> 		return new Response("Hello World!");
> 	},
> };
> ```
>
> 此“`fetch()` 处理程序”将在 Worker 收到 HTTP 请求时调用。可以在导出的对象中定义其他事件处理程序，以响应不同类型的事件。例如，添加“`scheduled()` 处理程序”以响应通过“Cron 触发器”进行的 Worker 调用。
>
> 此外，`fetch` 处理程序将始终传递三个参数：`request`、`env` 和 `context`。
>
> `index.js`：
>
> ```js
> export default {
> 	async fetch(request, env, ctx) {
> 		return new Response("Hello World!");
> 	},
> };
> ```
>
> Workers 运行时期望 `fetch` 处理程序返回 `Response` 对象或解析为 `Response` 对象的 Promise。在此示例中，将返回一个包含字符串 `"Hello World!"` 的新 `Response`。

将当前 `index.js` 文件的内容替换为以下内容，以更改文本输出。

`index.js`：

```js
export default {
	async fetch(request, env, ctx) {
		return new Response("Hello Worker!");
	},
};
```

然后保存文件并重新加载页面。Worker 的输出将更改为新文本。

> **没有可见更改？**
>
> 如果 Worker 的输出没有变化，请确保：
>
> 1. 已保存对 `index.js` 的更改。
> 2. 正在运行 `wrangler dev`。
> 3. 已重新加载浏览器。

## 4. 部署项目

通过 Wrangler 将 Worker 部署到 `*.workers.dev` 子域或“自定义域”。

```sh
npx wrangler deploy
```

如果尚未配置任何子域或域，Wrangler 将在发布过程中提示进行设置。

在 `<YOUR_WORKER>.<YOUR_SUBDOMAIN>.workers.dev` 预览 Worker。

> **看到 523 错误？**
>
> 如果首次推送 `*.workers.dev` 子域时看到 `523` 错误，请等待一分钟左右，错误将自行解决。

## 后续步骤

更多操作：

- 将项目推送到 Artifacts、GitHub 或 GitLab 仓库，然后“连接到构建”以启用自动构建和部署。
- 访问 [Cloudflare 仪表板](https://dash.cloudflare.com/) 进行更简单的编辑。
- 查看我们的“示例”和“教程”以获取灵感。
- 设置“绑定”以允许 Worker 与其他资源交互并解锁新功能。
- 了解如何“测试与调试” Worker。
- 阅读“Workers 限制与定价”。
- “设置支出限制或电子邮件警报”以帮助控制整个账户的 Workers 使用成本。