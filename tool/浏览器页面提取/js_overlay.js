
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

function set_overlay() {
    /** 当前同时作为数据容器，推迟数据对象设置 */

    globalThis.__shadow_container_overlay?.remove();
    /** 创建 shadow 容器 */
    const shadow_container_overlay = document.createElement('div');
    const shadow_root = shadow_container_overlay.attachShadow({mode: 'closed'});

    /** 使用 SVG 命名空间，创建 SVG 元素 */
    const SVG_NS = 'http://www.w3.org/2000/svg';
    const overlay_svg = document.createElementNS(SVG_NS, 'svg');

    Object.assign(overlay_svg.style, {
        // 重置站点、插件样式
        'all': 'revert',
        position: 'fixed',
        'z-index': 2147483647,
        'pointer-events': 'none',
        inset: '0',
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

    /** svg 设置到 shadow root */
    shadow_root.append(overlay_svg);
    document.documentElement.append(shadow_container_overlay);
    globalThis.__shadow_container_overlay = shadow_container_overlay;
    return [shadow_container_overlay, overlay_svg, svg_conf];
}


/**
 * 鼠标移动高亮
 * 1. 注册鼠标移动的事件监听器
 * 2. 得到鼠标事件初始元素
 * 3. 获取其矩形（视口位置、宽高）与 css
 * 4. 应用最上层元素设置到视觉叠加容器
 */

/** 构建 svg path 的长方形 d 字符串 */
function build_d({x, y, width, height}) {
    const cur_d_list = [
        `M${x},${y}`,
        `h${width}`,
        `v${height}`,
        `h${-width}`,
        'z'
    ];
    return cur_d_list.join(' ');
}

/**
 * 更新叠加容器，在鼠标移动事件中回调
 * @param {Event} event 
 */
function update_overlay(top_el, overlay_svg, svg_conf) {
    /** 取最上层元素，及其盒子与属性 */
    
    /** 若无元素，则隐藏并返回 */
    if (!top_el) {
        overlay_svg.style.visibility = 'hidden';
        return;
    /** 否则从隐藏状态恢复：无元素、滚动事件 */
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
    
    const label_y_top = m_pos.y - distance - label_height;
    let label_y = label_y_top
    if (label_y_top < 0) {
        const label_y_bot = m_pos.y + m_pos.height + distance + label_height;
        if(label_y_bot > window.innerHeight) {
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

/**
 * 设置一批监听器
 * - 核心：鼠标移动时更新视觉叠加容器，并应用帧节流
 * - 滚动时隐藏，停止滚动时恢复
 * - 解除器设置到全局，避免库被多次加载时异常
 * @returns {AbortController}
 */
function set_overlay_listener(overlay_svg, svg_conf) {

    globalThis.__overlay_svg_aborter?.abort();
    globalThis.__overlay_svg_aborter = new AbortController();

    const pending = {
        top_el: undefined,
        // 使用 is_pending 记录当前队列状态
        is_pending: false
    };
    
    addEventListener("mousemove", 
        (event) => {
            // 保存最新顶层元素
            pending.top_el = event.composedPath()[0];
            // 帧节流：若被占用，不做任何事；否则进入回调。
            if(pending.is_pending)
                return;

            pending.is_pending = true;
            // 回调函数传入对象，引用最新字段（回调函数中，对象字段引用被推迟）
            requestAnimationFrame(() => {
                update_overlay(pending.top_el, overlay_svg, svg_conf);
                pending.is_pending = false;
            })
            
        },
        {
            signal: globalThis.__overlay_svg_aborter.signal
        }
    );

    /**
     * 滚动时：隐藏视觉叠加容器。
     * 直到鼠标移动事件恢复
     */

    addEventListener("scroll", 
        () => {
            overlay_svg.style.visibility = 'hidden';
        },
        { 
            capture: true,
            signal: globalThis.__overlay_svg_aborter.signal
        }
    );

    /** 返回移除器 */
    return globalThis.__overlay_svg_aborter;
}

function overlay_main() {
    const [shadow_container_overlay, overlay_svg, svg_conf] = set_overlay();
    let aborter = set_overlay_listener(overlay_svg, svg_conf);

    const overlay_control = {
        // 返回清理器：信号移除与变量移除函数
        clean: () => {
            aborter.abort();
            shadow_container_overlay.remove();
        },
        // 返回暂停器：信号移除与隐藏
        pause: () => {
            aborter.abort();
            overlay_svg.style.visibility = 'hidden';
        },
        // 返回恢复器：信号注册
        recover: () => {
            aborter = set_overlay_listener(overlay_svg, svg_conf);
        }
    }

    return overlay_control;
}