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