
## @grant

`@grant` 用于将 `GM_*` 和 `GM.*` 函数、`unsafeWindow` 对象以及部分高权限 `window` 函数加入白名单。

```ts
// @grant GM_setValue
// @grant GM_getValue
// @grant GM.setValue
// @grant GM.getValue
// @grant GM_setClipboard
// @grant unsafeWindow
// @grant window.close
// @grant window.focus
// @grant window.onurlchange
```

由于关闭和聚焦标签页属于高权限功能，因此也需要将这些功能添加到 `@grant` 语句中。如果 `@grant` 后跟 `none`，则沙箱被禁用。在此模式下，没有 `GM_*` 函数可用，但 `GM_info` 属性仍然可用。

```ts
// @grant none
```

如果未给出任何 `@grant` 标签，则假定为空列表。但是，这与使用 `none` 不同。