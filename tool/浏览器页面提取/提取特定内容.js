/**
 * 篡改猴用户脚本标记
 * - 不在子框架执行
 * - 脚本名称
 * - GM API 声明
 *  - 篡改猴菜单注册功能
 * - 匹配站点
 * - 加载 misc 库
 *  - 使用 popover 显示 console.info
 */

// ==UserScript==
// @noframes
// @name    提取特定内容
// @grant   GM_registerMenuCommand
// @match   https://pwn.college/*
// @require https://raw.githubusercontent.com/Apkallus/Abzu-Eridu/refs/heads/main/tool/%E6%B5%8F%E8%A7%88%E5%99%A8%E9%A1%B5%E9%9D%A2%E6%8F%90%E5%8F%96/js_popover.js
// ==/UserScript==

/**
 * 顺序遍历 DOM
 * 1. 遍历基础节点或文档
 * 2. 查找目标元素
 * 3. 应用排除列表
 * 
 * 若站点格式不规则，仅在主容器中顺序查找
 */

/**  
 * 元素查询与排除
 * @typedef {Object} Query
 * @property {string} element - 元素 css 选择器
 * @property {'outerHTML' | 'innerText' | undefined} [ser_type] - 提取序列化类型
 * @property {string[] | undefined} [exclude_list] - 排除元素 css 选择器列表
 */  

/**  
 * 根节点与查询列表
 * @typedef {Object} Item
 * @property {string | undefined} root_node - 查询的根节点
 * @property {Query[]} query_list - 查询列表
 */ 

/**  
 * 网站配置
 * @typedef {Object} Config
 * @property {string[]} hostname - 网站名列表
 * @property {Item[]} item_list - 查询条目
 */ 

/**
 * 菜单
 * @type {Object<string, Config>}
 */
const conf_dict = {
    /**
     * <main>
     *      <div class="jumbotron">
     *           <h1>模块标题</h1>
     *      </div>
     *      <div class="container">
     *           <div>模块描述（或为空）</div>
     *           <div id="module-content" class="accordion">
     *               <div class="accordion-item">模块视频、挑战与描述</div>
     *               <br>
     *               <h2>子段标题</h2>
     *               <div class="description-content my-3">子段描述</div>
     *               <div class="accordion-item">子段视频、挑战与描述</div>
     *           </div>
     *      </div>
     * </main>
     * 文档：选择模块标题与描述，挑战标题与描述
     */
    "pwn.college 模块详情": {
        hostname: ["pwn.college"],
        item_list: [
            /* 模块名 */
            {
                root_node: "main > div.jumbotron",
                query_list: [
                    {   
                        element: 'h1', 
                    },
                ]
            },
            /* 模块描述 */
            {
                root_node: "main > div.container",
                query_list: [
                    // 导航 jumbotron 的后一个兄弟容器 container 
                    // -> 选择第一个子元素、类型为 div 、非模块挑战
                    { 
                        element: 'div.container > div:first-child:not(#module-content)',
                        exclude_list: ["a.github-edit-link"],
                    },
                ]
            },
            /** 模块内容 */
            {
                root_node: "#module-content",
                query_list: [
                    { 
                        element: 'h2:not(.button-wrapper)',
                    },
                    { 
                        element: 'div.description-content',
                        exclude_list: ["a.github-edit-link"],
                    },
                    { 
                        element: 'h4',
                    },
                    { 
                        element: 'div.embed-responsive',
                        exclude_list: ["a.github-edit-link"],
                    },
                ]
            }
        ]   
    },
    // 目录：选择道场内的模块名
    /* 翻译提示语

    模块名目录翻译任务：输出格式为 `{递增数字序号}.o {中文翻译} {原英文}.md`
    - 此处的 `{}` 仅为占位符边界示意，不包含在输出中
    - 数字序号从1开始
    */
    "pwn.college 道场内模块名称" : {
        hostname: ["pwn.college"],
        item_list: [
            {
                root_node: undefined,
                query_list: [
                    {
                        element: "h4.card-title", 
                        ser_type: "innerText"
                    }
                ]
            },
        ],
    },
}

