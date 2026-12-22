https://docs.python.org/zh-cn/3/library/ipaddress.html

# ipaddress --- IPv4/IPv6 操作库

该模块中的函数和类可以直接处理与IP地址相关的各种任务，包括检查两个主机是否在同一个子网中，遍历某个子网中的所有主机，检查一个字符串是否是一个有效的IP地址或网络定义等等。

## 方便的工厂函数

### ipaddress.ip_network() - 返回 IP 对象

```py
ipaddress.ip_network(address, strict=True)
```

返回一个 `IPv4Network` 或 `IPv6Network` 对象，具体取决于作为参数传入的 IP 地址。 

`address` 是表示 IP 网址的字符串或整数。 可以提供 IPv4 或 IPv6 网址；小于 `2**32` 的整数默认被视为 IPv4。 

`strict` 会被传给 `IPv4Network` 或 `IPv6Network` 构造器。 如果 `address` 不表示有效的 IPv4 或 IPv6 网址，或者网络设置了 host 比特位，则会引发 `ValueError`。
> 设置 `strict=False` 以清洗脏数据

## IP网络的定义

`IPv4Network` 和 `IPv6Network` 对象提供了一个定义和检查IP网络定义的机制。

一个网络定义由一个 *掩码* 和一个 *网络地址* 组成，因此定义了一个IP地址的范围，当用掩码屏蔽（二进制AND）时，等于网络地址。 例如，一个带有掩码 `255.255.255.0` 和网络地址 `192.168.1.0` 的网络定义由包括 `192.168.1.0` 到 `192.168.1.255` 的IP地址组成。（即，待测试地址 AND 掩码后，地址相同）

### 网络对象

所有由地址对象实现的属性也由网络对象实现。 

#### class ipaddress.IPv4Network() - IPv4 对象

```py
class ipaddress.IPv4Network(address, strict=True)
```

构建一个 IPv4 网络定义。

- `hosts()`  
    返回一个网络中可用主机的迭代器。 可用的主机是属于该网络的所有IP地址，除了网络地址本身和网络广播地址。 对于掩码长度为31的网络，网络地址和网络广播地址也包括在结果中。掩码为32的网络将返回一个包含单一主机地址的列表。
    > 头尾在幂 >=2时排除，在 <2时（仅 0,1）包含

- `IPv4Address.__format__(fmt)`  
    返回一个IP地址的字符串表示，由一个显式的格式字符串控制。

#### class ipaddress.IPv6Network() - IPv6 对象

```py
class ipaddress.IPv6Network(address, strict=True)
```

构建一个 IPv6 网络定义。

- `hosts()`  
    返回一个网络中可用主机的迭代器。 可用的主机是属于该网络的所有IP地址，除了Subnet-Router任播的地址。 对于掩码长度为127的网络，子网-路由器任播地址也包括在结果中。掩码为128的网络将返回一个包含单一主机地址的列表。

- `subnet_of(other)`  
    如果这个网络是 `other` 的子网，则返回 `True`。

- `supernet_of(other)`  
    如果这个网络是 `other` 的超网，则返回 `True`。

- `address_exclude(network)`  
    计算从这个网络中移除给定的 `network` 后产生的网络定义。 返回一个网络对象的迭代器。 如果 `network` 不完全包含在这个网络中则会引发 `ValueError`。

## 其他模块级别函数

### ipaddress.collapse_addresses() - 合并 IP 对象（去重）

```py
ipaddress.collapse_addresses(Iterable[Network])
```

返回一个已合并的 `IPv4Network` 或 `IPv6Network` 对象的迭代器。 

`addresses` 是一个 `IPv4Network` 或 `IPv6Network` 对象的 `iterable`。 如果 `addresses` 包含混合版本的对象则会引发 `TypeError`。
> 需分组 IPv4/6