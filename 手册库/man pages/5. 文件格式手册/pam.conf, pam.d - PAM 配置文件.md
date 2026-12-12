https://man7.org/linux/man-pages/man5/pam.d.5.html

# `pam.conf`, `pam.d` - PAM 配置文件

## 描述

当感知 PAM 的特权授予应用程序启动时，它会激活与 PAM-API 的关联。此激活执行多项任务，最重要的是读取配置文件：`/etc/pam.conf`。或者更优选地，可通过位于 `pam.d` 目录中的各个配置文件来设置配置。该目录的存在将导致 Linux-PAM *忽略* `/etc/pam.conf`。

这些文件列出将执行此服务所需认证任务的 PAM，以及各个 PAM 失败时 PAM-API 的适当行为。

`/etc/pam.conf` 配置文件的语法如下。该文件由一系列规则组成，每条规则通常放在一行上，但可用转义的行尾 `<LF>` 扩展。注释以 `#` 标记开头并延伸到下一个行尾。

每条规则的格式是以空格分隔的标记集合，前三个不区分大小写：

```
service type control module-path module-arguments
```

`/etc/pam.d/` 目录中文件的语法相同，只是缺少 `service` 字段。在这种情况下，`service` 是 `/etc/pam.d/` 目录中文件的名称。此文件名必须为小写。

PAM 的一个重要特性是，可堆叠多条规则，以针对给定认证任务组合多个 PAM 的服务。

`service` 通常是相应应用程序的常见名称：`login` 和 `su` 是很好的例子。服务名 `other` 保留用于给出*默认*规则。只有提及当前服务的行（或缺少此类行时，`other` 条目）才会与给定服务应用程序关联。

`type` 是规则对应的管理组。它用于指定后续模块要与哪个管理组关联。有效条目为：

- `account`  
    此模块类型执行基于非认证的账户管理。通常用于基于一天中的时间、当前可用系统资源（最大用户数）或申请用户的位置（例如仅允许 'root' 在控制台登录）来限制/允许对服务的访问。

- `auth`  
    此模块类型提供认证用户的两个方面。首先，它通过指示应用程序提示用户输入密码或其他识别方式来确认用户是其声称的身份。其次，模块可通过其凭证授予属性授予组成员资格或其他特权。

- `password`  
    此模块类型用于更新与用户关联的认证令牌。通常，每个基于"质询/响应"的认证（auth）类型都有一个模块。

- `session`  
    此模块类型与在用户获得服务之前/之后需要为用户做的事情相关联。这些事情包括记录关于与用户打开/关闭某些数据交换的信息、挂载目录等。

如果上述列表中的 `type` 值前缀 `-` 字符，则如果模块在系统中缺失而无法加载，PAM 库不会记录到系统日志。这特别适用于并非总是安装在系统上且登录会话的正确认证和授权不需要的模块。

第三个字段 `control` 指示模块未成功完成认证任务时 PAM-API 的行为。此控制字段有两种语法：简单语法使用单个简单关键字；较复杂的语法涉及方括号中选择的 `value=action` 对。

对于简单（历史）语法，有效 `control` 值为：

- `required`  
    此类 PAM 的失败最终将导致 PAM-API 返回失败，但仅在调用其余堆叠模块（针对此 `service` 和 `type`）之后。

- `requisite`  
    类似 `required`，但是，在此类模块返回失败的情况下，控制直接返回给应用程序或上级 PAM 栈。返回值与第一个失败的 required 或 requisite 模块关联。注意，此标志可用于防止用户在 unsafe 介质上输入密码的可能性。可以想象此类行为可能告知攻击者系统上的有效账户。应将此可能性与在敌对环境中暴露敏感密码的不可忽视的顾虑相权衡。

- `sufficient`  
    如果此类模块成功且没有先前 `required` 模块失败，PAM 框架立即向应用程序或上级 PAM 栈返回成功，而不调用栈中任何进一步的模块。`sufficient` 模块的失败被忽略，PAM 模块栈的处理不受影响地继续。

- `optional`  
    此模块的成功或失败仅在它是与此 `service`+`type` 关联的栈中唯一模块时才重要。

- `include`  
    包含此控制参数指定的配置文件中给定类型的所有行。

- `substack`  
    包含此控制参数指定的配置文件中给定类型的所有行。这与 `include` 的不同之处在于，子栈中 `done` 和 `die` 动作的求值不会导致跳过整个模块栈的其余部分，而只跳过子栈。子栈中的跳转也不能使求值跳出子栈，当在父栈中执行跳转时，整个子栈计为一个模块。`reset` 动作会将模块栈的状态重置为子栈求值开始时的状态。

对于更复杂的语法，有效 `control` 值具有以下形式：

```
[value1=action1 value2=action2 ...]
```

其中 `valueN` 对应于为该行定义的模块中调用函数的返回码。它从以下之一选择：`success`、`open_err`、`symbol_err`、`service_err`、`system_err`、`buf_err`、`perm_denied`、`auth_err`、`cred_insufficient`、`authinfo_unavail`、`user_unknown`、`maxtries`、`new_authtok_reqd`、`acct_expired`、`session_err`、`cred_unavail`、`cred_expired`、`cred_err`、`no_module_data`、`conv_err`、`authtok_err`、`authtok_recover_err`、`authtok_lock_busy`、`authtok_disable_aging`、`try_again`、`ignore`、`abort`、`authtok_expired`、`module_unknown`、`bad_item`、`conv_again`、`incomplete` 和 `default`。

