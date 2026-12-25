https://manpages.debian.org/unstable/openvpn3-client/openvpn3-config-import.1.en.html

# `openvpn3-config-import` - OpenVPN 3 Linux - 配置文件导入器

# 概要

```sh
openvpn3 config-import -c FILE | --config FILE [-n NAME | --name NAME] [-p | --persistent]
openvpn3 config-import -h | --help
```

# 描述

任何 VPN 连接都基于 VPN 配置档案，这些档案由 **OpenVPN 3 配置管理器**管理。`openvpn3 config-import` 命令可将配置文件预加载到配置管理器中，从而可在导入的配置之上添加额外的主机特定调整，此外还可向其他用户授予该档案的访问权限。

# 选项

- -h, --help  
    将用法和帮助详情输出到终端

- -c FILE, --config FILE  
    要导入的配置档案的文件名

- -n NAME, --name NAME  
    每个配置档案带有一个人类可读的名称。默认值为配置档案文件名，但可在导入时使用此选项进行修改。

- -p, --persistent  
    默认情况下，配置档案仅保存在内存中，配置管理器服务重启时会被清除。添加此选项后，档案变为持久化，每次配置管理器启动时将自动加载。

- --tag TAGNAME  
    为导入的配置文件附加标签。可多次使用以添加更多标签。

# 另请参阅

“openvpn3(1)” “openvpn3-config-manage(1)” “openvpn3-config-acl(1)” “openvpn3-config-remove(1)” “openvpn3-config-dump(1)” “openvpn3-configs-list(1)” “openvpn3-session-start(1)”

源文件：`openvpn3-config-import.1.en.gz`（来自 [openvpn3-client 27.2+dfsg-2](http://snapshot.debian.org/package/openvpn3-client/27.2+dfsg-2/)）

源文件最后更新：2026-12-14T11:28:01Z

转换为 HTML：2026-12-19T02:57:10Z