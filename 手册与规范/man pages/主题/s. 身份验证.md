[项目 github doc](https://github.com/linux-pam/linux-pam/tree/master/doc/man)
- 包含源码，如 [pam_permit.c 模块](https://github.com/linux-pam/linux-pam/blob/master/modules/pam_permit/pam_permit.c)

[The Linux-PAM System Administrators' Guide](https://www.chiark.greenend.org.uk/doc/libpam-doc/html/Linux-PAM_SAG.html)

## su - 使用替代用户和组 ID 运行命令

https://www.man7.org/linux/man-pages/man1/su.1.html

此版本的 `su` 使用 PAM 进行身份验证、帐户和会话管理。其他 `su` 实现中的某些配置选项（例如对 `wheel` 组的支持）必须通过 PAM 配置。

`su` 主要面向非特权用户设计；对于特权用户（例如由 `root` 执行的脚本），推荐的解决方案是使用非 set-user-ID 命令 [runuser(1)]，它不需要身份验证并提供单独的 PAM 配置。如果完全不需要 PAM 会话，则推荐的解决方案是使用命令 [setpriv(1)]。
> setpriv 转 euid 到 ruid
> runuser 判断 ruid

注意，在所有情况下，`su` 都使用 PAM（[pam_getenvlist(3)]）进行最终环境修改。诸如 `--login` 和 `--preserve-environment` 等命令行选项会在 PAM 修改环境之前影响环境。

### 文件

- `/etc/pam.d/su`  
  默认 PAM 配置文件


  https://man7.org/linux/man-pages/man5/pam.d.5.html

## pam.conf, pam.d(5) - PAM 配置文件

### 描述

当感知 PAM 的特权授予应用程序启动时，它会激活与 PAM-API 的关联。此激活执行多项任务，最重要的是读取配置文件：`/etc/pam.conf`。或者更优选地，可通过位于 `pam.d` 目录中的各个配置文件来设置配置。该目录的存在将导致 Linux-PAM *忽略* `/etc/pam.conf`。

> 替换 `/etc/pam.d/su` 文件内容即 `su root` 切换到 root 免验证

```log
auth    sufficient    pam_permit.so   
```

> 替换 `/etc/pam.d/common-auth` 文件内容即 PEM 服务免验证（包含 `su` `su -`）

```log
auth    sufficient    pam_permit.so   
```

### 语法

`/etc/pam.conf` 配置文件的语法如下。该文件由一系列规则组成，每条规则通常放在一行上，但可用转义的行尾 `<LF>` 扩展。注释以 `#` 标记开头并延伸到下一个行尾。

每条规则的格式是以空格分隔的标记集合，前三个不区分大小写：

```
service type control module-path module-arguments
```

`/etc/pam.d/` 目录中文件的语法相同，只是缺少 `service` 字段。在这种情况下，`service` 是 `/etc/pam.d/` 目录中文件的名称。此文件名必须为小写。

`type` 是规则对应的管理组。它用于指定后续模块要与哪个管理组关联。有效条目为：

- `account`  
    此模块类型执行基于非认证的账户管理。通常用于基于一天中的时间、当前可用系统资源（最大用户数）或申请用户的位置（例如仅允许 'root' 在控制台登录）来限制/允许对服务的访问。

- `auth`  
    此模块类型提供认证用户的两个方面。首先，它通过指示应用程序提示用户输入密码或其他识别方式来确认用户是其声称的身份。其次，模块可通过其凭证授予属性授予组成员资格或其他特权。
    > 关联 su 用户身份验证，`/etc/pam.d/su`

- `password`  
    此模块类型用于更新与用户关联的认证令牌。通常，每个基于"质询/响应"的认证（auth）类型都有一个模块。

- `session`  
    此模块类型与在用户获得服务之前/之后需要为用户做的事情相关联。这些事情包括记录关于与用户打开/关闭某些数据交换的信息、挂载目录等。

第三个字段 `control` 指示模块未成功完成认证任务时 PAM-API 的行为。此控制字段有两种语法：简单语法使用单个简单关键字；较复杂的语法涉及方括号中选择的 `value=action` 对。

对于简单（历史）语法，有效 `control` 值为：

- `required`  
    此类 PAM 的失败最终将导致 PAM-API 返回失败，但仅在调用其余堆叠模块（针对此 `service` 和 `type`）之后。

- `requisite`  
    类似 `required`，但是，在此类模块返回失败的情况下，控制直接返回给应用程序或上级 PAM 栈。

- `sufficient`  
    如果此类模块成功且没有先前 `required` 模块失败，PAM 框架立即向应用程序或上级 PAM 栈返回成功，而不调用栈中任何进一步的模块。`sufficient` 模块的失败被忽略，PAM 模块栈的处理不受影响地继续。
    > 设置在开头且模块成功即最终成功

- `optional`  
    此模块的成功或失败仅在它是与此 `service`+`type` 关联的栈中唯一模块时才重要。

- `include`  
    包含此控制参数指定的配置文件中给定类型的所有行。

- `substack`  
    包含此控制参数指定的配置文件中给定类型的所有行。这与 `include` 的不同之处在于，子栈中 `done` 和 `die` 动作的求值不会导致跳过整个模块栈的其余部分，而只跳过子栈。`reset` 动作会将模块栈的状态重置为子栈求值开始时的状态。

对于更复杂的语法，有效 `control` 值具有以下形式：

```
[value1=action1 value2=action2 ...]
```

> 略


`module-path` 是应用程序要使用的 PAM 的完整文件名（以 `/` 开头），或从默认模块位置开始的相对路径名：`/lib/security/` 或 `/lib64/security/`，取决于架构。

`module-arguments` 是以空格分隔的标记列表，可用于修改给定 PAM 的特定行为。此类参数将针对每个模块记录。注意，如果希望在参数中包含空格，应用方括号包围该参数。

```
squid auth required pam_mysql.so user=passwd_query passwd=mada \
      db=eminence [query=select user_name from internet_service \
      where user_name='%u' and password=PASSWORD('%p') and \
    service='web_proxy']
```

## 文件

- `/etc/pam.conf`  
    配置文件

- `/etc/pam.d`  
    Linux-PAM 配置目录。通常，如果此目录存在，则忽略 `/etc/pam.conf` 文件。

- `/usr/lib/pam.d`  
    Linux-PAM 供应商配置目录。`/etc/pam.d` 中的文件覆盖此目录中的同名文件。

- `/usr/share/pam/pam.d`  
    额外的 Linux-PAM 供应商配置目录。`/etc/pam.d` 和 `/usr/lib/pam.d` 中的文件覆盖此目录中的同名文件。

## PAM 模块

https://man7.org/linux/man-pages/man8/pam_rootok.8.html

linux 位于 `/lib/x86_64-linux-gnu/security/*`

### `pam_rootok` - 仅授予 root 访问权限

```text
pam_rootok.so [debug]
```

#### 描述

`pam_rootok` 是一个 PAM 模块，如果用户的 `UID` 为 `0`，则认证该用户。以 setuid-root 方式创建的应用程序通常保留用户的 `UID`，但以增强的有效 UID 的权限运行。检查的是真实 `UID`。

#### 选项

- `debug`  
    打印调试信息。

#### 提供的模块类型

提供 `auth`、`account` 和 `password` 模块类型。

#### 返回值

- `PAM_SUCCESS`  
    `UID` 为 `0`。

- `PAM_AUTH_ERR`  
    `UID` **不是** `0`。

#### 示例

对于 `su(1)` 应用程序，历史用法是允许超级用户在不使用密码的情况下采用较低权限用户的身份。要使用 PAM 获得此行为，`/etc/pam.d/su` 配置文件中的相应条目需要以下两行：

```text
# su 认证
# 默认授予 root 访问权限。
auth  sufficient   pam_rootok.so
# 其余用户验证密码
auth  required     pam_unix.so
```


https://www.man7.org/linux/man-pages/man8/pam_permit.8.html

### pam_permit - 允许一切访问的模块

#### 概要

```text
pam_permit.so
```

#### 描述

`pam_permit` 是一个始终允许访问的 PAM 模块。它不做其他任何事情。

在认证的情况下，如果应用程序未设置用户名，则用户名将被设置为 `nobody`。如果此名称未知，许多应用程序和 PAM 模块会陷入混乱。

此模块非常危险。应极其谨慎地使用。

#### 选项

此模块不识别任何选项。

#### 提供的模块类型

提供 `auth`、`account`、`password` 和 `session` 模块类型。

#### 返回值

- `PAM_SUCCESS`  
    此模块始终返回此值。

#### 示例

将以下行添加到其他登录条目中以禁用账户管理，但继续允许用户登录。

```text
account  required  pam_permit.so
```



### `pam_start`, `pam_start_confdir`(3) - 初始化 PAM 事务

https://man7.org/linux/man-pages/man3/pam_start.3.html


```c
#include <security/pam_appl.h>

int pam_start(const char *service_name, const char *user,
              const struct pam_conv *pam_conversation,
              pam_handle_t **pamh);
```

#### 描述

`pam_start` 函数创建 PAM 上下文并启动 PAM 事务。它是应用程序需要调用的第一个 PAM 函数。事务状态完全包含在此句柄标识的结构中，因此可以并行进行多个事务。但不能对同一句柄用于不同事务，每个新上下文都需要一个新句柄。

`service_name` 参数指定要应用的服务名称，将存储为新上下文中的 `PAM_SERVICE` 项。该服务的策略将从文件 `/etc/pam.d/service_name` 读取，或如果该文件不存在，则从 `/etc/pam.conf` 读取。

> `/etc/pam.d/service_name` -> `/etc/pam.d/` 目录 + `service_name` 服务名称

## pam-auth-update(8) - 使用软件包提供的配置档案管理 PAM 配置

https://manpages.debian.org/unstable/libpam-runtime/pam-auth-update.8.en.html


```sh
pam-auth-update [--package [--remove profile [profile...]]] [--force] [--enable profile [profile...]] [--disable profile [profile...]]
```

`pam-auth-update` 是一个实用工具，允许使用 PAM 模块软件包提供的预定义配置档案来配置系统的集中认证策略。

### 文件

- `/etc/pam.d/common-*`  
    PAM 的全局配置，影响所有已安装的服务。
