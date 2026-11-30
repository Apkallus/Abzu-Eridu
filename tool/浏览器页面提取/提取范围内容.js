/**
 * 篡改猴用户脚本标记
 * - 脚本名称
 * - GM API 声明
 *  - 篡改猴菜单注册功能
 *  - 通知
 * - 匹配站点
 */

// ==UserScript==
// @name    提取范围内容
// @grant   GM_registerMenuCommand
// @match   *://*/*
// ==/UserScript==


/** 配置项 */

const MOUSE_MODE = "mouse_select";
/** 
 * 保存常用网站的提取模式
 * @type { Object.<string, select_conf> }
 */
const conf_dict = {
    // 鼠标拾取模式
    [MOUSE_MODE] : {
        selector_start: undefined, 
        selector_end: undefined,
        include_start: true,
        include_end: true
    },

    // man7 手册：从 name 到脚注分割线
    "man7": {
        selector_start: '#NAME', 
        selector_end: '.footline',
        include_start: true,
        include_end: true
    },

    // intel asm 指令：仅描述
    "intel_sdm_ins": {
        selector_start: 'h2:nth-of-type(1)', 
        selector_end: 'h2:nth-of-type(2)',
        include_start: true,
        include_end: false
    },
    
};

/** 预配置模式的配置 */
let cur_conf = MOUSE_MODE;

/**
 * 使用 css 元素选择器，元素之间提取数据
 */
