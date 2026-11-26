https://flask.palletsprojects.com/en/stable/api/#sessions

## 会话

如果你已经设置了 `Flask.secret_key`（或从 `SECRET_KEY` 配置），就可以在 Flask 应用中使用会话。会话使应用能够在一个请求到另一个请求之间记住信息。Flask 通过使用签名 cookie 实现这一点。用户可以查看会话内容，但除非知道密钥，否则无法修改它，因此请确保将其设置为复杂且难以猜测的值。

要访问当前会话，可以使用 `session` 对象：

### class flask.session

会话对象的工作方式与普通 dict 非常相似，区别在于它会跟踪修改。

这是一个代理。有关更多信息，请参见“Notes On Proxies”。

以下属性值得关注：

- `new`  
    `True` 表示会话是新的，否则为 `False`。

- `modified`  
    `True` 表示会话对象检测到修改。请注意，可变结构上的修改不会被自动捕获；在这种情况下，你必须自己将该属性显式设置为 `True`。示例如下：

    ```py
    # 此更改不会被检测到，因为修改的是可变对象（这里是列表）
    session['objects'].append(42)
    # 因此请自行将其标记为已修改
    session.modified = True
    ```

- `permanent`  
    如果设置为 `True`，会话将持续 `permanent_session_lifetime` 秒。默认值为 31 天。如果设置为 `False`（默认值），则用户关闭浏览器时会删除会话。

## 会话接口

> **变更日志**
>
> 新增于 0.8 版本。

会话接口提供了一种简单的方法来替换 Flask 正在使用的会话实现。

### class flask.sessions.SessionInterface

这是为了替换默认会话接口（使用 werkzeug 的 securecookie 实现）而必须实现的基本接口。你必须实现的方法只有 `open_session()` 和 `save_session()`，其他方法都有有用的默认实现，通常无需更改。

由 `open_session()` 方法返回的会话对象必须提供类似字典的接口，以及来自 `SessionMixin` 的属性和方法。我们建议直接继承 `dict` 并添加该 mixin：

```py
class Session(dict, SessionMixin):
    pass
```

如果 `open_session()` 返回 `None`，Flask 将调用 `make_null_session()` 创建一个会话，用于在某些要求未满足而无法支持会话时作为替代。默认创建的 `NullSession` 类会报告未设置密钥。

要替换应用上的会话接口，只需赋值 `flask.Flask.session_interface`：

```py
app = Flask(__name__)
app.session_interface = MySessionInterface()
```

同一会话的多个请求可能会并发发送和处理。实现新的会话接口时，请考虑对后备存储的读取或写入是否必须同步。无法保证每个请求的会话打开或保存的顺序；它将按照请求开始和结束处理的顺序发生。

> **变更日志**
>
> 新增于 0.8 版本。

#### null_session_class

```py
null_session_class
```

`make_null_session()` 会在这里查找请求空会话时应创建的类。同样，`is_null_session()` 方法将针对此类型执行类型检查。

`NullSession` 的别名

#### pickle_based = False

```py
pickle_based = False
```

一个标志，指示会话接口是否基于 pickle。Flask 扩展可以用它来决定如何处理会话对象。

> **变更日志**
>
> 新增于 0.10 版本。

#### make_null_session()

```py
make_null_session(app)
```

创建一个空会话，如果在配置错误导致无法加载真实会话支持时，它作为替代对象。这主要改善用户体验，因为空会话的职责仍然是支持查找而不报错，但修改操作会收到有用的错误消息，说明失败原因。

默认情况下，这会创建 `null_session_class` 的实例。

参数：
- `app`（`Flask`）

返回类型：`NullSession`

#### is_null_session()

```py
is_null_session(obj)
```

检查给定对象是否为空会话。空会话不会被要求保存。

默认情况下，这会检查对象是否为 `null_session_class` 的实例。

参数：
- `obj`（`object`）

返回类型：`bool`

#### get_cookie_name()

```py
get_cookie_name(app)
```

会话 cookie 的名称。使用 `app.config["SESSION_COOKIE_NAME"]`。

参数：
- `app`（`Flask`）

返回类型：`str`

#### get_cookie_domain()

```py
get_cookie_domain(app)
```

会话 cookie 上 `Domain` 参数的值。如果未设置，浏览器只会将 cookie 发送到设置它的确切域。否则，它们还会将其发送到给定值的任何子域。

