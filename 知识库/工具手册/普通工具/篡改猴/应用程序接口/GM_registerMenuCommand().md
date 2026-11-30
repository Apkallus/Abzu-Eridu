https://www.tampermonkey.net/documentation.php?q=GM_registerMenuCommand

## GM_registerMenuCommand()

```js
GM_registerMenuCommand(name, callback, options_or_accessKey)
```

`GM_registerMenuCommand` 允许用户脚本向浏览器中的用户脚本菜单添加新条目，并指定在选择该菜单项时要调用的函数。如果 `name`、`title` 和 `accessKey` 相同，则从不同框架创建的菜单项会合并为单个菜单项。

该函数接受以下参数：

- `name` - *string*  
    包含要为菜单项显示的文本的字符串。

- `callback` - *function*  
    选择菜单项时要调用的函数。该函数将接收一个参数，即当前活动标签页。自 Tampermonkey 4.14 起，会将 `MouseEvent` 或 `KeyboardEvent` 作为函数参数传入。

- `accessKey` - *string?*  
    可选访问键。请参见下面的说明。可以指定 `options` 或 `accessKey` 之一。

- `options`（v4.20+）*object?*  
    可选选项，可用于自定义菜单项。选项以具有以下属性的对象形式指定：

    - `id`（v5.0+）*number|string?*  
        可选数字，由之前的 `GM_registerMenuCommand` 调用返回。如果指定，则相应菜单项将使用新选项更新。如果未指定或找不到该菜单项，则会创建新菜单项。

    - `accessKey` - *string?*  
        菜单项的可选访问键。可用于为菜单项创建快捷方式。例如，如果访问键为 `s`，则当 Tampermonkey 的弹出菜单打开时，用户可以通过按 `s` 选择该菜单项。请注意，存在可配置为打开 Tampermonkey 弹出菜单的浏览器级快捷方式。（Chrome 中为 `chrome://extensions/shortcuts`，Firefox 中为 `about:addons` +“管理扩展快捷方式”）

    - `autoClose` - *boolean?*  
        可选布尔参数，指定单击菜单项后是否应关闭弹出菜单。默认值为 `true`。请注意，此设置对添加到页面上下文菜单的菜单命令部分没有影响。

    - `title`（v5.0+）- *string?*  
        可选字符串，指定菜单项的标题。当用户将鼠标悬停在菜单项上时，会将其显示为工具提示。

    - `clickedFrame`（v5.6.6242+）*boolean?*  
        如果设置为 `true`，则仅在单击菜单项所在的框架中调用回调。默认情况下，合并菜单项的回调会在注册它的每个框架中运行。

该函数返回一个菜单项 ID，可用于注销该命令。

以下是该函数可能的使用示例：

```ts
const menu_command_id_1 = GM_registerMenuCommand("显示警告", function(event: MouseEvent | KeyboardEvent) {
  alert("已选择菜单项");
}, {
  accessKey: "a",
  autoClose: true
});

const menu_command_id_2 = GM_registerMenuCommand("日志", function(event: MouseEvent | KeyboardEvent) {
  console.log("已选择菜单项");
}, "l");
```

## GM_unregisterMenuCommand()

```
GM_unregisterMenuCommand(menuCmdId)
```

`GM_unregisterMenuCommand` 从浏览器中的用户脚本菜单移除现有条目。

该函数接受单个参数，即要移除的菜单项的 ID。它不返回值。

以下是该函数可能的使用示例：

```ts
const menu_command_id = GM_registerMenuCommand(...);
GM_unregisterMenuCommand(menu_command_id);
```