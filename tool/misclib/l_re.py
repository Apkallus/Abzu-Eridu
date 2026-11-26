import re
import logging

log = logging.getLogger(__name__)

def regex_grep_data(
        origin_data: bytes|str, 
        re_pattern: re.Pattern, 
        mod: str = "tuple", 
        index: int = -1, 
        p_class: type|None = None):

    """
    re 正则表达式提取示例，帮助库型函数
    - 默认返回按位置匹配的元组列表中的最后一个(-1)
    - 命名捕获组可用元组与字典。元组不会报错，仅丢失命名信息
    参数
    - origin_data  
        被检索的数据，类型需与 re_pattern 相同，返回结果类型即传入参数类型
    
    - re_pattern  
        编译的 re 模式，已设置 re 字符串与 flag
        - 注意 re 默认按行匹配，忽略换行分割需添加 `re.DOTALL`
    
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

    match mod:
        case "tuple":
            # 捕获组的元组列表
            regex_list = re_pattern.findall(origin_data)
            log.debug("tuple %r", regex_list)

        case "dict":
            # 捕获组的字典列表
            regex_iter = re_pattern.finditer(origin_data)
            if p_class is None:
                regex_list = [regex_match.groupdict() for regex_match in regex_iter]
            else:
                # 若传入对象，则构造为对象列表
                regex_list = [p_class(**regex_match.groupdict()) for regex_match in regex_iter]
            log.debug("dict %r", regex_list)

    grep_data = regex_list
    if index is not None:
        try:
            # 通常仅返回最后一项，即1个元组、字典、构造的对象
            grep_data = regex_list[index]
            log.debug("%r", grep_data)
        
        # 当列表为空导致索引异常时，返回 None
        except IndexError:    
            grep_data = None
    
    return grep_data