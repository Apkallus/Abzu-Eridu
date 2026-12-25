import configparser
import subprocess  
import logging
from collections.abc import Iterable
from time import sleep, monotonic_ns

import sys
from pathlib import Path
# 添加使用的模块路径到环境
sys.path.insert(0, str(Path(__file__).parent.parent))

from py_misclib.l_address_collapse import do_collapse

log = logging.getLogger(__name__)


def warp_reset():
    # 重置到默认
    subprocess.run(
        "warp-cli.exe tunnel ip reset".split(),
        check=True,
        capture_output=True,
        text=True
    )

def warp_add_range(cidr_seq_list: list[Iterable]):
    """
    传入可迭代对象，执行添加 CIDR 命令
    """
    # `warp-cli.exe tunnel ip add-range 排除CIDR`
    cmd_list = ["warp-cli.exe", "tunnel", "ip", "add-range", None]
    cmd_cidr_ldx = cmd_list.index(None)

    # 逐个添加，由于每隔几百条稍微中断。使用指数退避，持续重试直到超过等待上限
    # 但或许为服务器端重建，而非网络波动
    count = 0
    base_delay = 0.2
    max_delay = 8
    cur_delay = base_delay
    debug_res = None
    for cidr_value_list in cidr_seq_list:
        for cidr_value in cidr_value_list:

            # 设置当前参数
            cmd_list[cmd_cidr_ldx] = str(cidr_value)

            # 循环重试
            while True:

                # 耗时记录
                t_start = monotonic_ns()

                try:
                    debug_res = subprocess.run(
                        cmd_list,
                        check=True,
                        capture_output=True,
                        text=True
                    )
                    cur_delay = base_delay
                    break

                # 失败时指数回避等待，超过延迟上限时抛出异常
                except subprocess.CalledProcessError as e:
                    log.error("error! count %r, cur_delay %r, stderr %r", count, cur_delay, e.stderr)
                    
                    if cur_delay > max_delay:
                        raise RuntimeError("超过延迟上限", cur_delay)
                    sleep(cur_delay)
                    cur_delay = cur_delay * 2


            time_pass = monotonic_ns() - t_start

            count += 1
            log.debug("count %r, time_pass %r, debug_res %r", count, time_pass, debug_res)

    log.info("check last one: count %r, debug_res %r", count, debug_res)

def main(reset=True):

    if reset:
        warp_reset()

    file_path = "tool\\warp\\china_ipv46.txt"
    address_seq_list = [open(file_path)]

    try:
        ipv4_it, ipv6_it = do_collapse(address_seq_list)
        warp_add_range([ipv4_it, ipv6_it])

    finally:
        for f in address_seq_list:
            f.close()


# 初始化日志
logging.basicConfig(level=logging.DEBUG)

main()

