/**
 * 篡改猴用户脚本标记
 * - 不在子框架执行
 * - 脚本名称
 * - GM API 声明
 *  - 篡改猴菜单注册功能
 *  - 通知
 * - 匹配站点
 * - 加载 misc 库
 *  - 使用 popover 显示 console.info
 *  - 使用 overlay 显示光标对于元素的 css 
 */

// ==UserScript==
// @noframes
// @name    提取范围内容
// @grant   GM_registerMenuCommand
// @match   *://*/*
// @require https://raw.githubusercontent.com/Apkallus/Abzu-Eridu/refs/heads/main/tool/%E6%B5%8F%E8%A7%88%E5%99%A8%E9%A1%B5%E9%9D%A2%E6%8F%90%E5%8F%96/js_popover.js
// @require https://raw.githubusercontent.com/Apkallus/Abzu-Eridu/refs/heads/main/tool/%E6%B5%8F%E8%A7%88%E5%99%A8%E9%A1%B5%E9%9D%A2%E6%8F%90%E5%8F%96/js_overlay.js
// ==/UserScript==

/**  
 * 分别选中起始与结束元素
 * - 浏览器右键复制 CSS 选择器
 * - 鼠标拾取模式
 * 
 * 类属性注解的自定义类型
 * @typedef {Object} SelectConf
 * @property {string} selector_start - 起始选择器字符串
 * @property {string} selector_end - 结尾选择器字符串
 * @property {boolean} include_start - 边界是否包含开头
 * @property {boolean} include_end - 边界是否包含结尾
 */ 

/**  
 * @typedef {Object} ConfItem
 * @property {string} hostname - 模式应用目标站点，undefined 为所有
 * @property {SelectConf} conf - 站点配置
 */ 

/** 配置项 */

const MOUSE_MODE = "鼠标拾取";
/** 
 * 保存常用网站的提取模式
 * @type { Object<string, ConfItem> }
 */
const conf_dict = {
    [MOUSE_MODE]: {
        hostname: undefined,
        conf: {
            include_start: true,
            include_end: true
        }
    },
    // man7 手册：从 name 到脚注分割线
    "man7": {
        hostname: "man7.org",
        conf: {
            selector_start: '#NAME', 
            selector_end: '.footline',
            include_start: true,
            include_end: true
        }
    },

    // intel asm 指令：仅描述
    "intel_sdm_ins": {
        hostname: "intel.github.io",
        conf: {
            selector_start: 'h2:nth-of-type(1)', 
            selector_end: 'h2:nth-of-type(2)',
            include_start: true,
            include_end: false
        }
    },
    
};

/**
 * 使用 css 元素选择器，元素之间提取数据
 */
function main(cur_conf){

console.log("进入函数");

let element_start;
let element_end;

/**
 * 
 * @param {Node} element_start 
 * @param {Node} element_end 
 * @param {SelectConf} conf 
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
 * @param {SelectConf} conf 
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
    const conf = conf_dict[cur_conf].conf;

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
    globalThis.clipboard_aborter?.abort();
    globalThis.clipboard_aborter = new AbortController();
    document.addEventListener('click', (event) => {
            console.log('get click');
            write_clipboard(result);
            event.preventDefault();
        },
        { 
            once: true,
            signal: globalThis.clipboard_aborter.signal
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
    // 加载视觉层叠
    if (typeof overlay_main === 'function') {
        globalThis.overlay_clean?.();
        globalThis.overlay_clean = overlay_main();
    }
}


// 连续使用时：在浏览器控制台中使用向上方向键 `⬆`，访问历史代码


/**
 * 按键控制
 */

globalThis.mouse_select_aborter?.abort();
globalThis.mouse_select_aborter = new AbortController();

addEventListener("keyup", 
    (event) => {
        switch (event.key) {
            /** Esc 键发送移除信号到监听器 */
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
        signal: globalThis.mouse_select_aborter.signal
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
        signal: globalThis.mouse_select_aborter.signal
    }
);

function clean_overlay_listener() {
    console.log('移除视觉重叠元素及各种监听器');
    globalThis.mouse_select_aborter?.abort();
    globalThis.overlay_clean?.();
}


};



/** 入口：篡改猴或控制台 */
if (typeof GM_registerMenuCommand === 'function') {

    /** 使用篡改猴时通常不打开控制台，于是使用 popover 确认进度 */
    if (typeof hook_console_popover === 'function') {
        hook_console_popover();
    }

    /**
     * 配置项注册为菜单
     * 设置回调函数，差异仅在于配置不同
     */
    // 配置项注册为菜单
    for (const [menu_name, menu_conf] of Object.entries(conf_dict)) {
        // 根据当前 hostname 是否包含配置项，判断是否设置到菜单。总是应用undefined 
        if (menu_conf.hostname !== undefined
            && !location.hostname.includes(menu_conf.hostname)) 
            continue;

        GM_registerMenuCommand(menu_name, () => {
            main(menu_name);
        });
    }

} else {
    main(MOUSE_MODE);
}
