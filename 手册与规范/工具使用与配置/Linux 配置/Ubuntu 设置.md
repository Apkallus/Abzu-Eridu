# Linux - Ubuntu

## ISO 下载

- [Ubuntu 官网下载](https://ubuntu.com/download)
- [清华源下载](https://mirrors.tuna.tsinghua.edu.cn/ubuntu-releases/)

## 软件仓库

- [软件仓库设置为清华源](https://mirrors.tuna.tsinghua.edu.cn/help/ubuntu/)
    - 新版 Ubuntu 已自动设置

添加软件仓库

[python deadsnakes](https://launchpad.net/~deadsnakes/+archive/ubuntu/ppa)

```sh
sudo add-apt-repository ppa:deadsnakes/ppa
sudo apt update
```

## 配置

- 终端首选项配色：GNOME


## 软件

- Gnome Tweaks 工具 `sudo apt install gnome-tweaks` 设置字体与字体缩放
- vscode

## 异常

```sh
# 缺乏依赖项
apt --fix-broken install
````