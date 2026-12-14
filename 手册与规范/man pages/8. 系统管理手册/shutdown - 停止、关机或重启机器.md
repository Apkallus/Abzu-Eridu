https://www.man7.org/linux/man-pages/man8/shutdown.8.html

# `shutdown(8)` — Linux 手册页

## 名称

`shutdown` - 停止、关机或重启机器

## 概要

```sh
shutdown [OPTIONS...] [TIME] [WALL...]
```

## 描述

`shutdown` 可用于停止、关机或重启机器。

第一个参数可以是时间字符串（通常为 `"now"`）。可选地，其后可以跟一条 wall 消息，在系统关闭前发送给所有已登录用户。

时间字符串可以采用 `"hh:mm"` 格式，以 24 小时制指定执行关机的时间（小时/分钟）。也可以采用 `"+m"` 语法，表示从当前时刻起的指定分钟数 `m`。`"now"` 是 `"+0"` 的别名，即立即触发关机。如果未指定时间参数，则隐含为 `"+1"`。

时间字符串指定关机可能发生的最早时间点；它只是一个下界：关机会尽快执行，但不会早于指定时间。指定一个已经过去的时间（例如今天较早的 `"hh:mm"` 时间）不是错误，并会导致立即关机。详情请参见“systemctl(1)”中关于 `--when=` 的讨论。

请注意，要指定 wall 消息，也必须指定时间参数。

如果使用了时间参数，则在系统关闭前 5 分钟会创建 `/run/nologin` 文件，以确保不再允许后续登录。

## 选项

可识别以下选项：

- `--help`  
    打印简短帮助文本并退出。

- `-H`, `--halt`  
    停止机器。

- `-P`, `--poweroff`  
    关闭机器电源（默认）。

- `-r`, `--reboot`  
    重启机器。

- `-h`  
    与 `--poweroff` 相同，但不会覆盖要执行的动作（如果该动作是 `halt`）。例如，`shutdown --reboot -h` 表示 `poweroff`，而 `shutdown --halt -h` 表示 `halt`。

- `-k`  
    不停止、关机或重启，只写出 wall 消息。

- `--no-wall`  
    在停止、关机或重启前不发送 wall 消息。

- `-c`  
    取消待执行的关机。这可用于取消使用非 `"+0"` 或 `"now"` 时间参数调用 `shutdown` 所产生的效果。

- `--show`  
    显示待执行的关机动作和时间（如果有）。

    在版本 250 中添加。

## 退出状态

成功时返回 0，否则返回非零失败代码。

## 兼容性

先前 init 系统（包括 `sysvinit`）中的 `shutdown` 命令默认进入单用户模式，而不是关闭机器电源。要切换到单用户模式，请改用 `systemctl rescue`。

## 另请参见

“systemd(1)”、“systemctl(1)”、“halt(8)”、“wall(1)”

## 尾注

本页是 *systemd*（systemd 系统和服务管理器）项目的一部分。项目信息可在 ⟨<http://www.freedesktop.org/wiki/Software/systemd>⟩ 找到。如果对本手册页有错误报告，请参见 ⟨<http://www.freedesktop.org/wiki/Software/systemd/#bugreports>⟩。本页于 2026-12-13 从项目的上游 Git 仓库 ⟨<https://github.com/systemd/systemd.git>⟩ 获取。（当时，仓库中找到的最新提交日期为 2026-12-13。）如果你发现本页的 HTML 版本存在渲染问题，或认为存在更好或更新的页面来源，或对 COLOPHON 中的信息有更正或改进（*并非*原始手册页的一部分），请发送邮件至 man-pages@man7.org。

systemd 263~rc3 SHUTDOWN(8)