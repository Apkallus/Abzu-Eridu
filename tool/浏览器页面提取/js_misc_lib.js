console.log('misc lib 被加载');

/**
 * 短暂显示文本
 * 使用 popover 属性
 * @param {string} str 
 */

const shadow_container_popover = undefined;
const popover_el = undefined;
function set_popover() {
    
    /** 
     * 若不存在 shadow 容器，则创建 
     * 复用一个全局 shadow 容器
    */
    if (shadow_container_popover === 'undefined') {
        shadow_container_popover = document.createElement('div');
        shadow_container_popover.attachShadow({mode: 'open'});
        
        document.documentElement.append(shadow_container_popover);
    }

    if (popover_el === 'undefined'){
        popover_el = document.createElement('div');
        popover_el.popover = "auto";

        shadow_container_popover.shadowRoot.append(popover_el);
    }
} 

function do_popover(...args) {
    const str = args.map(String).join(' ');
    set_popover();
    
    const popover_el = popover_el;
    popover_el.innerText = str;
    popover_el.showPopover();
    setTimeout(() => popover_el.hidePopover(), 1000);
}


/**
 * 使用篡改猴时通常不打开控制台，于是使用 popover 确认进度
 */

function hook_console_popover(){
    if (typeof globalThis.hook_flag !== 'undefined') return;
    globalThis.hook_flag = true;
    console.log("设置 popover");
    // 保存函数副本，并替换原函数为包装函数
    const origin_keeper = console.info.bind(console);
    console.info = ((...args) => {
        origin_keeper(...args);
        do_popover(...args);
    });
}
