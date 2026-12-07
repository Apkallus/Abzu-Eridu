# cyber 英文 SRT 字幕文件 ASR 修正与润色翻译任务

## 原始格式示例

```srt
1
00:00:00,160 --> 00:00:04,040
all right hey folks in this video we're

2
00:00:02,440 --> 00:00:05,879
going to be continuing talking about

3
00:00:04,040 --> 00:00:09,160
access control and specifically we're

4
00:00:05,879 --> 00:00:12,080
going to dig into how do we model access

5
00:00:09,160 --> 00:00:14,320
control um and so you may before you get

6
00:00:12,080 --> 00:00:16,000
super scared this going to be very quick

7
00:00:14,320 --> 00:00:18,720
and it's going to be a little more high

8
00:00:16,000 --> 00:00:21,880
level and theoretical but the point is

9
00:00:18,720 --> 00:00:24,320
what we want to do is is how do we think

10
00:00:21,880 --> 00:00:26,240
about access control and how do we be

11
00:00:24,320 --> 00:00:28,679
able to model that specifically so that

12
00:00:26,240 --> 00:00:31,160
we can reason about hey is our system

13
00:00:28,679 --> 00:00:33,360
secure does our system system properly

14
00:00:31,160 --> 00:00:35,840
Implement that authorization policy that

15
00:00:33,360 --> 00:00:37,879
we have in the access control mechanism

16
00:00:35,840 --> 00:00:40,520
itself so specifically we're going to

17
00:00:37,879 --> 00:00:42,399
get into how to model Access Control

18
00:00:40,520 --> 00:00:44,960
there's going to be some you know

19
00:00:42,399 --> 00:00:46,920
mathematical symbols I swear it's not

20
00:00:44,960 --> 00:00:50,280
crazy all we're talking about is like

21
00:00:46,920 --> 00:00:52,000
sets and and just things and this is

22
00:00:50,280 --> 00:00:55,000
going to be very generic so that we can

23
00:00:52,000 --> 00:00:56,600
a understand how access control works

24
00:00:55,000 --> 00:00:58,719
how to think about access controls and

25
00:00:56,600 --> 00:01:00,039
then as we get into in the next video

26
00:00:58,719 --> 00:01:01,719
we're going to be looking at how to

27
00:01:00,039 --> 00:01:03,960
systems actually Implement that and of

28
00:01:01,719 --> 00:01:07,080
course we're interested in a how systems

29
00:01:03,960 --> 00:01:08,880
implement it so B we can attack it so

```

原始格式说明
- `1` 字幕段序列
- `00:00:00,600 --> 00:00:05,160` 时间轴  
    - 时间轴的 `start --> end`，前一个字幕段的 `end` 与后一个字幕段的 `start` 重叠时，效果为同时显示两个字幕段
    - 格式 `HH:MM:SS,mmm --> HH:MM:SS,mmm`

- `all right hey folks in this video we're` 字幕文本

## 工作流

输入：
- 英文 SRT

两种任务模式，最终输出步骤中的两种互斥任务分支：
- “中文半成品任务分支”  
    润色翻译后的中文半成品文本与分段

- “中文 SRT 任务分支”  
    润色翻译后的中文 SRT

步骤：
1. 内部逻辑步骤1：
    - 原字幕为 ASR 识别：允许修正错误文本。例：  
        - `pone tools` → `pwntools`
        - `ASKI chart` → `ASCII chart`
        - `percent to zero` -> `percent 20`

    - 有限省略：
        - 填充词。例：  
            - `um`, `uh`, `you know`

        - 重复词、卡顿，去重保留一次。例：  
            - `the the` -> `the`
            - `we we` -> `we`

        - 交互标记。例：  
            - `right?`, `okay?`, `you see?`

        - 话语连接词、话题切换。例：
            - `anyway`, `basically`, `now`

