https://www.tampermonkey.net/documentation.php?q=include


## @include

脚本应运行的页面。允许多个标签实例。

`@include` 不支持 URL hash 参数。必须匹配不含 hash 参数的路径，并使用 `window.onurlchange`。

```ts
// @include http://www.tampermonkey.net/*
// @include http://*
// @include https://*
// @include /^https:\/\/www\.tampermonkey\.net\/.*$/
// @include *
```

注意：当编写类似 `*://tmnk.net/*` 的内容时，许多脚本开发者期望脚本仅在 `tmnk.net` 运行，但事实并非如此。它也会在 `https://example.com/?http://tmnk.net/` 运行。

因此，Tampermonkey 会将包含 `://` 的 `@includes` 稍微类似 `@match` 来解释。`://` 之前的每个 `*` 仅匹配除 `:` 字符以外的所有内容，以确保只匹配 URL scheme。此外，如果这样的 `@include` 在 `://` 之后包含 `/`，则这些字符串之间的所有内容都会被视为主机，匹配除 `/` 字符以外的所有内容。直接跟在 `://` 之后的 `*` 也适用相同规则。

## @match

在 Tampermonkey 中，`@match` 指令用于指定脚本应运行的网页。`@match` 的值应为匹配目标页面的 URL 模式。以下是需要设置的 URL 模式各部分：

```ts
// @match <protocol>://<domain><path>
```

- `protocol`  
    这是 URL 的第一部分，位于冒号之前。它指定页面使用的协议，例如 `http` 或 `https`。`*` 匹配两者。

- `domain`  
    这是 URL 的第二部分，位于协议和两个斜杠之后。它指定网站域名，例如 `tmnk.com`。可以这样使用通配符 `*.tmnk.net`，以匹配 `tmnk.net` 及其任意子域，例如 `www.tmnk.net`。

- `path`  
    这是域名之后 URL 的部分，可能包含其他子目录或文件名。可以使用通配符 `*` 匹配路径的任意部分。

请查看[此文档](https://developer.chrome.com/docs/extensions/mv2/match_patterns/)以获取有关匹配模式的更多信息。注意：尚不支持 `<all_urls>` 语句，scheme 部分也接受 `http*://`。

允许多个标签实例。

更多示例：

```ts
// @match *://*/*
// @match https://*/*
// @match http://*/foo*
// @match https://*.tampermonkey.net/foo*bar
```

## @exclude

排除 URL，即使它们已被 `@include` 或 `@match` 包含。

允许多个标签实例。