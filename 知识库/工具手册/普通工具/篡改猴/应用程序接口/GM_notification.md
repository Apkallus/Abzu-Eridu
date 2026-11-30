https://www.tampermonkey.net/documentation.php?q=GM_notification

## GM_notification()

```
GM_notification(details, ondone)
GM_notification(text, title, image, onclick)
```

`GM_notification` 允许用户使用提供的消息和其他可选参数在屏幕上显示通知。

该函数接受多个参数。可以是 `details` 对象，也可以是多个参数。

`details` 对象可以具有以下属性，其中一些也可以用作直接参数。

可用的选项包括：

- `text`  
    包含要在通知中显示的消息的字符串。

- `title`  
    通知的标题。

- `tag`（v5.0+）  
    此标签将用于标识此通知。这样，您可以通过再次调用 `GM_notification` 并使用相同的标签来更新现有通知。如果不提供标签，则每次都会创建新通知。

- `image`  
    要在通知中显示的图像的 URL。

- `highlight`  
    一个布尔标志，指示是否高亮发送通知的标签页（除非设置了 `text`，否则为必需项）

- `silent`  
    一个布尔标志，指示是否不播放声音

- `timeout`  
    通知应自动关闭的时间，单位为毫秒。

- `url`（v5.0+）  
    当用户单击通知时要加载的 URL。您可以通过在 `onclick` 事件处理程序中调用 `event.preventDefault()` 来阻止加载该 URL。

- `onclick`  
    当用户单击通知时将调用的回调函数。

- `ondone`  
    当通知关闭（无论是由超时还是单击触发）或标签页被高亮时将调用的回调函数。

该函数不返回值。

如果未提供 `url` 和 `tag`，则当用户脚本卸载时通知将关闭（v5.0+）（例如，页面重新加载或标签页关闭时）。

以下是该函数可能的使用示例：

```ts
GM_notification({
  text: "这是通知消息。",
  title: "通知标题",
  url: 'https:/example.com/',
  onclick: (event) => {
    // 用户脚本仍在运行，因此不要打开 example.com
    event.preventDefault();
    // 改为显示警告消息
    alert('我被点击了！')
  }
});

const clicked = await GM.notification({ text: "点击我。" });
```