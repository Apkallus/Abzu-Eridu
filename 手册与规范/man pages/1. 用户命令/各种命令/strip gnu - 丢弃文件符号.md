## 8 `strip`

```sh
strip [-F bfdname |--target=bfdname]
      [-I bfdname |--input-target=bfdname]
      [-O bfdname |--output-target=bfdname]
      [-s|--strip-all]
      [-S|-g|-d|--strip-debug]
      [--strip-dwo]
      [-K symbolname|--keep-symbol=symbolname]
      [-M|--merge-notes][--no-merge-notes]
      [-N symbolname |--strip-symbol=symbolname]
      [-w|--wildcard]
      [-x|--discard-all] [-X |--discard-locals]
      [-R sectionname |--remove-section=sectionname]
      [--keep-section=sectionpattern]
      [--remove-relocations=sectionpattern]
      [--strip-section-headers]
      [-o file] [-p|--preserve-dates]
      [-D|--enable-deterministic-archives]
      [-U|--disable-deterministic-archives]
      [--keep-section-symbols]
      [--keep-file-symbols]
      [--only-keep-debug]
      [--plugin name]
      [-v |--verbose] [-V|--version]
      [--help] [--info]
      objfile...
```

`GNU` `strip` 会丢弃目标文件 `objfile` 中的所有符号。目标文件列表可以包括归档文件。必须至少给出一个目标文件。

`strip` 修改其参数中指定的文件，而不是以不同名称写入修改后的副本。

- 
    ```
    -F bfdname
    --target=bfdname
    ```
    将原始 `objfile` 视为对象代码格式为 `bfdname` 的文件，并以相同格式重写它。有关更多信息，请参见“目标选择”。

- `--help`  
    显示 `strip` 的选项摘要并退出。

- `--info`  
    显示一个列表，列出所有可用的体系结构和对象格式。

- 
    ```
    -I bfdname
    --input-target=bfdname
    ```
    将原始 `objfile` 视为对象代码格式为 `bfdname` 的文件。有关更多信息，请参见“目标选择”。

- 
    ```
    -O bfdname
    --output-target=bfdname
    ```
    用输出格式为 `bfdname` 的文件替换 `objfile`。有关更多信息，请参见“目标选择”。

- 
    ```
    -R sectionname
    --remove-section=sectionname
    ```
    从输出文件中移除名为 `sectionname` 的任何节，此外还会移除原本会被移除的节。此选项可以多次给出。请注意，不当使用此选项可能使输出文件不可用。通配符字符‘`*`’可以放在 `sectionname` 末尾。如果是这样，则任何以 `sectionname` 开头的节都会被移除。

    如果 `sectionpattern` 的第一个字符是感叹号（`!`），则匹配的节不会被移除，即使同一命令行中较早使用的 `--remove-section` 原本会移除它。例如：

    ```
      --remove-section=.text.* --remove-section=!.text.foo
    ```

    将移除所有匹配模式‘`.text.*`’的节，但不会移除节‘`.text.foo`’。

- `--keep-section=sectionpattern`  
    从输出文件中移除节时，保留匹配 `sectionpattern` 的节。

- `--remove-relocations=sectionpattern`  
    从输出文件中移除任何匹配 `sectionpattern` 的节的重定位。此选项可以多次给出。请注意，不当使用此选项可能使输出文件不可用。`sectionpattern` 中接受通配符字符。例如：

    ```
      --remove-relocations=.text.*
    ```

    将移除所有匹配模式‘`.text.*`’的节的重定位。

    如果 `sectionpattern` 的第一个字符是感叹号（`!`），则匹配的节的重定位不会被移除，即使同一命令行中较早使用的 `--remove-relocations` 原本会导致这些重定位被移除。例如：

    ```
      --remove-relocations=.text.* --remove-relocations=!.text.foo
    ```

    将移除所有匹配模式‘`.text.*`’的节的重定位，但不会移除节‘`.text.foo`’的重定位。

- `--strip-section-headers`  
    剥离节头。此选项特定于 ELF 文件。隐含启用 `--strip-all` 和 `--merge-notes`。

- `-s`, `--strip-all`  
    移除所有符号。

- `-g`, `-S`, `-d`, `--strip-debug`  
    仅移除调试符号。

- `--strip-dwo`  
    移除所有 DWARF `.dwo` 节的内容，保留其余调试节和所有符号不变。有关更多信息，请参见 `objcopy` 章节中对此选项的描述。

- `--strip-unneeded`  
    除调试符号和由 `--strip-debug` 剥离的节之外，还移除重定位处理不需要的所有符号。

- 
    ```
    -K symbolname
    --keep-symbol=symbolname
    ```
    剥离符号时，即使符号 `symbolname` 通常会被剥离，也保留该符号。此选项可以多次给出。

- `-M`, `--merge-notes`, `--no-merge-notes`  
    对于 ELF 文件，尝试（或不尝试）通过移除重复的注释来减小任何 `SHT_NOTE` 类型节的大小。默认情况下会尝试进行此缩减，除非正在剥离调试信息或 DWO 信息。

