# JavaScript 参考

## 类

### 构造函数

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/constructor

`constructor` 是一种用于创建和初始化 `class` 对象实例的特殊方法。

```js
constructor() { /* … */ }
constructor(argument0) { /* … */ }
constructor(argument0, argument1) { /* … */ }
constructor(argument0, argument1, /* …, */ argumentN) { /* … */ }
```

构造函数，提供使用实例化对象前，必须完成的自定义初始化。

### 静态初始化块

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Classes/Static_initialization_blocks

静态初始化块在 `class` 中声明。它包含在类初始化过程中要求值的语句。

初始化在当前类声明的上下文中进行，并可访问私有状态，这允许类与在同一作用域中声明的其他类或函数共享其私有元素信息

```js
let getDPrivateField;

class D {
  #privateField;
  constructor(v) {
    this.#privateField = v;
  }
  static {
    getDPrivateField = (d) => d.#privateField;
  }
}

console.log(getDPrivateField(new D("私有"))); // '私有'
```

## 表达式和运算符

### yield

关键字用于暂停和恢复生成器函数。

```js
[rv] = yield [expression];
```

- `expression`  
    定义通过迭代器协议从生成器函数返回的值。如果省略，则返回 `undefined`。

- `rv`  
    返回传递给生成器的 `next()` 方法的可选值，以恢复其执行。

### yield*

表达式用于委托给另一个`generator` 或可迭代对象。

```js
yield* [[expression]];
```

- `expression`  
    返回一个可迭代对象的表达式

### 对象初始化器
 
https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Object_initializer

对象初始化器是一个用大括号 `{}` 括起来的以逗号分隔的列表，包含了一个对象的零个或多个属性名称和相关值。可以通过 `Object.create()` 方法，或者使用 `new` 运算符调用其构造函数而初始化一个对象。

```js
o = {
  a: "foo",
  b: 42,
  c: {},
  1: "number literal property",
  "foo:bar": "string literal property",

  shorthandProperty,

  method(parameters) {
    // …
  },

  get property() {},
  set property(value) {},

  [expression]: "computed property",

  __proto__: prototype,

  ...spreadProperty,
};
```

#### 计算属性名

对象初始化器的语法也支持计算的属性名称。这允许你把一个表达式放在中括号 [] 中，它将被计算并作为属性名使用。

```js
const foo = {
  [ 表达式 ]: 'bar',
};
```

### typeof

typeof 运算符返回一个字符串，表示操作数的类型。

```js
typeof operand
```

> 可用于测试对象是否存在

```js
console.log(typeof 42);
// Expected output: "number"

console.log(typeof "blubber");
// Expected output: "string"

console.log(typeof true);
// Expected output: "boolean"

console.log(typeof undeclaredVariable);
// Expected output: "undefined"
```

### 条件（三元）运算符

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Conditional_operator

条件（三元）运算符是 JavaScript 唯一使用三个操作数的运算符：一个条件后跟一个问号`?`，如果条件为真值，则执行冒号 `:` 前的表达式；若条件为假值，则执行最后的表达式。该运算符经常当作 `if...else` 语句的简捷形式来使用。


```
condition ? exprIfTrue : exprIfFalse
```

### in - 属性检查

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/in

如果指定的属性在指定的对象或其原型链中，则 `in` 运算符返回 `true`。

```js
prop in object
#prop in object
```

### 可选链运算符（?.）

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Optional_chaining

可选链运算符 `?.` 用于访问对象的属性或调用函数。如果使用此运算符访问的对象或调用的函数是 `undefined` 或 `null`，则表达式会短路并计算为 `undefined`，而不是抛出错误。

```js
obj.val?.prop
obj.val?.[expr]
obj.func?.(args)
```

### 空值合并运算符（`??`）

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Operators/Nullish_coalescing

空值合并运算符（`??`）是一个逻辑运算符，当左侧的操作数为 `null` 或者 `undefined` 时，返回其右侧操作数，否则返回左侧操作数。

```js
leftExpr ?? rightExpr
```

示例
```js
// 若元素存在，则访问属性，否则为空字符串
document.querySelector('h4')?.outerHTML ?? '';
```
### 展开语法（`...`）

https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Spread_syntax

spread (`...`) 语法允许迭代数组或字符串等可迭代字符串在预期有零个或更多参数（用于函数调用）或元素（用于数组字面量）的地方进行扩展。在对象字面量中，扩展语法枚举对象的属性，并将键值对添加到正在创建的对象中。

```js
myFunction(a, ...iterableObj, b)
[1, ...iterableObj, '4', 'five', 6]
{ ...obj, key: 'value' }
```

