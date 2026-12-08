---
title: macOS 恢复与 Boot Camp
description: 按 Mac 芯片类型进入恢复环境，了解 Intel Mac 使用 Boot Camp 安装 Windows 的条件。
doc_id: 01m1zwvt7mc7ayac91wsymaaaj
manual_pages: [165]
owners: [maintenance-team]
tags:
  - macOS
  - Boot Camp
  - 历史资料
updated: 2026-12-07
---

# macOS 恢复与 Boot Camp

## macOS 的重装

在搭载 Apple 芯片的 Mac 上，关机后按住电源键直到出现“系统宗卷”和“选项”，选择“选项”进入恢复环境。Intel Mac 重启后立即按住 Command + R 可重装当前系统；Option + Command + R 安装与电脑兼容的最新版本 macOS；Option + Shift + Command + R 重装出厂时的原始版本。[Apple 恢复说明](https://support.apple.com/zh-cn/guide/mac-help/mchlp1599/mac)

旧版 Intel Mac 的恢复界面提供四个选项：从 Time Machine 备份恢复、重新安装macOS、在线获取帮助、打开“磁盘工具”。磁盘工具用于分区和格式化磁盘。

!!! warning "抹盘会清空整个宗卷"

    “磁盘工具”的抹除操作会清空目标宗卷的全部数据。抹盘前先完成 Time Machine 或其他方式的数据备份。

- 需要抹盘时，可以在备份数据后用“磁盘工具”抹除指定宗卷，然后从恢复环境或启动介质安装系统。
- 只需要重装时，选择“重新安装 macOS”，保持联网并按提示操作。

![macOS 的重装示意](../images/manual/pdf-p166-i00.jpg)

## Mac 双系统的安装

支持 Boot Camp 的 Intel Mac 可以通过“启动转换助理”安装 Windows。Apple 芯片的 Mac 则不支持直接安装Windows，只能通过 Parallels Desktop 或 VMware Fusion 等虚拟机运行 Windows。macOS 26 Tahoe 是最后一个支持 Intel Mac 的 macOS 版本；此后的系统移除了启动转换助理，Apple 为 Intel Mac 提供安全更新至 2028 年秋季。

**1.** 把要安装的 Windows 镜像挂载在桌面上。

**2.** 打开“启动转换助理”，点按继续。根据机型和系统显示的选项操作。

**3.** 根据机型、Windows 版本及应用需求分配磁盘空间。分区后选择开始安装，电脑会重启进入 Windows 的安装界面。

**4.** 安装 Windows 后运行启动转换安装程序，安装键盘、触控板等所需驱动。Windows 使用有效许可激活。

![Mac 双系统的安装示意](../images/manual/pdf-p166-i01.jpg)
