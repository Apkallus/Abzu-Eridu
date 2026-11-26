from functools import singledispatch  
import pwn
 

@singledispatch
def connect_tube(target, *args, **kwargs): 
    """
    pwntool 连接包装器，使用参数1类型派发本地或远程 tube，帮助库型函数
    - 列表，进程
    - 字符串，远程
    """
    ...

@connect_tube.register(list)
def _(argv=["/challenge/run"], *args, **kwargs) -> pwn.tube:
    """进程连接包装器，帮助库型函数"""
    process_tube = pwn.process(argv, *args, **kwargs)
    return process_tube

@connect_tube.register(str)
def _(host="127.0.0.1", port=1337, *args, **kwargs) -> pwn.tube:
    """远程连接包装器，帮助库型函数"""
    remote_tube = pwn.remote(host, port, *args, **kwargs)
    return remote_tube

def regex_grep_data(
        origin_data: bytes, 
        re_pattern: re.Pattern, 
        mod: str = "tuple", 
        index: int = -1, 
        p_class: object|None =None):

    """
    re 正则表达式提取示例，帮助库型函数
    - 默认返回按位置匹配的元组列表中的最后一个(-1)
    - 命名捕获组可用元组与字典。元组不会报错，仅丢失命名信息
    参数
    - re_pattern  
        编译的 re 模式，已设置 re 字符串与 flag
    - mod
        - tuple  
            返回捕获组元组列表，主调函数按照位置解包。
            用于简单数据提取
        - dict  
            返回字典列表，主调函数使用 key 引用或设置到类字段。
            用于复杂数据设置到数据类
    - index
        - 数字：返回列表索引，默认最后一项
        - None: 返回整个列表
    - p_class
        - 使用字典解包设置数据类对象
    """

    try:
        match mod:
            case "tuple":
                # 捕获组的元组列表
                regex_list = re_pattern.findall(origin_data)
                pwn.log.debug(f"tuple {regex_list!r}")

            case "dict":
                # 捕获组的字典列表
                regex_iter = re_pattern.finditer(origin_data)
                if p_class == None:
                    regex_list = [regex_match.groupdict() for regex_match in regex_iter]
                else:
                    # 若传入对象，则构造为对象列表
                    regex_list = [p_class(**regex_match.groupdict()) for regex_match in regex_iter]
                pwn.log.debug(f"dict {regex_list!r}")

        grep_data = regex_list
        if index != None:
            # 通常仅返回最后一项，即1个元组、字典、构造的对象
            grep_data = regex_list[index]
            pwn.log.debug(grep_data)
    except:
        raise RuntimeError(f"origin_data {origin_data!r}")
    
    return grep_data