#### 覆盖属性 —— 应用对象的重名属性中，之前的赋值被之后覆盖

当一个对象被展开到另一个对象中，或多个对象被展开到一个对象中时，如果遇到同名属性，该属性将采用最后赋值的值，同时保留其最初设置的位置。

```js
const obj1 = { foo: "bar", x: 42 };
const obj2 = { foo: "baz", y: 13 };

const mergedObj = { x: 41, ...obj1, ...obj2, y: 9 }; // { x: 42, foo: "baz", y: 9 }
```

### instanceof

`instanceof` 运算符用于检测构造函数的 `prototype` 属性是否出现在某个实例对象的原型链上。其返回值是一个布尔值。可以通过 `Symbol.hasInstance` 来自定义该运算符的行为。

```js
object instanceof constructor
```

参数

- `object`  
    要测试的对象

- `constructor`  
    测试对照的构造函数


## 语句和声明

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements

- `debugger` 语句
  调用任何可用的调试功能，例如设置断点。如果没有调试功能可用，则此语句不会产生任何效果。

### function*

声明创建一个绑定到给定名称的新生成器函数。生成器函数可以退出，并在稍后重新进入，其上下文（变量绑定）会在重新进入时保存。

也可使用 `function*` 表达式来定义生成器函数。

```js
function* name(param0) {
  statements
}
function* name(param0, param1) {
  statements
}
function* name(param0, param1, /* …, */ paramN) {
  statements
}
```

### switch

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/switch

```js
switch (expression) {
  case caseExpression1:
    statements
  case caseExpression2:
    statements
  // …
  case caseExpressionN:
    statements
  default:
    statements
}
```

### throw —— 抛出用户自定义的异常

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/throw

抛出用户自定义的异常。当前函数的执行将停止（`throw` 之后的语句不会被执行），并且控制权将传递给调用堆栈中第一个 `catch` 块。如果调用函数中没有 `catch` 块，则程序将终止。

```js
throw expression;
```

```js
throw error; // 抛出之前定义的值（例如，在 catch 块中）
throw new Error("Required"); // 抛出一个新的错误对象
```

### var —— 声明函数作用域或全局作用域的变量

`var` 语句用于声明一个函数作用域或全局作用域的变量，并且可以选择将其初始化为一个值。

### const —— 声明块作用域的局部变量

`const` 声明用于声明块作用域的局部变量。常量的值不能通过使用赋值运算符重新赋值来更改，但是如果常量是一个对象，它的属性可以被添加、更新或删除。

### let —— 声明可重新赋值的块级作用域局部变量

let 声明用于声明可重新赋值的块级作用域局部变量，并且可以选择将其初始化为一个值。

### function

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/function

function 声明创建一个绑定到给定名称的新函数。

```js
function name(param0) {
  statements
}
function name(param0, param1) {
  statements
}
function name(param0, param1, /* …, */ paramN) {
  statements
}
```

### try...catch

`try...catch` 语句由一个 `try` 块和一个 `catch` 块或 `finally` 块（或两者皆有）组成。首先执行 `try` 块中的代码，如果它抛出异常，则将执行 `catch` 块中的代码。`finally` 块中的代码将在控制流退出整个结构之前始终被执行。

```js
try {
  tryStatements
} catch (exceptionVar) {
  catchStatements
} finally {
  finallyStatements
}
```

### for...of

for...of 语句执行一个循环，该循环处理来自可迭代对象的值序列。
> 值，或属性值

语法：
```js 
for (variable of iterable)
  statement
```

示例：
```js 
const array1 = ["a", "b", "c"];

for (const element of array1) {
  console.log(element);
}

// Expected output: "a"
// Expected output: "b"
// Expected output: "c"
```

### for...in

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Statements/for...in

`for...in` 语句迭代一个对象的**所有**可枚举字符串属性（除 `Symbol` 以外），包括继承的可枚举属性。
> 属性名

```js
for (variable in object)
  statement
```

示例：

```js
const object = { a: 1, b: 2, c: 3 };

for (const property in object) {
  console.log(`${property}: ${object[property]}`);
}

// Expected output:
// "a: 1"
// "b: 2"
// "c: 3"
```

## 模板字符串

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Template_literals

模板字面量是用反引号（`` ` ``）分隔的字面量，允许多行字符串、带嵌入表达式的字符串插值和一种叫带标签的模板的特殊结构。

模板字面量有时被非正式地叫作模板字符串，因为它们最常被用作字符串插值（通过替换占位符来创建字符串）。然而，带标签的模板字面量可能不会产生字符串——它可以与自定义标签函数一起使用，来对模板字面量的不同部分执行任何操作（常用载荷混淆手段）。

```js
`string text`

