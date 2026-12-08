---
title: 阅读路径
description: 把全站文章按学习顺序串成一条线，像课程一样从上往下读。
doc_id: 01m99pjvm3rcsxdgpgmky1d5dj
owners: [maintenance-team]
tags:
  - 站点导航
updated: 2026-12-08
---

# 阅读路径

<div class="fy-path-hero" markdown>
<p class="fy-path-hero__kicker">READING PATH</p>

这里的文章大多出自飞扬历年的维修手册，单篇都能独立查阅，但散着读容易不知道从何下手。

**阅读路径**把全站所有文章排成一条线：先认识硬件，再学开机排障和装系统，然后是网络和日常维护，最后留了几篇进阶内容。

第一次来，或者想系统补一遍基础，就从下面的按钮开始；电脑正出着问题、急着找答案的话，请参阅[故障速查](handbook/index.md)。

[开始阅读 →](handbook/computing-basics.md?path=1){ .md-button .md-button--primary }
</div>

---

## 01　基础篇 { .fy-stage-heading }

> 读完这一段，你能认出电脑各部件，理解文件、分区和容量单位，并了解不同操作系统的定位。

1. [计算机工作方式与设备形态](handbook/computing-basics.md) — 电脑如何按指令工作，常见形态有哪些
2. [核心硬件与接口识别](handbook/hardware-components.md) — CPU、内存、主板和接口怎么看
3. [显示器、键盘、鼠标与机身材料](handbook/peripherals-and-display.md) — 外设参数与机身材料怎么选
4. [磁盘物理结构与分区表](handbook/disk-structure.md) — 磁道、扇区、MBR 与 GPT 的关系
5. [文件系统、分区与 SSD 使用](handbook/file-systems-partitions.md) — NTFS、FAT32、exFAT 与 4K 对齐
6. [GB、GiB 与 USB 接口](handbook/storage-formats-and-usb.md) — 容量差异、USB 与雷电速率
7. [认识 Windows、macOS 和 Linux](software/operating-systems.md) — 三大系统的定位与系统移植项目

## 02　启动与系统篇 { .fy-stage-heading }

> 读完这一段，你能解释开机过程，处理常见启动故障，并完成系统安装与多系统配置。

8. [计算机启动与排障](handbook/startup.md) — 不开机、黑屏、进不了系统从哪查
9. [启动链、BIOS 与固件设置](handbook/firmware-and-boot.md) — BIOS/UEFI 入口与固件设置
10. [电源状态、UEFI 与 MBR/GPT 引导](handbook/power-states-uefi.md) — 睡眠、休眠与引导方式差异
11. [Windows 重装前的准备](software/windows-installation-basics.md) — 版本、备份与启动盘准备
12. [安装 Windows 与迁移系统](software/windows-installation-and-migration.md) — 安装步骤与数据迁移
13. [双系统安装与启动](software/dual-boot-virtualization.md) — 安装顺序、ESP 与 BitLocker 注意事项
14. [macOS 恢复与 Boot Camp](software/mac-recovery-bootcamp.md) — 恢复模式按键与 Intel Mac 的 Boot Camp

## 03　网络篇 { .fy-stage-heading }

> 读完这一段，你能接入校园网、判断网络故障位置，并用 ping 缩小排查范围。

15. [四川大学校园网接入与排障](network/campus-network-history.md) — 校园网认证与常见故障
16. [网络基础：IP、DNS 与 DHCP](network/network-basics.md) — 地址、域名解析与自动分配
17. [家庭网络与路由器排障](network/network-repair-router.md) — 路由器设置与掉线排查
18. [连接故障与 ping 诊断](network/ping-browser.md) — 用 ping 判断断在哪一段

## 04　维护与工具篇 { .fy-stage-heading }

> 读完这一段，你能处理进水、蓝屏等紧急问题，并按场景选用拆装、检测和清理工具。

19. [电脑使用与日常保养](handbook/daily-care.md) — 日常使用习惯与清洁
20. [笔记本进水急救](handbook/liquid-spill.md) — 进液后的第一时间处理
21. [Windows 蓝屏排查](handbook/windows-stop-errors.md) — 停止代码与常见成因
22. [Windows 日常维护与快捷键](software/maintenance-and-shortcuts.md) — 优化、更新与快捷键
23. [笔记本拆机准备与连接器识别](handbook/laptop-disassembly.md) — 拆机前准备与排线识别
24. [笔记本拆机清灰与复装检查](handbook/laptop-cleaning-reassembly.md) — 清灰流程与复装检查
25. [启动介质、分区与数据恢复工具](handbook/repair-media-and-storage-tools.md) — 启动盘、分区与恢复工具
26. [硬件检测、健康检查与压力测试](handbook/diagnostics-and-stress-tools.md) — 图吧工具箱与各检测软件
27. [软件卸载与 DLL 缺失](software/repairing-apps.md) — 卸载工具、清理工具与运行库修复
28. [文件压缩与归档](software/file-compression.md) — 压缩原理与常见格式
29. [安装 Adobe 与 AutoCAD](software/software-installation-history.md) — 安装流程与教育许可

## 05　进阶与附录 { .fy-stage-heading }

> 读完这一段，你能上手虚拟机、注册表和开发环境，并知道如何为完善本手册做出贡献。

30. [创建和使用虚拟机](development/virtual-machines.md) — 虚拟磁盘、网络与快照
31. [Windows 注册表与 .reg 文件](development/windows-registry.md) — 注册表结构与导入导出
32. [.NET 与 Visual Studio](development/dotnet-and-visual-studio.md) — .NET 版本与 VS 工作负载
33. [维修手册导览](handbook/manual-guide.md) — 按原手册印刷页码找文章
34. [关于飞扬 Wiki 与论坛](intro/about.md) — 项目定位与交流渠道
35. [文档内容约定](intro/content.md) — 写作与维护约定
36. [参与贡献](contribute.md) — 如何补充和修正内容
37. [在小米平板 6S Pro 上运行 Windows](development/xiaomi-pad-windows-arm.md) — 骁龙平板装 Win11 ARM64 的驱动与体验

有具体问题时，可到[飞扬论坛](https://forum.feiyang.ac.cn)补充设备型号、错误信息和已经尝试的步骤。
