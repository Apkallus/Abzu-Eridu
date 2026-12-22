https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection?view=windowsserver2025-ps

# Test-NetConnection

模块：`NetTCPIP`

显示连接的诊断信息。

## 语法

### ICMP

```powershell
Test-NetConnection
    [[-ComputerName] <String>]
    [-TraceRoute]
    [-Hops <Int32>]
    [-InformationLevel <String>]
    [<CommonParameters>]
```

### CommonTCPPort

```powershell
Test-NetConnection
    [[-ComputerName] <String>]
    [-CommonTCPPort] <String>
    [-InformationLevel <String>]
    [<CommonParameters>]
```

### RemotePort

```powershell
Test-NetConnection
    [[-ComputerName] <String>]
    -Port <Int32>
    [-InformationLevel <String>]
    [<CommonParameters>]
```

### NetRouteDiagnostics

```powershell
Test-NetConnection
    [[-ComputerName] <String>]
    [-DiagnoseRouting]
    [-ConstrainSourceAddress <String>]
    [-ConstrainInterface <UInt32>]
    [-InformationLevel <String>]
    [<CommonParameters>]
```

## 描述

`Test-NetConnection` cmdlet 显示连接的诊断信息。支持 ping 测试、TCP 测试、路由跟踪和路由选择诊断。根据输入参数，输出可以包括 DNS 查找结果、IP 接口列表、IPsec 规则、路由/源地址选择结果和/或连接建立确认。

## 示例

### 示例 1：测试 ping 连接

```powershell
PS C:\> Test-NetConnection
ComputerName           : internetbeacon.msedge.net
RemoteAddress          : 2a01:111:2003::52
InterfaceAlias         : Ethernet
SourceAddress          : 2001:4898:d8:33:81e8:7b49:8bf5:8710
PingSucceeded          : True
PingReplyDetails (RTT) : 5 ms
```

此命令测试到默认服务器的 ping 连接。

### 示例 2：测试 ping 连接并显示详细结果

```powershell
PS C:\> Test-NetConnection -InformationLevel "Detailed"
ComputerName           : internetbeacon.msedge.net
RemoteAddress          : 2a01:111:2003::52
NameResolutionResults  : 2a01:111:2003::52
                         13.107.4.52
InterfaceAlias         : Ethernet
SourceAddress          : 2001:4898:d8:33:81e8:7b49:8bf5:8710
NetRoute (NextHop)     : fe80::200:5eff:fe00:203
PingSucceeded          : True
PingReplyDetails (RTT) : 6 ms
```

此命令测试到默认服务器的 ping 连接，并将 `InformationLevel` 参数设置为 `Detailed`。

### 示例 3：测试 TCP 连接并显示详细结果

```powershell
PS C:\> Test-NetConnection -Port 80 -InformationLevel "Detailed"
ComputerName            : internetbeacon.msedge.net
RemoteAddress           : 2a01:111:2003::52
RemotePort              : 80
NameResolutionResults   : 2a01:111:2003::52
                          13.107.4.52
MatchingIPsecRules      : Ipsec/Domain-TrafficFromInternet-v6
NetworkIsolationContext : Internet
IsAdmin                 : False
InterfaceAlias          : Ethernet
SourceAddress           : 2001:4898:d8:33:81e8:7b49:8bf5:8710
NetRoute (NextHop)      : fe80::200:5eff:fe00:203
TcpTestSucceeded        : True
```

此命令测试到默认服务器的 TCP 连接，并将 `InformationLevel` 参数设置为 `Detailed`。

### 示例 4：测试到远程主机的连接

```powershell
PS C:\> Test-NetConnection -ComputerName "www.contoso.com" -InformationLevel "Detailed"
PingReplyDetails (RTT) : 164 ms
ComputerName           : www.contoso.com
RemoteAddress          : 65.55.39.10
NameResolutionResults  : 65.55.39.10
                         64.4.6.100
InterfaceAlias         : Ethernet
SourceAddress          : 10.137.193.122
NetRoute (NextHop)     : 10.137.192.1
PingSucceeded          : True
PingReplyDetails (RTT) : 164 ms
```

此命令测试到名为 `www.contoso.com` 的远程主机的 ping 连接。

### 示例 5：对远程主机执行路由诊断