`string text line 1
 string text line 2`

`string text ${expression} string text`

tagFunction`string text ${expression} string text`
```

参数
- `string text`
  将成为模板字面量的一部分的字符串文本。几乎允许所有字符，包括换行符和其他空白字符。但是，除非使用了标签函数，否则无效的转义序列将导致语法错误。
- `expression`
  要插入当前位置的表达式，其值被转换为字符串或传递给 tagFunction。
- `tagFunction`
  如果指定，将使用模板字符串数组和替换表达式调用它，返回值将成为模板字面量的值。见`带标签的模板`。


## JavaScript 标准内置对象

### globalThis

全局属性 `globalThis` 包含全局的 `this` 值，类似于全局对象（`global object`）。

### TypedArray

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/TypedArray

一个 `TypedArray` 对象描述了底层二进制数据缓冲区的类数组视图。


#### TypedArray.prototype.set()

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/TypedArray/set

`TypedArray` 实例的 `set()` 方法用于将多个值存入类型化数组中，这些值会从指定的数组中读取。

```js
set(array)
set(array, targetOffset)

set(typedarray)
set(typedarray, targetOffset)
```

### Uint8Array —— 8 位无符号整型数组

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Uint8Array

`Uint8Array` 数组类型表示一个 8 位无符号整型数组，创建时内容被初始化为 0。创建完后，可以以对象的方式或使用数组下标索引的方式引用数组中的元素。

```js
new Uint8Array(); // ES2017 最新语法
new Uint8Array(length); // 创建初始化为 0 的，包含 length 个元素的无符号整型数组
new Uint8Array(typedArray);
new Uint8Array(object);
new Uint8Array(buffer [, byteOffset [, length]]);
```

### JSON

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/JSON

`JSON` 命名空间对象包含用于解析 [JavaScript 对象表示法]（JSON）和将值转换为 JSON 字符串的静态方法。

#### JSON.parse() —— 解析 JSON 字符串

静态方法 `JSON.parse()` 用来解析 JSON 字符串，构造由字符串描述的 JavaScript 值或对象。可以提供一个可选的 `reviver` 函数，用于在返回结果对象之前对其进行转换。

#### JSON.stringify() —— 构造 JSON 字符串

`JSON.stringify()` 方法将一个 JavaScript 对象或值转换为 JSON 字符串，如果指定了一个 replacer 函数，则可以选择性地替换值，或者指定的 replacer 是数组，则可选择性地仅包含数组指定的属性。

```js
JSON.stringify(value[, replacer [, space]])
```

### Promise

#### Promise.prototype.then()

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/then

`Promise` 实例的 `then()` 方法最多接受两个参数：用于 `Promise` 兑现和拒绝情况的回调函数。它立即返回一个等效的 `Promise` 对象，允许你链接到其他 `Promise` 方法，从而实现链式调用。

```js
const promise1 = new Promise((resolve, reject) => {
  resolve("Success!");
});

promise1.then((value) => {
  console.log(value);
  // Expected output: "Success!"
});

```

#### Promise.prototype.catch()

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Promise/catch

`Promise` 实例的 `catch()` 方法用于注册一个在 `promise` 被拒绝时调用的函数。它会立即返回一个等效的 `Promise` 对象，这可以允许你链式调用其他 `promise` 的方法。此方法是 `Promise.prototype.then(undefined, onRejected)` 的一种简写形式。

```js
catch(onRejected)
```

### Number

**整数转换**

某些操作需要整数作为参数，尤其是那些与数组/字符串索引、日期/时间组件和数字进制相关的操作。在执行上述数值强制转换步骤后，结果将被截断为整数（即舍弃小数部份）。如果数值为 `±Infinity`，则按原样返回。如果数值是 `NaN` 或 `-0`，则返回为 `0`。因此，结果总是整数（不包括 `-0`）或 `±Infinity`。

值得注意的是，当转换到整数时，`undefined` 和 `null` 都会变成 `0`，因为 `undefined` 被转换为 `NaN`，`NaN` 也变成了 `0`。

#### Number() 构造函数

`Number()` 构造函数创建 `Number` 对象。当作为函数调用时，它返回 `Number` 类型的原始值。

```js
new Number(value)
Number(value)
```

示例
```js
// 字符串 "Infinity" 转为 Infinity
>>> Number("Infinity")
<<< Infinity 
```

### Infinity

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Infinity

全局属性 `Infinity` 是一个数值，表示无穷大。

- 是全局对象（global object）的一个属性，即它是一个全局变量。

- 初始值是 `Number.POSITIVE_INFINITY`。`Infinity`（正无穷大）大于任何值。

> ts 的模块 zod 在旧版时 `z.coerce.number()` 对 `"Infinity"` 返回 `Infinity`

### Date

### Date.now()

`Date.now()` 方法返回自 1970 年 1 月 1 日 00:00:00 (UTC) 到当前时间的毫秒数。

```js
var timeInMs = Date.now();
```

### Math

#### Math.max()

返回作为输入参数的最大数字，如果没有参数，则返回 `-Infinity`。

```js
Math.max()
Math.max(value0)
Math.max(value0, value1)
Math.max(value0, value1, /* … ,*/ valueN)
```

#### Math.sign()

`Math.sign()` 函数返回一个数字的符号，指示数字是正数，负数还是零。

```js
Math.sign(x);
```

此函数共有 5 种返回值，分别是 1, -1, 0, -0, NaN. 代表的各是正数，负数，正零，负零，NaN。

#### Math.cos()

Math.cos() 函数返回一个数值的余弦值。

```js
Math.cos(x)
```

```log
>>> Math.cos(Infinity)
<<< NaN 

