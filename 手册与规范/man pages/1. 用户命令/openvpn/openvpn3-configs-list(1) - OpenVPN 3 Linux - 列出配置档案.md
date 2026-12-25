https://manpages.debian.org/unstable/openvpn3-client/openvpn3-configs-list.1.en.html

# `openvpn3-configs-list` - OpenVPN 3 Linux - 列出配置档案

# 概要

```sh
openvpn3 configs-list -h | --help
```

# 描述

列出所有已导入的 VPN 配置档案，包括配置名称和 D-Bus 配置路径。仅列出用户已被授予访问权限或拥有的配置档案。

# 选项

- `-h`, `--help`  
    将用法和帮助详情输出到终端

- `--count`  
    不列出所有配置档案，而仅报告找到的配置档案数量。这也会考虑所使用的任何过滤器。

- `-v`, `--verbose`  
    提供每个可用配置档案的更多详情。

- `--json`  
    将输出格式化为机器可读的 JSON

- `--filter-config NAME-PREFIX`  
    过滤配置档案列表，仅考虑以给定前缀值开头的档案。

- `--filter-tag TAG-VALUE`  
    过滤配置档案列表，仅考虑已分配给定标签值的档案。

- `--filter-owner OWNER`  
    过滤配置档案列表，仅考虑由给定用户拥有的档案。仅列出调用用户可访问的档案。

# 另请参阅

“openvpn3(1)” “openvpn3-config-import(1)”

源文件：`openvpn3-configs-list.1.en.gz`（来自 [openvpn3-client 27.2+dfsg-2](http://snapshot.debian.org/package/openvpn3-client/27.2+dfsg-2/)）

源文件最后更新：2026-12-14T11:28:01Z

转换为 HTML：2026-12-19T02:57:10Z