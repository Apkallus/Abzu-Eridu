# SVG

## 参考

### SVG 元素参考

#### rect

一个基本形状，用来创建矩形，基于一个角位置以及它的宽和高。它还可以用来创建圆角矩形。

#### text

定义了一个由文字组成的图形。注意：可将渐变、图案、剪切路径、遮罩或者滤镜应用到 text 上。

#### filter

作为原子滤镜操作的容器。它不能直接呈现。可以利用目标 SVG 元素上的`filter`属性引用一个滤镜。
> 当 svg 颜色异常时，查看是否被应用滤镜

#### path

用于定义形状。所有基本形状都可以用` <path>` 元素创建。

属性

- `d`  
    此属性定义路径的形状。值类型：`<string>`；默认值：`''`；动画性：是

- `pathLength`  
    此属性用于指定路径的总长度，单位为用户单位。值类型：`<number>`；默认值：无；动画性：是


### 属性参考

#### text-anchor

文本锚点属性被用来描述该文本与所给点的对齐方式（开头、中间、末尾对齐）。

使用方法
- start | middle | end | inherit

#### width

https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/width

- `<svg>`  
    > 注意：如果省略了 `viewBox` 和 `width` 属性，svg 元素将被渲染为宽度 `300px`。

#### height

https://developer.mozilla.org/en-US/docs/Web/SVG/Reference/Attribute/height

- `<svg>`  
    > 注意：如果省略了 `viewBox` 和 `height` 属性，svg 元素将被渲染为宽度 `150px`。

#### style

指定了指定其元素的样式信息。它的功能与 HTML 中的 `style` 属性相同。

#### d

https://developer.mozilla.org/zh-CN/docs/Web/SVG/Reference/Attribute/d

定义了一个绘制路径。

路径定义是一个“路径命令”组成的列表，其中的每一个命令由命令字母和用于表示命令参数的数字组成。

`d` 是一个表现属性，因此可以用于作为 CSS 属性。

##### 路径命令  

`命令字母` + `参数数字`
- 命令大写为绝对坐标，小写为相对坐标
- 命令不变则可在之后省略

路径命令类型

- `MoveTo`：M、m
- `LineTo`：L、l、H、h、V、v
- `ClosePath`：Z、z

MoveTo 路径命令
- 仅移动，不绘制

Lineto 路径命令
- 从当前位置到目标位置绘制，之后更新当前位置

ClosePath
- 从当前位置到初始点绘制闭合

#### fill

默认地，当动画元素结束时，目标元素的外观属性不再应用该效果。在动画元素结束后，要还保持这个动画的值，就需要用到 `fill` 属性。

对于形状元素和文本，`fill` 属性是外观属性，用来定义给定图形元素内部的颜色。

作为一个外观属性，它可以直接用作 CSS 样式表内部的属性。

#### fill-rule

表现属性，它定义了用来确定一个多边形内部区域的算法。

值
- `nonzero`  
    1条穿透射线与拥有方向的路径段相交的 +- 值：结果为 0，点在外部；结果不为 0，点在内部。
    - 路径段 -> +1
    - 路径段 <- -1

- `evenodd`  
    1条穿透射线与路径段相交的奇偶数量：奇数，在内部；偶数，在外部。
