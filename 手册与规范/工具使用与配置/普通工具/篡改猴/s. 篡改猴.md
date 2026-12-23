[官网文档](https://www.tampermonkey.net/documentation.php)
[github](https://github.com/Tampermonkey/tampermonkey)

# 篡改猴

## 使用

### 外部源

更新
- 更新 URL，但微调时不被立即应用，调试时避免此项

编辑
- 直接手动修改文件，调试使用此项以立即查看变化

## 源码

### src

#### parser.js

https://github.com/Tampermonkey/tampermonkey/blob/master/src/parser.js

硬编码的用户脚本边界标记
```js
var headerStart = '==UserScript==';
var headerStop = '==/UserScript==';

processHeader : function(header) {
    ...
    getHeader : function(src) {
        var header = Helper.getStringBetweenTags(src, headerStart, headerStop);
```

## 用户脚本标题

### @updateURL

用户脚本的更新 URL。注意：需要 `@version` 标签才能使更新检查正常工作。

> 查看 URL 对应 meta 中的版本与名称

### @downloadURL

定义检测到更新时从中下载脚本的 URL。如果使用值 `none`，则不会进行更新检查。

### @supportURL

定义用户可以在其中报告问题并获得个人支持的 URL。

### @noframes

设置脚本不在子框架内执行

### @require

指向一个 JavaScript 文件，该文件会在脚本自身开始运行之前加载并执行。

```ts
// @require https://code.jquery.com/jquery-2.1.4.min.js
// @require https://code.jquery.com/jquery-2.1.3.min.js#sha256=23456...
// @require https://code.jquery.com/jquery-2.1.2.min.js#md5=34567...,sha256=6789...
```

### @name

脚本的名称。

国际化通过添加指定区域设置的附录来完成。

```json
// @name    A test
// @name:de Ein Test
```

### @grant - API 声明

`@grant` 用于将 `GM_*` 和 `GM.*` 函数、`unsafeWindow` 对象以及部分高权限 `window` 函数加入白名单。


```js
/**
 * 使用菜单注册功能
 * @grant   GM_registerMenuCommand
 */
```

### @match - 脚本目标站点匹配

在 Tampermonkey 中，`@match` 指令用于指定脚本应运行的网页。`@match` 的值应为匹配目标页面的 URL 模式。以下是需要设置的 URL 模式各部分：

```ts
// @match <protocol>://<domain><path>
```

```js
// 匹配所有站点
// @match *://*/*
```

## 应用程序接口

### GM_registerMenuCommand()

```js
GM_registerMenuCommand(name, callback, options_or_accessKey)
```

`GM_registerMenuCommand` 允许用户脚本向浏览器中的用户脚本菜单添加新条目，并指定在选择该菜单项时要调用的函数。

```js
GM_registerMenuCommand('菜单名称', () => 自定义函数入口(参数));
```

参数：

- `name` - *string*  
    包含要为菜单项显示的文本的字符串。

- `callback` - *function*  
    选择菜单项时要调用的函数。该函数将接收一个参数，即当前活动标签页。自 Tampermonkey 4.14 起，会将 `MouseEvent` 或 `KeyboardEvent` 作为函数参数传入。