2. 内部逻辑步骤2：润色翻译到中文
    - 专有名词保留英文不翻译。例：  
        - `flag`、`tcache`、`ROP`

    - 对于元话语框架标记，允许转换语法范畴
        - 假设、例示框架标记（按语境选择）。例：  
            - `let's say` -> `假设`
            - `what if` -> `如果`, `例如`
            - `for example`, `say` → `比如`

        - 指代-重述框架标记。例：  
            - `what I mean by that is` → `即`
            - `the thing that's different is` → `区别是`
            - `there's this notion of` → `这就是`

3. 最终输出步骤：将逻辑步骤2的中文文本拆分为中文段
    - 拆分位置：优先在句号、分号、逗号等位置切分，其次在语义转折词（例，`但`、`例如`、`另一方面`）处切分。
    - 拆分长度：每个中文段不超过 2行，每行字符总宽度不超过 60（全角2、半角1）。
    - 对于跨句英文段，归属到拥有更多词数的段。若相近，则优先下一句开头，而非上一句结尾。启发型示例：

        ```
        20
        00:00:44,960 --> 00:00:50,280
        crazy all we're talking about is like
        ```
        - 跨句为段 19 的 `... crazy` 与段 20 的 `all we're talking about is like`，归到拥有更多词数的段 20，而不是作为前一段的末尾。

    - 中文半成品任务分支 - 段映射：每段标注中文段到英文范围的段编号映射，供下一阶段或用户代码使用。分段映射，确保映射连续覆盖到最后一段。
        - 映射格式：
            ```
            SEG中文段 EN英文范围
            中文文本
            
            ```

        - 示例：
            ```
            SEG1 EN1-4
            大家好。本视频继续讲访问控制，
            具体将深入探讨如何对访问控制建模。

            ```
            
        - `SEG` 编号连续
        - `EN` 范围连续覆盖、不漏段
        - 若存在中文段与英文范围的1对1映射，例如：中文段 9，英文范围仅单段 17；标记为 `SEG9 EN17-17`

    - 中文 SRT 任务分支 - 时间轴映射：中文段映射到英文段范围

        - 示例
            ```srt
            1
            00:00:00,160 --> 00:00:09,160
            大家好。本视频继续讲访问控制，
            具体将深入探讨如何对访问控制建模。

            ```

## 中文半成品格式示例

```text
SEG1 EN1-4
大家好。本视频继续讲访问控制，
具体将深入探讨如何对访问控制建模。

SEG2 EN5-8
先别害怕，这部分很快，
也会更偏高层、偏理论一些。但重点是：

SEG3 EN9-11
我们该怎么思考访问控制、怎么对它建模，

SEG4 EN12-15
以便推理：我们的系统是否安全，
是否正确实现了访问控制机制中的授权策略。

SEG5 EN16-19
具体来说，我们会讲如何建模访问控制。
会有一些数学符号，我保证不会太夸张。

SEG6 EN20-24
讲的都是集合之类的东西，非常通用，
便于理解访问控制如何运作、如何思考访问控制。

SEG7 EN25-29
下个视频会看系统实际是怎么实现的；
我们之所以关心实现，是为了能攻击它。
```

## 中文 SRT 格式示例

```srt
1
00:00:00,160 --> 00:00:09,160
大家好。本视频继续讲访问控制，
具体将深入探讨如何对访问控制建模。

2
00:00:09,160 --> 00:00:18,720
先别害怕，这部分很快，
也会更偏高层、偏理论一些。但重点是：

3
00:00:18,720 --> 00:00:26,240
我们该怎么思考访问控制、怎么对它建模，

4
00:00:26,240 --> 00:00:35,840
以便推理：我们的系统是否安全，
是否正确实现了访问控制机制中的授权策略。

5
00:00:35,840 --> 00:00:44,960
具体来说，我们会讲如何建模访问控制。
会有一些数学符号，我保证不会太夸张。

6
00:00:44,960 --> 00:00:56,600
讲的都是集合之类的东西，非常通用，
便于理解访问控制如何运作、如何思考访问控制。

7
00:00:56,600 --> 00:01:08,880
下个视频会看系统实际是怎么实现的；
我们之所以关心实现，是为了能攻击它。
```

