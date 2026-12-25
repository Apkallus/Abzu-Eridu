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
// @require https://raw.githubusercontent.com/Apkallus/Abzu-Eridu/refs/heads/main/tool/%E6%B5%8F%E8%A7%88%E5%99%A8%E9%A1%B5%E9%9D%A2%E6%8F%90%E5%8F%96/js_popover.js
// 
// @match   https://pwn.college/*
// @match   https://learn.cylabacademy.org/*
// @match   https://developers.cloudflare.com/*
// @match   https://developer.mozilla.org/en-US/*
// ==/UserScript==

/**
 * 遍历 DOM，walk 的 shadow root 版
 * 1. 搜索
 *      1. 逐层树状递归，从基础节点或文档元素开始，查找目标元素引用
 *      2. 应用排除子树列表、跳过节点列表
 *      3. 若匹配则提取并跳过子树
 * 
 * 2. 提取
 *      1. 递归深度克隆
 *      2. 应用移除列表
 *          - 或者，在克隆时即应用移除，也可添加类似跳过节点列表
 * 
 * - 并未实现影子与浅层节点的先后顺序
 *      - 固定顺序，影子 -> 浅层
 *      - 影子 slot 原地替换为目标节点序列
 * 
 * 通常使用单一主节点，按非严格文档顺序访问
 * 仅在文档与视觉顺序不匹配时，手动设置多根节点
 */

/**  
 * 元素查询与排除
 * @typedef {Object} Query
 * @property {string} element - 元素 css 选择器
 * @property {'outerHTML' | 'innerText' | undefined} [ser_type] - 提取序列化类型
 * @property {string[] | undefined} [remove_list] - 排除元素 css 选择器列表
 */  

/**  
 * 根节点与查询列表
 * @typedef {Object} Item
 * @property {string | undefined} [root_node] - walker 的根节点
 * @property {Query[]} query_list - walker 查询列表
 * @property {string[] | undefined} [reject_list] - walker 子树拒绝列表
 * @property {string[] | undefined} [skip_list] - walker 元素跳过列表
 */ 