>>> Math.cos(NaN)
<<< NaN 
```

#### Math.trunc()

将数字的小数部分去掉，只保留整数部分。

```js
Math.trunc(value)
```

#### Math.random()

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Math/random

`Math.random()` 静态方法返回一个大于等于 0 且小于 1 的伪随机浮点数，并在该范围内近似均匀分布，然后你可以缩放到所需的范围。其实现将选择随机数生成算法的初始种子；它不能由用户选择或重置。

> 备注：`Math.random()` **不能**提供密码学安全的随机数。
>
> 工具：[v8_rand_buster](https://github.com/d0nutptr/v8_rand_buster)

```js
Math.random()
```

### eval()

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/eval

`eval()` 函数会将传入的字符串当做 JavaScript 代码进行执行。

```js
eval(string)
```

`eval()` 是全局对象的一个函数属性。
> `otherWindow.eval()` 将在同源的其他窗口中执行 JS 代码

### unescape()

计算一个新的字符串，将其中的十六进制转义序列替换为它们所代表的字符（URL 编码）。转义序列可能是由 `escape()` 等函数引入的。

```js
unescape(str)
```

### parseInt()

`parseInt(string, radix)` 解析一个字符串并返回指定基数的十进制整数，`radix` 是 2-36 之间的整数，表示被解析字符串的基数。

> 简化 `数字 + 单位字符` 型字符串中的数字提取，此时无需切片

### parseFloat()

函数解析一个参数（必要时先转换为字符串）并返回一个浮点数。

```js
parseFloat(string)
```

### unescape()

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/unescape

`unescape()` 函数计算一个新的字符串，将其中的十六进制转义序列替换为它们所代表的字符。转义序列可能是由 `escape()` 等函数引入的。

```js
unescape(str)
```

### encodeURI()

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/encodeURI

`encodeURI()` 函数对统一资源标识符 (URI) 进行编码。预期接受完整的 URI 作为参数，并不对 URI 特殊字符编码

```js
encodeURI(URI)
```

### decodeURI()

`decodeURI()` 函数能解码由 `encodeURI` 创建或其他流程得到的统一资源标识符（URI）。

> 注意，部分字符不解码。如：`=`

### encodeURIComponent()

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/encodeURIComponent

`encodeURIComponent()` 函数对参数进行 URI 编码。与 `encodeURI()` 相比，此函数会编码更多的字符，包括 URI 语法的一部分。

```js
encodeURIComponent(str);
```

### decodeURIComponent()

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/decodeURIComponent

`decodeURIComponent()` 方法用于解码由 `encodeURIComponent` 方法或者其他类似方法编码的部分统一资源标识符（URI）。

```js
decodeURIComponent(encodedURI)
```

### String

#### String.prototype.search()

```js
search(regexp)
```
方法用于在 String 对象中执行正则表达式的搜索，寻找匹配项。
> 字符串内寻找正则，注意与正则对象方法的差异

#### String.prototype.split()

接受一个模式，通过搜索模式将字符串分割成一个有序的子串列表，将这些子串放入一个数组，并返回该数组。

```js
split(separator)
split(separator, limit)
```

#### String.prototype.concat()

将字符串参数连接到调用的字符串上，并返回一个新的字符串。

#### String.prototype.padStart()

`padStart()` 方法用另一个字符串填充当前字符串（如果需要会重复填充），直到达到给定的长度。填充是从当前字符串的开头开始的。

```js
padStart(targetLength)
padStart(targetLength, padString)
```

参数
- `targetLength`
  当前 str 填充后的长度。如果该值小于或等于 `str.length`，则会直接返回当前 str。
  
- `padString` 可选
  用于填充当前 str 的字符串。如果 `padString` 太长，无法适应 `targetLength`，则会从末尾被截断。默认值为 Unicode“空格”字符（U+0020）。


#### String.prototype.replace()

`replace()` 方法返回一个新字符串，其中一个、多个或所有匹配的 `pattern` 被替换为 `replacement`。

```js
replace(pattern, replacement)
```

参数
- `pattern`
  可以是字符串或者一个带有 `Symbol.replace` 方法的对象，典型的例子就是正则表达式。任何没有 `Symbol.replace` 方法的值都会被强制转换为字符串。

- `replacement`
  可以是字符串或函数。

  - 如果是字符串，它将替换由 `pattern` 匹配的子字符串。支持一些特殊的替换模式，请参阅下面的指定字符串作为替换项部分。

  - 如果是函数，将为每个匹配调用该函数，并将其返回值用作替换文本。下面的指定函数作为替换项部分描述了提供给此函数的参数。

返回值
- 一个新的字符串，其中一个、多个或所有的匹配项都被指定的替换项替换。

**指定字符串作为替换项**
- `$&`
  插入匹配的子字符串。

#### String.prototype.toLowerCase()

`String` 的 `toLowerCase()` 方法将该字符串转换为小写形式。不会影响字符串 str 本身的值。

[规范 22.1.3.28 String.prototype.toLowerCase ( )](https://tc39.es/ecma262/multipage/text-processing.html#sec-string.prototype.tolowercase)：

此方法将 String 值解释为 UTF-16 编码码点的序列，如 [6.1.4](ecmascript-data-types-and-values.html#sec-ecmascript-language-types-string-type) 所述。

调用时执行以下步骤：

1. 令 `thisValue` 为 `this` 值。
2. 执行 ? `RequireObjectCoercible`(`thisValue`)。
3. 令 `string` 为 ? `ToString`(`thisValue`)。
4. 令 `sText` 为 `StringToCodePoints`(`string`)。
5. 令 `lowerText` 为 `toLowercase`(`sText`)，根据 Unicode 默认大小写转换算法。
6. 令 `lowercaseString` 为 `CodePointsToString`(`lowerText`)。
7. 返回 `lowercaseString`。

结果必须根据 Unicode 字符数据库中的区域无关大小写映射推导（这明确不仅包括文件 [`UnicodeData.txt`](https://unicode.org/Public/UCD/latest/ucd/UnicodeData.txt)，还包括随附文件 [`SpecialCasing.txt`](https://unicode.org/Public/UCD/latest/ucd/SpecialCasing.txt) 中的所有区域无关映射）。

> **注意 1**
>
> 某些码点的大小写映射可能产生多个码点。在这种情况下，结果 String 的长度可能与源 String 不同。由于 `toUpperCase` 和 `toLowerCase` 都具有上下文相关行为，这些方法不是对称的。换句话说，`s.toUpperCase().toLowerCase()` 不一定等于 `s.toLowerCase()`。

> **注意 2**
>
> 此方法有意设计为通用的；它不要求其 `this` 值是 String 对象。因此，它可以转移到其他类型的对象上作为方法使用。

#### String.prototype.trim()

`String` 的 `trim()` 方法会从字符串的两端移除空白字符，并返回一个新的字符串，而不会修改原始字符串。

#### String.prototype.indexOf()

`String` 的 `indexOf()` 方法在字符串中搜索指定子字符串，并返回其第一次出现的位置索引。它可以接受一个可选的参数指定搜索的起始位置，如果找到了指定的子字符串，则返回的位置索引大于或等于指定的数字。

```js
indexOf(searchString)
indexOf(searchString, position)
```

#### String.prototype.includes()

执行区分大小写的搜索，以确定是否可以在一个字符串中找到另一个字符串，返回布尔值

```js
includes(searchString)
includes(searchString, position)
```

参数
- `position` 可选
  在字符串中开始搜索 `searchString` 的位置。默认值为 0。

#### String.prototype.match()

`match()` 方法检索字符串与正则表达式进行匹配的结果。
> 检查正则表达式对象，而非正则表达式字面量

```js
match(regexp)
```

- `regexp`  
  一个正则表达式对象或者任何具有 `Symbol.match` 方法的对象。

  如果 `regexp` 不是 `RegExp` 对象并且对象上无 `Symbol.match` 方法，则会使用 `new RegExp(regexp)` 将其隐式地转换为 `RegExp`。

返回值
- 一个 `Array`，其内容取决于全局标志 (`g`) 的存在与否，如果没有找到匹配项，则返回 `null`。

### RegExp 

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/RegExp

对象用于将文本与一个模式匹配。

有两种方法可以创建一个 `RegExp` 对象：
- 字面量，由斜杠 (`/`) 包围而不是引号包围。
- 构造函数，由引号而不是斜杠包围。

```js
// 以下三种表达式都会创建相同的正则表达式：
/ab+c/i; //字面量形式
new RegExp("ab+c", "i"); // 首个参数为字符串模式的构造函数
new RegExp(/ab+c/, "i"); // 首个参数为常规字面量的构造函数
```

#### RegExp.prototype.test()

```js
regexObj.test(str)
```

方法使用正则表达式在指定字符串中执行搜索。如果存在匹配，则返回 `true`, 否则返回 `false`。
> 应用正则到字符串，注意与字符串对象方法的差异

### Error

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Error

当运行时错误产生时，`Error` 对象会被抛出。`Error` 对象也可用于用户自定义的异常的基础对象。

实例属性
- `Error.prototype.message`
  错误消息
- `Error.prototype.name`
  错误名称
- `Error.prototype.cause`
  表示导致当前错误被抛出的原因——通常是另一个错误。

#### Error() 构造函数 —— 创建一个包含错误信息的对象

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Error/Error

```js
new Error()
new Error(message)
new Error(message, options)
new Error(message, fileName)
new Error(message, fileName, lineNumber)
Error()
Error(message)
Error(message, options)
Error(message, fileName)
Error(message, fileName, lineNumber)
```

### Array

#### Array.prototype.some()

测试数组中是否至少有一个元素通过了由提供的函数实现的测试。如果在数组中找到一个元素使得提供的函数返回 `true`，则返回 `true`；否则返回 `false`。它不会修改数组。

```js
some(callbackFn)
some(callbackFn, thisArg)
```

#### Array.isArray()

静态方法用于确定传递的值是否是一个数组。

```js
Array.isArray(value)
```

#### Array.prototype.at()

方法接收一个整数值并返回该索引对应的元素，允许正数和负数。负整数从数组中的最后一个元素开始倒数。

> js 的负索引实现

```js
at(index)
```

#### Array.prototype.forEach()

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach

`forEach()` 方法对数组的每个元素执行一次给定的函数。

> 普通遍历优先使用 `for ... of`

```js
forEach(callbackFn)
forEach(callbackFn, thisArg)
```

参数
- `thisArg` 可选  
    执行 `callbackFn` 时用作 `this` 的值。
    > 索引


#### Array.prototype.every()

`every()` 方法测试一个数组内的所有元素是否都能通过指定函数的测试。它返回一个布尔值。

```js
every(callbackFn)
every(callbackFn, thisArg)
```

参数
- `callbackFn`  
    为数组中的每个元素执行的函数。返回测试结果布尔值

`every()` 迭代运行回调函数，当回调函数返回假时立即返回假；否则返回真

`every()` 不会在空槽上运行它的断言函数。
> 空值返回真，跳过检测。另一个提交空值绕过的源

```js
console.log([1, , 3].every((x) => x !== undefined)); // true
console.log([2, , 2].every((x) => x === 2)); // true
```

#### Array.prototype.includes()

`includes()` 方法用来判断一个数组是否包含一个指定的值，根据情况，如果包含则返回 `true`，否则返回 `false`。

```js
includes(searchElement)
includes(searchElement, fromIndex)
```

#### Array.prototype.push()

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/push

`push()` 方法将指定的元素添加到数组的末尾，并返回新的数组长度。

```js
push(element0, element1, /* … ,*/ elementN)
```

#### Array.prototype.join()

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/join

`join()` 方法将一个数组（或一个类数组对象）的所有元素连接成一个字符串并返回这个字符串，用逗号或指定的分隔符字符串分隔。

```js
join(separator)
```

```js
const e = ["Wind", "Water", "Fire"];
console.log(e.join()); // 'Wind,Water,Fire'
console.log(e.join(", ")); // 'Wind, Water, Fire'
console.log(e.join(" + ")); // 'Wind + Water + Fire'
console.log(e.join("")); // 'WindWaterFire'
```

#### Array.prototype.map()

创建一个新数组，这个新数组由原数组中的每个元素都调用一次提供的函数后的返回值组成。

```js
map(callbackFn, thisArg)
```

#### Array.prototype.shift()

从数组中删除第一个元素，并返回该元素的值。此方法更改数组的长度。

#### Array.prototype.slice()

`slice()` 方法返回一个新的数组对象，这一对象是一个由 `start` 和 `end` 决定的原数组的浅拷贝（包括 `start`，不包括 `end`），其中 `start` 和 `end` 代表了数组元素的索引。原始数组不会被改变。

```js
slice()
slice(start)
slice(start, end)
```

返回值
- 一个含有被提取元素的新数组。

#### Array.prototype.reduce()

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Array/reduce

`reduce()` 方法对数组中的每个元素按序执行一个提供的 `reducer` 回调函数，每一次运行 `reducer` 会将先前元素的计算结果作为参数传入，最后将其结果汇总为单个返回值。
- 即，并非对所有元素应用回调函数。而是计算累计值

第一次执行回调函数时，不存在“上一次的计算结果”。如果需要回调函数从数组索引为 0 的元素开始执行，则需要传递初始值。否则，数组索引为 0 的元素将被用作初始值，迭代器将从第二个元素开始执行（即从索引为 1 而不是 0 的位置开始）。

```js
reduce(callbackFn)
reduce(callbackFn, initialValue)
```

参数
- `callbackFn`
  为数组中每个元素执行的函数。该函数被调用时将传入以下参数：
  - `accumulator`
    上一次调用 `callbackFn` 的结果
  - `currentValue`
    当前元素的值。

返回值
- 使用“reducer”回调函数遍历整个数组后的结果。

### Object

- `Object.freeze()` 防御型静态方法 🛡️ 
  使一个对象被冻结。冻结对象可以防止扩展，并使现有的属性不可写入和不可配置。（完全阻止）

- `Object.seal()` 防御型静态方法 🛡️ 
  密封一个对象。密封一个对象会阻止其扩展并且使得现有属性不可配置。只要现有属性的值是可写的，它们仍然可以更改。（部分阻止）

- `Object.create()` 防御型静态方法 🛡️ 
  以一个现有对象作为原型，创建一个新对象。

#### Object.prototype.toString()

方法返回一个表示该对象的字符串。该方法旨在重写（自定义）派生类对象的类型转换的逻辑。

```js
toString()
```

要将基本的 `Object.prototype.toString()` 用于重写的对象（或者在 `null` 或 `undefined` 上调用它），需在它上面调用 `Function.prototype.call()` 或者 `Function.prototype.apply()`，将要检查的对象作为第一个参数传递（称为 `thisArg`）。

```js
const arr = [1, 2, 3];

