from ipaddress import ip_network, collapse_addresses, IPv4Network, IPv6Network
from collections.abc import Iterator, Iterable
import logging

log = logging.getLogger(__name__)

def collapse_addr(ipv4_list: list[IPv4Network], ipv6_list: list[IPv6Network]) -> tuple[Iterator[IPv4Network], Iterator[IPv6Network]]:
    """
    分别合并两类地址，返回两个迭代器
    """

    log.debug('=== collapse_addr ===')
    ipv4_it = collapse_addresses(ipv4_list)
    ipv6_it = collapse_addresses(ipv6_list)

    return ipv4_it, ipv6_it

def it_format_batch_warp(origin_it: Iterator[IPv4Network] | Iterator[IPv6Network], batched_n: int) -> Iterator[Sequence[str]]:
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

def write_addr_to_file(output_file_path: tuple[str]|tuple[str,str], ipv4_it: Iterator, ipv6_it: Iterator):
    """
    写入单文件或两个文件
    """

    log.debug('=== write_addr_to_file ===')

    if not isinstance(output_file_path, tuple):
        raise TypeError("输出文件序列格式异常", output_file_path)

    batched_n = 4096
    ipv4_f_it = it_format_batch_warp(ipv4_it, batched_n)
    ipv6_f_it = it_format_batch_warp(ipv6_it, batched_n)

    file1 = output_file_path[0]
    # 写入单个文件
    if len(output_file_path) == 1:

        with open(file1, "w") as f:
            for b in ipv4_f_it:
                f.writelines(b)
            for b in ipv6_f_it:
                f.writelines(b)

    # 分别写入两个文件
    else:
        file2 = output_file_path[1]
        
        with open(file1, "w") as f:
            for b in ipv4_f_it:
                f.writelines(b)
    
        with open(file2, "w") as f:
            for b in ipv6_f_it:
                f.writelines(b)

def file_to_ip_list(address_seq_list: list[Iterable]) -> tuple[list[IPv4Network], list[IPv6Network]]:
    """
    输入包含地址的可迭代对象（文件句柄、列表、迭代器）
    1. 纯类型或混杂类型输入文件使用相同逻辑，自动分类到网络对象
    2. 读取版本号添加到类别列表
    """

    log.debug('=== file_to_ip_list ===')

    if not isinstance(address_seq_list, list):
        raise TypeError("address_seq_list 格式并非列表", address_seq_list)

    # 协议分类的结果列表
    ipv4_list, ipv6_list = [], []

    for address_seq in address_seq_list:
        # 逐行读取，使用工厂函数自动按照类型创建对象
        for address in address_seq:
            clean_addr = address.strip()
            log.debug('clean_addr %r', clean_addr)
            # 跳过空行
            if not clean_addr:
                continue

            # 非严格模式，清理脏数据。
            try:
                network = ip_network(clean_addr, strict=False)
            except ValueError:
                log.warning("跳过异常格式行 %r", clean_addr)
                continue

            log.debug('network %r', network)
            # 查看版本号，归类到列表
            (ipv4_list if network.version == 4 else ipv6_list).append(network)

    log.debug('ipv4_list %r \nipv6_list %r', ipv4_list, ipv6_list)
    return ipv4_list, ipv6_list

def do_collapse(address_seq_list: list[Iterable]):
    """
    1. 输入包含地址的可迭代对象（文件句柄、列表、迭代器）
    2. 合并地址
    3. 返回合并后的两个迭代器
    """

    ipv4_list, ipv6_list = file_to_ip_list(address_seq_list)
    ipv4_it, ipv6_it = collapse_addr(ipv4_list, ipv6_list)
    return ipv4_it, ipv6_it

# 本模块调试
if __name__ == '__main__':

    # 初始化日志
    logging.basicConfig(level=logging.DEBUG)

    # 地址文件中：每行一个 IP 或 CIDR
    input_address_file_path = (
        ".cache\\temp_filea.txt",
        ".cache\\temp_fileb.txt"
    )
    output_file_path = (
        ".cache\\temp_filec.txt",
        ".cache\\temp_filed.txt"
    )

    file_handle_list = [open(input_file) for input_file in input_address_file_path]
    do_collapse(file_handle_list, output_file_path)

    for f in file_handle_list:
        f.close()