- 
    ```
    -N symbolname
    --strip-symbol=symbolname
    ```
    从源文件中移除符号 `symbolname`。此选项可以多次给出，并且可以与 `-K` 以外的剥离选项组合使用。

- `-o file`  
    将剥离后的输出放入 `file`，而不是替换现有文件。使用此参数时，只能指定一个 `objfile` 参数。

- `-p`, `--preserve-dates`  
    保留文件的访问日期和修改日期。

- `-D`, `--enable-deterministic-archives`  
    以确定性模式操作。复制归档成员并写入归档索引时，将 UID、GID 和时间戳使用零，并对所有文件使用一致的文件模式。

    如果 `binutils` 配置了 `--enable-deterministic-archives`，则此模式默认开启。可使用下面的 `-U` 选项禁用它。

- `-U`, `--disable-deterministic-archives`  
    不以确定性模式操作。这是上面 `-D` 选项的反向操作：复制归档成员并写入归档索引时，使用其实际的 UID、GID、时间戳和文件模式值。

    除非 `binutils` 配置了 `--enable-deterministic-archives`，否则这是默认行为。

- `-w`, `--wildcard`  
    允许在其他命令行选项使用的 `symbolname` 中使用正则表达式。问号（`?`）、星号（`*`）、反斜杠（`\`）和方括号（`[]`）运算符可用于符号名中的任意位置。如果符号名的第一个字符是感叹号（`!`），则该符号的开关含义反转。例如：

    ```
      -w -K !foo -K fo*
    ```

    将导致 `strip` 仅保留以字母 `fo` 开头的符号，但丢弃符号 `foo`。

- `-x`, `--discard-all`  
    移除非全局符号。

- `-X`, `--discard-locals`  
    移除编译器生成的局部符号。（这些符号通常以 `L` 或 `.` 开头。）

- `--keep-section-symbols`  
    剥离文件时（例如使用 `--strip-debug` 或 `--strip-unneeded`），保留任何指定节名的符号，否则这些符号会被剥离。

- `--keep-file-symbols`  
    剥离文件时（例如使用 `--strip-debug` 或 `--strip-unneeded`），保留任何指定源文件名的符号，否则这些符号会被剥离。

- `--only-keep-debug`  
    剥离文件，清空任何不会被 `--strip-debug` 剥离的节的内容，并保持调试节不变。在 ELF 文件中，这还会在输出中保留所有注释节。

    注意——被剥离节的节头会保留，包括其大小，但节的内容会被丢弃。保留节头是为了让其他工具能将调试信息文件与真实可执行文件匹配起来，即使该可执行文件已被重定位到不同的地址空间。

    此选项旨在与 `--add-gnu-debuglink` 配合使用，以创建由两部分组成的可执行文件。一部分是剥离后的二进制文件，它将在 RAM 和发行版中占用更少空间；第二部分是调试信息文件，仅在需要调试能力时才需要。创建这些文件的建议过程如下：

    1. 照常链接可执行文件。假设其名为 `foo`，那么……
    2. 运行 `objcopy --only-keep-debug foo foo.dbg` 创建包含调试信息的文件。
    3. 运行 `strip --strip-debug foo` 创建剥离后的可执行文件。
    4. 运行 `objcopy --add-gnu-debuglink=foo.dbg foo` 将指向调试信息的链接添加到剥离后的可执行文件中。

    注意——选择 `.dbg` 作为调试信息文件的扩展名是任意的。`--only-keep-debug` 步骤也是可选的。也可以改为执行以下操作：

    1. 照常链接可执行文件。
    2. 将 `foo` 复制为 `foo.full`。
    3. 运行 `strip --strip-debug foo`。
    4. 运行 `objcopy --add-gnu-debuglink=foo.full foo`。

    也就是说，`--add-gnu-debuglink` 指向的文件可以是完整可执行文件。它不必是由 `--only-keep-debug` 开关创建的文件。

    注意——此开关仅适用于完全链接的文件。将其用于调试信息可能不完整的目标文件没有意义。此外，`gnu_debuglink` 功能目前仅支持存在一个包含调试信息的文件名，而不支持按每个目标文件一个文件的方式支持多个文件名。

- `--plugin name`  
    加载名为 `name` 的插件，以增加对额外目标类型的支持。仅当工具链在构建时启用了插件支持，此选项才可用。

    如果未提供 `--plugin`，但插件支持已启用，则 `strip` 会按字母顺序遍历 `${libdir}/bfd-plugins` 中的文件，并使用第一个声明该对象的插件。

    请注意，此插件搜索目录不是 `ld` 的 `-plugin` 选项所使用的目录。为了使 `strip` 使用链接器插件，必须将其复制到 `${libdir}/bfd-plugins` 目录中。对于基于 GCC 的编译，链接器插件名为 `liblto_plugin.so.0.0.0`。对于基于 Clang 的编译，其名为 `LLVMgold.so`。GCC 插件始终向后兼容较早版本，因此只需复制最新的一个即可。

- `-V`, `--version`  
    显示 `strip` 的版本号。

- `-v`, `--verbose`  
    详细输出：列出所有已修改的目标文件。对于归档文件，`strip -v` 会列出归档文件的所有成员。