---
title: ".NET 与 Visual Studio"
description: "了解 .NET Framework 运行环境和 Visual Studio 集成开发环境。"
doc_id: 01m99pjvk5nsfyt9bna33ksyq9
owners: [maintenance-team]
tags:
  - 开发环境
  - Windows
updated: 2026-12-07
---

# .NET 与 Visual Studio

## .NET 家族

.NET 平台包含 .NET Framework 与跨平台的 .NET（早期称 .NET Core）。.NET Framework 随 Windows 分发，其生命周期与所依赖的 Windows 版本一致，**4.8 是最后一个主版本**，仍有大量旧程序依赖它。

跨平台 .NET 每年 11 月发布一个新主版本，**奇数年为长期支持（LTS）版本，支持三年**；**偶数年为标准期限支持（STS）版本，支持两年**。截至 2026 年 12 月，受支持的版本为 .NET 10（LTS，支持至 2028 年 11 月）与 .NET 11（STS）。开发新项目时优先选择受支持的版本。

## Microsoft Visual Studio

Visual Studio（简称 VS）是微软的集成开发环境，包含代码编辑、调试、版本控制和项目管理等工具，支持 C#、C++、F#、JavaScript 等多种语言。它可面向 Windows、Web、Android、iOS 等多个平台构建应用，具体支持的平台和目标框架取决于所安装的工作负载与 SDK。

Visual Studio 是 Windows 平台的主要集成开发环境，当前版本为 Visual Studio 2026 与 Visual Studio 2022。安装时可按需要选择工作负载，例如“.NET 桌面开发”“ASP.NET 和 Web 开发”或“使用 C++ 的桌面开发”。Visual Studio 可与不同版本的 .NET SDK 搭配使用，一个版本能够面向多个目标框架，由项目文件指定具体目标。
