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
// @match   https://p.ost2.fyi/*
// @require https://raw.githubusercontent.com/Apkallus/Abzu-Eridu/refs/heads/main/tool/%E6%B5%8F%E8%A7%88%E5%99%A8%E9%A1%B5%E9%9D%A2%E6%8F%90%E5%8F%96/js_popover.js
// ==/UserScript==

/**
 * 仅用于高度结构化站点，当视觉相似但容器风格变化时需修改选择器，或使用范围型提取
 * - 情景：获取 HTML 字符串到 LLM 格式化并翻译
 * - 功能：在基础元素或文档内 -> 查找目标元素 -> 应用排除列表
 */

/**  
 * 类属性注解的自定义类型
 * @typedef {Object} Query
 * @property {string} element - 元素 css 选择器
 * @property {'outerHTML' | 'innerText'} grep_prop - 提取属性类型
 * @property {string[] | undefined} [exclude_list] - 排除元素 css 选择器列表
 */    

/**  
 * @typedef {Object} Content
 * @property {string | undefined} base_element
 * @property {Query[]} query_list
 */ 

/**  
 * @typedef {Object} ConfItem
 * @property {string} hostname
 * @property {Content} conf
 */ 

/** 
 * 配置项
 * 名称第一段应与 URL hostname 相关，并使用小写
 * @type {Object<string, ConfItem[]>}
 */
const conf_dict = {
    /**
     * <div class="jumbotron">
     *      <h1>模块标题</h1>
     * </div>
     * <div class="container">
     *      <div>模块描述（或为空）</div>
     *      <div id="module-content" class="accordion">
     *          模块挑战与描述
     *      </div>
     * </div>
     */
    // 文档：选择模块标题与描述，挑战标题与描述
    "pwn.college 模块详情": {
        hostname: "pwn.college",
        conf: [
            {
                base_element: undefined,
                query_list: [
                    {
                        element: 'h1', 
                        grep_prop: "outerHTML"
                    },
                    // 导航 jumbotron 的后一个兄弟容器 container 
                    // -> 选择第一个子元素、类型为 div 、非模块挑战
                    {
                        element: 'div.jumbotron + div.container > div:first-child:not(#module-content)',
                        grep_prop: "outerHTML",
                        exclude_list: [".github-edit-link"]
                    }
                ]
            },
            {
                base_element: "#module-content",
                query_list: [
                    {
                        element: 'h4',
                        grep_prop: "outerHTML"
                    },
                    {
                        element: '.embed-responsive',
                        grep_prop: "outerHTML",
                        exclude_list: [".github-edit-link"]
                    }
                ]
            },
        ],
    },
    // 目录：选择道场内的模块名
    /* 翻译提示语

    模块名目录翻译任务：输出格式为 `{递增数字序号}.o {中文翻译} {原英文}.md`
    - 此处的 `{}` 仅为占位符边界示意，不包含在输出中
    - 数字序号从1开始
    */
    "pwn.college 道场内模块名称" : {
        hostname: "pwn.college",
        conf: [
            {
                base_element: undefined,
                query_list: [
                    {
                        element: "h4.card-title", 
                        grep_prop: "innerText"
                    }
                ]
            },
        ],
    },
    /* 
    仅测试，可删除

    <h2 class="course-name">
        <span class="course-code">Arch1001_x86-64_Asm</span>
        <span class="course-title">Architecture 1001: x86-64 Assembly</span>
        <span class="course-organization">OpenSecurityTraining2</span>
    </h2>
    */
    "ost2 课程标题" : {
        hostname: "p.ost2.fyi",
        conf: [
            {
                // 选择所有包含课程的标签
                base_element: "h2.course-name",
                // 提取课程名称标签内文本
                query_list: [
                    {
                        element: '.course-title', 
                        grep_prop: "innerText"
                    }
                ]
            },
        ]
    },
}

function main(cur_conf) {

const conf = conf_dict[cur_conf].conf;

/** 
 * 若存在移除项，在克隆元素中移除。若不存在则传递原始元素
 * @param {Node} element
 * @param {Query} query 
 */
function grep_with_exclusions(element, query) {  
    let target = element;
    if (query.exclude_list != undefined) {
        // 创建克隆元素
        target = element.cloneNode(true);
        // 批量查询，并移除
        const selectors = query.exclude_list.join(',');
        console.log('selectors', selectors);
        target.querySelectorAll(selectors).forEach(el => el.remove());
    } 
    // 提取内容
    const grep_data = target[query.grep_prop];
    if (grep_data == undefined) {
        throw new Error(`grep_data undefined ${query.grep_prop}`);
    }
    return grep_data;
}

/** @param {Content[]} content_list */
function do_task(content_list) {
    const res_list = [];
    console.log('content_list: ', content_list);
    for (const content of content_list) {
        console.log('content: ', content);

        // 选择基准元素列表：文档或自定义元素。格式统一为列表
        const base_elements = content.base_element != undefined
            ? document.querySelectorAll(content.base_element)
            : [window.document];

        console.log('base_elements: ', base_elements);

        // 基于基准元素，执行查询
        for (const base_element of base_elements) {
            for (const query of content.query_list) {
                // 查询内容包含：选择元素、提取类型、排除项
                console.log('query: ', query);

                // 选取元素列表
                const elements = base_element.querySelectorAll(query.element);
                console.log('elements: ', elements);
                
                for (const element of elements) {
                    console.log('element: ', element);
                    
                    // 对元素创建克隆。在克隆中移除排除项，返回剩余克隆内容
                    const grep_data = grep_with_exclusions(element, query);
                    console.log('grep_data: ', grep_data);
                    res_list.push(grep_data);
                }
            }
        }
    }
    
    // 提取失败，列表为空
    if (res_list.length === 0) {
        throw new Error(`文本提取失败`);
    }
    return res_list;
}

/** @param {Content[]} content_list */
function task_main(content_list) {

    const res_list = do_task(content_list);
    const res_str = res_list.join('\n');

    console.info('点击页面任意位置以复制');
    // 由于浏览器粘贴板写入需用户交互，此处设置一次性的点击事件监听器，点击任意位置即复制到粘贴板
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

task_main(conf);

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
    main('待设置');
}
