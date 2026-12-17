https://www.tampermonkey.net/documentation.php?q=externals

## @require

指向一个 JavaScript 文件，该文件会在脚本自身开始运行之前加载并执行。注意：通过 `@require` 加载的脚本及其“use strict”语句可能会影响用户脚本的严格模式！

```ts
// @require https://code.jquery.com/jquery-2.1.4.min.js
// @require https://code.jquery.com/jquery-2.1.3.min.js#sha256=23456...
// @require https://code.jquery.com/jquery-2.1.2.min.js#md5=34567...,sha256=6789...
```

有关如何确保完整性的更多信息，请查看子资源完整性部分。

允许多个标签实例。

## @resource

预加载资源，脚本可通过 `GM_getResourceURL` 和 `GM_getResourceText` 访问这些资源。

```ts
// @resource icon1       http://www.tampermonkey.net/favicon.ico
// @resource icon2       /images/icon.png
// @resource html        http://www.tampermonkey.net/index.html
// @resource xml         http://www.tampermonkey.net/crx/tampermonkey.xml
// @resource SRIsecured1 http://www.tampermonkey.net/favicon.ico#md5=123434...
// @resource SRIsecured2 http://www.tampermonkey.net/favicon.ico#md5=123434...;sha256=234234...
```

有关如何确保完整性的更多信息，请查看子资源完整性部分。

允许多个标签实例。