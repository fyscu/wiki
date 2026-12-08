[![飞扬 Wiki：四川大学飞扬俱乐部的技术知识库](assets/banner.webp)](https://wiki.feiyang.ac.cn/)

[![Wiki Checks](https://github.com/fyscu/wiki/actions/workflows/ci.yml/badge.svg)](https://github.com/fyscu/wiki/actions/workflows/ci.yml)

**飞扬 Wiki** 是四川大学飞扬俱乐部的技术知识库，记录俱乐部在电脑维修、校园网络与技术实践中积累的知识和经验。内容整理自俱乐部编写的《维修手册》，组织为可独立查阅的文章，并持续修订以跟上技术变化。

- 线上站点：<https://wiki.feiyang.ac.cn/>
- 讨论与问答：[飞扬论坛](https://forum.feiyang.ac.cn)
- 构建框架：[MkDocs](https://www.mkdocs.org/) 与 [Material for MkDocs](https://squidfunk.github.io/mkdocs-material/)

本仓库包含 Wiki 的内容、构建配置与检查流程；论坛与部署配置维护在私有仓库 [fyscu/forum](https://github.com/fyscu/forum)。

## 内容

| 栏目 | 收录范围 |
| --- | --- |
| 硬件与维修 | 故障速查、日常保养与故障处理、硬件与存储、启动与引导、拆装与检测 |
| 网络与连接 | 校园网接入与排障、IP、DNS 与 DHCP、家庭路由器排障、ping 诊断 |
| 数字生活与效率 | 操作系统、系统安装与迁移、双系统、日常维护与快捷键、压缩归档、软件安装与卸载 |
| 开发与折腾 | 虚拟机、Windows 注册表、.NET 与 Visual Studio、骁龙平板运行 Windows |

栏目归属与文章顺序由 [mkdocs.yml](mkdocs.yml) 的 `nav` 定义；文章与《维修手册》原章节的对应关系见[维修手册导览](docs/handbook/manual-guide.md)。

## 站点功能

- **阅读路径**：将全站文章串成一条由浅入深的线索，依次经过基础、启动与系统、网络、维护与工具、进阶与附录五个阶段。从总览页任选一篇进入后，页顶显示当前阶段与进度，侧栏换成路径目录，文末给出上下篇翻页；该模式在同一标签页内持续生效，可随时退出并恢复普通导航。
- **标签索引**：全站文章按标签聚合。标签以拼音为序、按首字母分组，并配有字母导航，便于按主题横向浏览。
- **故障速查**：首页按症状索引对应的排查文章。
- **阅读体验**：跟随系统的深浅色模式、中文分词全文搜索、图片灯箱、提示与警告框、页内目录跟随、代码块一键复制。
- **修订可见**：每篇文章末尾标注最后更新日期；页面右上角的编辑按钮直达 GitHub 上的源文件。

## 仓库结构

~~~text
.
├── docs/                     # 站点内容
│   ├── handbook/             # 硬件与维修
│   ├── network/              # 网络与连接
│   ├── software/             # 数字生活与效率
│   ├── development/          # 开发与折腾
│   ├── intro/                # 关于本站、文档内容约定
│   ├── images/manual/        # 配图
│   ├── javascripts/          # 阅读路径与标签索引的前端脚本
│   ├── stylesheets/          # 主题定制样式
│   ├── admin/                # Sveltia CMS 配置
│   ├── index.md              # 首页
│   ├── reading-path.md       # 阅读路径总览
│   ├── tags.md               # 标签索引
│   └── contribute.md         # 参与贡献
├── assets/                   # README 头图
├── overrides/                # Material 主题的模板覆盖
├── scripts/
│   ├── hooks.py              # 构建钩子：标签拼音排序与字母分组
│   └── dev-wiki.ps1          # Windows 本地预览脚本
├── .github/workflows/ci.yml  # CI：严格构建
├── mkdocs.yml                # 站点配置与导航
└── requirements.txt          # Python 依赖（版本锁定）
~~~

## 本地预览

需要 Python 3.12。

### Windows

~~~powershell
powershell -ExecutionPolicy Bypass -File .\scripts\dev-wiki.ps1
~~~

脚本通过 Python 启动器 `py` 在仓库根目录创建 `.venv` 并安装依赖，随后启动开发服务器。打开 <http://127.0.0.1:8000/>，保存文档后预览自动刷新。

### 手动启动

~~~bash
python -m venv .venv                                  # Windows 也可用 py -3.12 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt    # Windows 改为 .venv\Scripts\python
.venv/bin/python -m mkdocs serve
~~~

### 环境变量

以下变量在构建时读取，未设置时使用默认值。

| 变量 | 默认值 | 作用 |
| --- | --- | --- |
| `WIKI_SITE_URL` | `https://wiki.feiyang.ac.cn/` | 站点正式地址，用于规范链接与站点地图 |
| `GITHUB_REPO_URL` | `https://github.com/fyscu/wiki` | 页头的仓库链接与「编辑此页」的目标仓库 |
| `BBS_URL` | `https://forum.feiyang.ac.cn` | 站内论坛链接；预览脚本默认将其改为 `http://127.0.0.1:8080/` |
| `DISCOURSE_URL` | 空 | 设置后在首页之外的页面嵌入 Discourse 评论 |
| `NO_MKDOCS_2_WARNING` | 未设置 | 设为 `1` 时不输出 Material for MkDocs 的生命周期预告 |

### 构建检查

提交前在仓库根目录执行严格构建（类 Unix 平台将 Python 路径换为 `.venv/bin/python`）：

~~~powershell
.\.venv\Scripts\python.exe -m mkdocs build --strict
~~~

产物写入 `.site/`。`--strict` 将警告视为错误，断链、失效锚点等问题都会使构建失败。推送到 `main`、提交 Pull Request 或手动触发时，CI 执行同一条命令。

## 编辑文档

文章是 `docs/` 下的 Markdown 文件，开头的 front matter 声明元信息：

~~~yaml
---
title: 文章标题
description: 一句话简介，写入页面的 meta description
tags:
  - 标签
updated: 2026-12-08
---
~~~

`doc_id`、`owners`、`manual_pages` 为可选字段，分别记录文档标识符、维护者和对应的手册印刷页码。

### 三种编辑方式

- **GitHub 网页编辑**：点击文章右上角的编辑按钮，在 GitHub 上修改并发起 Pull Request。适合小幅修正，不需要本地环境。
- **Sveltia CMS 在线编辑**：已获仓库写权限的维护者可在 <https://wiki.feiyang.ac.cn/admin/> 用 GitHub 令牌登录。
- **本地编辑**：克隆仓库后直接修改文件，配合本地预览查看效果。也可以用 Chrome 或 Edge 打开 <http://127.0.0.1:8000/admin/>，选择「Work with Local Repository」并指定仓库根目录，通过 Sveltia CMS 修改本地文件，再用 git 提交。

CMS 的管理范围由 [docs/admin/config.yml](docs/admin/config.yml) 定义，目前覆盖 `handbook`、`network`、`software`、`development`、`intro` 五个目录；首页、阅读路径、标签索引和贡献指南需直接编辑文件。

### 新增文章时需要登记的位置

1. 在 [mkdocs.yml](mkdocs.yml) 的 `nav` 中登记栏目与顺序。未登记的文章仍会被构建，但不出现在导航中。
2. 需要纳入阅读路径的文章，在 [docs/reading-path.md](docs/reading-path.md) 对应阶段的列表中加一行。阅读路径的篇目与顺序完全由该页面决定。
3. 用到新标签时，在 [scripts/hooks.py](scripts/hooks.py) 的 `TAG_PINYIN` 中补上拼音排序键。遗漏的标签会排在索引末尾，构建日志会给出提示。

写作规范（重点标注、适用范围、来源标注、隐私保护）见[文档内容约定](docs/intro/content.md)，贡献流程见[参与贡献](docs/contribute.md)。
