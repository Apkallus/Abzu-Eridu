# 反编译器

## 反编译器分析

Ghidra 反编译器的主要功能是将机器语言指令转换为 `p-code`（见 Ghidra 处理器），然后将 `p-code` 转换为 C，并在 `Decompiler` 窗口中呈现。

简化来看，反编译过程包括三个不同阶段。
1. 使用 `SLEIGH` 规范文件创建 `p-code` 草稿，并推导关联的基本块和流。
2. 消除不需要的内容（如不可达代码），并响应这些更改调整控制流。
3. 添加最后修饰、执行一些最终检查，并在将最终结果呈现到 `Decompiler` 窗口之前，通过美化打印算法处理。

主要要点如下：

- 反编译器是一个分析器。
- 它从二进制文件开始工作并生成 `p-code`。
- 它将 `p-code` 转换为 C。
- `Decompiler` 窗口显示 C 代码及任何关联消息。

### 分析选项

自动分析过程中，有若干分析器与 `Decompiler` 窗口相关。可通过 `Edit -> Tool Options` 菜单管理这些分析器

#### Eliminate unreachable code - 消除不可达代码

从反编译器列表中排除不可达代码。例如，以下 C 函数有两个永远无法满足的条件，使相应条件块不可达：

```c
int demo_unreachable(volatile int a) {
    volatile int b = a ^ a;
  ❶ if (b) {
        printf("This is unreachable\n");
        a += 1;
    }
  ❷ if (a - a > 0) {
        printf("This should be unreachable too\n");
        a += 1;
    } else {
        printf("We should always see this\n");
        a += 2;
    }
    printf("End of demo_unreachable()\n");
    return a;
}
```

此代码以可能不太明显的方式将变量 `b` 初始化为零。测试 `b` 时（❶），其值永远不可能非零，因此相应 `if` 语句的主体永远不会执行。类似地，`a - a` 永远不可能大于零，因此第二个 `if` 语句中的条件（❷）永远不可能求值为真。

选择 `Eliminate unreachable code` 选项时，`Decompiler` 窗口显示警告消息：

```c
/* 警告：移除不可达块 (ram,0x00100777) */
/* 警告：移除不可达块 (ram,0x0010079a) */
int demo_unreachable(int param_1)
{
  puts("We should always see this");
  puts("End of demo_unreachable()");
  return (param_1 + 2);
}
```

这些消息表明已移除不可达代码。

#### Simplify predication - 简化谓词

通过合并共享相同条件的块来优化 `if-else` 块。在以下列表中，前两个 `if` 语句共享相同条件：

```c
int demo_simppred(int a) {
    if (a > 0) {
        printf("A is > 0\n");
    }
    if (a > 0) {
        printf("Yes, A is definitely > 0!\n");
    }
    if (a > 2) {
        printf("A > 2\n");
    }
    return a * 10;
}
```

启用 `Simplify predication` 选项后，反编译器列表显示如下：

```c
int demo_simppred(int param_1)
{
  if (0 < param_1) {
    puts("A is > 0");
    puts("Yes, A is definitely > 0!");
  }
  if (2 < param_1) {
    puts("A > 2");
  }
  return param_1 * 10;
}
```

在此列表中，反编译器已合并这些块。

## 反编译器窗口

`Decompiler` 窗口中显示的函数起初可能不易阅读。若缺少其反编译函数所用数据类型的信息，Ghidra 需要自行推断这些数据类型。因此，反编译器可能过度使用类型转换，如以下示例语句所示：

```c
printf("a=%d, b=%d, c=%d, d=%d, e=%d, f=%d, g=%d\n", (ulong)param_1,
       (ulong)param_2,(ulong)uVar1,(ulong)uVar2,(ulong)(uVar1 + param_1),
       (ulong)(uVar2 * 100),(ulong)uVar4);

uStack44 = *(undefined4 **)(undefined4 **)(iStack24 + 0x10);
```

使用反编译器编辑选项提供更准确类型信息时，会注意到反编译器越来越少依赖类型转换，生成的 C 代码也更易读。在后续示例中，我们将讨论 `Decompiler` 窗口用于清理所生成源代码的一些最有用功能。最终目标是生成可读源代码，使代码行为更易理解。

### 覆盖函数签名

由于 `printf` 接受可变数量参数，可在每个调用位置覆盖函数签名，并（根据格式字符串）指示 `printf` 语句应接受一个整数参数。要进行此更改，右击 `printf` 语句并从上下文菜单选择 `Override Signature`，打开对话框。当然，对于不具有可变数量参数的函数，应更改函数签名，而不是从调用处覆盖它。

### 编辑变量类型和名称

更正函数调用后，可继续通过重命名（热键 `L`）和重新设置类型（热键 `CTRL-L`）参数，依据 `printf` 格式字符串中的名称清理列表。附带说明，格式字符串是有关任何程序中变量类型和用途的极有价值信息来源。

### 高亮切片