const main = (() => {

console.log("进入函数");

let element_start;
let element_end;

/**  
 * 分别选中起始与结束元素，浏览器右键复制 CSS 选择器
 * 
 * 类属性注解的自定义类型
 * @typedef {Object} select_conf
 * @property {string} selector_start - 起始选择器字符串
 * @property {string} selector_end - 结尾选择器字符串
 * @property {boolean} include_start - 边界是否包含开头
 * @property {boolean} include_end - 边界是否包含结尾
 */  

/**
 * 
 * @param {Node} element_start 
 * @param {Node} element_end 
 * @param {select_conf} conf 
 * @returns {string}
 */
function extract_between_element(element_start, element_end, conf) {
    // 传入开头、结尾
    // 创建范围元素，得到类文档结构
    const range = document.createRange();

    // 是否包含当前元素，使用区间标记
    if (conf.include_start){
        range.setStartBefore(element_start);  
    } else {
        range.setStartAfter(element_start);  
    }

    if (conf.include_end){
        range.setEndAfter(element_end);    
    } else {
        range.setEndBefore(element_end);    
    }

    // 类文档不包含字符串型方法，于是克隆为文档片段后 XML 序列化为文本
    const html = new XMLSerializer().serializeToString(range.cloneContents());

    return html;

}

/**
 * 复制到粘贴板
 * @param {string} res_string 
 */
function write_clipboard(res_string) {
    navigator.clipboard.writeText(res_string)
        .then(() => console.info("成功复制"))
        .catch(event => console.error("复制失败", event));
}

/**
 * 检查 - 提取 - 检查，失败返回 undefined
 * @param {Element} element_start 
 * @param {Element} element_end 
 * @param {select_conf} conf 
 * @returns 
 */
function check_and_extract(element_start, element_end, conf) {

    /** 若存在空元素，则失败 */
    if(!element_start || !element_end){
        console.error("元素选择失败", element_start, element_end, conf);
        return undefined;
    }

    /** 若首尾元素的顺序颠倒，则交换 */
    if(element_start.compareDocumentPosition(element_end) & Node.DOCUMENT_POSITION_PRECEDING){
        [element_start, element_end] = [element_end, element_start]
        console.warn("前后顺序颠倒，已交换", element_start, element_end);
    }

    // 提取元素之间文本
    const res_string = extract_between_element(element_start, element_end, conf);

    // 控制台信息
    console.log(res_string);

    // 空、未定义则提取失败
    if(!res_string){
        console.error("文本提取失败", conf);
        return undefined;
    }
    return res_string;
}

/** 
 * 传入起始元素、结束元素的 css 选择器字符串，以及边界
 * @param {string} cur_conf
 */
function pre_extract(cur_conf){
    const conf = conf_dict[cur_conf];

    /** 预配置模式，使用选择器匹配开头与结尾元素 */
    element_start = document.querySelector(conf.selector_start);
    element_end = document.querySelector(conf.selector_end);

    const result = check_and_extract(element_start, element_end, conf);
    if (result === undefined) {
        return;
    }

    /** 预配置模式下，等待点击操作 */
    console.info('点击以复制文本');

    /**
     * 由于浏览器粘贴板写入需用户交互，此处设置一次性的点击事件监听器，点击任意位置即复制到粘贴板
     * 
     * 若存在全局移除器，则发送移除信号到之前的监听器。创建监听器时，注册全局移除信号
     * 防止重复注册监听器，本次监听器的移除对象
     */
    globalThis.listener_aborter?.abort();
    globalThis.listener_aborter = new AbortController();
    document.addEventListener('click', (event) => {
            console.log('get click');
            write_clipboard(result);
            event.preventDefault();
        },
        { 
            once: true,
            signal: globalThis.listener_aborter.signal
        }
    ); 
}



/** 
 * 传入起始元素、结束元素的 css 选择器字符串，以及边界
 * @param {string} cur_conf
 */
function mouse_extract(cur_conf){
    const conf = conf_dict[cur_conf];

    const result = check_and_extract(element_start, element_end, conf);
    if (result === undefined) {
        return;
    }

    /** 鼠标拾取模式下，已位于点击事件内，返回文本后复制到粘贴板 */
    return result;
}

/**
 * 预配置模式，使用配置表，立即提取
 * 拾取模式，使用鼠标点击
 */
if (cur_conf !== MOUSE_MODE) {
    pre_extract(cur_conf);
    return;
} else {
    console.info('光标点击拾取范围的首尾元素');
}


// 连续使用时：在浏览器控制台中使用向上方向键 `⬆`，访问历史代码


/**
 * 按键控制
 */

globalThis.overlay_svg_aborter?.abort();
globalThis.overlay_svg_aborter = new AbortController();

addEventListener("keyup", 
    (event) => {
        switch (event.key) {
            /** Esc 键发送移除信号到叠加元素监听器 */
            case 'Escape':
                clean_overlay_listener();
                event.preventDefault();
                event.stopPropagation();
                break;
            
            /** c/C 键清空首元素 */
            case 'c':
            case 'C':
                console.info('清空首元素');
                element_start = undefined;
                event.preventDefault();
                event.stopPropagation();
                break;
            default:
                break;
        }
    },
    {
        signal: globalThis.overlay_svg_aborter.signal
    }
);

/**
 * 点击选择元素
 * 1. 注册点击事件
 *  - 阻止默认行为、阻止冒泡传播
 * 2. 得到事件元素的视口位置
 * 3. 根据位置，选取最上层（详细）元素
 * 4. 选取拾取范围的首尾元素
 *  - 选取伪元素后立即提取，并清空
 */
document.addEventListener('click', 
    (event) => {
        event.preventDefault();
        event.stopPropagation();

        /** 事件元素选取测试 */
        const test_target_one = document.elementsFromPoint(event.clientX, event.clientY)[0];
        const test_target_two = event.target;
        const test_target_three = event.composedPath()[0];
        const target_e = test_target_three;
        console.log('test', 
            '\n>>> elementsFromPoint\t', test_target_one, 
            '\n>>> event.target\t', test_target_two, 
            '\n>>> event.composedPath\t', test_target_three
        );

        if (element_start === undefined) {
            element_start = target_e;
            console.log('temp start', element_start);
        } else if (element_end === undefined) {
            element_end = target_e;
            console.log('temp end', element_end);
            const res_string = mouse_extract(cur_conf);

            write_clipboard(res_string);

            clean_overlay_listener();
            return;
        }
    },
    { 
        capture: true,
        signal: globalThis.overlay_svg_aborter.signal
    }
);


/**
 * 设置视觉叠加容器
 * - 视口位置，最上层
 * - “叠加”容器自身不作为鼠标事件的目标元素，确保不“覆盖”文档元素
 * - 方法1: 多个块级盒子，除 content 外仅设置边框
 * - 方法2: 1个 svg，画路径
 *  - 边距0设置到视口原点，设置宽高以覆盖 svg 默认值
 *  - 尝试抵消页面 css 规则覆盖
 *      - 设置空滤镜
 *      - 设置 shadow DOM
 */

/** 使用 SVG 命名空间，创建 SVG 元素 */
const SVG_NS = 'http://www.w3.org/2000/svg';

const shadow_container = document.createElement('div');
const shadow_root = shadow_container.attachShadow({mode: 'open'});

const overlay_svg = document.createElementNS(SVG_NS, 'svg');

Object.assign(overlay_svg.style, {
    position: 'fixed',
    'z-index': 2147483647,
    'pointer-events': 'none',
    inset: 0,
    width: '100%',
    height: '100%',
    filter: 'none'
});

/** 元素配置 */
const svg_conf = {
    /** 路径元素 */
    content : {
        el: document.createElementNS(SVG_NS, 'path'),
        attr_conf: {
            'fill': 'rgba(77, 151, 203, 0.7)',
            'fill-rule': 'evenodd'
        }
    },

    padding : {
        el: document.createElementNS(SVG_NS, 'path'),
        attr_conf: {
            'fill': 'rgba(118, 101, 198, 0.7)',
            'fill-rule': 'evenodd'
        }
    },
    
    margin : {
        el: document.createElementNS(SVG_NS, 'path'),
        attr_conf: {
            'fill': 'rgba(196, 203, 100, 0.7)',
            'fill-rule': 'evenodd'
        }
    },

    /** 
     * 信息标签文本及其背景 
     * 先渲染背景，再渲染标签文本
     */
    label_bg : {
        el: document.createElementNS(SVG_NS, 'rect'),
        attr_conf: {
            'fill': 'rgba(45, 44, 44, 0.8)',
            'rx': 6
        },
        pad: {
            x: 4,
            y: 2,
        }
    },

    label : {
        el: document.createElementNS(SVG_NS, 'text'),
        attr_conf: {
            'fill': 'rgb(255, 255, 255)',
            'font-size': '12px'
        },
        distance: 8,
        boundary_pad: 4,
    },

}

/** 应用路径元素配置 */
for (const el_conf of Object.values(svg_conf)) {
    for(const [key, value] of Object.entries(el_conf.attr_conf)){
        el_conf.el.setAttribute(key, value);
    }
    overlay_svg.append(el_conf.el);
}

/** svg 挂在到 shadow root */
shadow_root.append(overlay_svg);
document.documentElement.append(shadow_container);

/**
 * 鼠标移动高亮
 * 1. 注册鼠标移动的事件监听器
 * 2. 得到指针位置对应的最上层元素
 * 3. 获取其矩形（视口位置、宽高）与 css
 * 4. 应用最上层元素设置到视觉叠加容器
 */

/** 构建 svg path 的长方形 d 字符串 */
function build_d(pos_dict) {
    const cur_d = `M${pos_dict.x},${pos_dict.y}`
        + ` h${pos_dict.width}`
        + ` v${pos_dict.height}`
        + ` h${-pos_dict.width}`
        + ' z';
    return cur_d;
}

/**
 * 更新叠加容器
 * @param {Event} event 
 */
function update_overlay(pending) {
    /** 取最上层元素，及其盒子与属性 */
    const top_el = pending.top_el;
    
    /** 若无元素，则隐藏并返回 */
    if (!top_el) {
        overlay_svg.style.visibility = 'hidden';
        return;
    } else {
        overlay_svg.style.visibility = 'visible';
    }

    const rect = top_el.getBoundingClientRect();
    const style = getComputedStyle(top_el);
    
    /** 获取盒子距离 */
    const p_left = parseFloat(style.paddingLeft);
    const p_right = parseFloat(style.paddingRight);
    const p_top = parseFloat(style.paddingTop);
    const p_bottom = parseFloat(style.paddingBottom);

    const b_left = parseFloat(style.borderLeftWidth);
    const b_right = parseFloat(style.borderRightWidth);
    const b_top = parseFloat(style.borderTopWidth);
    const b_bottom = parseFloat(style.borderBottomWidth);

    const m_left = parseFloat(style.marginLeft);
    const m_right = parseFloat(style.marginRight);
    const m_top = parseFloat(style.marginTop);
    const m_bottom = parseFloat(style.marginBottom);

    /** 盒子 */
    const rect_pos = {
        x: rect.left,
        y: rect.top,
        width: rect.width,
        height: rect.height
    }

    const rect_d = build_d(rect_pos);

    /** 内容 = 边框盒子 - 边框 - 内边距 */
    const c_pos = {
        x: rect.left + b_left + p_left,
        y: rect.top + b_top + p_top,
        width: rect.width - b_left - b_right - p_left - p_right,
        height: rect.height - b_top - b_bottom - p_top - p_bottom
    }

    const c_d = build_d(c_pos);
    
    svg_conf.content.el.setAttribute('d', c_d);

    /** 内边距外边 = 边框盒子 - 边框 */
    const p_pos = {
        x: rect.left + b_left,
        y: rect.top + b_top,
        width: rect.width - b_left - b_right,
        height: rect.height - b_top - b_bottom
    }
    
    const p_d  = build_d(p_pos);

    svg_conf.padding.el.setAttribute('d', p_d + ' ' + c_d);

    /** 外边距外边 = 边框盒子 + 外边 */
    const m_pos = {
        x: rect.left - m_left,
        y: rect.top - m_top,
        width: rect.width + m_left + m_right,
        height: rect.height + m_top + m_bottom
    }

    const m_d = build_d(m_pos);
    
    svg_conf.margin.el.setAttribute('d', m_d + ' ' + rect_d);

    /** 
     * 在上方显示文本
     * 水平居中，垂直不超出边框
    */
    
    // 设置标签文本内容
    const label_el = svg_conf.label.el;
    const el_id = top_el.id ? `#${top_el.id}` : '';
    const el_class = top_el.getAttribute('class') ?? '';
    label_el.textContent = `${top_el.tagName} ${el_id} ${el_class}`.trimEnd();

    // 计算标签文本是否超出上下边框
    const pad = svg_conf.label_bg.pad;
    const distance = svg_conf.label.distance;
    const label_height = parseFloat(svg_conf.label.attr_conf["font-size"])
        + pad.y * 2;
    let label_y = m_pos.y - distance;
    if (label_y - label_height < 0) {
        label_y = m_pos.y + m_pos.height + distance + label_height;
        if(label_y > window.innerHeight) {
            label_y = distance + label_height;
        }
    }

    // 计算标签文本是否超出左右边框，使用文本对齐属性
    const label_b_pad = svg_conf.label.boundary_pad;
    const label_width_half = label_el.getComputedTextLength() / 2
        + pad.x;
    let label_x = m_pos.x + m_pos.width / 2;
    let label_anchor = 'middle';
    if (label_x - label_width_half < 0){
        label_anchor = 'start';
        label_x = label_b_pad;
    } else if (label_x + label_width_half > window.innerWidth) {
        label_anchor = 'end';
        label_x = window.innerWidth - label_b_pad;
    }

    label_el.setAttribute('text-anchor', label_anchor);
    label_el.setAttribute('x', label_x);
    label_el.setAttribute('y', label_y);

    /** 标签文本背景包裹文本 */
    const label_rect = label_el.getBBox();
    
    const label_bg_el = svg_conf.label_bg.el;
    label_bg_el.setAttribute('x', label_rect.x - pad.x);
    label_bg_el.setAttribute('y', label_rect.y - pad.y);
    label_bg_el.setAttribute('width', label_rect.width + pad.x * 2);
    label_bg_el.setAttribute('height', label_rect.height + pad.y * 2);
}

const pending = {
    top_el: undefined,
    flag: false
};
addEventListener("mousemove", 
    (event) => {
        // 保存最新事件的字段
        pending.top_el = event.composedPath()[0];
        // 帧节流：若未被占用，则进入回调；否则无。使用 flag 记录状态
        if(!pending.flag){
            pending.flag = true;
            // 回调函数传入对象，引用最新字段
            requestAnimationFrame(() => {
                update_overlay(pending);
                pending.flag = false;
            })
        }
    },
    {
        signal: globalThis.overlay_svg_aborter.signal
    }
);



/**
 * 滚动时：隐藏视觉叠加容器
 * 滚动完成时：恢复
 */
addEventListener("scroll", 
    () => {
        overlay_svg.style.visibility = 'hidden';
    },
    { 
        capture: true,
        signal: globalThis.overlay_svg_aborter.signal
    }
);

addEventListener("scrollend", 
    () => {
        overlay_svg.style.visibility = 'visible';
    },
    { 
        capture: true,
        signal: globalThis.overlay_svg_aborter.signal
    }
);

function clean_overlay_listener() {
    console.log('移除所有重叠元素及监听器');
    globalThis.overlay_svg_aborter?.abort();
    shadow_container.remove();
}


});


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


/** 入口：篡改猴或控制台 */
if (typeof GM_registerMenuCommand === 'function') {
    // 使用 popover 确认进度
    if (typeof do_popover === 'function') {
        // 保存函数副本，并替换原函数为包装函数
        const origin_keeper = console.info.bind(console);
        console.info = ((...args) => {
            origin_keeper(...args);
            do_popover(...args);
        })
    }
    
    // 配置项注册为菜单
    for (const conf_menu of Object.keys(conf_dict)) {
        GM_registerMenuCommand(conf_menu, () => {
            cur_conf = conf_menu;
            main();
        });
    }
} else {
    main();
}
