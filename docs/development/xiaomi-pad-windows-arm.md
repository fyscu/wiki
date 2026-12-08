---
title: 在小米平板 6S Pro 上运行 Windows
description: 用 SharkyWoA-sheng 项目把 Windows 11 ARM64 装进骁龙 8 Gen 2 平板：项目原理、驱动现状与使用差异。
owners: [maintenance-team]
tags:
  - ARM
  - Windows
  - 操作系统
updated: 2026-12-08
---

# 在小米平板 6S Pro 上运行 Windows

[某人](https://gkxqh.github.io/)把一台小米平板 6S Pro（代号 sheng）装上了 Windows 11 ARM64——绕开 x86，直接在骁龙 8 Gen 2 上运行原生 ARM64 系统。本文记录所用项目、驱动现状和与普通电脑的差异，给想折腾的同学一个参照。文中截图均来自这台设备本身。

!!! warning "折腾有风险"

    安装需要重新分区，**动手前先备份全部数据**；步骤失误可能导致设备无法启动。开始前请完整阅读项目 README，并确认自己的机型在支持列表内。

## 设备与项目

| 项 | 内容 |
| --- | --- |
| 设备 | 小米平板 6S Pro 12.4（代号 sheng） |
| 处理器 | Snapdragon 8 Gen 2（SM8550，8 核，最高 3.36 GHz） |
| GPU | Adreno 740 |
| 内存 / 存储 | 12 GB / 256 GB UFS |
| 屏幕 | 3048×2032，支持 120/144 Hz |
| 系统 | Windows 11 专业版 26H2（build 26300，ARM64） |
| UEFI | Mu-Silicium（Project Silicium）4.0 |

![系统信息：制造商 Xiaomi、系统型号 sheng、ARM64 架构、Project Silicium BIOS 与 UEFI 模式](../images/sheng/msinfo32.png)

装载的核心是开源项目 [SharkyWoA-sheng](https://github.com/SharkyWoA/SharkyWoA-sheng)（AGPL-3.0）。它为 sheng 提供**带自研引导菜单的 UEFI、12 个签名内核驱动和一键安装脚本**：脚本在设备的 Android/HyperOS 侧运行，可以选择**双系统**（保留 HyperOS 分区，开机时用 Sharky Boot Menu 选择进入哪套系统）或单系统（整盘 Windows）。唯一的前提是自备一份 Windows 11 ARM64 安装镜像。UEFI 固件来自 [Mu-Silicium](https://github.com/Project-Silicium/Mu-Silicium)（Project Silicium）项目，按内存容量提供 8GB / 12GB 两套映射，本机为 12GB 版。

## 驱动现状：零问题设备

![设备管理器：全部设备类别展开，无任何警告图标](../images/sheng/device-manager.png)

项目把 SoC 与外设驱动拆成独立模块：GPU、Wi-Fi/蓝牙、音频、电池、触摸与手写笔、键盘底座、视频编解码、传感器、摄像头、USB 等全部以签名内核驱动提供。这台设备装完后**设备管理器没有任何警告图标**（0 个问题设备）。实测与驱动状态如下：

| 组件 | 现状 |
| --- | --- |
| 显示 | 原生分辨率 3048×2032 正常输出 |
| GPU | Adreno 740（驱动 2.17.2.1）；驱动栈由 Mesa（Vulkan/OpenGL）与 DXVK、vkd3d（D3D11/D3D12 桥接）构成 |
| 网络 | FastConnect 7800（WCN7850）Wi-Fi 与蓝牙，已实测联网 |
| 电池 | 充放电状态正常上报 |
| 触摸 / 手写笔 | NT36532E 触摸屏与小米笔驱动正常加载 |
| 键盘底座 | Nanosic POGO 键盘与触控板正常加载 |
| 音频 | 6 扬声器 AudioReach 设备正常加载 |
| 视频编解码 | Iris VPU 硬件编解码驱动正常加载（H.264/HEVC/VP9/AV1） |

除标注「实测」的网络外，其余组件以设备管理器无警告、设备正常加载为准，未做逐项压测。

![dxdiag：处理器 8 核 3.36 GHz、内存 12288 MB、DirectX 12](../images/sheng/dxdiag-system.png)

驱动更新不需要重装系统：项目安装脚本的 `--update-drivers` 模式会引导进一个轻量 WinPE，**离线更新全部驱动与 UEFI**，不触碰用户数据和 HyperOS 分区。

## 与普通电脑的差异

- **架构是 ARM64**。原生 ARM64 软件直接运行；x64 桌面软件由 Windows 的模拟层转换执行，日常应用多数可用但性能有折损；**内核级软件（驱动、部分虚拟机与安全软件）必须有 ARM64 版本**。
- **GPU 驱动来自社区项目**。桌面显卡的 CUDA 与专业驱动生态在这里不存在，GPU 能力经由 Vulkan/OpenGL/DXVK 桥接提供，游戏和专业软件的兼容性以项目版本为准。
- **功耗与散热按 SoC 方案管理**。DVFS 调频、多区温度传感器与 Modern Standby 均有对应驱动，行为更接近手机而非台式机。
- **休眠（S4）由项目补丁提供**，升级驱动与 UEFI 时会一并更新。

## 注意事项

- 安装脚本会**缩小或重建分区**，失败可能需要线刷恢复，数据无价、先做备份。
- 目前适配 **8GB 与 12GB 内存机型**，16GB 机型尚未支持。
- 该项目 README 明确要求**不要将安装文件转载到酷安或国内网盘**，分享请指向仓库本身。
- 项目迭代很快，支持范围与安装步骤以[仓库 README](https://github.com/SharkyWoA/SharkyWoA-sheng) 为准（本文成文于 2026 年 12 月 8 日）。

## 参考链接

- [SharkyWoA-sheng](https://github.com/SharkyWoA/SharkyWoA-sheng)：主项目，含 UEFI、驱动与安装器（AGPL-3.0）
- [Mu-Silicium](https://github.com/Project-Silicium/Mu-Silicium)：Project Silicium 的 ARM64 设备 UEFI 固件