arr.toString(); // "1,2,3"
Object.prototype.toString.call(arr); // "[object Array]"
```
> 将对象本身转为字符串，可用来精细区分类型

#### Object.entries()

返回一个数组，包含给定对象**自有**的可枚举字符串键属性的键值对。

```js
Object.entries(obj)
```

例
```js
// 将对象的名值对格式化为换行符分割的字符串
const res_str = Object.entries(window).map(([key, value]) => `${key}=${value}`).join('\n');
```

#### Object.keys()

静态方法返回一个由给定对象**自身**的可枚举的字符串键属性名组成的数组。

```js
Object.keys(obj)
```

#### Object.values()

静态方法返回一个给定对象的自有可枚举字符串键属性值组成的数组。

```js
Object.values(obj)
```

#### Object.assign()

静态方法将一个或者多个源对象中所有可枚举的自有属性复制到目标对象，并返回修改后的目标对象。
> 设置属性

```js
Object.assign(target, ...sources)
```

#### Object.prototype.constructor

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/constructor

`Object` 实例的 `constructor` 数据属性返回一个引用，指向创建该实例对象的构造函数。注意，此属性的值是对函数本身的引用，而不是一个包含函数名称的字符串。

#### Object.hasOwn()

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwn

如果指定的对象自身有指定的属性，则静态方法 `Object.hasOwn()` 返回 `true`。如果属性是继承的或者不存在，该方法返回 `false`。

```js
Object.hasOwn(obj, prop)
```

#### Object.prototype.hasOwnProperty()

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Object/hasOwnProperty

`hasOwnProperty()` 方法返回一个布尔值，表示对象自有属性（而不是继承来的属性）中是否具有指定的属性。

```js
hasOwnProperty(prop)
```

#### `Object.defineProperty()` 🛡️ 

`Object.defineProperty()` 静态方法会直接在一个对象上定义一个新属性，或修改其现有属性，并返回此对象。

> 潜在攻击用工具属性的防御型方法

```js
Object.defineProperty(obj, prop, descriptor)
```

参数
- `obj`
    要定义属性的对象。

- `prop`
    一个字符串或 Symbol，指定了要定义或修改的属性键。

- `descriptor`
    要定义或修改的属性的描述符。


#### `Object.prototype.__lookupGetter__()`

```javascript
Object.prototype.__lookupGetter__(prop)
```

> **已弃用**
> 避免在新项目中使用此特性。TC39 将访问器方法包含在 ECMAScript 规范的附录 B 中，该附录涵盖“具有一个或多个不良特性，并且在不存在遗留用法的情况下将被移除”的 JavaScript 特性。此特性可能成为从 Web 标准或浏览器中移除的候选。

> **备注：** 此特性已弃用，推荐使用 `Object.getOwnPropertyDescriptor()` API。此方法的行为仅为 Web 兼容性而规定，不要求在任何平台上实现。它可能无法在所有环境中工作。

`__lookupGetter__()` 方法返回绑定到指定属性的 getter 函数。

```javascript
__lookupGetter__(prop)
```

参数
- `prop`  
  一个字符串，包含应返回其 getter 的属性名称。

返回值
- 绑定到指定属性的 getter 函数。如果找不到这样的属性，或者该属性是一个 [数据属性]，则返回 `undefined`。

##### 描述

所有继承自 `Object.prototype` 的对象（即除 [null 原型对象] 之外的所有对象）都继承 `__lookupGetter__()` 方法。如果为对象的属性定义了 [getter]，则无法通过该属性引用 getter 函数，因为该属性引用的是该函数的返回值。`__lookupGetter__()` 可用于获取对 getter 函数的引用。

`__lookupGetter__()` 沿 [原型链] 向上查找指定的属性。如果原型链上的任何对象具有指定的 [自有属性]，则返回该属性的 [属性描述符] 的 `get` 属性。如果该属性是数据属性，则返回 `undefined`。如果沿整个原型链都找不到该属性，也会返回 `undefined`。

`__lookupGetter__()` 在规范中被定义为“规范性可选”，这意味着不要求实现此方法。然而，所有主流浏览器都实现了它，并且由于其持续使用，它不太可能被移除。如果浏览器实现了 `__lookupGetter__()`，它还需要实现 `__lookupSetter__()`、`__defineGetter__()` 和 `__defineSetter__()` 方法。

##### 示例

使用 `__lookupGetter__()`

```js
const obj = {
  get foo() {
    return Math.random() > 0.5 ? "foo" : "bar";
  },
};

