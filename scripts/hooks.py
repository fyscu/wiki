# -*- coding: utf-8 -*-
"""构建钩子:让标签索引按拼音排序。

Material tags 插件的 listings_tags_sort_by 选项只接受 callable,
无法在 mkdocs.yml 里以 YAML 表达,这里在 on_config 阶段替换为拼音键。
中文与英文标签统一按全拼小写混排(词典序)。

新增标签时需在 TAG_PINYIN 补一行,否则该标签会排在索引末尾,
构建输出会给出 INFO 提示。
"""

import logging

log = logging.getLogger("mkdocs.hooks.tags-pinyin")

# 标签 → 全拼小写排序键
TAG_PINYIN = {
    "ARM": "arm",
    "BIOS": "bios",
    "Boot Camp": "bootcamp",
    "CPU": "cpu",
    "DNS": "dns",
    "GPT": "gpt",
    "IP": "ip",
    "Linux": "linux",
    "MBR": "mbr",
    "SSD": "ssd",
    "UEFI": "uefi",
    "Windows": "windows",
    "macOS": "macos",
    "主板": "zhuban",
    "休眠": "xiumian",
    "共建": "gongjian",
    "内存": "neicun",
    "分区": "fenqu",
    "卸载": "xiezai",
    "历史资料": "lishiziliao",
    "压缩": "yasuo",
    "双系统": "shuangxitong",
    "启动": "qidong",
    "固件": "gujian",
    "备份": "beifen",
    "外设": "waishe",
    "存储": "cunchu",
    "工具": "gongju",
    "开发环境": "kaifahuanjing",
    "快捷键": "kuaijiejian",
    "手册": "shouce",
    "拆机": "chaiji",
    "接口": "jiekou",
    "操作系统": "caozuxitong",
    "故障排查": "guzhangpaicha",
    "数据恢复": "shujuhuifu",
    "文件管理": "wenjianguanli",
    "文件系统": "wenjianxitong",
    "文档规范": "wendangguifan",
    "显示器": "xianshiqi",
    "校园网": "xiaoyuanwang",
    "注册表": "zhucebiao",
    "浏览器": "liulanqi",
    "硬件": "yingjian",
    "硬盘": "yingpan",
    "站点导航": "zhandiandaohang",
    "系统安装": "xitonganzhuang",
    "索引": "suoyin",
    "维护": "weihu",
    "网络": "wangluo",
    "蓝屏": "lanping",
    "虚拟机": "xuniji",
    "计算机基础": "jisuanjijichu",
    "许可": "xuke",
    "路由器": "luyouqi",
    "软件安装": "ruanjiananzhuang",
    "进水": "jinshui",
}

_missing = set()


def _sort_tag(tag, *args):
    key = TAG_PINYIN.get(tag.name)
    if key is None:
        if tag.name not in _missing:
            _missing.add(tag.name)
            log.info("标签「%s」未配拼音排序键,将排在标签索引末尾(scripts/hooks.py)", tag.name)
        key = "\uffff" + tag.name
    return key


def _tag_letter(name):
    """标签首字母(按拼音排序键),未配拼音时按原字符。"""
    key = TAG_PINYIN.get(name)
    return (key or name)[:1].upper()


def on_config(config):
    plugin = config.plugins.get("material/tags")
    if plugin is not None:
        plugin.config.listings_tags_sort_by = _sort_tag
    return config


# ---------------------------------------------------------------------------
# 标签索引页:字母分组 + 字母导航(Windows 开始菜单式)
# ---------------------------------------------------------------------------

import html as _html
import re

_LETTERS = [chr(ord("A") + i) for i in range(26)]

# 正文里一个标签块:标题(含 md-tag 徽章)+ 其下的文章列表
_TAG_BLOCK_RE = re.compile(
    r'<h2 id="(tag:[^"]+)">(.*?)</h2>\s*(<ul>.*?</ul>)', re.I | re.S
)
_TAG_NAME_RE = re.compile(r'<span class="md-tag[^"]*">(.*?)</span>', re.I | re.S)

