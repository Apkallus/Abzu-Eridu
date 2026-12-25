https://docs.python.org/zh-cn/3/library/configparser.html

# configparser --- 配置文件解析器

此模块提供了 `ConfigParser` 类，它实现一种基本配置语言，这种语言所提供的结构与 Microsoft Windows INI 文件的类似。 可使用此模块来编写能够由最终用户来自定义的 Python 程序。

## 使用

```py
import configparser

def parse_ini(config_path: str):
    """
    解析 ini 为列表
    """

    # 加载配置文件
    config = configparser.ConfigParser()
    config.read(config_path)

    # ['Rules', 'ICON', 'Caddy_init'
    log.debug('Section List\n%r\n', config.sections())

    # 提取 CDN 规则
    rules = config['Rules']
    rules_key_list = rules.keys()
    # ['last_update', 'enabled', 'akamai_ip_cidr', 'akamai_ip_r'
    log.debug('Rules key list\n%r\n', list(rules_key_list))

    # 提取 CIDR 名称，排除 Cloudflare
    cidr_name_list = [k for k in rules_key_list 
                      if 'cidr' in k and 'block' not in k and 'cloudflare' not in k]

    # ['akamai_ip_cidr', 'cloudflare_cidr',
    log.info('cidr_name_list\n%r\n', cidr_name_list)

    # 查看格式
    # '2.16.0.0/13,23.0.0.0/12,23.32.0.0/11,
    log.debug('check one\n%r\n', rules[cidr_name_list[0]][:100])
    
    # 格式解析
    cidr_value_list = [
        cidr_str
        for cidr_name in cidr_name_list
            for cidr_str in rules[cidr_name].split(',')
    ]

    # ['2.16.0.0/13', '23.0.0.0/12', '23.32.0.0/11',
    log.info('cidr_value_list\nlen: %r\n%r\n', len(cidr_value_list), cidr_value_list[:10])

    return cidr_value_list
```

## ConfigParser 对象

### class configparser.ConfigParser()

```py
class configparser.ConfigParser(defaults=None, dict_type=dict, allow_no_value=False, *, delimiters=('=', ':'), comment_prefixes=('#', ';'), inline_comment_prefixes=None, strict=True, empty_lines_in_values=True, default_section=configparser.DEFAULTSECT, interpolation=BasicInterpolation(), converters={}, allow_unnamed_section=False)
```

主配置解析器。 

当给定 `defaults` 时，它会被初始化为包含固有默认值的字典。 

当给定 `dict_type` 时，它将被用来创建包含节、节中的选项以及默认值的字典。

#### read()

```py
read(filenames, encoding=None)
```

尝试读取并解析一个包含文件名的可迭代对象，返回一个被成功解析的文件名列表。

如果 `filenames` 为字符串、`bytes` 对象或 `path-like object`，它会被当作单个文件来处理。


#### sections()

```py
sections()
```

返回可用节的列表；`default` section 不包括在该列表中。