obj.__lookupGetter__("foo");
// [Function: get foo]
```

###### 以标准方式查找属性的 getter

你应该使用 `Object.getOwnPropertyDescriptor()` API 来查找属性的 getter。与 `__lookupGetter__()` 相比，此方法允许查找 [symbol] 属性。`Object.getOwnPropertyDescriptor()` 方法也适用于 [null 原型对象]，它们不继承自 `Object.prototype`，因此没有 `__lookupGetter__()` 方法。如果 `__lookupGetter__()` 沿原型链向上查找的行为很重要，你可以使用 `Object.getPrototypeOf()` 自行实现。

### Function

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function

#### Function.prototype.call()

`Function` 实例的 `call()` 方法会以给定的 `this` 值和逐个提供的参数调用该函数。

```js
call(thisArg)
call(thisArg, arg1)
call(thisArg, arg1, arg2)
call(thisArg, arg1, arg2, /* …, */ argN)
```

#### Function.prototype.apply()

https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Function/apply

`Function` 实例的 `apply()` 方法会以给定的 `this` 值和作为数组（或类数组对象）提供的 `arguments` 调用该函数。

```js
apply(thisArg)
apply(thisArg, argsArray)
```

#### Function.prototype.bind()

创建一个新函数，当调用该新函数时，它会调用原始函数并将其 `this` 关键字设置为给定的值，同时，还可以传入一系列指定的参数，这些参数会插入到调用新函数时传入的参数的前面。

> 创建包装函数

```js
bind(thisArg)
bind(thisArg, arg1)
bind(thisArg, arg1, arg2)
bind(thisArg, arg1, arg2, /* …, */ argN)
```

```js
// 保存函数副本，并替换原函数为包装函数
const origin_keeper = console.info.bind(console);
console.info = ((...args) => {
    origin_keeper(...args);
    my_func(...args);
})
```

参数
- `thisArg`  
  在调用绑定函数时，作为 `this` 参数传入目标函数 `func` 的值。

返回值
- 使用指定的 `this` 值和初始参数（如果提供）创建的给定函数的副本。