# 右侧目录里的标签条目(平铺,li 内无嵌套)
_TOC_ITEM_RE = re.compile(
    r'<li class="md-nav__item">\s*<a href="#tag:[^"]*" class="md-nav__link">.*?</a>\s*</li>',
    re.I | re.S,
)


def _transform_tags_index(html_output):
    """把平铺的标签块按首字母分组,重写目录并注入字母导航骨架。"""
    blocks = _TAG_BLOCK_RE.findall(html_output)
    if not blocks:
        # 结构对不上(多半是主题升级改了标记):不处理,保持构建通过
        log.info("标签索引页未匹配到标签块,跳过字母分组(scripts/hooks.py)")
        return html_output

    groups = []          # [{"letter": str, "items": [(tag_id, name_html, block_html)]}]
    for tag_id, inner, ul in blocks:
        m = _TAG_NAME_RE.search(inner)
        name_html = m.group(1) if m else _html.escape(tag_id[4:])
        letter = _tag_letter(_html.unescape(name_html))
        block = '<h3 id="%s">%s</h3>\n%s' % (tag_id, inner, ul)  # h2 → h3,保留 id
        if groups and groups[-1]["letter"] == letter:
            groups[-1]["items"].append((tag_id, name_html, block))
        else:
            groups.append({"letter": letter, "items": [(tag_id, name_html, block)]})

    sections = []
    for g in groups:
        letter = g["letter"]
        sections.append(
            '<section class="fy-tag-group" id="fy-letter-%s" data-letter="%s">\n'
            '<h2 class="fy-letter-heading" title="打开字母导航">%s<span class="fy-letter-count">%d</span></h2>\n%s\n</section>'
            % (letter, letter, letter, len(g["items"]), "\n".join(b for _, _, b in g["items"]))
        )

    # 字母条(只有存在标签的字母)与全字母 overlay
    existing = [g["letter"] for g in groups]
    rail = "".join(
        '<button type="button" class="fy-tag-rail__btn" data-letter="%s">%s</button>' % (l, l)
        for l in existing
    )
    grid = "".join(
        '<button type="button" class="fy-tag-overlay__btn"%s data-letter="%s">%s</button>'
        % ("" if l in existing else " disabled", l, l)
        for l in _LETTERS
    )
    tools = (
        '<div class="fy-tag-root">'
        '<div class="fy-tag-railwrap"><nav class="fy-tag-rail" aria-label="字母导航">%s</nav></div>'
        '<div class="fy-tag-overlay" hidden><div class="fy-tag-overlay__panel">'
        '<div class="fy-tag-overlay__grid">%s</div></div></div>\n%s\n</div>'
        % (rail, grid, "\n".join(sections))
    )

    # 替换正文中从第一个到最后一个标签块的整段
    first = _TAG_BLOCK_RE.search(html_output).start()
    last_end = 0
    for m in _TAG_BLOCK_RE.finditer(html_output):
        last_end = m.end()
    html_output = html_output[:first] + tools + html_output[last_end:]

    # 目录:字母条目下嵌套具体标签条目(与主题 h2→h3 的目录结构一致)。
    # TOC 在页面里有两份(左抽屉克隆 + 右侧栏),两处都要插入。
    toc_items = ""
    for g in groups:
        subs = "".join(
            '<li class="md-nav__item"><a href="#%s" class="md-nav__link">'
            '<span class="md-ellipsis">%s</span></a></li>' % (tid, nm)
            for tid, nm, _ in g["items"]
        )
        toc_items += (
            '<li class="md-nav__item"><a href="#fy-letter-%s" class="md-nav__link">'
            '<span class="md-ellipsis">%s</span></a>\n'
            '<nav class="md-nav" aria-label="%s"><ul class="md-nav__list">%s</ul></nav>\n</li>'
            % (g["letter"], g["letter"], g["letter"], subs)
        )
    html_output = _TOC_ITEM_RE.sub("", html_output)
    html_output = re.sub(
        r'(<ul class="md-nav__list" data-md-component="toc"[^>]*>)',
        lambda m: m.group(1) + "\n" + toc_items,
        html_output,
    )
    return html_output


def on_post_page(output, page, config):
    if page.file.src_uri == "tags.md":
        output = _transform_tags_index(output)
    return output
