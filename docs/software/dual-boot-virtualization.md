---
title: 双系统安装与启动
description: 了解双系统的安装条件、启动选择与现有系统的保护方式。
doc_id: 01m1zwvt7k8nz0kn2qfm5qxhw0
manual_pages: [160]
owners: [maintenance-team]
tags:
  - 双系统
  - Windows
updated: 2026-12-07
---

# 双系统安装与启动

双系统指在同一台计算机上安装两个操作系统，以便按需使用各自的应用和开发环境。

安装双系统后，开机时会出现启动菜单，可在其中选择进入哪个操作系统。同一时刻只有一个系统在运行，切换到另一个系统需要重新启动并在菜单中选择。

安装的第一步是按[磁盘分区](../handbook/file-systems-partitions.md)的方法，准备一块空盘或预留未分配空间，用于安装第二个系统。随后从目标系统官网下载匹配架构的 ISO 镜像。安装前备份文件，并记下现有系统的磁盘分区和启动方式。

全部安装完成后重新启动，在启动菜单中选择需要进入的系统。

安装顺序会影响引导配置，常见做法是**先装 Windows，再装 Linux**，由后装的系统接管启动菜单。使用 UEFI 时，各系统可共用 EFI 系统分区（ESP），并保留各自的引导目录。现有系统启用 BitLocker 时，**先暂停 BitLocker 并保存恢复密钥**，再调整分区或安装另一套系统。

只想临时体验其他系统时，可先阅读[创建和使用虚拟机](../development/virtual-machines.md)。Intel Mac 用户可参见 [macOS 恢复与 Boot Camp](mac-recovery-bootcamp.md)。