假设想知道单个变量如何影响其他变量并受其影响。程序切片是贡献变量值（对于后向切片）或受变量影响（对于前向切片）的语句集合。在漏洞分析场景中，程序切片调查可能从以下问题开始：“我控制此变量；其值在哪里使用？”

Ghidra 右键上下文菜单提供五个选项，用于高亮函数中变量与指令之间的关系。右击反编译器窗口中的变量，可选：

- `Highlight Def-use`  
    高亮函数内该变量的所有使用。（也可用鼠标中键获得相同效果。）

- `Highlight Forward Slice`  
    高亮受所选变量值影响的所有内容。例如，在更新后的反编译中选择变量 `b` 并选择此选项，列表中 `b` 和 `d` 的所有出现都将高亮，因为 `b` 值变化也可能导致 `d` 值变化。

- `Highlight Backward Slice`  
    与前一个选项相反，高亮对特定值有贡献的所有变量。如果右击更新后反编译中最终 `printf` 语句的变量 `e` 并选择此选项，影响 `e` 值的所有变量（此例中为 `e`、`a` 和 `c`）都将高亮。更改 `a` 或 `c` 也可能更改 `e` 值。

- `Highlight Forward Operator Slice`  
    高亮与 `Highlight Forward Slice` 选项关联的整个语句。在更新后的反编译中，如果选择变量 `b` 时使用此选项，所有出现 `b` 或 `d` 的语句都将高亮。

- `Highlight Backward Operator Slice`  
    高亮与 `Highlight Backward Slice` 选项关联的整个语句。在更新后的反编译中，在最终 `printf` 中高亮变量 `e` 时选择此选项，会导致所有出现 `a`、`c` 或 `e` 的语句高亮。

### 非返回函数

通常 Ghidra 可安全假设函数调用返回，因此可将函数调用视为在基本块内表现顺序流。然而，某些函数（如源代码中标记 `noreturn` 关键字或以恶意软件中混淆跳转指令结尾的函数）不返回，Ghidra 可能生成不准确的反汇编或反编译代码。Ghidra 提供三种处理非返回函数的方法：两个非返回函数分析器以及手动编辑函数签名的能力。

#### `Non-Returning Functions - Known` 分析器

基于已知 `noreturn` 函数列表（如 `exit` 和 `abort`）识别非返回函数。Ghidra 默认选择此分析器作为自动分析的一部分，其工作直接：如果函数名出现在列表中，则将该函数标记为非返回，并尽力更正任何关联问题（例如，将关联调用设置为非返回；找到可能需要修复的流）。

#### `Non-Returning Functions - Discovered` 分析器

寻找可能表明函数不返回的线索（例如，调用后紧跟数据或错误指令）。它如何处理信息主要取决于与该分析器关联的三个选项。

1. 第一个选项允许自动创建分析书签，显示在 `Listing` 窗口的书签栏。
2. 第二个选项允许指定阈值，决定是否基于一系列检查将函数指定为非返回，这些检查针对可能表明非返回函数的特征。
3. 最后，复选框决定是否修复关联的流损坏。

#### 手动编辑函数签名

有时 Ghidra 无法识别非返回函数：当完成分析并看到错误书签标记错误指令。若错误指令跟在 `CALL` 后，如

```asm
00100839          CALL       noReturnA
0010083e          ??         FFh
```

那么可能看到关联的后置注释警告，在反编译器窗口中像这样：

```c
noReturnA(1);
/* WARNING: Bad instruction - Truncating control flow here */
halt_baddata();
```

在反编译器窗口中单击函数名（此例中为 `noReturnA`）然后选择 `Edit Function Signature`，将提供修改函数关联属性的选项。

勾选 `No Return` 框将函数标记为非返回。Ghidra 随后在反编译器窗口中插入前置注释（如下），并在 `Listing` 窗口中插入后置注释：

```c
/* WARNING: Subroutine does not return */
noReturnA(1);
```

### 自动创建结构

分析反编译 C 源代码时，可能遇到看起来包含结构字段引用的语句。Ghidra 帮助根据反编译器检测到的关联引用创建结构并填充。

假设源代码定义两个结构类型，然后创建每个的全局实例：

```c
❶ struct s1 {
    int a;
    int b;
    int c;
};

❷ typedef struct s2 {
    int x;
    char y;
    float z;
} s2_type;

struct s1 GLOBAL_S1;
s2_type GLOBAL_S2;
```

结构 ❶ 包含同质元素，另一个结构 ❷ 包含异构类型集合。源代码还包含三个函数，其中一个（`do_struct_demo`）声明每个结构类型的局部实例：

