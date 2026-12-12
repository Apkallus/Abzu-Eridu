https://gcc.gnu.org/onlinedocs/cpp

## 使用

```sh
# 查找头文件定义的常量
grep -r -n --include='*.h' SOCK_STREAM /usr/include/
```

## 2

### 2.3 搜索路径

默认情况下，预处理器对于指令 `#include "file"` 的引号形式所包含的头文件，首先相对于当前文件所在目录查找，然后在预配置的标准系统目录列表中查找。例如，如果 `/usr/include/sys/stat.h` 包含 `#include "types.h"`，GCC 会首先在 `/usr/include/sys` 中查找 `types.h`，然后在其通常的搜索路径中查找。

对于尖括号形式 `#include <file>`，预处理器的默认行为是仅在标准系统目录中查找。确切的搜索目录列表取决于目标系统、GCC 的配置方式以及安装位置。你可以通过使用 `-v` 选项调用 CPP 来查找你的 CPP 版本的默认搜索目录列表。例如，

```sh
cpp -v /dev/null -o /dev/null
```