使用 `SESSION_COOKIE_DOMAIN` 配置。

> **变更日志**
>
> 变更于 2.3 版本：默认不设置，不再回退到 `SERVER_NAME`。

参数：
- `app`（`Flask`）

返回类型：`str | None`

#### get_cookie_path()

```py
get_cookie_path(app)
```

返回 cookie 应生效的路径。默认实现使用 `SESSION_COOKIE_PATH` 配置变量的值（如果已设置），并回退到 `APPLICATION_ROOT`，如果其为 `None` 则使用 `/`。

参数：
- `app`（`Flask`）

返回类型：`str`

#### get_cookie_httponly()

```py
get_cookie_httponly(app)
```

如果会话 cookie 应为 httponly，则返回 `True`。目前仅返回 `SESSION_COOKIE_HTTPONLY` 配置变量的值。

参数：
- `app`（`Flask`）

返回类型：`bool`

#### get_cookie_secure()

```py
get_cookie_secure(app)
```

如果 cookie 应为 secure，则返回 `True`。目前仅返回 `SESSION_COOKIE_SECURE` 设置的值。

参数：
- `app`（`Flask`）

返回类型：`bool`

#### get_cookie_samesite()

```py
get_cookie_samesite(app)
```

如果 cookie 应使用 `SameSite` 属性，则返回 `'Strict'` 或 `'Lax'`。目前仅返回 `SESSION_COOKIE_SAMESITE` 设置的值。

参数：
- `app`（`Flask`）

返回类型：`str | None`

#### get_cookie_partitioned()

```py
get_cookie_partitioned(app)
```

如果 cookie 应分区，则返回 `True`。默认使用 `SESSION_COOKIE_PARTITIONED` 的值。

> **变更日志**
>
> 新增于 3.1 版本。

参数：
- `app`（`Flask`）

返回类型：`bool`

#### get_expiration_time()

```py
get_expiration_time(app, session)
```

一个辅助方法，返回会话的过期日期；如果会话链接到浏览器会话，则返回 `None`。默认实现返回当前时间加上应用上配置的永久会话生命周期。

参数：
- `app`（`Flask`）
- `session`（`SessionMixin`）

返回类型：`datetime | None`

#### should_set_cookie()

```py
should_set_cookie(app, session)
```

由会话后端用来确定是否应为此响应的此会话 cookie 设置 `Set-Cookie` 头。如果会话已被修改，则设置 cookie。如果会话是永久的，并且 `SESSION_REFRESH_EACH_REQUEST` 配置为 true，则始终设置 cookie。

如果会话已被删除，通常会跳过此检查。

> **变更日志**
>
> 新增于 0.11 版本。

参数：
- `app`（`Flask`）
- `session`（`SessionMixin`）

返回类型：`bool`

#### open_session()

```py
open_session(app, request)
```

在每个请求开始时调用，在推送请求上下文之后、匹配 URL 之前。

这必须返回一个实现类似字典接口以及 `SessionMixin` 接口的对象。

这将返回 `None`，以指示以某种不立即视为错误的方式加载失败。在这种情况下，请求上下文将回退到使用 `make_null_session()`。

参数：
- `app`（`Flask`）
- `request`（`Request`）

返回类型：`SessionMixin | None`

#### save_session()

```py
save_session(app, session, response)
```

在每个请求结束时调用，在生成响应之后、移除请求上下文之前。如果 `is_null_session()` 返回 `True`，则跳过。

参数：
- `app`（`Flask`）
- `session`（`SessionMixin`）
- `response`（`Response`）

返回类型：`None`

### class flask.sessions.SecureCookieSessionInterface

默认会话接口，通过 `itsdangerous` 模块将会话存储在签名 cookie 中。

- `salt` = `'cookie-session'`  
    应应用于密钥之上，用于对基于 cookie 的会话进行签名的 salt。

- 
    ```py
    static digest_method(string=b'')
    ```
    用于签名的哈希函数。默认为 sha1。
    - `string`（`bytes`）
    - 返回类型：`Any`

- `key_derivation` = `'hmac'`  
    itsdangerous 支持的密钥派生名称。默认为 hmac。

- `serializer` = `<flask.json.tag.TaggedJSONSerializer object>`  
    用于负载的 Python 序列化器。默认是一个紧凑的、基于 JSON 的序列化器，支持一些额外的 Python 类型，例如 datetime 对象或元组。