```powershell
PS C:\> Test-NetConnection -ComputerName www.contoso.com -DiagnoseRouting -InformationLevel Detailed
ComputerName : www.contoso.com
RemoteAddress : 2001:428:3805:187::2768
SelectedSourceAddress : 2001:4898:e0:79:f17c:d212:8743:43c2
OutgoingInterfaceIndex : 4
SelectedNetRoute : DestinationPrefix: ::/0 NextHop: fe80::200:5eff:fe00:202
RouteSelectionEvents : IP: Route [DestinationPrefix: ::/0 NextHop: fe80::200:5eff:fe00:202 InterfaceIndex: 4 InterfaceMetric: 10 RouteMetric: 256] is preferred over
Route [DestinationPrefix: ::/0 NextHop: fe80::200:5eff:fe00:202 InterfaceIndex: 5 InterfaceMetric: 10 RouteMetric: 256] for
Destination: 2001:428:3805:187::2768 in Compartment: 1, Reason: RouteOrder.
SourceAddressSelectionEvents : IP: Source address 2001:4898:e0:79:f17c:d212:8743:43c2 is preferred over fe80::f17c:d212:8743:43c2 for destination 2001:428:3805:187::2768 Rule = 2.0.
RouteDiagnosticsSucceeded : True
```

此命令对名为 `www.contoso.com` 的远程主机执行路由诊断。

### 示例 6：对远程主机执行带路由约束的路由诊断

```powershell
PS C:\> Test-NetConnection -ComputerName "www.contoso.com" -ConstrainInterface 5 -DiagnoseRouting -InformationLevel "Detailed"
ComputerName : www.contoso.com
RemoteAddress : 2600:1409:a:185::2768
ConstrainInterfaceIndex : 5
SelectedSourceAddress : 2001:4898:e0:79:75dd:64cf:d9ff:f86
OutgoingInterfaceIndex : 5
SelectedNetRoute : DestinationPrefix: ::/0
NextHop: fe80::200:5eff:fe00:202
RouteSelectionEvents : IP: Route [DestinationPrefix: ::/0 NextHop: fe80::200:5eff:fe00:202 InterfaceIndex: 4
RouteMetric: 256] is blocked for Destination: 2600:1409:a:185::2768 ConstrainInterfaceIndex: 5 ConstrainScopeZone: 1 in Compartment: 1, Reason: InterfaceConstraint.
SourceAddressSelectionEvents : IP: Source address 2001:4898:e0:79:75dd:64cf:d9ff:f86 is preferred over fe80::75dd:64cf:d9ff:f86 for destination 2600:1409:a:185::2768 Rule = 2.0.
IP: Source address 2001:4898:e0:79:75dd:64cf:d9ff:f86 is preferred over fe80::75dd:64cf:d9ff:f86 for destination 2600:1409:a:185::2768 Rule = 2.0.
RouteDiagnosticsSucceeded : True
```

此命令对名为 `www.contoso.com` 的远程主机执行带路由约束的路由诊断。

## 参数

- `-CommonTCPPort`  
    指定常见服务 TCP 端口号。此参数的可接受值为：`SMB`、`HTTP`、`RDP`、`WINRM`。

    参数属性

    | 属性 | 值 |
    |---|---|
    | 类型 | `String` |
    | 默认值 | `None` |
    | 可接受的值 | `HTTP`、`RDP`、`SMB`、`WINRM` |
    | 支持通配符 | `False` |
    | DontShow | `False` |

    参数集：CommonTCPPort

    | 属性 | 值 |
    |---|---|
    | 位置 | 1 |
    | 必需 | `True` |
    | 管道输入 | `False` |
    | 按属性名的管道输入 | `False` |
    | 剩余参数输入 | `False` |

- `-ComputerName`  
    指定目标计算机的域名系统 (DNS) 名称或 IP 地址。

    参数属性

    | 属性 | 值 |
    |---|---|
    | 类型 | `String` |
    | 默认值 | `None` |
    | 支持通配符 | `False` |
    | DontShow | `False` |
    | 别名 | `RemoteAddress`、`cn` |

    参数集：（全部）

    | 属性 | 值 |
    |---|---|
    | 位置 | 0 |
    | 必需 | `False` |
    | 管道输入 | `True` |
    | 按属性名的管道输入 | `True` |
    | 剩余参数输入 | `False` |

- `-ConstrainInterface`  
    指定用于路由诊断的接口约束。

    参数属性

    | 属性 | 值 |
    |---|---|
    | 类型 | `UInt32` |
    | 默认值 | `None` |
    | 支持通配符 | `False` |
    | DontShow | `False` |

    参数集：NetRouteDiagnostics

    | 属性 | 值 |
    |---|---|
    | 位置 | Named |
    | 必需 | `False` |
    | 管道输入 | `False` |
    | 按属性名的管道输入 | `False` |
    | 剩余参数输入 | `False` |