/**
 * 入口
 * @param {string} cur_conf 
 */
function main(cur_conf) {

// 从元素中默认提取的序列化类型
const DEFAULT_SER_TYPE = 'outerHTML';

/** 
 * 1. 若存在移除项，在克隆元素中移除。否则使用原始元素
 * 2. 从节点中提取序列化类型并返回
 * @param {Node} node
 * @param {Query} query 
 */
function grep_with_exclusions(node, query) {  
    const exclude_list = query.exclude_list;
    // 使用配置的序列类型提取，或默认值
    const ser_type = query.ser_type ?? DEFAULT_SER_TYPE;
    let target = node;

    // 若存在排除列表
    if (exclude_list !== undefined) {
        // 创建克隆节点
        target = node.cloneNode(true);
        // 批量查询，并移除
        const selectors = exclude_list.join(',');
        console.log('selectors', selectors);
        target.querySelectorAll(selectors).forEach(el => el.remove());
    } 

    // 提取内容
    const grep_data = target[ser_type];
    if (grep_data === undefined) {
        throw new Error(`grep_data undefined ${ser_type}`);
    }
    return grep_data;
}

/**
 * 查询条目
 * @param {Item} item 
 * @param {Array} res_list 
 */
function get_item(item, res_list) {

    // 使用配置的根节点，或文档节点
    const root_node = item.root_node !== undefined
        ? document.querySelector(item.root_node)
        : window.document;
    const query_list = item.query_list;

    /** 
     * 回调函数：若匹配 css 选择器，调用排除与提取函数
     * @param {Node} node 
     */
    function get_node(node) {
        for(const query of query_list){
            if(node.matches(query.element)){
                console.log("节点匹配", node);
                const grep_data = grep_with_exclusions(node, query);
                res_list.push(grep_data);
                return NodeFilter.FILTER_ACCEPT;
            } 
        }
        return NodeFilter.FILTER_SKIP;
    }

    // 创建 dom 迭代器
    const tree_walker = document.createTreeWalker(
        root_node,
        NodeFilter.SHOW_ELEMENT,
        get_node
    );

    // 使用 dom 迭代器
    while (tree_walker.nextNode()) {}
}

function task_main(cur_conf) {

    const item_list = conf_dict[cur_conf].item_list;

    // 被调函数设置结果列表
    const res_list = [];

    for(const item of item_list){
        console.log(item);
        get_item(item, res_list);
    }

    // 得到最终文本
    const res_str = res_list.join('\n');
    console.log(res_str);

    console.info('点击页面任意位置以复制');
    // 由于浏览器粘贴板写入需用户交互，此处设置一次性的点击事件监听器
    // 点击任意位置即复制到粘贴板
    document.addEventListener('click', (event) => {
            console.log('得到点击');
            navigator.clipboard.writeText(res_str)
                .then(() => console.info("成功复制到剪贴板"))
                .catch((error) => console.log("复制失败", error));
            event.preventDefault();
        },
        { once: true }
    );
}

task_main(cur_conf);

};

/** 入口：篡改猴或控制台 */
if (typeof GM_registerMenuCommand === 'function') {

    /** 使用篡改猴时通常不打开控制台，于是使用 popover 确认进度 */
    if (typeof hook_console_popover === 'function') {
        hook_console_popover();
    }

    // 配置项注册为菜单
    for (const [menu_name, menu_conf] of Object.entries(conf_dict)) {
        // 根据当前 hostname 是否包含配置项，判断是否设置到菜单
        if (!location.hostname.includes(menu_conf.hostname)) 
            continue;

        GM_registerMenuCommand(menu_name, () => {
            main(menu_name);
        });
    }
} else {
    main("pwn.college 模块详情");
}
