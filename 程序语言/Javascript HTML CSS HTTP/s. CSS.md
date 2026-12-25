
- 元素选择
    - `#ID {}` 
        id 属性

- `opacity` 点击劫持
    透明度

- `width` 
    宽
- `height` 
    高

- `z-index` 点击劫持
    Z轴堆叠顺序，从屏幕到观察者的距离，数值大在顶层

- `pointer-events` 点击劫持
    指定在什么情况下 (如果有) 某个特定的图形元素可以成为鼠标事件的 target。
    - `none`
        元素永远不会成为鼠标事件的 target。但是，当其后代元素的`pointer-events`属性指定其他值时，鼠标事件可以指向后代元素，在这种情况下，鼠标事件将在捕获或冒泡阶段触发父元素的事件侦听器。

文章
- [portswigger css 提取元素内容](https://portswigger.net/research/blind-css-exfiltration)

# CSS 参考

## 选择器

https://developer.mozilla.org/zh-CN/docs/Web/CSS/Reference/Selectors

CSS 选择器是 CSS 规则中定位并选取特定元素以应用样式的模式。

```css
::before {
  content: /* 值 */;
  /* 属性 */
}
```

### :has() - 相对选择器

函数式伪类 `:has()` 表示一个元素，如果作为参数传递的任何相对选择器在锚定到该元素时，至少匹配一个元素。这个伪类通过把可容错相对选择器列表作为参数，提供了一种针对引用元素选择父元素或者先前的兄弟元素的方法。

```css
/* Selects an h1 heading with a
paragraph element that immediately follows
the h1 and applies the style to h1 */
h1:has(+ p) {
  margin-bottom: 0;
}
```

### :first-child

伪类表示在一组兄弟元素中的第一个元素。

```css
:first-child {
  /* ... */
}
```

```css
/* 父元素下的第一个子元素，且类型为 div */
父元素 > div:first-child
```

### :popover-open

伪类用于表示一个处于显示状态的 `popover` 元素（即带有 `popover` 属性的元素）。

> 查看元素的显示状态，并设置显示样式

```css
:popover-open {
  /* ... */
}
```

默认样式

```css
[popover] {
  position: fixed;
  inset: 0;
  width: fit-content;
  height: fit-content;
  margin: auto;
  border: solid;
  padding: 0.25em;
  overflow: auto;
  color: CanvasText;
  background-color: Canvas;
}
```

### 后续兄弟选择器

`~` 将两个选择器分开，并匹配第二个选择器的所有迭代元素，位置无须紧邻于第一个元素，只须有相同的父级元素。

```css
former_element ~ target_element { style properties }
```

### 接续兄弟组合器

`+` 介于两个选择器之间，当第二个元素紧跟在第一个元素之后，并且两个元素都是属于同一个父元素的子元素，则第二个元素将被选中。

```css
former_element + target_element { style properties }
```

### ::before

创建一个伪元素，其将成为匹配选中的元素的第一个子元素。常通过 `content` 属性来为一个元素添加修饰性的内容。此元素默认是行级的。

### :nth-child()

https://developer.mozilla.org/zh-CN/docs/Web/CSS/Reference/Selectors/:nth-child

伪类根据元素在父元素的子元素列表中的索引来选择元素。换言之，`:nth-child()` 选择器根据父元素内的所有兄弟元素的位置来选择子元素。

元素索引从 1 开始。

```css
:nth-child(<nth> [of <complex-selector-list>]?) {
  /* ... */
}
```

关键字值

- `odd`  
    表示元素在兄弟元素列表中的位置是奇数：1、3、5……。

- `even`  
    表示元素在兄弟元素列表中的位置是偶数：2、4、6……。

函数符号
- `<An+B>`  
    表示元素在兄弟元素列表中的位置是 `An+B` 模式的元素，其中 `n` 为正整数或 `0`，`A` 和 `B` 为整数，且 `A` 不为 `0`。

    - `A` 是整数步长
    - `B` 是整数偏移量
    - `n` 是从 0 开始的所有非负整数。

### :nth-of-type

伪类基于相同类型（标签名称）的兄弟元素中的位置来匹配元素。
> 注意，为同一父元素下的兄弟元素。

```css
:nth-of-type(<an-plus-b> | even | odd) {
  /* ... */
}
```

### :not()

`:not()` CSS 伪类用来匹配不符合一组选择器的元素。由于它的作用是防止特定的元素被选中，它也被称为反选伪类（negation pseudo-class）。

`:not()` 伪类可以将一个或多个以逗号分隔的选择器列表作为其参数。选择器中不得包含另一个否定选择器或伪元素。

```css
:not(<complex-selector-list>) {
  /* ... */
}
```

### 伪元素

https://developer.mozilla.org/zh-CN/docs/Web/CSS/Reference/Selectors/Pseudo-elements

伪元素是一个附加至选择器末的关键词，允许你对被选择元素的特定部分修改样式。

```css
selector::pseudo-element {
    property: value;
}
```

一个选择器中只能使用一个伪元素。伪元素必须紧跟在语句中的简单选择器/基础选择器之后。

### `::first-letter`

`::first-letter` CSS 伪元素将样式应用于区块容器第一行的第一个字母，但仅当其前面没有其他内容（例如图像或行内表格）时才有效。

## 值

### `<url>`

`<url>` CSS 数据类型是指向资源的指针。

```css
<url> = url()
```

`<url()>`
- `url()` 函数接受一个 URL，可以写成带引号的字符串，也可以写成不带引号的 URL 标记。

### url() ⚔️ 

`url()` CSS 函数用于包含文件。参数可以是绝对 URL、相对 URL、blob URL 或数据 URL。

```css
url( <string> <url-modifier>* )
```

`<string>`
- 可以指定一个 URL 或 SVG 形状的 ID 的字符串。
    - `url`
        为相对地址、绝对地址的 URL，或指向所包含的 web 资源的指针，或数据 URL，可选择使用单引号或双引号。如果 URL 包含括号、空白字符或引号（除非这些字符已转义），或者地址包含高于 0x7e 的控制字符，则需要使用引号。除非经过转义，否则双引号不能出现在双引号内，单引号不能出现在单引号内。以下内容均有效且等效：
            ```css
            <css_property>: url("https://example.com/image.png")
            <css_property>: url('https://example.com/image.png')
            <css_property>: url(https://example.com/image.png)
            ```
        如果选择不使用引号编写 URL，请在 URL 中的任何括号、空白字符、单引号（`'`）和双引号（`"`）前使用反斜线（`\`）。

        > 显式标注可省略引号

    - `path`
        引用 SVG 形状或 SVG 滤镜的 ID。


### initial

关键字 `initial` 将属性的初始（或默认）值应用于元素。不应将初始值与浏览器样式表指定的值混淆。它可以应用于任何 CSS 属性。这包括 CSS 简写 `all`，`initial` 可用于将所有 CSS 属性恢复到其初始状态。

> 日常浏览的元素样式（如 `popover`）并非初始值，而是 UA（浏览器样式表）值。

## 属性

### all

https://developer.mozilla.org/zh-CN/docs/Web/CSS/Reference/Properties/all

简写属性 `all` 将除了 `unicode-bidi`、`direction` 与 CSS 自定义属性之外的所有属性重设。它可以将属性设置为初始值或继承值，也可以设置为其他层叠层或样式表来源中指定的值。

```css
/* 全局值 */
all: initial;
all: inherit;
all: unset;
all: revert;
all: revert-layer;
```

- `initial`  
    指定将元素的所有属性都更改为它们的“初始值”。
   
- `inherit`  
    指定将元素的所有属性都更改为它们的“继承值”。

- `unset`  
    如果是默认继承值，则指定元素的所有属性更改为继承值；如果不是默认继承值，则指定元素的所有属性更改为初始值。

- `revert`  
    - 如果规则属于“作者来源”，将“层叠”回滚到用户级别
        > 网站 -> 用户

    - 如果规则属于“用户来源”，会将“层叠”回滚到用户代理级别
        > 用户（浏览器插件）-> 浏览器

    - 如果规则属于“用户代理来源”，作用类似于 `unset`。

### padding

简写属性一次性设置元素所有四条边的内边距区域。
- 上 - 右 - 下 - 左

### opacity

指定了一个元素的不透明度。换言之，`opacity` 属性指定了一个元素后面的背景的被覆盖程度。

```css
/* 完全不透明 */
opacity: 1;

/* 半透明 */
opacity: 0.6;

/* 完全透明 */
opacity: 0;

opacity: inherit;
```

### transition

是 `transition-property`、`transition-duration`、`transition-timing-function` 和 `transition-delay` 的一个简写属性。

过渡可以为一个元素在不同状态之间切换的时候定义不同的过渡效果。

> 即，仅当状态不同时过渡。还需设置操作对应的不同状态

```css
/* Apply to 1 property */

/* property name | duration | timing function | delay */
transition: margin-right 4s ease-in-out 1s;

/* Apply to 2 properties */
transition:
  margin-right 4s,
  color 1s;

/* Apply to all changed properties */
transition: all 0.5s ease-out;

/* Global values */
transition: inherit;
transition: initial;
transition: unset;
```

### border-radius

https://developer.mozilla.org/zh-CN/docs/Web/CSS/Reference/Properties/border-radius

设置元素的外边框圆角。

即使元素没有边框，圆角也可以用到 `background` 上面，具体效果受 `background-clip` 影响。

### white-space

https://developer.mozilla.org/zh-CN/docs/Web/CSS/Reference/Properties/white-space

设置如何处理元素内的空白字符。
- 空白字符是否合并，以及如何合并。
- 是否换行，以及如何换行。

值
- `normal` 默认  
    连续的空白符会被合并。源码中的换行符会被当作空白符来处理。并根据填充行框盒子的需要来换行。

- `pre-wrap`  
    连续的空白符会被保留。在遇到换行符或 `<br>` 元素时，或者根据填充行框盒子的需要换行。

### vertical-align

指定行内（inline）、行内区块（inline-block）、表格单元格（table-cell）盒子的垂直对齐方式。

### text-align

设置块元素或者单元格框的行内内容的水平对齐。这意味着其效果和 `vertical-align` 类似，但是是水平方向的。


```css
/* 关键字值 */
text-align: start;
text-align: end;
text-align: left;
text-align: right;
text-align: center;
text-align: justify;
text-align: justify-all;
text-align: match-parent;

/* 块对齐值（非标准语法） */
text-align: -moz-center;
text-align: -webkit-center;

/* 全局值 */
text-align: inherit;
text-align: initial;
text-align: revert;
text-align: revert-layer;
text-align: unset;
```

### font

简写属性 `font` 可设置某元素字体的不同属性，或将元素的字体设置为系统字体。

```css
/* font-size font-family */
font: 1.2em "Fira Sans", sans-serif;

/* font-size/line height font-family */
font: 1.2em/2 "Fira Sans", sans-serif;

/* font-style font-weight font-size font-family */
font: italic bold 1.2em "Fira Sans", sans-serif;

/* font-stretch font-variant font-size font-family */
font: ultra-condensed small-caps 1.2em "Fira Sans", sans-serif;

/* 系统字体 */
font: caption;
```

如果 font 指定为字体相关的属性的简写：
- 必须包含以下值：
    - `<font-size>`
    - `<font-family>`

### font-size

设置字体大小。更改字体大小还会更新字体大小相关的 `<length>` 单位，例如 `em`、`ex` 等。

### border-width

简写属性用于设置元素边框的宽度:

- `border-bottom-width`
- `border-left-width`
- `border-right-width`
- `border-top-width`


### inset

对应于 top、right、bottom 和 left 属性的简写属性。它的多值语法与 margin 简写属性相同。

### mask

属性 mask 允许使用者通过遮罩或者裁切特定区域的图片的方式来隐藏一个元素的部分或者全部可见区域。

### margin

属性为给定元素设置所有四个（上右下左）方向的外边距属性。也就是 margin-top、margin-right、margin-bottom 和 margin-left 四个外边距属性设置的简写。

### box-shadow

属性用于在元素的框架上添加阴影效果。你可以在同一个元素上设置多个阴影效果，并用逗号将他们分隔开。该属性可设置的值包括阴影的 X 轴偏移量、Y 轴偏移量、模糊半径、扩散半径和颜色。

多个阴影在 z 轴上的顺序和多个 `text shadows` 规则相同 (第一个阴影在最上面)。

### border

属性是一个用于设置各种单独的边界属性的简写属性。`border` 可以用于设置一个或多个以下属性的值：border-width、border-style、border-color。

### z-index

https://developer.mozilla.org/zh-CN/docs/Web/CSS/Reference/Properties/z-index

属性设置定位元素及其后代元素或 `flex` 项目的 `Z` 轴顺序。`z-index` 较大的重叠元素会覆盖较小的元素。

### background

CSS 简写属性，用于一次性集中定义各种背景属性，包括 color, image, origin 与 size, repeat 方式等等。

### background-color

https://developer.mozilla.org/zh-CN/docs/Web/CSS/Reference/Properties/background-color

属性设置元素的背景色。

### color

设置元素的文本以及文本装饰的前景色颜色值，并设置 `currentcolor` 值。`currentcolor` 可以用作其他属性的间接值，且为其他颜色属性（如 `border-color`）的默认值。

### pointer-events

指定在什么情况下 (如果有) 某个特定的图形元素可以成为鼠标事件的 `target`。

### display ⚔️ 

#### 分组的值

外部表现
- `<display-outside>`  
    元素的外部显示类型

    - `block`  
        一个块级盒子，在正常的流中，该元素之前和之后产生换行。
    - `inline`  
        一个或多个行级盒子，它们之前或者之后并不会产生换行。

盒
- `<display-box>`  
    这些关键词定义一个元素到底是否产生 `display` 盒。

    - `none`
        使元素不再显示，其对布局不会有影响（文档渲染得好像这个元素并不存在）。所有的后代元素也不会再显示。为了使元素占据一个它通常占据的空间，但实际上没有渲染任何东西，应该使用 `visibility` 属性。

### visibility

https://developer.mozilla.org/zh-CN/docs/Web/CSS/Reference/Properties/visibility

显示或隐藏元素而不更改文档的布局。该属性还可以隐藏 `<table>` 中的行或列。

值

- `visible`  
    元素框可见。

- `hidden`  
    元素框不可见（不绘制），但仍然影响常规的布局。

### text-transform —— 文本大小写 ⚔️

https://developer.mozilla.org/zh-CN/docs/Web/CSS/Reference/Properties/text-transform

`text-transform` CSS 属性指定如何将元素的文本大写。它可以用于使文本显示为全大写或全小写，也可单独对每一个单词进行操作。

> `.innerText` 读取的渲染文本，大小写可被 `text-transform` 修改。对于默认 `display: none` 而不参与渲染的元素，需修改 `display` 属性

```css
/* 关键字值 */
text-transform: none;
text-transform: capitalize;
text-transform: uppercase;
text-transform: lowercase;
text-transform: full-width;
text-transform: full-size-kana;

/* 全局值 */
text-transform: inherit;
text-transform: initial;
text-transform: revert;
text-transform: revert-layer;
text-transform: unset;
```
- `capitalize`
    强制每个单词的首字母转换为大写。其他的字符保留不变
- `uppercase`
    强制所有字符被转换为大写。
- `lowercase`
    强制所有字符被转换为小写。
- `none`
    这个关键字阻止所有字符的大小写被转换。


### content

CSS 的 `content` CSS 属性用于在元素的 `::before` 和 `::after` 伪元素中插入内容。使用 `content` 属性插入的内容都是匿名的[可替换元素]。

### animation

https://developer.mozilla.org/zh-CN/docs/Web/CSS/Reference/Properties/animation

CSS `animation` 属性是 `animation-*` 属性的一个简写属性形式。

```css
/* @keyframes duration | easing-function | delay |
iteration-count | direction | fill-mode | play-state | name */
animation: 3s ease-in 1s 2 reverse both paused slidein;

/* @keyframes duration | easing-function | delay | name */
animation: 3s linear 1s slidein;

/* two animations */
animation:
  3s linear slidein,
  3s ease-out 5s slideout;
```

### position —— 指定一个元素在文档中的定位方式

值
- `relative`
    - 元素根据文档的正常流程定位，然后根据 `top`、`right`、`bottom` 和 `left` 的值相对于自身偏移。偏移量不会影响任何其他元素的位置
    
    - 当 `z-index` 的值不是 `auto` 时，该值会创建一个新的层叠上下文。

- `absolute`
    - 该元素将从正常文档流中移除，页面布局中不会为该元素创建任何空间。元素的位置是相对于其位置最近的祖先（如果有）或初始包含块。其最终位置由 `top`、`right`、`bottom` 和 `left` 的值决定。

    - 当 `z-index` 的值不是 `auto 时`，该值会创建一个新的层叠上下文。绝对定位盒子的边距不会与其他边距折叠。

- `fixed`  
    元素会被移出正常文档流，并不为元素预留空间。元素的位置是相对于其初始包含块，也就是视觉媒体的视口。其最终位置由 top、right、bottom 和 left 的值决定。

    该值总会创建一个新的层叠上下文。在打印的文档中，该元素在每一页上的位置都是相同的。


## `@` 规则
### `@import` ⚔️ 

<https://developer.mozilla.org/zh-CN/docs/Web/CSS/Reference/At-rules/@import>

`@import` CSS `@` 规则用于从其他样式表导入样式规则。这些规则必须先于所有其他类型的规则，`@charset` 规则除外；因为它不是一个嵌套语句，`@import` 不能在条件组的规则中使用。

> 当上下文位于其他规则后，无法使用 `@import` 导入载荷 css

# CSS 指南

## Cascading and inheritance

### CSS 层叠

https://developer.mozilla.org/zh-CN/docs/Web/CSS/Guides/Cascade/Introduction

层叠是一个定义了如何合并来自多个源的属性值的算法。

## 语法

### 错误处理

#### CSS错误处理

https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Syntax/Error_handling

> [!warning] 与文档说明不匹配：
> 
> [挑战](https://hackropole.fr/en/challenges/web/fcsc2026-web-minimaliste/) 
> ```css
> body::after {
>     display: hidden;
>     background-image: url('/e7468967db96d6e2ffc996a844095925.svg');
> }
> ```
> 无效属性值 `display: hidden;` 之后的图片语句在 firefox 中并未被执行（无图片请求），而非文档描述的继续下一条有效语句。手动移除或修改 `display` 时浏览器立即触发图片加载