https://developer.mozilla.org/en-US/docs/Web/API/CSSStyleSheet/CSSStyleSheet

# `CSSStyleSheet`：`CSSStyleSheet()` 构造函数

`CSSStyleSheet()` 构造函数创建一个新的 `CSSStyleSheet` 对象，该对象表示单个“样式表”。

构造样式表后，可使用 `CSSStyleSheet.replace()`、`CSSStyleSheet.replaceSync()`、`CSSStyleSheet.insertRule()` 和 `CSSStyleSheet.deleteRule()` 方法修改新样式表的规则。

使用此方法创建的样式表称为“构造样式表”。构造样式表可使用 `ShadowRoot.adoptedStyleSheets` 和 `Document.adoptedStyleSheets` 在文档及其 `Shadow DOM` 子树之间共享。

## 语法

```js
new CSSStyleSheet()
new CSSStyleSheet(options)
```

### 参数

- `options`（可选）  
    一个对象，包含以下内容：

    - `baseURL`（可选）  
        一个字符串，包含用于解析样式表中相对 URL 的 `baseURL`。

    - `media`（可选）  
        一个 `MediaList`，包含媒体规则列表，或一个包含单条规则的字符串。

    - `disabled`（可选）  
        一个 `Boolean`，指示样式表是否已禁用。默认为 `false`。

## 示例

在以下示例中，使用媒体规则 `"print"` 构造新的 `CSSStyleSheet`。将 `StyleSheet.media` 打印到控制台会返回一个 `MediaList`，其中包含此打印规则的单个条目。

```js
let stylesheet = new CSSStyleSheet({ media: "print" });
console.log(stylesheet.media);
```

### 与 `Shadow DOM` 共享样式表

以下代码展示构造样式表，然后调用 `CSSStyleSheet.replaceSync()` 向样式表添加规则。

```js
// Create an empty "constructed" stylesheet
const sheet = new CSSStyleSheet();
// Apply a rule to the sheet
sheet.replaceSync("a { color: red; }");
```

然后创建 `ShadowRoot`，并将样式表对象放入数组传递给 `ShadowRoot.adoptedStyleSheets` 属性。

```js
// Create an element in the document and then create a shadow root:
const node = document.createElement("div");
const shadow = node.attachShadow({ mode: "open" });

// Adopt the sheet into the shadow DOM
shadow.adoptedStyleSheets = [sheet];
```

将样式表添加到数组后，仍可修改它们。下面使用 `CSSStyleSheet.insertRule()` 向同一张样式表追加新规则。

```js
sheet.insertRule("* { background-color: blue; }");
// The document will now have blue background.
```

同一张样式表可在同一文档的多个 shadow 子树之间共享。更多示例请参见 `ShadowRoot.adoptedStyleSheets`。

## 规范

| 规范 |
|---|
| [CSS Object Model (CSSOM)](https://drafts.csswg.org/cssom/#dom-cssstylesheet-cssstylesheet)<br>`# dom-cssstylesheet-cssstylesheet` |

## 另请参阅

- `Document.adoptedStyleSheets`
- [Constructable Stylesheets](https://web.dev/articles/constructable-stylesheets)（web.dev）
- “使用 `Shadow DOM`”
- [`construct-style-sheets-polyfill`](https://www.npmjs.com/package/construct-style-sheets-polyfill)

本页面最后修改于 2026 年 5 月 4 日，修改者为“MDN 贡献者”。