- `-ConstrainSourceAddress`  
    指定用于路由诊断的源地址约束。

    参数属性

    | 属性 | 值 |
    |---|---|
    | 类型 | `String` |
    | 默认值 | `None` |
    | 支持通配符 | `False` |
    | DontShow | `False` |

    参数集：NetRouteDiagnostics

    | 属性 | 值 |
    |---|---|
    | 位置 | Named |
    | 必需 | `False` |
    | 管道输入 | `False` |
    | 按属性名的管道输入 | `False` |
    | 剩余参数输入 | `False` |

- `-DiagnoseRouting`  
    指示运行路由诊断以输出远程主机的路由和源地址选择信息。

    参数属性

    | 属性 | 值 |
    |---|---|
    | 类型 | `SwitchParameter` |
    | 默认值 | `None` |
    | 支持通配符 | `False` |
    | DontShow | `False` |

    参数集：NetRouteDiagnostics

    | 属性 | 值 |
    |---|---|
    | 位置 | Named |
    | 必需 | `True` |
    | 管道输入 | `False` |
    | 按属性名的管道输入 | `False` |
    | 剩余参数输入 | `False` |

- `-Hops`  
    指定路由跟踪命令中要遍历的跳数。

    参数属性

    | 属性 | 值 |
    |---|---|
    | 类型 | `Int32` |
    | 默认值 | `None` |
    | 支持通配符 | `False` |
    | DontShow | `False` |

    参数集：ICMP

    | 属性 | 值 |
    |---|---|
    | 位置 | Named |
    | 必需 | `False` |
    | 管道输入 | `False` |
    | 按属性名的管道输入 | `False` |
    | 剩余参数输入 | `False` |

- `-InformationLevel`  
    指定信息级别。此参数的可接受值为：

    - `Detailed`
    - `Quiet`

    将此参数设置为 `Quiet` 时，cmdlet 返回基本信息。例如，对于 ping 测试，此 cmdlet 返回布尔值，指示尝试 ping 主机或端口是否成功。

    参数属性

    | 属性 | 值 |
    |---|---|
    | 类型 | `String` |
    | 默认值 | `None` |
    | 可接受的值 | `Quiet`、`Detailed` |
    | 支持通配符 | `False` |
    | DontShow | `False` |

    参数集：（全部）

    | 属性 | 值 |
    |---|---|
    | 位置 | Named |
    | 必需 | `False` |
    | 管道输入 | `False` |
    | 按属性名的管道输入 | `False` |
    | 剩余参数输入 | `False` |

- `-Port`  
    指定远程计算机上的 TCP 端口号。cmdlet 使用此端口号测试与远程计算机的连接。

    参数属性

    | 属性 | 值 |
    |---|---|
    | 类型 | `Int32` |
    | 默认值 | `None` |
    | 支持通配符 | `False` |
    | DontShow | `False` |
    | 别名 | `RemotePort` |

    参数集：RemotePort

    | 属性 | 值 |
    |---|---|
    | 位置 | Named |
    | 必需 | `True` |
    | 管道输入 | `False` |
    | 按属性名的管道输入 | `True` |
    | 剩余参数输入 | `False` |

- `-TraceRoute`  
    指示运行 `Tracert` 以测试与远程主机的连接。

    参数属性

    | 属性 | 值 |
    |---|---|
    | 类型 | `SwitchParameter` |
    | 默认值 | `None` |
    | 支持通配符 | `False` |
    | DontShow | `False` |

    参数集：ICMP

    | 属性 | 值 |
    |---|---|
    | 位置 | Named |
    | 必需 | `False` |
    | 管道输入 | `False` |
    | 按属性名的管道输入 | `False` |
    | 剩余参数输入 | `False` |

## 通用参数

此 cmdlet 支持通用参数：`-Debug`、`-ErrorAction`、`-ErrorVariable`、`-InformationAction`、`-InformationVariable`、`-OutBuffer`、`-OutVariable`、`-PipelineVariable`、`-ProgressAction`、`-Verbose`、`-WarningAction` 和 `-WarningVariable`。有关更多信息，请参阅 [about_CommonParameters](https://go.microsoft.com/fwlink/?LinkID=113216)。

## 输入

无

## 输出

- `NetRouteDiagnostics`  
    此对象显示路由诊断信息，在指定 `NetRouteDiagnostics` 参数集时返回。

- `NetConnectionResults`  
    此对象显示连接结果，在指定 `CommonTCPPort`、`RemotePort` 或 `ICMP` 参数集时返回。

## 其他支持的版本

- [windowsserver2016-ps](https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection?view=windowsserver2016-ps&accept=text/markdown)
- [windowsserver2019-ps](https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection?view=windowsserver2019-ps&accept=text/markdown)
- [windowsserver2022-ps](https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection?view=windowsserver2022-ps&accept=text/markdown)