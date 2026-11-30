https://www.tampermonkey.net/documentation.php?q=GM_values

## GM_setValue()

```
GM_setValue(key, value)
```

`GM_setValue` 允许用户脚本在用户脚本的存储中设置特定键的值。

`GM_setValue` 函数接受两个参数：

- key  
    指定应设置值的键的字符串。

- value  
    要为该键设置的值。值（包括嵌套对象属性）可以为 `null`，或类型为 `"object"`、`"string"`、`"number"`、`"undefined"` 或 `"boolean"`。

`GM_setValue` 函数不返回任何值。相反，它会在用户脚本的存储中为指定键设置提供的值。

以下是 `GM_setValue` 及其异步对应函数 `GM.setValue` 在用户脚本中可能的使用示例：

```ts
GM_setValue("someKey", "someData");
await GM.setValue("otherKey", "otherData");
```

## GM_getValue()

```
GM_getValue(key, defaultValue)
```

`GM_getValue` 函数允许用户脚本检索用户脚本存储中特定键的值。它接受两个参数：

- key  
    指定应检索值的键的字符串。

- defaultValue  
    如果用户脚本存储中不存在该键，则返回的默认值。此默认值可以是任意类型（字符串、数字、对象等）。

`GM_getValue` 函数返回用户脚本存储中指定键的值；如果该键不存在，则返回默认值。

以下是 `GM_getValue` 函数在用户脚本中可能的使用示例：

```ts
const someKey = GM_getValue("someKey", null);
const otherKey = await GM.getValue("otherKey", null);
```

在此示例中，`GM_getValue` 函数使用键 `"someKey"` 和默认值 `null` 调用。如果用户脚本存储中存在 `"someKey"` 键，则返回其值并存储到 `someKey` 变量中。如果该键不存在，则返回默认值 `null` 并存储到 `savedTab` 变量中。

## GM_deleteValue()

```
GM_deleteValue(key)
```

从用户脚本的存储中删除 `key`。

```ts
GM_deleteValue("someKey");
await GM.deleteValue("otherKey");
```

## GM_listValues()

`GM_listValues` 函数返回所有已存储数据的键列表。

```ts
const keys = GM_listValues();
const asyncKeys = await GM.listValues();
```

## GM_setValues()（v5.3+）

```
GM_setValues(values)
```

`GM_setValues` 函数允许用户脚本同时设置用户脚本存储中的多个键值对。

`GM_setValues` 函数接受一个参数：

- values  
    一个对象，其中每个键值对对应一个键以及要为该键设置的值。值（包括嵌套对象属性）可以为 `null`，或类型为 `"object"`、`"string"`、`"number"`、`"undefined"` 或 `"boolean"`。

`GM_setValues` 函数不返回任何值。相反，它会在用户脚本的存储中为指定键设置提供的值。

以下是 `GM_setValues` 及其异步对应函数 `GM.setValues` 在用户脚本中可能的使用示例：

```ts
GM_setValues({ foo: 1, bar: 2 });
await GM.setValues({ foo: 1, bar: 2 });
```

## GM_getValues()（v5.3+）

```
GM_getValues(keysOrDefaults)
```

`GM_getValues` 函数允许用户脚本检索用户脚本存储中多个键的值。如果键不存在，它还可以提供默认值。

`GM_getValues` 函数接受一个参数：

- keysOrDefaults  
    要么是一个字符串数组，指定应检索值的键；要么是一个对象，指定在键不存在时要返回的默认值。此默认值对象可以包含任意类型的键（字符串、数字、对象等）。

`GM_getValues` 函数返回一个对象，其中包含来自用户脚本存储的指定键的值；如果键不存在，则包含默认值。

以下是 `GM_getValues` 函数在用户脚本中可能的使用示例：

```ts
const values = GM_getValues(['foo', 'bar']);
const asyncValues = await GM.getValues(['foo', 'bar']);

const defaultValues = GM_getValues({ foo: 1, bar: 2, baz: 3 });
const asyncDefaultValues = await GM.getValues({ foo: 1, bar: 2, baz: 3 });
```

在此示例中，`GM_getValues` 函数使用键数组或默认值对象调用。它返回一个对象，其中包含指定键的值；如果键不存在，则包含默认值。

## GM_deleteValues()（v5.3+）

```
GM_deleteValues(keys)
```

`GM_deleteValues` 函数允许用户脚本同时从用户脚本存储中删除多个键。

`GM_deleteValues` 函数接受一个参数：

- keys  
    一个字符串数组，指定要从用户脚本存储中删除的键。

`GM_deleteValues` 函数不返回任何值。相反，它会从用户脚本存储中删除指定键。

以下是 `GM_deleteValues` 及其异步对应函数 `GM.deleteValues` 在用户脚本中可能的使用示例：

```ts
GM_deleteValues(['foo', 'bar']);
await GM.deleteValues(['foo', 'bar']);
```

## GM_addValueChangeListener()

```
GM_addValueChangeListener(key, (key, old_value, new_value, remote) => void)
```

`GM_addValueChangeListener` 函数允许用户脚本为用户脚本存储中特定键的值更改添加监听器。

该函数接受两个参数：

- key  
    指定应监视更改的键的字符串。

- callback  
    当键的值更改时将调用的回调函数。回调函数应具有以下签名：

    ```ts
      function(key, oldValue, newValue, remote) {
          // key 是值已更改的键
          // oldValue 是键的先前值
          // newValue 是键的新值
          // remote 是一个布尔值，指示更改是否源自不同的用户脚本实例
      }
    ```

`GM_addValueChangeListener` 函数返回一个 `listenerId` 值，之后可使用 `GM_removeValueChangeListener` 函数移除该监听器。`GM.addValueChangeListener` 和 `GM.removeValueChangeListener` 同样适用，唯一区别是两者都返回一个 promise；

以下是 `GM_addValueChangeListener` 函数在用户脚本中可能的使用示例：

```ts
// 为 "savedTab" 键的变化添加监听器
var listenerId = GM_addValueChangeListener("savedTab", function(key, oldValue, newValue, remote) {
  // 当 "savedTab" 键的值更改时，向控制台打印消息
  console.log("键 '" + key + "' 的值已从 '" + oldValue + "' 变为 '" + newValue + "'");
});
```

`GM_addValueChangeListener` 可供用户脚本与其他标签页中的其他用户脚本实例通信。

## GM_removeValueChangeListener()

```
GM_removeValueChangeListener(listenerId)
```

`GM_removeValueChangeListener` 和 `GM.removeValueChangeListener` 都接收一个名为 `listenerId` 的参数，并移除具有此 ID 的更改监听器。