- `session_class`  
    `SecureCookieSession` 的别名。

- 
    ```py
    open_session(app, request)
    ```
    在每个请求开始时调用，在推送请求上下文之后、匹配 URL 之前。
    这必须返回一个实现类似字典接口以及 `SessionMixin` 接口的对象。
    这将返回 `None`，以指示以某种不立即视为错误的方式加载失败。在这种情况下，请求上下文将回退到使用 `make_null_session()`。
    - `app`（`Flask`）
    - `request`（`Request`）
    - 返回类型：`SecureCookieSession | None`

- 
    ```py
    save_session(app, session, response)
    ```
    在每个请求结束时调用，在生成响应之后、移除请求上下文之前。如果 `is_null_session()` 返回 `True`，则跳过。
    - `app`（`Flask`）
    - `session`（`SessionMixin`）
    - `response`（`Response`）
    - 返回类型：`None`

### class flask.sessions.SecureCookieSession()

```py
class flask.sessions.SecureCookieSession(initial=None)
```

基于签名 cookie 的会话的基类。

此会话后端将设置 `modified` 和 `accessed` 属性。它无法可靠地跟踪会话是否为新会话（相对于空会话），因此 `new` 保持硬编码为 `False`。

参数：
- `initial`（`c.Mapping[str, t.Any] | None`）

- `modified` = `False`  
    当数据更改时，将其设置为 `True`。仅跟踪会话字典本身；如果会话包含可变数据（例如嵌套 dict），则在修改该数据时必须手动将其设置为 `True`。只有此值为 `True` 时，会话 cookie 才会写入响应。

### class flask.sessions.NullSession()

```py
class flask.sessions.NullSession(initial=None)
```

用于在会话不可用时生成更友好的错误消息的类。仍允许对空会话进行只读访问，但在设置时失败。

参数：
- `initial`（`c.Mapping[str, t.Any] | None`）

- 
    ```py
    clear(*args, **kwargs)
    ```
    从 dict 中移除所有项。
    - `args`（`Any`）
    - `kwargs`（`Any`）
    - 返回类型：`NoReturn`

- 
    ```py
    pop(k[, d]) → v, remove specified key and return the corresponding value.
    ```
    如果未找到键，则返回给定的默认值；否则引发 KeyError。
    - `args`（`Any`）
    - `kwargs`（`Any`）
    - 返回类型：`NoReturn`

- 
    ```py
    popitem(*args, **kwargs)
    ```
    移除并返回一个 (key, value) 对，作为 2 元组。
    对按 LIFO（后进先出）顺序返回。如果 dict 为空，则引发 KeyError。
    - `args`（`Any`）
    - `kwargs`（`Any`）
    - 返回类型：`NoReturn`

- 
    ```py
    update([E, ]**F) → None.  Update D from mapping/iterable E and F.
    ```
    如果 `E` 存在且有 `.keys()` 方法，则执行：`for k in E.keys(): D[k] = E[k]`
    如果 `E` 存在且没有 `.keys()` 方法，则执行：`for k, v in E: D[k] = v`
    无论哪种情况，随后执行：`for k in F: D[k] = F[k]`
    - `args`（`Any`）
    - `kwargs`（`Any`）
    - 返回类型：`NoReturn`

- 
    ```py
    setdefault(*args, **kwargs)
    ```
    如果键不在字典中，则插入键，值为 `default`。
    如果键在字典中，则返回键的值，否则返回 `default`。
    - `args`（`Any`）
    - `kwargs`（`Any`）
    - 返回类型：`NoReturn`

### class flask.sessions.SessionMixin

用会话属性扩展基本字典。

- `permanent` : `bool`  
    这反映 dict 中的 `'_permanent'` 键。

- `modified` = `True`  
    某些实现可以检测会话更改，并在发生时设置此项。mixin 默认硬编码为 `True`。

- `accessed` = `False`  
    指示会话是否被访问，即使未被修改。当通过请求上下文（包括全局 `session` 代理）访问会话对象时，将设置此项。如果为 `True`，将添加 `Vary: cookie` 头。

    > **变更日志**
    >
    > 变更于 3.1.3 版本：这由请求上下文跟踪。

> **注意**
>
> `PERMANENT_SESSION_LIFETIME` 配置可以是整数或 `timedelta`。`permanent_session_lifetime` 属性始终是 `timedelta`。