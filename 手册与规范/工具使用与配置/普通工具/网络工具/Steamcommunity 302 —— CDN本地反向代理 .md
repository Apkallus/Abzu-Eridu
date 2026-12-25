# Steamcommunity 302 —— CDN本地反向代理 

[Steamcommunity 302](https://www.dogfight360.com/blog/18682/)
- 劫持 DNS 到本机导致异常
    - 浏览器同源策略导致异常
    - docker 容器 DNS 解析为本地回环导致异常
        - 宿主机关闭本地反代，或设置容器 hosts

    - cloudflare 的 IP 双栈信息均被 DNS 重定向到 ipv4 地址，导致 ipv6 地址解析为 ipv4
    - cloudflare/google 验证挑战异常
        - 反选验证规则
        
- 添加黑名单规则 
    ```log
    // cloudflare ip 双栈解析
    *.radar.cloudflare.com

    // 可选：cloudflare ip 测速到普通连接而不是优选
    *.turn.cloudflare.com
    
    // 可选：cloudflare 验证挑战
    *.challenges.cloudflare.com
    ```

> CDN 重定向模式在使用 warp 时关闭

## 规则文件

目录下 `S302_rules.ini`

除将对应 CDN CIDR 网段的 DNS 重定向到优选 IP 外，还包括设置域名到非普通 DNS 查询结果的对应 IP
- 使用网站公布的 IP 列表，如 github、微软
- 似乎使用侦察技术获取了 IP 与 host 别名
- 从作者服务器拉取信息


