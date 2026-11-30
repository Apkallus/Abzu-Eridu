https://www.tampermonkey.net/documentation.php?q=connect

## @connect

此标签定义允许 `GM_xmlhttpRequest` 获取的域（不能是顶级域），包括其子域。

```ts
// @connect <value>
```

`<value>` 可以是：

- 类似 `example.com` 的域名（这也会允许所有子域）。
- 类似 `subdomain.example.com` 的子域名。
- `self`，用于将脚本当前运行的域加入白名单。
- `localhost`，用于访问 localhost。
- 类似 `1.2.3.4` 的 IP 地址。
- `*`。

如果无法声明用户脚本可能连接的所有域，则建议执行以下操作：

1. 声明所有已知域，或至少声明脚本可能连接的所有常见域，以避免大多数用户看到确认对话框。
2. 另外，向脚本添加 `@connect *`，以允许 Tampermonkey 提供“始终允许所有域”按钮。

用户还可以在脚本设置选项卡的用户域白名单中添加 `*`，以将所有请求加入白名单。

注意：

- 初始 URL **和** 最终 URL 都会检查！
- 为了向后兼容 Scriptish，[`@domain`](https://github.com/scriptish/scriptish/wiki/Manual%3A-Metadata-Block#user-content-domain-new-in-scriptish) 标签也会被解释。
- 允许多个标签实例。

更多示例：

```ts
// @connect tmnk.net
// @connect www.tampermonkey.net
// @connect self
// @connect localhost
// @connect 8.8.8.8
// @connect *
```