/**  
 * 网站配置
 * @typedef {Object} Config
 * @property {string[]} url_list - 网站名列表，正则表达式匹配字符串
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
     * 文档：模块标题与描述，挑战标题与描述
     */
    "pwn.college 模块详情": {
        // 匹配 `pwn.college/道场/模块/` 路径
        url_list: [
            "^pwn\.college/[^/]+/[^/]+/$",
        ],
        item_list: [
            {
                root_node: "main",
                query_list: [
                    /* 模块名 */
                    {   
                        element: 'h1', 
                    },
                    /* 模块描述 */
                    // 导航 jumbotron 的后一个兄弟容器 container 
                    // -> 选择第一个子元素、类型为 div 、非模块挑战
                    { 
                        element: 'div.jumbotron + div.container > div:first-child:not(#module-content)',
                        remove_list: ["a.github-edit-link"],
                    },
                    /** 模块内容 */
                    { 
                        element: 'h2:not(.button-wrapper)',
                    },
                    { 
                        element: 'div.description-content',
                        remove_list: ["a.github-edit-link"],
                    },
                    { 
                        element: 'h4',
                    },
                    { 
                        element: 'div.embed-responsive',
                        remove_list: ["a.github-edit-link"],
                    },
                ],
                reject_list: [
                    // class .row 均非标题或描述
                    '.row',
                    // 模块详情中移除道场名称
                    'h2.module-dojo'
                ]
            }
        ]   
    },
    // 目录：道场内的模块名
    /* 翻译提示语

    模块名目录翻译任务：输出格式为 `{递增数字序号}.o {中文翻译} {原英文}.md`
    - 此处的 `{}` 仅为占位符边界示意，不包含在输出中
    - 数字序号从1开始
    */
    "pwn.college 道场内模块名称" : {
        // 匹配 `pwn.college/道场` 路径
        url_list: [
            "^pwn\.college/[^/]+/$",
        ],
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
    // 挑战名称与描述
    "CyLab Academy" : {
        url_list: [
            "^learn\.cylabacademy\.org",
        ],
        item_list: [
            {
                root_node: "div#center",
                query_list: [
                    {
                        element: "h2", 
                    },
                    {
                        element: "div.prose",
                    }
                ]
            },
        ],
    },
    // 文档：标题、日期、正文
    "cloudflare" : {
        url_list: ["^developers\.cloudflare\.com"],
        item_list: [
            {
                root_node: "div#_top",
                query_list: [
                    {
                        element: "h1", 
                    },
                    // 导航中的最后更新日期
                    {
                        element: "nav.not-prose > span:nth-child(1)",
                        ser_type: "innerHTML",
                        remove_list: ["svg"],
                    },
                    {
                        element: "article.docs-content",
                        remove_list: [
                            "script",
                            "svg",
                            ".anchor-link",
                            ".nb-code-copy",
                            // 卡片容器的视觉元素
                            "div.pointer-events-none",
                            // 图标
                            "span.border-border"
                        ],
                    }
                ]
            }
        ]
    },
    // 文档：标题、正文、日期
    "mdn" : {
        url_list: ["^developer\.mozilla\.org/en-US"],
        item_list: [
            {
                root_node: "main#content",
                query_list: [
                    {
                        element: "h1", 
                    },
                    {
                        element: "section.content-section",
                    },
                    {
                        element: "p.article-footer__last-modified",
                    }
                ],
                // 浏览器支持
                reject_list: [
                    "section.content-section:has(h2#browser_compatibility)",
                    
                ],
                // 跳过页脚，但之后选择其中的元素
                skip_list: [
                    "section.article-footer",
                ]
            }
        ]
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
 * 包含影子节点的深层克隆：递归调用自身，直到最深孙节点
 * @param {Node} node 
 */
function deep_clone(node) {
    // 浅拷贝根节点
    const root_clone = node.cloneNode(false);
    
    /**
     * 继续深入或直接添加
     * @param {NodeListOf<ChildNode>} child 
     * @param {Node} root_clone 
     */
    function deeper_or_append(child, root_clone) {
        let clone_child = child.nodeType === Node.ELEMENT_NODE
            // 若为元素节点，继续深入
            ? deep_clone(child)
            // 否则直接添加
            : child.cloneNode(true);

        root_clone.append(clone_child);
    }


    // 若作为影子节点容器，添加影子节点子元素
    if(node.shadowRoot){
        for(const shadow_child of node.shadowRoot.childNodes){
            deeper_or_append(shadow_child, root_clone);
        }
    }

    // 添加浅层子节点
    for(const child of node.childNodes){
        // 模仿 `createTreeWalker` 的 `NodeFilter.SHOW_ELEMENT`

        // 若存在占位 `slot`
        if(child.localName === 'slot'){
            // 遍历分配的节点序列，而 slot 本身不计入
            for(const slot_target of child.assignedNodes({ flatten: true})){
                deeper_or_append(slot_target, root_clone);
            }
        
        // 若为普通元素，且并非 slot 的目标元素
        } else if(!child.assignedSlot){
            deeper_or_append(child, root_clone);
        }
    }
       
    // 递归返回后，当前分支已完全拷贝
    return root_clone;
}


/** 
 * 1. 创建深层克隆节点
 * 2. 若存在移除项，在克隆元素中移除
 * 3. 从节点中提取序列化类型并返回
 * @param {Node} node
 * @param {Query} query 
 */
function grep_with_exclusions(node, query) {  
    const remove_list = query.remove_list;
    // 使用配置的序列类型提取，或默认值
    const ser_type = query.ser_type ?? DEFAULT_SER_TYPE;

    // 创建深度克隆节点，扁平化 shadow root（提取子节点）
    const target = deep_clone(node);

    // 若存在排除列表
    if (remove_list !== undefined) {

        // 批量查询，并移除
        const remove_selectors = remove_list.join(',');
        console.log('移除', remove_selectors);
        target.querySelectorAll(remove_selectors).forEach(el => el.remove());
    } 

    // 提取内容
    const grep_data = target[ser_type];
    if (grep_data === undefined) {
        console.info("grep_data undefined");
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
        : window.document.documentElement;
        
    if(!root_node){
        console.info("root_node 无匹配");
        throw new Error(`root_node 无匹配 ${item.root_node}`);
    }

    const query_list = item.query_list;
    // 批量拒绝选择器
    const reject_selecters = item.reject_list?.join(',');
    // 批量跳过选择器
    const skip_selecters = item.skip_list?.join(',');

    /** 
     * 树状向下探索一层：递归调用自身，直到最深孙节点
     * 1. 忽略拒绝子树
     * 2. 忽略跳过节点
     * 3. 匹配时提取并跳过子树
     * @param {Node} node 
     */
    function layer_down(node) {
        // 使用批量拒绝选择器
        if(reject_selecters && node.matches(reject_selecters)){
            console.log("拒绝子树", node);
            // 终止子树探索
            return;
        }
        // 使用批量跳过选择器
        if(skip_selecters && node.matches(skip_selecters)){
            console.log("跳过节点", node);

        }
        // 查看当前元素是否匹配
        else {
            for(const query of query_list){
                if(node.matches(query.element)){

                    console.log("节点匹配", node);
                    const grep_data = grep_with_exclusions(node, query);
                    res_list.push(grep_data);
                    // 匹配后终止当前分支探索
                    return;
                } 
            }
        }

        // 遍历直接子节点，并向下探索一层
        for(const child of flat_direct_child(node)){
            layer_down(child);
        }
    }

    /**
     * 直接子节点列表
     * - 返回数组或迭代器
     * @param {Node} node 
     */
    function* flat_direct_child(node) {

        // const child_list = [];

        // 若作为影子节点容器，添加影子节点子元素
        if(node.shadowRoot){
            // for(const shadow_child of node.shadowRoot.childNodes){
            //     if(shadow_child.nodeType === Node.ELEMENT_NODE){
            //         child_list.push(shadow_child);
            //     }
            // }
            yield* flat_direct_child(node.shadowRoot);
        }

        // 添加浅层子节点
        for(const child of node.childNodes){
            // 模仿 `createTreeWalker` 的 `NodeFilter.SHOW_ELEMENT`

            // 若存在占位 `slot`
            if(child.localName === 'slot'){
                // 遍历分配的节点序列，而 slot 本身不计入
                for(const slot_target of child.assignedNodes({ flatten: true})){
                    if(slot_target.nodeType === Node.ELEMENT_NODE){
                        // child_list.push(slot_target);
                        yield slot_target;
                    }
                }
            
            // 若为普通元素，且并非 slot 的目标元素
            } else if(child.nodeType === Node.ELEMENT_NODE
                && !child.assignedSlot
            ){
                // child_list.push(child);
                yield child;
            }
        }
        // 返回直接节点列表
        // return child_list;
    }

    // 遍历 DOM
    layer_down(root_node);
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

    /* 配置项注册为菜单 */

    // 匹配域名 + 路径
    const cur_url = location.hostname + location.pathname;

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
    main("pwn.college 模块详情");
}