最后一个 `default` 意味着所有未明确提及的 `valueN`。注意，PAM 错误的完整列表可在 `/usr/include/security/_pam_types.h` 中找到。`actionN` 可采用以下形式之一：

- `ignore`  
    与模块栈一起使用时，模块的返回状态不会影响应用程序获得的返回码。

- `bad`  
    此动作指示返回码应被视为模块失败的指示。如果此模块是栈中第一个失败的模块，其状态值将用于整个栈的状态值。这是所有返回码的默认动作。

- `die`  
    等价于 `bad`，副作用是终止模块栈并立即将 PAM 返回给应用程序。

- `ok`  
    这告诉 PAM，管理员认为此返回码应直接影响完整模块栈的返回码。换句话说，如果栈的先前状态会导致返回 `PAM_SUCCESS`，模块的返回码将覆盖此值。注意，如果栈的先前状态持有指示模块失败的某个值，此 'ok' 值不会用于覆盖该值。

- `done`  
    等价于 `ok`，副作用是终止模块栈并立即将 PAM 返回给应用程序，除非之前有未被忽略的模块失败。

- `N`（无符号整数）  
    跳过栈中接下来的 `N` 个模块。注意不允许 `N` 等于 0，此时将被视为 `ignore`。副作用取决于 PAM 函数调用：对于 `pam_authenticate`、`pam_acct_mgmt`、`pam_chauthtok` 和 `pam_open_session`，为 `ignore`；对于 `pam_setcred` 和 `pam_close_session`，为 `ignore`、`ok` 或 `bad` 之一，取决于模块的返回值。

- `reset`  
    清除模块栈状态的所有记忆，并从下一个堆叠模块重新开始。

如果返回码的动作未通过 `valueN` 标记特别定义，且未指定 `default` 值，则该返回码的动作默认为 `bad`。

四个关键字：`required`、`requisite`、`sufficient` 和 `optional`，在 `[...]` 语法中都有等价表达式。如下：

- `required`  
    ```
    [success=ok new_authtok_reqd=ok ignore=ignore default=bad]
    ```

- `requisite`  
    ```
    [success=ok new_authtok_reqd=ok ignore=ignore default=die]
    ```

- `sufficient`  
    ```
    [success=done new_authtok_reqd=done default=ignore]
    ```

- `optional`  
    ```
    [success=ok new_authtok_reqd=ok default=ignore]
    ```

`module-path` 是应用程序要使用的 PAM 的完整文件名（以 `/` 开头），或从默认模块位置开始的相对路径名：`/lib/security/` 或 `/lib64/security/`，取决于架构。

`module-arguments` 是以空格分隔的标记列表，可用于修改给定 PAM 的特定行为。此类参数将针对每个模块记录。注意，如果希望在参数中包含空格，应用方括号包围该参数。

```
squid auth required pam_mysql.so user=passwd_query passwd=mada \
      db=eminence [query=select user_name from internet_service \
      where user_name='%u' and password=PASSWORD('%p') and \
    service='web_proxy']
```

使用此约定时，可在字符串中包含 `[` 字符，如果希望在字符串中包含 `]` 字符并在参数解析后保留，应使用 `\]`。换句话说：

```
[..[..\]..]    -->   ..[..]..
```

（一个或多个）配置文件中任何格式不正确的行，通常倾向于（为谨慎起见）使认证过程失败。相应的错误通过调用 `syslog(3)` 写入系统日志文件。

比单个配置文件更灵活的是通过 `pam.d` 目录的内容配置 libpam。在这种情况下，目录中填充文件，每个文件的名称等于服务名（小写）：它是命名服务的个人配置文件。

供应商提供的 PAM 配置文件可能安装在系统目录 `/usr/lib/pam.d/` 或可配置的供应商特定目录中，而不是机器配置目录 `/etc/pam.d/`。如果未找到机器配置文件，则使用供应商提供的文件。`/etc/pam.d/` 中的所有文件覆盖其他目录中的同名文件。

`pam.d` 中每个文件的语法类似 `/etc/pam.conf` 文件，由以下形式的行组成：

```
type  control  module-path  module-arguments
```

唯一的区别是不存在服务名。服务名当然是给定配置文件的名称。例如，`/etc/pam.d/login` 包含 `login` 服务的配置。

## 文件

- `/etc/pam.conf`  
    配置文件

- `/etc/pam.d`  
    Linux-PAM 配置目录。通常，如果此目录存在，则忽略 `/etc/pam.conf` 文件。

- `/usr/lib/pam.d`  
    Linux-PAM 供应商配置目录。`/etc/pam.d` 中的文件覆盖此目录中的同名文件。

- `/usr/share/pam/pam.d`  
    额外的 Linux-PAM 供应商配置目录。`/etc/pam.d` 和 `/usr/lib/pam.d` 中的文件覆盖此目录中的同名文件。

## 参见

- `pam(3)`
- `PAM(8)`
- `pam_start(3)`

## 版权页

本页面是 `linux-pam`（Linux 可插拔认证模块）项目的一部分。有关项目的信息可在 <http://www.linux-pam.org/> 找到。如果对本手册页有缺陷报告，参见 <//www.linux-pam.org/>。本页面于 2026-08-04 从项目的上游 Git 仓库 <https://github.com/linux-pam/linux-pam.git> 获取。（当时，仓库中找到的最近提交日期为 2026-07-30。）如果你发现本页面的 HTML 版本存在渲染问题，或认为有更好或更新的页面来源，或对本版权页（其*并非*原始手册页的一部分）中的信息有更正或改进，请发送邮件至 `man-pages@man7.org`。

*Linux-PAM 08/04/2026* `PAM.CONF(5)`