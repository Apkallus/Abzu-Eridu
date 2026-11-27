https://docs.python.org/zh-cn/3/library/bisect.html

# bisect --- 数组二分算法

本模块提供对维护一个已排序列表而无须在每次插入后对该列表重排序的支持。对于具有大量条目需要大量比较运算的长列表，这改进了原来的线性搜索或频繁重排序。

它使用基本的二分算法来完成任务，这些函数只会调用 `__lt__()` 方法并将返回一个数组值之间的插入点。

> 包含多种序列类型的重载
> 注意，bisect 使用升序的序列。此处的升序对于 bool 值为 false -> true。根据序列内容，或需反转

```pycon
>>> False < True
True
```

## bisect.bisect_left()

```py
bisect.bisect_left(a, x, lo=0, hi=len(a), *, key=None)
```

在 `a` 中找到 `x` 合适的插入点以维持有序。参数 `lo` 和 `hi` 可以被用于确定需要考虑的子集；默认情况下整个列表都会被使用。如果 `x` 已经在 `a` 里存在，那么插入点会在已存在元素之前（也就是左边）。如果 `a` 是列表（list）的话，返回值是可以被放在 `list.insert()` 的第一个参数的。

`key` 指定带有单个参数的 `key function` 用来从数组的每个元素中提取比较键。为了支持搜索复杂记录，键函数不会被应用到 `x` 值。

如果 `key` 为 `None`，则将直接比较元素而不调用任何键函数。


## bisect.bisect_right(), bisect.bisect()

```py
bisect.bisect_right(a, x, lo=0, hi=len(a), *, key=None)
bisect.bisect(a, x, lo=0, hi=len(a), *, key=None)
```

类似于 `bisect_left()`，但是返回的插入点是在 `a` 中任何现有条目 `x` 之后（即其右侧）。