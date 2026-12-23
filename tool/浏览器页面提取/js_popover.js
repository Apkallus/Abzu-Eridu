/**
 * 短暂显示文本
 * 使用 popover 属性
 */

/** 设置 popover 元素与 shadow 容器 */
function set_popover() {
    
    globalThis.__shadow_container_popover?.remove();

    const shadow_container_popover = document.createElement('div');
    const shadow_root = shadow_container_popover.attachShadow({mode: 'closed'});
    
    const popover_el = document.createElement('div');
    // 手动模式避免 Esc 键消耗
    popover_el.popover = "manual";
    Object.assign(popover_el.style, {
        // 重置为初始值
        'all': 'initial',
        // 无鼠标事件
        'pointer-events': 'none',
        // 覆盖过滤器
        'filter': 'none', 
        // 文字居中
        'text-align': 'center', 
        // 无默认边框
        'border': 'none',  
        // 无边框时的背景圆角
        'border-radius': '4px', 
        // 背景与文字
        'background-color': 'rgba(55, 55, 55, 0.95)',
        'color': 'rgb(255, 255, 255)',
        'font-size': '16px',
        'padding': '8px 12px'
    })

    globalThis.__shadow_container_popover = shadow_container_popover;

    shadow_root.append(popover_el);
    document.documentElement.append(shadow_container_popover);
    
    return popover_el;
} 


/**
 * 字符串显示时间配置
 */
class timeout_obj {
    // 最小显示时长及字符串长度
    time_min = 1000;
    len_min = 10;
    // 额外显示时长及字符串长度
    time_ex = 500;
    len_ex = 40;
    time_per_len;

    // 预计算每个额外字符对应的额外显示时间
    constructor(){
        this.time_per_len = this.time_ex / this.len_ex;
    }

    get_timeout(str_len){
        const str_len_ex = str_len - this.len_min;

        // 默认使用最小时长
        let timeout = this.time_min;
        // 若超出最小字符串长度，则增加对应比例的额外时间
        if (str_len_ex > 0){
            timeout += Math.min(str_len_ex, this.len_ex) * this.time_per_len;
        }
        return timeout;
    }
}

const timeout_conf = new timeout_obj();

let last_timeout_id;

/**
 * 展示弹出，并设置定时隐藏
 * - 清除之前可能残留的定时隐藏回调函数，确保最新弹出不被之前的定时器回调终止
 * 
 * @param {HTMLDivElement} popover_el 
 */
function do_popover(popover_el, ...args) {
    
    // 拼接并设置参数文本，动态计算显示时间
    const str = args.map(String).join(' ');
    const timeout = timeout_conf.get_timeout(str.length);

    // 检查元素连接状态
    // 若被移除，如控制台显示 React `#418`：服务器与客户端节点不匹配
    // 另一种方式：创建自定义元素，并设置断开连接的回调函数
    if(!popover_el.isConnected) {
        console.warn("popover_el 被移除");

        // 检查宿主状态
        const shadow_host = globalThis.__shadow_container_popover;
        if(shadow_host?.isConnected === false){
            console.warn("宿主被移除，重新挂载宿主");
            document.documentElement.append(shadow_host);
            console.debug(
                `宿主连接状态： ${shadow_host?.isConnected}`, 
            );
        }
    }

    popover_el.innerText = str;

    // 若 popover 元素未处于显示状态，则显示
    if (!popover_el.matches(':popover-open')){
        popover_el.showPopover();
    }
    
    // 清除之前的定时器，并设置新定时器
    clearTimeout(last_timeout_id);
    last_timeout_id = setTimeout(() => {
        // 若 popover 元素处于显示状态，则隐藏
        if (popover_el.matches(':popover-open')){
            popover_el.hidePopover();
        }
    }, timeout);
}


/**
 * 使用篡改猴时通常不打开控制台，于是使用 popover 确认进度
 * - 使用全局 flag 确保被多个脚本加载时仅执行一次
 */
function hook_console_popover(){
    if (typeof globalThis.__popover_hook_flag !== 'undefined') return;
    globalThis.__popover_hook_flag = true;

    const popover_el = set_popover();
    // 保存函数副本，并替换原函数为包装函数
    const origin_keeper = console.info.bind(console);
    console.info = ((...args) => {
        origin_keeper(...args);
        do_popover(popover_el, ...args);
    });
}
