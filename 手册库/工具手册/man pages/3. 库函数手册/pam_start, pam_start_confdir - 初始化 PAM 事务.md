https://man7.org/linux/man-pages/man3/pam_start.3.html

# `pam_start`, `pam_start_confdir` - 初始化 PAM 事务

## 概要

```c
#include <security/pam_appl.h>

int pam_start(const char *service_name, const char *user,
              const struct pam_conv *pam_conversation,
              pam_handle_t **pamh);

int pam_start_confdir(const char *service_name, const char *user,
                      const struct pam_conv *pam_conversation,
                      const char *confdir, pam_handle_t **pamh);
```

## 描述

`pam_start` 函数创建 PAM 上下文并启动 PAM 事务。它是应用程序需要调用的第一个 PAM 函数。事务状态完全包含在此句柄标识的结构中，因此可以并行进行多个事务。但不能对同一句柄用于不同事务，每个新上下文都需要一个新句柄。

`service_name` 参数指定要应用的服务名称，将存储为新上下文中的 `PAM_SERVICE` 项。该服务的策略将从文件 `/etc/pam.d/service_name` 读取，或如果该文件不存在，则从 `/etc/pam.conf` 读取。

`user` 参数可指定目标用户的名称，将存储为 `PAM_USER` 项。如果参数为 `NULL`，模块在必要时必须询问此项。

`pam_conversation` 参数指向描述要使用的会话函数的 `struct pam_conv`。应用程序必须提供此参数，以便已加载模块与应用程序之间直接通信。

成功返回（`PAM_SUCCESS`）后，`pamh` 的内容是一个句柄，包含用于后续调用 PAM 函数的 PAM 上下文。在错误情况下，`pamh` 的内容未定义。

`pam_handle_t` 是不透明结构，应用程序不应尝试直接探查其信息。相反，PAM 库提供函数 `pam_set_item(3)` 和 `pam_get_item(3)`。在之前未对其调用 `pam_end` 的情况下，PAM 句柄不能同时用于多个认证。

`pam_start_confdir` 函数的行为类似 `pam_start` 函数，但它还允许设置 `confdir` 参数，其值为目录路径，用于覆盖服务策略文件的默认路径（`/etc/pam.d`）。如果 `confdir` 为 `NULL`，该函数的工作方式与 `pam_start` 完全相同。

## 返回值

- `PAM_ABORT`  
    一般性失败。

- `PAM_BUF_ERR`  
    内存缓冲区错误。

- `PAM_SUCCESS`  
    事务成功启动。

- `PAM_SYSTEM_ERR`  
    系统错误，例如提交了 NULL 指针而不是数据指针。

## 参见

- `pam_get_data(3)`
- `pam_set_data(3)`
- `pam_end(3)`
- `pam_strerror(3)`

## 版权页

本页面是 `linux-pam`（Linux 可插拔认证模块）项目的一部分。有关项目的信息可在 <http://www.linux-pam.org/> 找到。如果对本手册页有缺陷报告，参见 <//www.linux-pam.org/>。本页面于 2026-08-04 从项目的上游 Git 仓库 <https://github.com/linux-pam/linux-pam.git> 获取。（当时，仓库中找到的最近提交日期为 2026-07-30。）如果你发现本页面的 HTML 版本存在渲染问题，或认为有更好或更新的页面来源，或对本版权页（其*并非*原始手册页的一部分）中的信息有更正或改进，请发送邮件至 `man-pages@man7.org`。

*Linux-PAM 08/04/2026* `PAM_START(3)`