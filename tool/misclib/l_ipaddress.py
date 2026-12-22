from ipaddress import ip_network, collapse_addresses, IPv4Network, IPv6Network
from collections.abc import Iterator, Sequence
import logging

log = logging.getLogger(__name__)

def collapse_addr(ipv4_list: list[IPv4Network], ipv6_list: list[IPv6Network]) -> tuple[Iterator, Iterator]:
    """
    分别合并两类地址，返回两个迭代器
    """

    log.debug('=== collapse_addr ===')
    ipv4_it = collapse_addresses(ipv4_list)
    ipv6_it = collapse_addresses(ipv6_list)

    return ipv4_it, ipv6_it

def it_format_batch_warp(origin_it: Iterator, batched_n: int) -> Iterator[Sequence[str]]:
    """
    格式化包装器，返回一批元素
    """

    batch_list = []
    for addr in origin_it:

        batch_list.append(f'{addr}\n')
        # 若达到批数，立即返回，之后清空列表
        if batch_list.__len__ == batched_n:
            log.debug('batch_list %r', batch_list)
            yield tuple(batch_list)
            batch_list.clear()

    # 若存在非整批的残留
    if batch_list:
        log.debug('batch_list %r', batch_list)
        yield tuple(batch_list)

def write_addr_to_file(output_file_path: str|tuple[str,str], ipv4_it: Iterator, ipv6_it: Iterator):
    """
    写入单文件或两个文件
    """

    log.debug('=== write_addr_to_file ===')

    batched_n = 4096
    ipv4_f_it = it_format_batch_warp(ipv4_it, batched_n)
    ipv6_f_it = it_format_batch_warp(ipv6_it, batched_n)

    # 单字符串，合并到1个文件
    if isinstance(output_file_path, str):
        with open(output_file_path, "w") as f:
            for b in ipv4_f_it:
                f.writelines(b)
                
            for b in ipv6_f_it:
                f.writelines(b)

    # 元组，分别写入两个文件
    elif isinstance(output_file_path, tuple) and len(output_file_path) == 2:
        ipv4_out_file, ipv6_out_file = output_file_path
        with open(ipv4_out_file, "w") as f:
            for b in ipv4_f_it:
                f.writelines(b)

        with open(ipv6_out_file, "w") as f:
            for b in ipv6_f_it:
                f.writelines(b)

    else:
        raise TypeError("output_file_path 类型异常")

def file_to_ip_list(input_address_file_path: str) -> tuple[list[IPv4Network], list[IPv6Network]]:
    """
    输入包含地址的文件列表路径
    1. 自动分类到网络对象
    2. 读取版本号添加到类别列表
    """

    log.debug('=== file_to_ip_list ===')
    # 协议分类的结果列表
    ipv4_list, ipv6_list = [], []

    # 逐行读取，使用工厂函数自动按照类型创建对象
    for address in open(input_address_file_path):
        clean_addr = address.strip()
        log.debug('clean_addr %r', clean_addr)
        # 跳过空行
        if not clean_addr:
            continue

        # 非严格模式，清理脏数据。
        try:
            network = ip_network(address.strip(), strict=False)
        except ValueError:
            log.warning("跳过异常格式行")

        log.debug('network %r', network)
        # 查看版本号，归类到列表
        (ipv4_list if network.version == 4 else ipv6_list).append(network)

    log.debug('ipv4_list %r \nipv6_list %r', ipv4_list, ipv6_list)
    return ipv4_list, ipv6_list

def main(input_address_file_path: str, output_file_path: str|tuple[str,str]):
    """
    地址文件中：每行一个 IP 或 CIDR
    1. 解析输入文件
    2. 合并后写入输出文件
    """

    ipv4_list, ipv6_list = file_to_ip_list(input_address_file_path)
    ipv4_it, ipv6_it = collapse_addr(ipv4_list, ipv6_list)
    write_addr_to_file(output_file_path, ipv4_it, ipv6_it)

# 本模块调试
if __name__ == '__main__':

    logging.basicConfig(level=logging.DEBUG)

    input_address_file_path = ".cache\\temp_filea.txt"
    output_file_path = ".cache\\temp_fileb.txt"
    main(input_address_file_path, output_file_path)