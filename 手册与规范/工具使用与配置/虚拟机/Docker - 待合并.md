# Docker

[Docker Desktop 下载](https://www.docker.com/products/docker-desktop/)
- 遇到 WSL 依赖项下载缓慢`wsl --install`时，访问其Github项目，使用 [Github加速网站](https://github.akams.cn/)下载 .msi 安装文件

`docker pull` 下载容器时网络异常
1. 访问[镜像检测项目](https://github.com/dongyubin/DockerHub)获得最新可用镜像
2. 在 Docker 设置中选择 Docker Engine 项，在 json 中添加获得的镜像地址：
    ```json
    "registry-mirrors": [
        "https://docker.1ms.run",
        "https://docker.xuanyuan.me",
        "https://dockerproxy.com",
        "https://proxy.vvvv.ee",
        "https://dockerproxy.link",
        "https://docker.jiaxin.site",
        "https://registry.cyou",
        "https://free.hubfast.cn"
    ]
    ```
    - 或单次指定镜像源 
        ```sh
        docker pull 镜像端点/library/容器名:版本
        docker pull docker.1ms.run/library/mysql:5.7
        ```
        - 此时容器名为镜像端点，可使用 `docker tag` 设置别名

> 虽然各种工具可能有其对应的版本控制工具，然而操作系统/软件包等组件之间仍可能出现各种异常。使用旧版程序的最简单方式即为安装对应容器

概念
- Docker 通过读取 Dockerfile 中的指令来构建镜像。
- 使用 Docker Compose，您可以使用 YAML 配置文件（称为 Compose 文件 ）来配置应用程序的服务，然后使用 Compose CLI 从配置中创建和启动所有服务。
    - Compose 文件的默认路径是 compose.yaml （首选）或位于工作目录中的 compose.yml 。为了向后兼容早期版本，Compose 还支持 docker-compose.yaml 和 docker-compose.yml 。如果这两个文件都存在，Compose 会优先使用标准的 compose.yaml 文件。

命令
    <https://docs.docker.com/reference/cli/docker/container/>
- docker run
    - `-d` 后台运行
    - `--name 容器名称`
    - `--restart=always` 配置重启
    - `-p 宿主机端口:容器端口` 端口映射
    - `-v 宿主机路径:容器路径` 文件映射
    - `-w 工作目录` 设置工作目录
- 查看容器名称/ID `docker ps`
- docker-compose build 建立容器镜像
- docker-compose up 启动容器
- docker-compose down 关闭容器
- docker volume 共享目录
- `docker image tag SOURCE_IMAGE[:TAG] TARGET_IMAGE[:TAG]`
    设置容器别名

容器重启
- 设置 docker 桌面版开机自启
- 设置 `com.docker.service` 服务自动启动
- 若未设置，则更新容器重启策略 `docker update --restart=always`
