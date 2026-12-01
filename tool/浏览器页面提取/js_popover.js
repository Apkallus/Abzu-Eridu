/**
 * 短暂显示文本
 * 使用 popover 属性
 */

let shadow_container_popover = undefined;
let popover_el = undefined;
const POPOVER_MS = 1000;

function set_popover() {
    
    /** 
     * 若不存在 shadow 容器，则创建 
     * 复用一个全局 shadow 容器
    */
    if (typeof shadow_container_popover === 'undefined') {
        shadow_container_popover = document.createElement('div');
        shadow_container_popover.attachShadow({mode: 'open'});
        
        document.documentElement.append(shadow_container_popover);
    }

    if (typeof popover_el === 'undefined'){
        popover_el = document.createElement('div');
        popover_el.popover = "auto";
        Object.assign(popover_el.style, {
            // 无鼠标事件
            'pointer-events': 'none',
            // 覆盖过滤器
            filter: 'none', 
            // 文字居中
            'text-align': 'center', 
            // 无默认边框
            border: 'none',  
            // 无边框时的背景圆角
            'border-radius': '10%', 
            // 背景与文字
            'background-color': 'rgba(55, 55, 55, 0.95)',
            color: 'rgb(255, 255, 255)',
            font: '16px',
            padding: '8px 12px'
        })

        shadow_container_popover.shadowRoot.append(popover_el);
    }
} 


let last_timeout_id;
/**
 * 展示弹出，并设置定时隐藏
 * - 清除之前可能残留的定时隐藏回调函数，确保最新弹出不被之前的定时器回调终止
 */
function do_popover(...args) {
    const str = args.map(String).join(' ');
    set_popover();
    popover_el.innerText = str;

    clearTimeout(last_timeout_id);
    popover_el.showPopover();
    last_timeout_id = setTimeout(() => {
        popover_el.hidePopover();
    }, POPOVER_MS);
}


/**
 * 使用篡改猴时通常不打开控制台，于是使用 popover 确认进度
 * - 使用全局 flag 确保被多个脚本加载时仅执行一次
 */
function hook_console_popover(){
    if (typeof globalThis.__hook_flag !== 'undefined') return;
    globalThis.__hook_flag = true;
    // 保存函数副本，并替换原函数为包装函数
    const origin_keeper = console.info.bind(console);
    console.info = ((...args) => {
        origin_keeper(...args);
        do_popover(...args);
    });
}


do_popover('abc\nd')