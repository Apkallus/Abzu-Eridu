/**
 * 篡改猴用户脚本标记
 * - 不在子框架执行
 * - 脚本名称
 * - GM API 声明
 *      - 篡改猴菜单注册功能
 *      - 通知
 * 
 * - 匹配站点
 * - 加载 misc 库
 *      - 使用 popover 显示 console.info
 *      - 使用 overlay 显示光标对于元素的 css 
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
 * 基于 createRange 的范围型查找，分别选中起始与结束元素
 * - 开发者工具栏右键复制 CSS 选择器
 *      - 设置到预设配置
 * 
 * - 鼠标拾取模式
 *      - 可按下暂停键，使用鼠标导航后恢复
 *      - 键盘的 `Home` `End` 可移动窗口到顶部、底部
 */

/**  
 * 
 * 类属性注解的自定义类型
 * @typedef {Object} SelectConf
 * @property {string} [selector_start] - 起始选择器字符串，非鼠标拾取模式
 * @property {string} [selector_end] - 结尾选择器字符串，非鼠标拾取模式
 * @property {boolean} include_start - 边界是否包含开头
 * @property {boolean} include_end - 边界是否包含结尾
 * @property {string[] | undefined} [exclude_list] - 排除元素 css 选择器列表
 */ 

/**  
 * @typedef {Object} ConfItem
 * @property {string[]} url_list - 网站名列表，正则表达式匹配字符串
 * @property {SelectConf | SelectConf[]} conf - 站点配置
 */ 

/** 配置项 */

// 单次拾取模式已被移除
const MOUSE_SELECT_MULTI = "鼠标连续拾取";
/** 
 * 保存常用网站的提取模式
 * @type { Object<string, ConfItem> }
 * 
 * 默认提取边界为闭区间 `[]`，包含首尾元素
 */
const conf_dict = {
    /** 鼠标模式的边界为闭区间，连续两次点击相同元素即得到此元素 */
    [MOUSE_SELECT_MULTI]: {
        url_list: ["."],
        conf: {
        }
    },
    /** 预配置模式可输入多个范围 */
    // man7 手册：从 name 到脚注分割线
    "man7": {
        url_list: ["(?<=^|\.)man7\.org$"],
        conf: [
            {
                selector_start: 'h1', 
                selector_end: 'h1',
            },
            {
                selector_start: '#NAME', 
                selector_end: '.footline',
            }
        ]
    },

    // intel asm 指令：仅描述
    "intel_sdm_ins": {
        url_list: ["^intel\.github\.io$"],
        conf: [
            {
                selector_start: 'h1', 
                selector_end: 'h1 ~ details:nth-of-type(1)',
                include_start: true,
                include_end: false,
                exclude_list: ['table']
            },
            {
                selector_start: 'h2:nth-of-type(1)', 
                selector_end: 'h2:nth-of-type(2)',
                include_start: true,
                include_end: false
            },
        ]
    },
    // gnu 文档结构不规则，排除导航
    "sourceware 与 gnu 分页" : {
        url_list: [
            "^sourceware\.org$", 
            "(?<=^|\.)gnu.*\.org$"
        ],
        conf: [
            {
                selector_start: 'body', 
                selector_end: 'body',
                exclude_list: ['.nav-panel', 'hr']
            },
        ]
    },
    "archlinux" : {
        url_list: ["^man\.archlinux\.org$"],
        conf: [
            {
                selector_start: 'h1#NAME + p.Pp', 
                selector_end: 'table.foot',
            },
        ]
    },
    "debian" : {
        url_list: ["^manpages\.debian\.org$"],
        conf: [
            {
                selector_start: 'h1:nth-of-type(1) + p.Pp', 
                selector_end: 'div#footer > table',
            },
        ]
    },
    "openbsd" : {
        url_list: ["^man\.openbsd\.org$"],
        conf: [
            {
                selector_start: 'main.manual-text', 
                selector_end: 'div.foot',
            },
        ]
    },
};

/**
 * 使用 css 元素选择器，元素之间提取数据
 * @param {string} cur_conf 
 */
