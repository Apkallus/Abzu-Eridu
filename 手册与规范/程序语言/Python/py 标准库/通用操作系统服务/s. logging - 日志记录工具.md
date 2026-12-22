# logging - Python 的日志记录工具

https://docs.python.org/zh-cn/3/library/logging.html

这个模块为应用与库实现了灵活的事件日志系统的函数与类。

惯用法：

主调脚本：配置+使用
```py
# myapp.py
import logging
import mylib
logger = logging.getLogger(__name__)

def main():
    logging.basicConfig(filename='myapp.log', level=logging.INFO)
    logger.info('app foo')
    mylib.do_something()

if __name__ == '__main__':
    main()
```

被调 lib：仅使用，待主调脚本配置
```py
# mylib.py
import logging
logger = logging.getLogger(__name__)

def do_something():
    logger.info('lib foo')
```


`getLogger(__name__)` 创建一个模块级别的日志记录器

`basicConfig()` 提供了一种配置根日志记录器的快捷方式。

## 记录器对象

### class logging.Logger

```py
class logging.Logger
```

#### setLevel()

```py
setLevel(level)
```

给记录器设置阈值为 `level` 。日志等级小于 `level` 会被忽略。

创建记录器时，级别默认设置为 `NOTSET` （当记录器是根记录器时，将处理所有消息；如果记录器不是根记录器，则将委托给父级）。请注意，根记录器的默认级别为 `WARNING` 。

委派给父级的意思是如果一个记录器的级别设置为` NOTSET`，将遍历其祖先记录器，直到找到级别不是 `NOTSET` 的记录器，或者到根记录器为止。

> 作为局部配置，覆盖全局配置。未设置时向先祖链搜索

#### debug()

```py
debug(msg, *args, **kwargs)
```

在此记录器上记录 [DEBUG] 级别的消息。 `msg` 是消息格式字符串，而 `args` 是用于字符串格式化操作合并到 `msg` 的参数。（请注意，这意味着您可以在格式字符串中使用关键字以及单个字典参数。）当未提供 `args` 时，不会对 `msg` 执行 `%` 格式化操作。

#### info()

```py
info(msg, *args, **kwargs)
```

在此记录器上记录 [INFO] 级别的消息。参数解释同 `debug()`。

#### warning()

```py
warning(msg, *args, **kwargs)
```

在此记录器上记录 [WARNING] 级别的消息。参数解释同 `debug()`。

## 模块级函数

### logging.getLogger()

```py
logging.getLogger(name=None)
```

返回一个由 `name` 指定名称的日志记录器，或者如果 `name` 为 `None` 则返回层级结构中的根日志记录器。


###  logging.basicConfig() - 初始配置

```py
logging.basicConfig(**kwargs)
```

添加到根日志记录器中，配置日志系统的基本设置
> 基本设置，未设置时无记录。根记录器的默认级别为 `WARNING`，即拥有默认级别，但未设置时并不使用记录功能。
> 作为全局配置，可被局部配置覆盖

- `filename`  
    使用指定的文件名创建一个 `FileHandler`，而不是 `StreamHandler`。

- `level`  
    设置根记录器级别为指定的 `level`.

- `format`  
    使用指定的格式字符串作为处理器。 默认为属性以冒号分隔的 `levelname`, `name` 和 `message`。