```c
void display_s1(struct s1* s) {
    printf("The fields in s1 = %d, %d, and %d\n", s->a, s->b, s->c);
}

void update_s2(s2_type* s, int v) {
    s->x = v;
    s->y = (char)('A' + v);
    s->z = v * 2.0;
}

void do_struct_demo() {
    s2_type local_s2;
    struct s1 local_s1;

    printf("Enter six ints: ");
    scanf("%d %d %d %d %d %d", (int *)&local_s1, &local_s1.b, &local_s1.c,
        &GLOBAL_S1.a, &GLOBAL_S1.b, &GLOBAL_S1.c);

    printf("You entered: %d and %d\n", local_s1.a, GLOBAL_S1.a);
    display_s1(&local_s1);
    display_s1(&GLOBAL_S1);

    update_s2(&local_s2, local_s1.a);
}
```

**`do_struct_demo` 的初始反编译**

```c
void do_struct_demo(void)
{
  uint local_20;
  undefined1 local_1c[4];
  undefined1 local_18[4];
  undefined1 local_14[12];

  printf("Enter six ints: ");
  __isoc99_scanf("%d %d %d %d %d %d",&local_20,local_1c,local_18,
                 &GLOBAL_S1,&DAT_0030101c,&DAT_00301020);
  printf("You entered: %d and %d\n",(ulong)local_20,(ulong)GLOBAL_S1);
❶ display_s1(&local_20);
❷ display_s1(&GLOBAL_S1);
  update_s2(local_14,local_20);
  return;
}
```

通过双击反编译器窗口中的任一处函数调用 ❶ ❷ 导航到 `display_s1` 函数，得到：

```c
void display_s1(uint *param_1)
{
  printf("The fields in s1 = %d, %d, and %d\n", (ulong)*param_1,
      (ulong)param_1[1],(ulong)param_1[2]);
  return;
}
```

因为怀疑 `display_s1` 的参数可能是结构指针，可要求 Ghidra 自动创建结构：右击函数参数列表中的 `param_1`，从上下文菜单选择 `Auto Create Structure`。

作为响应，Ghidra 跟踪 `param_1` 的所有使用，将指针对其执行的所有算术视为引用结构成员，并自动创建新结构类型，在每个引用偏移处包含字段。这会改变反编译器列表中的一些内容：

```c
void display_s1(astruct *param_1)
{
  printf("The fields in s1 = %d, %d, and %d\n",(ulong)param_1->field_0x0,
      (ulong)param_1->field_0x4,(ulong)param_1->field_0x8);
  return;
}
```

参数类型已更改，现为 `astruct*`，对 `printf` 的调用现在包含字段引用。新类型也已添加到 `Data Type Manager`，悬停在结构名上显示字段定义。

可通过右键上下文菜单中的 `Retype Variable` 选项将 `GLOBAL_S1` 类型更新为 `astruct`。以下列表显示结果：

```c
void do_struct_demo(void)
{
❶ astruct local_20;
  undefined1 local_14[12];

  printf("Enter six ints: ");
❷ __isoc99_scanf("%d %d %d %d %d %d",&local_20,&local_20.field1_0x4,
❸ &local_20.field2_0x8,&GLOBAL_S1,0x30101c,0x301020);

  printf("You entered: %d and %d\n",(ulong)local_20.field0_0x0,
❹ (ulong)GLOBAL_S1.field0_0x0);

  display_s1(&local_20);
  display_s1(&GLOBAL_S1);
  update_s2(local_14,local_20.field0_0x0);
  return;
}
```

将此列表与初始反编译比较，显示 `local_20` 类型修改 ❶，以及 `local_20` ❷ ❸ 和 `GLOBAL_S1` ❹ 的字段引用添加。

让我们将焦点转向第三个函数 `update_s2` 的反编译。

**`update_s2` 的初始反编译**

```c
void update_s2(int *param_1,int param_2)
{
  *param_1 = param_2;
  *(char *)(param_1 + 1) = (char)param_2 + 'A';
  param_1[2] = (int)((float)param_2 + (float)param_2);
  return;
}
```

可使用之前的方法为 `param_1` 自动创建结构。只需右击函数中的 `param_1`，从上下文菜单选择 `Auto Create Structure`：

```c
void update_s2(astruct_1 *param_1,int param_2)
{
  param_1->field0_0x0 = param_2;
  param_1->field1_0x4 = (char)param_2 + 'A';
  param_1->field5_0x8 = (float)param_2 + (float)param_2;
  return;
}
```

`Data Type Manager` 现在有与此文件关联的第二个结构定义。

此结构有一个 `int`、一个 `char`、三个未定义字节（可能由编译器插入的填充）和一个 `float`。要编辑结构，右击 `astruct_1` 并从上下文菜单选择 `Edit`，打开 `Structure Editor` 窗口。如果选择将 `int` 字段命名为 `x`，`char` 字段命名为 `y`，`float` 字段命名为 `z`，然后保存更改，新字段名将反映在反编译器列表中：

```c
void update_s2(astruct_1 *param_1,int param_2)
{
  param_1->x = param_2;
  param_1->y = (char)param_2 + 'A';
  param_1->z = (float)param_2 + (float)param_2;
  return;
}
```
