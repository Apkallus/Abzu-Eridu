<https://docs.python.org/zh-cn/3/library/__main__.html>

# `__main__` --- 最高层级代码环境¶

Python 的特殊名 `__main__` 用于两个构造：

1. 程序的顶层环境的名称，可用表达式 `__name__ == '__main__'` 来检查
2. Python 包中的文件 `__main__.py`。

这两个机制都与 Python 模块相关——用户与它们如何交互，及它们之间如何交互

## `__name__ == '__main__'`

当一个 Python 模块或包被导入时，`__name__` 被设为模块的名称——通常为 Python 文件本身的名称去掉 `.py` 后缀：

```pycon
>>> import configparser
>>> configparser.__name__
'configparser'
```

如果文件是包的一部分，则 `__name__` 还将包括父包的路径

而若模块是在顶层代码环境中执行的，则其 `__name__` 被设为字符串 `'__main__'`。

### 什么是“顶层代码环境”？

`__main__` 是顶层代码运行环境的名称。“顶层代码”是指由用户指定的最先开始运行的那一个 Python 模块。之所以它是“顶层”，是因为它将导入程序所需的所有其它模块。有时“顶层代码”被称为应用程序的 入口点。