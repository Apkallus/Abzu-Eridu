/**
 * 短暂显示文本
 * 使用 popover 属性
 * @param {string} str 
 */

function set_popover() {
    
    /** 若不存在，则创建 */
    if (typeof globalThis.shadow_container === 'undefined') {
        const shadow_container = document.createElement('div');
        const shadow_root = shadow_container.attachShadow({mode: 'open'});
        document.documentElement.append(shadow_container);

        globalThis.shadow_container = shadow_container;
        globalThis.shadow_root = shadow_root;
    }

    if (typeof globalThis.popover_el === 'undefined'){
        const popover_el = document.createElement('div');
        popover_el.popover = "auto";

        globalThis.shadow_root.append(popover_el);
        globalThis.popover_el = popover_el;
    }
} 

function do_popover(...args) {
    const str = args.map(String).join(' ');
    set_popover();
    
    const popover_el = globalThis.popover_el;
    popover_el.innerText = str;
    popover_el.showPopover();
    setTimeout(() => popover_el.hidePopover(), 1000);
}


/**
 * 使用篡改猴时通常不打开控制台，于是使用 popover 确认进度
 */
function hook_console_popover(){
    // 保存函数副本，并替换原函数为包装函数
    const origin_keeper = console.info.bind(console);
    console.info = ((...args) => {
        origin_keeper(...args);
        do_popover(...args);
    });
    const unhook = () => {
        console.info = origin_keeper;
    }
    return unhook;
}
