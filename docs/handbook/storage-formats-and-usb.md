---
title: "GB、GiB 与 USB 接口"
description: "分清十进制与二进制容量单位，并了解常见 USB 与雷电版本的速率、命名与兼容性。"
doc_id: 01m99pjvkt3y581rq9jvgm89th
owners: [maintenance-team]
tags:
  - 存储
  - 接口
updated: 2026-12-07
---

# GB、GiB 与 USB 接口

## GB 和 GiB

U 盘和硬盘标称的容量与操作系统中显示的容量常有差异，主要原因是厂商按十进制单位标注容量，而操作系统常用二进制单位显示。下面分别说明这两套单位。

GB（Gigabyte，吉字节）是十进制的信息计量单位，常用于标注硬盘、U 盘等存储设备的容量。

**1 GB = 1,000 MB = 1,000,000 KB = 1,000,000,000 B。**

GiB（Gibibyte）是二进制计量单位。IEC 于 20 世纪 90 年代末提出 KiB、MiB、GiB 等二进制前缀，后来收录于 IEC 80000-13:2008 标准，用来明确表示以 1024 为进位的数据量。**1 GiB = 1024 MiB，1 MiB = 1024 KiB**。例如，标称 256 GB（2560 亿字节）的 U 盘按二进制单位显示约为 238 GiB；容量越大，两套单位的差值越明显。

## USB 与雷电接口

挑选 U 盘时，除了容量，还要关注接口的数据传输速率。

USB 2.0 的理论最高速率为 480 Mbps，USB 3.0（现称 USB 3.2 Gen 1）为 5 Gbps，USB 3.0 设备可以接在 USB 2.0 接口上使用。要达到某一档速率，需要**主机接口、线缆和设备都支持**该速率，实际速度还受存储设备本身性能影响。

常见 USB 与雷电版本的理论速率如下：

| 版本 | 常见旧称 | 最高速率 | 常见接口 |
| --- | --- | --- | --- |
| USB 2.0 | Hi-Speed USB | 480 Mbps | Type-A、Micro-B、Type-C |
| USB 3.2 Gen 1 | USB 3.0、USB 3.1 Gen 1 | 5 Gbps | Type-A、Type-C |
| USB 3.2 Gen 2 | USB 3.1 Gen 2 | 10 Gbps | Type-A、Type-C |
| USB 3.2 Gen 2x2 | — | 20 Gbps | Type-C |
| USB4 | — | 40 Gbps | Type-C |
| USB4 Version 2.0 | — | 80 Gbps | Type-C |
| 雷电（Thunderbolt） | — | 10 Gbps | Mini DisplayPort |
| 雷电 2 | — | 20 Gbps | Mini DisplayPort |
| 雷电 3 | — | 40 Gbps | USB Type-C |
| 雷电 4 | — | 40 Gbps | USB Type-C |
| 雷电 5 | — | 80 Gbps，带宽增强模式 120 Gbps | USB Type-C |

USB-IF 也建议直接按速率称呼产品，如 USB 5Gbps、USB 10Gbps。雷电 3 起采用 USB Type-C 接口并兼容 USB 设备；USB4 规范以雷电 3 协议为基础，因此两者的接口与线缆常有重叠。雷电 5 的 120 Gbps 用于带宽增强模式，主要面向多屏与显示输出。

例如，把 USB 2.0 的 U 盘接在 USB 3.0 接口上，速度由 U 盘决定；把 USB 3.0 的 U 盘接在 USB 2.0 接口上，速度由接口决定。**整条链路按其中最低的一档速率工作**。

选购和连接设备时，可以通过接口外观、触点和标志初步判断速率，最终以产品标注为准。

### 外观

部分 5 Gbps 的 USB Type-A 接口采用蓝色舌片，USB 2.0 接口常见黑色或白色。配色由厂商约定，同一颜色可能对应不同速率。但随着USB 3.0 及更高等级协议的普及，这种区分方式已经成为时代的眼泪。

![USB Type-A 接口外观对比](../images/manual/pdf-p211-i00.jpg)

### 引脚

USB 2.0 的标准 Type-A 接头有 4 个触点。5 Gbps 的 USB 3.0 Type-A 接头在其后方增加 5 个触点，共 9 个；前 4 个触点的位置与定义保持一致，用于兼容 USB 2.0 设备。

### 标志

5 Gbps 及以上的设备常带 SuperSpeed 标志，写作 SS；10 Gbps 标为 SS 与 10，20 Gbps 标为 SS 与 20，USB4 设备标有 USB4 及速率数字。**接口形状与速率相互独立**：USB Type-C 描述的是连接器形状，同样可能对应 USB 2.0 或 USB4。

![USB 标志与 SuperSpeed 标志](../images/manual/pdf-p212-i00.jpg)