function main(cur_conf){

let element_start;
let element_end;

/** @type {Array<string>} 结果字符串列表 */
const res_string_list = [];

/**
 * 
 * @param {Element} element_start 
 * @param {Element} element_end 
 * @param {SelectConf} conf 
 * @returns {string}
 */
function extract_between_element(element_start, element_end, conf) {
    // 传入开头、结尾
    // 创建范围元素，得到类文档结构
    const range = document.createRange();
    // 默认闭区间提取边界 `[]`，包含首尾元素
    const include_start = conf.include_start ?? true;
    const include_end = conf.include_end ?? true;

    // 是否包含当前元素，使用区间标记
    if (include_start){
        range.setStartBefore(element_start);  
    } else {
        range.setStartAfter(element_start);  
    }

    if (include_end){
        range.setEndAfter(element_end);    
    } else {
        range.setEndBefore(element_end);    
    }

    // 创建克隆文档片段
    const target = range.cloneContents();

    // 若存在移除项，则移除
    if (conf.exclude_list !== undefined) {
        console.log("移除排除项");
        for(const ex_selecter of conf.exclude_list){
            console.log(ex_selecter);
            target.querySelectorAll(ex_selecter).forEach(ex_el => ex_el.remove());
        }
    }

    // 类文档不包含字符串型方法，于是克隆为文档片段后 XML 序列化为文本
    const html = new XMLSerializer().serializeToString(target);

    return html;

}

/**
 * 仅当结果列表中存在元素时复制到粘贴板：
 * - 当选择首元素后立即完成时，尾元素为空
 */
function write_clipboard() {

    // 存在元素则写入粘贴版
    if (res_string_list.length) {
        const res_string = res_string_list.join('\n')
        navigator.clipboard.writeText(res_string)
            .then(() => console.info(`完成拾取 ${res_string_list.length}段到粘贴板`))
            .catch(error => {
                final_clean();
                console.error("复制失败", error);
            });

    } else {
        console.info("拾取列表为空");
    }
}

/**
 * 检查 - 提取 - 检查，失败返回 undefined
 * @param {Element} element_start 
 * @param {Element} element_end 
 * @param {SelectConf} conf 
 * @returns {string}
 */
function check_and_extract(element_start, element_end, conf) {

    /** 若存在空元素，则失败 */
    if(!element_start || !element_end){
        final_clean();
        console.error("元素选择失败\n", 
            "start: ", element_start, 
            "end: ", element_end, 
            "conf: ", conf);
        console.info("元素选择失败");
        throw new Error(`元素选择失败`);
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
        final_clean();
        console.info("文本提取失败");
        throw new Error(`文本提取失败 ${element_start} ${element_end}`);
    }
    return res_string;
}

/** 
 * 传入起始元素、结束元素的 css 选择器字符串，以及边界
 * @param {SelectConf[]} conf_list
 */
function pre_extract(conf_list){

    for (const conf of conf_list) {
        /** 预配置模式，使用选择器匹配开头与结尾元素 */
        element_start = document.querySelector(conf.selector_start);
        element_end = document.querySelector(conf.selector_end);

        const cur_string = check_and_extract(element_start, element_end, conf);
        res_string_list.push(cur_string);
    }

    /** 预配置模式下，等待点击操作 */
    console.info('点击以复制文本');

    /**
     * 由于浏览器粘贴板写入需用户交互，此处设置一次性的点击事件监听器，点击任意位置即复制到粘贴板
     * 
     * 若存在全局移除器，则发送移除信号到之前的监听器。创建监听器时，注册全局移除信号
     * 防止重复注册监听器，本次监听器的移除对象
     */
    globalThis.__clipboard_aborter?.abort();
    globalThis.__clipboard_aborter = new AbortController();
    document.addEventListener('click', (event) => {
            console.log('get click');
            write_clipboard(res_string_list);
            event.preventDefault();
        },
        { 
            once: true,
            signal: globalThis.__clipboard_aborter.signal
        }
    ); 
}

/**
 * 预配置模式，使用配置表，立即提取
 * 拾取模式，使用鼠标点击
 * - 视觉层叠容器
 * - 鼠标拾取元素
 * - 按键控制
 */
const conf = conf_dict[cur_conf].conf;
if (cur_conf != MOUSE_SELECT_MULTI) {
    pre_extract(conf);
    return;
} 


/**
 * 连续拾取模式收尾
 * - 拼接最终字符串
 * - 清理
 * @param {Array<string>} res_string_list 
 */

function select_task_done(res_string_list) {
    write_clipboard(res_string_list);
    final_clean();
}


/** 
 * 传入当前事件目标元素以及配置
 * - 鼠标模式的配置几乎固定，或可移除
 * @param {Element} target_el 
 * @param {SelectConf} conf
 */
function mouse_extract(target_el, conf){
    /** 拾取首元素 */
    if (element_start === undefined) {
        element_start = target_el;
        console.info(`首元素已拾取 <${element_start.tagName.toLowerCase()}>`);

    /** 拾取尾元素 */
    } else if (element_end === undefined) {
        element_end = target_el;
        console.log('temp end', element_end);

        // 立即读取首尾元素范围
        const cur_string = check_and_extract(element_start, element_end, conf);

        // 保存到结果列表
        res_string_list.push(cur_string);

        /** 
         * 连续拾取模式，直到按键终止：
         * 清空首尾元素，等待下一组拾取
         */
        console.info(`尾元素已拾取 <${element_end.tagName.toLowerCase()}>\n进行下一组拾取，或按下鼠标右键或 '${key_conf.select_done}' 键完成`);
        
        [element_start, element_end] = [undefined, undefined];
    }
}


function launch_overlay() {
    // 加载视觉层叠
    if (typeof overlay_main === 'function') {
        globalThis.__overlay_control = overlay_main();
    }
}

/**
 * 按键配置
 * 暂停键
 * - 章节切换时，暂停后点击导航立即跳转到边界，恢复后拾取即得到章节范围
 */
const key_conf = {
    exit: 'escape',
    remove_start_el: 'r',
    select_done: 'f',
    switch: 'x',
};

function set_key_listener() {

    globalThis.__key_control_aborter?.abort();
    globalThis.__key_control_aborter = new AbortController();

    /**
     * 按键控制
     */

    addEventListener("keyup", 
        (event) => {

            switch (event.key.toLowerCase()) {
                /** 发送移除信号到监听器 */
                case key_conf.exit:
                    final_clean();
                    event.preventDefault();
                    event.stopPropagation();
                    break;
                
                /** 清空首元素 */
                case key_conf.remove_start_el:
                    console.info('清空首元素');
                    element_start = undefined;
                    event.preventDefault();
                    event.stopPropagation();
                    break;
                
                /** 完成连续拾取 */
                case key_conf.select_done:
                    select_task_done(res_string_list);
                    event.preventDefault();
                    event.stopPropagation();
                    break;

                /** 暂停拾取 */
                case key_conf.switch:
                    console.info('暂停拾取');
                    globalThis.__overlay_control.pause();
                    launch_main_aborter();
                    set_recover_listener();
                    event.preventDefault();
                    event.stopPropagation();
                    break;

                default:
                    break;
            }
        },
        {
            signal: globalThis.__key_control_aborter.signal
        }
    );

}

/** 应用鼠标左右键监听器
 * - 左键选择
 * - 右键完成
 */
function set_mouse_listener() {

    globalThis.__mouse_select_aborter?.abort();
    globalThis.__mouse_select_aborter = new AbortController();

    /** 鼠标右键也触发拾取完成 */
    addEventListener("contextmenu", 
        (event) => {
            /** 完成连续拾取 */
            select_task_done(res_string_list);
            event.preventDefault();
            event.stopPropagation();
        },
        {
            signal: globalThis.__mouse_select_aborter.signal
        }
    );

    /**
     * 点击选择元素
     * 1. 注册点击事件
     *  - 阻止默认行为、阻止冒泡传播
     * 2. 得到事件元素的视口位置
     * 3. 根据位置，选取最上层（详细）元素
     * 4. mouse_extract 
     *  - 选取拾取范围的首尾元素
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
            const target_el = test_target_three;
            console.log('test', 
                '\n>>> elementsFromPoint\t', test_target_one, 
                '\n>>> event.target\t', test_target_two, 
                '\n>>> event.composedPath\t', test_target_three
            );

            mouse_extract(target_el, conf);
        },
        { 
            capture: true,
            signal: globalThis.__mouse_select_aborter.signal
        }
    );
}

    function launch_main_aborter() {
    globalThis.__key_control_aborter?.abort();
    globalThis.__mouse_select_aborter?.abort();
}

function final_clean() {
    console.log('移除视觉重叠元素及各种监听器');
    globalThis.__overlay_control?.clean();
    launch_main_aborter();
}

/**
 * 恢复
 * - 设置主监听器
 * - 移除恢复监听器
 */

function do_recover() {
    console.info("恢复拾取");
    globalThis.__recover_aborter?.abort();
    set_main_listener();
    globalThis.__overlay_control.recover();
}

/**
 * 设置恢复监听器
 */
function set_recover_listener() {
    globalThis.__recover_aborter?.abort();
    globalThis.__recover_aborter = new AbortController();

    /** 设置键盘 */
    addEventListener("keyup", 
        (event) => {

            switch (event.key.toLowerCase()) {
                /** 设置主监听器 */
                case key_conf.switch:
                    do_recover();
                    event.preventDefault();
                    event.stopPropagation();
                    break;
                
                default:
                    break;
            }
        },
        {
            signal: globalThis.__recover_aborter.signal
        }
    );
}

/** 应用主监听器 */
function set_main_listener() {
    set_key_listener();
    set_mouse_listener();
}


console.info([
    '点击拾取范围的首尾元素',
    `按下 '${key_conf.exit}' 退出`,
    `'${key_conf.remove_start_el}' 清空首元素`,
    `'${key_conf.switch}' 切换暂停与恢复`
].join('\n'));

launch_overlay();
set_main_listener();

}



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

    // 匹配域名
    const cur_url = location.hostname;

    for (const [menu_name, menu_conf] of Object.entries(conf_dict)) {
        // 若 url 匹配预设，则设置到菜单。
        for (const url_regx of menu_conf.url_list){
            // 正则对象测试字符串
            if (new RegExp(url_regx).test(cur_url)){
                GM_registerMenuCommand(menu_name, () => {
                    main(menu_name);
                });
            }
        }
    }

} else {
    main(MOUSE_SELECT_MULTI);
}

