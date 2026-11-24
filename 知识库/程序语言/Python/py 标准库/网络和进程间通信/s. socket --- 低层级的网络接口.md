https://docs.python.org/zh-cn/3/library/socket.html

# socket --- 低层级的网络接口

这个模块提供了访问 BSD 套接字 的接口。在所有现代 Unix 系统、Windows、macOS 和其他一些平台上可用。

## 套接字协议族

套接字地址表示如下：

- 一对 `(host, port)` 被用作 `AF_INET` 地址族，其中 `host` 是一个表示互联网域名标记形式的主机名例如 `'daring.cwi.nl'` 或者 IPv4 地址例如 `'100.50.200.5'` 的字符串，而 `port` 是一个整数值

- 对于 `AF_INET6` 地址族，使用一个四元组 `(host, port, flowinfo, scope_id)`，其中 `flowinfo` 和 `scope_id` 代表 C 库 `struct sockaddr_in6` 中的 `sin6_flowinfo` 和 `sin6_scope_id` 成员。 


## 模块内容

### 异常

### 常量

### 函数

#### 创建套接字

下列函数都能创建 “套接字对象”.


### 套接字对象


#### class socket.socket()

```py
class socket.socket(family=AF_INET, type=SOCK_STREAM, proto=0, fileno=None)
```

使用给定的地址族、套接字类型和协议号创建一个新的套接字。

##### accept()

接受一个连接。此 `socket` 必须绑定到一个地址上并且监听连接。返回值是一个 `(conn, address)` `对，其中` conn 是一个 *新* 的套接字对象，用于在此连接上收发数据，`address` 是连接另一端的套接字所绑定的地址。

##### bind()

```py
bind(address)
```

将套接字绑定到 `address`。 套接字必须尚未绑定。


##### close()

将套接字标记为已关闭。

##### connect()

```py
connect(address)
```

连接到位于 `address` 的远程套接字。 

##### fileno()

返回套接字的文件描述符（一个小整数），失败返回 `-1`。配合 `select.select()` 使用很有用。