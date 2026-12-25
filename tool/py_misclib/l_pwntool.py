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