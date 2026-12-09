# Drunken Goddess Reflux 攻略站 · 完整产品方案

> 版本：v1.1 ｜ 制定日：2026-12-09（周三，D0）｜ 依据：`product.md` ｜ 站点：`drunkengoddessguide.com`
> v1.1 相对 v1.0 的改动：排期改为逐页交付、多语改为"基于本地关键词重写"并延后、补 3 页机制页、修 6 处内部矛盾、图片策略加码、收录与引用域口径修正。逐条见文末「修订记录」。

---

## 0. 决策摘要（一页看完）

| 项目 | 决策 |
|---|---|
| 站型 | 单游戏攻略/资讯站，纯静态内容站，不做在线玩（iframe），不做多游戏聚合 |
| 域名 | `drunkengoddessguide.com`（今日注册；备选 `drunkengoddess.wiki`、`dgreflux.com`、`reflux.wiki`） |
| 首发节奏 | **D0–D4 只交付 4 页英文**：首页、全结局、成就、真结局；每页做完善才上，不铺半成品 |
| 页面库存 | 30 页：英文 15 + 多语 15（多语延后，且按本地关键词重写，不做英译） |
| 语言 | 先 EN 跑通并产生曝光 → 再上简中（优先，基本空白）→ 最后日文 |
| 核心差异化 | **结局数口径对照表**（7 / 10 / 11 / "all seven" 四种说法互相矛盾，三家竞品都没解释） |
| 流量渠道 | 搜索 + **图片搜索**双线；结局页每页 2–3 张实机图，alt 写完整句子 |
| 变现 | 前期不挂广告；有稳定曝光后 Adsense 兜底，截图规避露骨画面 |
| 外链 | 不买链接、不灌 Reddit/Discord；只做可提交的目录 + Steam 社区指南（署名站名） |
| 止损判据 | D14（12-23）看趋势日热度：跌破个位数 → 停止投入转为练手站；≥20 → 继续扩页 |

**一句话产品定义**：在「游戏刚发售、官方信息稀缺、四家攻略站口径打架」的时间窗口里，做一个只回答一个游戏问题的、口径统一、有实机证据的英文攻略站，并把它做成同类搜索词的第一个可靠答案——同时用带完整 alt 的实机截图吃住图片搜索。

---

## 1. 目标用户与需求

### 1.1 用户是谁

| 用户画像 | 典型搜索 | 真实诉求 | 对应页面 |
|---|---|---|---|
| 刚看到游戏/预告，想确认值不值得买 | `drunken goddess reflux release date`、`price`、`steam` | 发售日、价格、平台、语言、配置 | `/release-date-price/` |
| 已在玩，卡在结局 | `drunken goddess reflux all endings`、`true ending` | 到底几个结局、怎么触发、漏了哪个 | `/endings/all-endings-guide/`、`/endings/true-ending/` |
| 成就党 | `drunken goddess reflux 35 achievements` | 逐条成就名 + 触发条件 | `/guides/achievements-guide/` |
| 新手，不知道怎么开局 | `drunken goddess reflux beginner guide`、`how to play` | 基础循环、轮盘、毒素机制 | `/guides/beginner-guide/`、`/guides/roulette-and-ice-pick/` |
| 卡牌收集 | `drunken goddess reflux cards list` | 全卡牌、获取方式、效果 | `/cards/` |
| 找同款/被别名搞混 | `pukey goddess shot trick`、`who you`、`alliance arts` | 这是不是同一个游戏 | `/guides/aliases/` |
| 想确认 Demo / 手机版 | `drunken goddess reflux demo`、`mobile` | 能不能试玩、手机能不能玩 | `/guides/demo/`、`/guides/mobile-version/` |
| 中文/日文玩家 | `酒鬼女神的酒诡 攻略`、`ドランケンゴッデス 攻略` | 母语攻略、结局顺序 | `/zh/...`、`/ja/...`（延后启动） |

### 1.2 非目标（明确不做）

- 不做 iframe / 网页在线玩（与本站 SEO 站型冲突，且引入版权风险）。
- 不做多游戏索引（gametruth 类 1400+ 篇是数月积累，早期学它只会分散精力）。
- 不做 Codes 板块——**游戏是否有兑换码未核实前不上**，这是竞品 `.quest` 的可信度减分项。
- 不做社区/UGC、不做论坛、不做评论区（前期无运营人力，且审核成本高）。
- 不做"英文页翻译成多语"的批量铺页（见 §6 理由）。

---

## 2. 竞品拆解与差异化定位

### 2.1 三家竞品：各抄一部分，合成自己的结构

| 竞品 | 值得抄 | 明确不抄 |
|---|---|---|
| `drunkengoddessreflux.quest` | 栏目骨架 **Guides / Drinks / Endings**；首页底部 10+ 条 FAQ 大列表；**机制类长尾页**（新手怎么玩、轮盘概率、中毒值与冰锥重置） | Codes 板块（未核实）；11-17 / 11-25 那批"发售前"日期内容（游戏 12-08 才发售）；它的全关键词长 slug（本站统一用短 slug，见 §3.1） |
| `drunkengoddessreflux-guide.wiki` | **最值得抄的一招**：列表里每条标题上方直标目标关键词，一篇文章只对应一个词；标发布日期 + 核对时间（`Checked at 8:05 PM JST on December 8`） | 结论性判断（如 "Demo: Canceled, Not Coming"）必须自己实机/官方渠道确认后再写 |
| `drunkengoddessrefluxgame.wiki` | 首屏四张信息卡（发售日/价格/平台/结局数）；About 页写 **Fact-Sourcing Policy**；每页标 Last verified；先 EN 后 ES/KO/简中 | 结局数说法（它标题写 11 个，与另外几家冲突，不要跟着抄一个数字）；价格数据（不等于 Steam 现价） |

### 2.2 差异化切口（本站的"不可替代性"）

1. **结局口径仲裁页**：7 / 10 / 11 / "all seven" 四种说法并存。本站实机跑通后，输出一张「说法 → 来源 → 实际含义（结局 vs 路线 vs flavors of ruin）」对照表，说明为什么数字不同。
2. **核实时间可视化**：每页顶部/Front matter 标注 `Published` + `Last verified`（精确到时刻与时区），建立"可核查"心智。
3. **明示事实来源策略**：About 页写 Fact-Sourcing Policy（哪些来自官方商店页、哪些来自实机、哪些来自社区并标注不确定）。
4. **图片搜索入口**：每个结局配 2–3 张（触发画面、选项界面、结局画面），alt 写完整句子。同类站 dreamy-room.org 月访问 152K，大部分流量来自谷歌图片搜索，关键就是 alt 写对、且每个关卡都有图 + 视频 + 文字（哥飞小课堂 2025-09-12，`https://new.web.cafe/tutorial/detail/pvlb9930fp`）。
5. **中文空白位**：`game.wiki` 的简中极薄，中文玩家搜"酒鬼女神的酒诡 攻略/结局"几乎无站可依——比英文词更好抢，但必须用中文关键词重写，不做翻译。

---

## 3. 站点信息架构

### 3.1 目录与 URL 规划（库存 30 页 = 英文 15 + 多语 15）

> 原则：URL 统一用**短 slug**（不带日期、不带 ID，层级 ≤ 2 层）。全站上下口径一致，不再混用竞品的长 slug 写法。

**英文页（15 页，按上线顺序）**

| # | URL | 栏目 | 目标关键词 | 上线 |
|---|---|---|---|---|
| 1 | `/` | — | drunken goddess reflux | D0 |
| 2 | `/about/` | — | — | D0 |
| 3 | `/endings/all-endings-guide/` | Endings | drunken goddess reflux all endings | D0 夜 |
| 4 | `/guides/achievements-guide/` | Guides | drunken goddess reflux 35 achievements | D2 |
| 5 | `/endings/true-ending/` | Endings | drunken goddess reflux true ending | D4 |
| 6 | `/guides/beginner-guide/` | Guides | drunken goddess reflux beginner guide | D5 |
| 7 | `/drinks/alcohol-proof-tier-list/` | Drinks | drunken goddess reflux drinks tier list | D5 |
| 8 | `/guides/roulette-and-ice-pick/` | Guides | drunken goddess reflux roulette / ice pick | D6 |
| 9 | `/characters/femme-soule/` | Characters | drunken goddess reflux femme soule | D6 |
| 10 | `/cards/` | Cards | drunken goddess reflux cards list | D7 |
| 11 | `/music/demons-shot-theme-song/` | Music | drunken goddess reflux theme song | D7 |
| 12 | `/guides/demo/` | Guides | drunken goddess reflux demo | D8 |
| 13 | `/guides/mobile-version/` | Guides | drunken goddess reflux mobile | D8 |
| 14 | `/guides/aliases/` | Guides | pukey goddess shot trick | D9 |
| 15 | `/release-date-price/` | — | drunken goddess reflux release date / price | D9 |

**多语页（15 页，D15 之后启动，按本地关键词重写）**

| # | 目录 | 页数 | 内容 | 启动条件 |
|---|---|---|---|---|
| 16–20 | `/zh/` | 5 | 首页、全结局、成就、别名、发售日 | 英文 4 页有曝光后，最先做 |
| 21–25 | `/ja/` | 5 | 同上 | 简中出现收录后 |
| 26–30 | `/zh-tw/` | 5 | 同上 | 视繁体词量再定，可并入简中人力 |

> 多语用子目录（`/zh/`）而非子域，共享权重；每个语言版本**先取该语言的真实搜索词**再写，且只在页面真的做出来后才生成目录与 `hreflang`，不留空目录。

### 3.2 导航结构

```
Header：[Guides] [Endings] [Drinks] [Cards] [Characters] [Music] [Release & Price]
Footer：About / Fact-Sourcing Policy / Contact / Sitemap / 非官方粉丝站声明
```

### 3.3 内链规则（每页强制）

- 每页正文末尾固定 **"Related pages"** 区块，链到 3 个相关页（结局页 → 真结局 + 成就 + 新手；成就页 → 全结局 + 别名 + 卡牌）。
- 首页正文链到全部一级栏目页；所有栏目页回链首页。
- 任何页面提到"结局数"时，必须链到 `/endings/all-endings-guide/`（把权重集中到核心页）。

---

## 4. 页面规格（统一模板）

### 4.1 每页必备字段

| 字段 | 要求 |
|---|---|
| H1 | 一页一个 H1，包含完整游戏名 `Drunken Goddess Reflux` + 具体问题 |
| H2 | 每页 2–4 个 H2，小标题直接用长尾词变体 |
| 正文 | 800–1500 字（英文词数），先给结论再展开 |
| 首屏结论块 | 页面开头 40–60 字直接回答核心问题（便于抓取摘要/精选摘要） |
| 图片 | **结局页 2–3 张、其它页至少 1 张**本站实机截图（触发画面 / 选项界面 / 结局画面）；`alt` 写完整句子，如 `Drunken Goddess Reflux 第 3 个结局触发画面，主角在吧台前倒下`；文件名用英文关键词，如 `drunken-goddess-reflux-third-ending.jpg` |
| 元信息 | 顶部显示 `Published: 2026-12-09` / `Last verified: 2026-12-09 21:40 JST` |
| 内链 | 3 条 Related pages |
| 结构化数据 | `Article` + `FAQPage`（有 FAQ 段落时）+ `BreadcrumbList` |
| 页脚 | 非官方粉丝站声明 |

### 4.2 SEO 元数据写法

- **Title**：`目标关键词 + 结论/收益`，55–62 字符，**不写未核实的数字**。例：`Drunken Goddess Reflux: All Endings & How to Unlock Every Route`。
- **Meta Description**：120–155 字符，含关键词 + 一句差异点（"we tested every route, here's why the ending counts differ"）。
- **首页首屏**：H1 `Drunken Goddess Reflux`，下面分两行小字：
  - 又名：`PUKEY GODDESS SHOT TRICK / WHO YOU`
  - 开发商 / 发行商：`Alliance Arts`
- 四张信息卡 + 三个栏目入口紧随其后。

### 4.3 首页四张信息卡（数据必须现取，不抄竞品）

| 卡片 | 字段 | 取数方式 |
|---|---|---|
| Release | 发售日 2026-12-08 | Steam 商店页，当日复核 |
| Price | 售价 + 是否有首发折扣 | **现取 Steam 商店页**（当前显示 HK$27.00，含区域价与折扣复核）；不采用竞品的 $4.99 / ¥666 |
| Platforms | PC (Steam) / 其他平台 | Steam / 官方 |
| Endings | 结局数（附"口径说明"链接） | 实机 + 对照表 |

---

## 5. 核心内容：结局口径对照表（全站最重要的一页）

### 5.1 要回答的问题

四家说法：`.quest` = 7 个；`guide.wiki` = "all seven endings / 7 Routes"；`game.wiki` 标题 = 11 个；Steam 35 成就指南 = "all 10 endings"。到底几个？为什么不同？

### 5.2 页面结构（`/endings/all-endings-guide/`）

1. **首屏结论**：一句话给出实机结论（例："共有 N 个结局，另有 M 条路线与 K 种 ruin 变体——这是数字不一致的原因"）。
2. **H2：How many endings does Drunken Goddess Reflux have?** → 对照表。
3. **H2：The endings number discrepancy explained** → 逐家来源 + 差异归因。
4. **H2：All endings and how to trigger each** → 逐条：结局名 / 触发条件 / 关键选择 / **2–3 张图**（触发画面、选项界面、结局画面）。
5. **H2：Missable endings checklist** → 易漏清单。
6. **FAQ**：`Is there a true ending?`、`Can you get all endings in one playthrough?`、`How long to see every ending?`

### 5.3 对照表模板（实机跑完后填数）

| 说法 | 出处 | 其所指 | 实际对应 | 是否准确 |
|---|---|---|---|---|
| 7 endings | drunkengoddessreflux.quest | 主结局数 | 待实机确认 | 待定 |
| all seven / 7 Routes | drunkengoddessreflux-guide.wiki | 主结局 + 路线混用 | 待实机确认 | 待定 |
| 11 endings | drunkengoddessrefluxgame.wiki | 含 ruin 变体/分支 | 待实机确认 | 待定 |
| all 10 endings | Steam 社区指南 | 成就口径 | 待实机确认 | 待定 |

> 落笔前必须实机验证并在页面写明验证方式（存档/周目/触发条件），否则不写具体数字。

---

## 6. 排期与交付物（逐页交付，不铺半成品）

> D0 = 2026-12-09（**周三**）

**为什么改成逐页**：哥飞在 10 群（2025-08-19）说得很明确——「我们建议的做法是一个页面一个页面做，一个网站至少有一个页面，就可以上线了。但是这个页面需要是完善的页面，而不能是半成品」「正确做法，不是做 5 个半成品页面，而是做一个完善的页面」。原 D0–D7 出 26 页等于批量铺页，与这条直接冲突。

| 阶段 | 日期 | 交付物 | 验收标准 |
|---|---|---|---|
| **D0** | 12-09（周三） | 购买域名；站点骨架；`/`、`/about/`（含 Fact-Sourcing Policy 与非官方声明）；sitemap.xml、robots.txt、404、favicon | 首页 3 秒内可打开；四张信息卡有当日真实数据；About 写明来源策略 |
| **D0 夜–D1** | 12-09~10 | `/endings/all-endings-guide/`（对照表 + 逐条触发 + 每结局 2–3 张图 + 易漏清单 + FAQ） | 四家说法全部解释清楚；≥6 张实机截图且 alt 成句；3 条内链 |
| **D2** | 12-11 | `/guides/achievements-guide/`（35 条逐条：名称 + 触发条件 + 末尾"最易漏的 5 个"） | **先核实"35"这个数**；35 条齐全、可勾选清单、比 Steam 那篇更细 |
| **D3** | 12-12 | GSC 提交 sitemap；对已上线核心页逐个"请求编入索引"；首页 `/`、全结局页、About 各配 1 条外链素材 | 站点地图已提交 + 首页能用 `site:drunkengoddessguide.com` 查到 |
| **D4** | 12-13 | `/endings/true-ending/`；四页互链与图片复查 | 明确回答"有没有真结局"；四页完成度达标、无空段落无占位符 |
| **D5–D10** | 12-14~19 | 英文剩余 11 页，**一页一页做，做完一页上一页**（顺序见 §3.1 第 6–15 行） | 每页都满足 §4.1 全部字段；不批量导入草稿 |
| **D14** | 12-23 | 看 Google Trends 该游戏日热度 | 跌破个位数 → 止损转练手站；≥20 → 继续扩页 |
| **D15 之后** | 12-24 起 | 多语启动：先查中文真实叫法 → 写简中 5 页 → 日文 5 页 | 关键词来自目标语言搜索结果，非英文直译 |

**多语为什么不能翻译**：哥飞同一段说——「你做日语页面时，也应该先找到日语关键词，然后基于日语关键词去编写日语内容。而不是直接拿英文翻译为日语。」他列了两个代价：一是「上的多语言页面实际上没有覆盖关键词，无法用于填充搜索结果，于是谷歌认为你的网页质量低」；二是「批量上质量低页面，会导致低权重新站被 K」。

### 6.1 每页固定动作

查证 → 写首屏结论 → 写 2–4 个 H2 正文 → 截图并裁切（结局页 2–3 张）→ 填 alt/文件名 → 填元信息 → 加 3 条内链 → 自检（字数/关键词/结构化数据/移动端）→ 上线 → 次日看是否被抓取。

---

## 7. 技术实现要求

| 项 | 要求 |
|---|---|
| 形态 | 静态站（Astro / Hugo / Next SSG 任选，优先 Astro 内容集合） |
| 性能 | LCP < 2.5s、CLS < 0.1、图片 WebP + 显式宽高、懒加载 |
| 移动优先 | 360px 宽度不横向滚动；表格可横向滑动 |
| 结构化数据 | Article、BreadcrumbList、FAQPage（仅限页面真有 FAQ） |
| 索引 | `sitemap.xml` 自动生成；`robots.txt` 放行；canonical 自指 |
| 多语 | 多语页面**真正做出来之后**再加 `hreflang`（en / zh-Hans / zh-Hant / ja + `x-default`），不建空语言目录 |
| 分析 | 接 Google Search Console（D3 提交）+ 轻量统计（Plausible/GA4 二选一） |
| 页脚 | 固定非官方粉丝站声明（不用游戏方 logo 冒充官方） |

---

## 8. 上线后运营与验收节点

| 节点 | 日期 | 动作 | 判定 |
|---|---|---|---|
| **D3** | 12-12 | GSC 提交 sitemap；对已上线核心页逐个请求收录 | **站点地图已提交 + 核心页已请求收录 + 首页 `site:` 可查**（新域名收录通常 1–7 天，不按"索引页数 ≥11"考核） |
| **D15** | 12-24 | 看 GSC 中"有曝光无排名"的页面 | 只对其中 2–3 页考虑 1–3 条 DR 40+ 客座文章；其余继续靠内容 |
| **D30** | 2027-01-08 | 复盘英文 15 页完成度与图片搜索进账 | 英文页全量完成 → 启动简中；未完成 → 先补齐再扩语 |

> 主词那 100–210 个引用域不用管，不参与竞争判断。

---

## 9. 变现方案

| 阶段 | 策略 |
|---|---|
| 0–D14 | **不挂任何广告**，先把索引、曝光、内链跑通 |
| D15 之后（有稳定曝光） | 上 Google Adsense 兜底（原则：每一个流量都不浪费） |
| 广告位 | 正文首屏下 1 个 + 文中 1 个 + 页尾 1 个；不做弹窗、不做自动播放视频 |
| 备选 | 若因成人内容审核不通过，改用不敏感画面重截后再审；仍不过则保持无广告，不接低质联盟 |

---

## 10. 风险与合规

| 风险 | 影响 | 应对 |
|---|---|---|
| 内容审核（游戏带 Hentai / Sexual Content / 大量饮酒呕吐标签） | Adsense 拒审、SafeSearch 折叠、部分渠道限流 | 截图只用不露骨的游戏画面；About 明示成熟内容提示；**先核实谷歌是否判成人内容**，据此决定图片策略与广告路径 |
| 结局数写错 | 核心差异化崩塌、信任受损 | 未实机验证前不写具体数字；页面标 Last verified；发现错误 24h 内更正并更新日期 |
| 成就数不等于 35 | URL、目标词、整页内容作废 | D2 落笔前先数 Steam 成就列表；不是 35 则改 slug 与目标词 |
| 多语批量低质 | 低权重新站被 K | 不做英译批量铺页；一页一语言量做完再上 |
| 竞品抢注/跟进 | 域名与关键词被占 | 今日注册域名；D0 夜间先上核心词页面占位 |
| 热点一次性 | 投入打水漂 | D14 趋势判据硬执行止损 |
| 版权 | 游戏素材滥用 | 哥飞 5 群（2024-12-08）：「出于引用目的，而不是混淆目的的使用，是没问题的」「因为你在帮助对方宣传对方产品」。截图限于攻略引用、标注游戏名来源，不做素材包/壁纸分发，不用官方 logo 冒充官方 |
| 外链风险 | 被惩罚 | 不买链接、不灌 Reddit/Discord、不做 PBN |

---

## 11. 指标看板（每周记录）

| 指标 | 目标（D15） | 目标（D30） |
|---|---|---|
| 英文上线页数 | 4 页内容（首页/全结局/成就/真结局）+ About | 15（英文全量） |
| 被收录页数 | ≥ 4 | ≥ 15 |
| GSC 展现量/周 | 建立基线 | 环比增长 |
| 有点击关键词数 | ≥ 3 | ≥ 10 |
| 核心页排名（all endings） | 进前 50 | 进前 20 |
| 图片搜索进账 | 有展现即可 | 占总点击 ≥ 15% |
| 外链 | 免费目录 + Steam 指南，**5–10 个来源站的链接或提及**（nofollow 不计引用域） | 10–20 个来源站链接或提及 |

---

## 12. 待核实清单（落笔前必须清空）

- [ ] 结局总数、真结局是否存在、各结局触发条件（实机）
- [ ] 7 / 10 / 11 三种说法的具体所指（结局 / 路线 / ruin 变体）
- [ ] **"35 个成就"这个数字本身**——URL 与目标词都押在 35 上，不是 35 则整页重写
- [ ] 发售日、平台、语言、配置（Steam 商店页）
- [ ] **价格**：Steam 现价（当前 HK$27.00）、区域价、首发折扣（不抄竞品）
- [ ] **游戏是否被谷歌判为成人内容**（决定 SafeSearch 表现与 Adsense 可行性）
- [ ] **中/日玩家的实际搜索用词**（关键词工具只有英文美国口径，需人工看两边搜索结果）
- [ ] 是否真有兑换码（无则明确不设 Codes 板块）
- [ ] Demo 当前状态（已取消 / 未发布 / 仍可下）
- [ ] Google Play 同名 App 是否官方
- [ ] 酒精度档位数量（`.quest` 称 18 档）
- [ ] 轮盘概率与中毒值/冰锥重置机制的具体数值（实机）
- [ ] 卡牌总数与获取方式（实机 + 游戏内图鉴）
- [ ] 别名完整集合（pukey goddess shot trick / who you / alliance arts …）
- [ ] 主题曲创作者署名（Aiobahn +81 / DEMONDICE / Nanahira）

---

## 13. 素材清单

- 实机截图：每结局 2–3 张（触发画面 / 选项界面 / 结局画面）、成就界面 2 张、酒单界面 2 张、卡牌图鉴若干、角色页 2 张、首页首屏 1 张（全部规避露骨画面）
- 图片规范：WebP、宽 1280px、文件名英文关键词、alt 写成完整句子
- 图标：favicon 32/180、og:image 1200×630（自制，不用官方 logo）

---

## 14. 修订记录（v1.0 → v1.1）

| # | 位置 | 改动 |
|---|---|---|
| 1 | §6、§0 | 排期改为 D0–D4 只交付 4 页英文，逐页做完善；26 页/7 天改成 30 页循序上线 |
| 2 | §6、§3.1 | 多语改为"先取本地关键词再写"，延后到 D15 后，中文优先、日文其次；取消英译铺页 |
| 3 | §3.1 | 页数口径统一为 30 页（英文 15 + 多语 15），表格编号到 30，§11 指标同步 |
| 4 | §6 | D0 标注改为周三（2026-12-09） |
| 5 | §4.2 | Title 示例去掉未核实的 7/10/11，改为 `All Endings & How to Unlock Every Route` |
| 6 | §2.1、§3.1 | 删除"抄竞品长 slug"，全站统一短 slug |
| 7 | §4.3、§12 | 价格改为现取 Steam 商店页（HK$27.00），写入待核实清单 |
| 8 | §4.2 | 首页别名行拆为"又名"与"开发商/发行商"两行 |
| 9 | §4.1、§5.2、§13 | 图片加码：结局页 2–3 张、alt 成句，明确图片搜索为主要流量入口 |
| 10 | §1.1、§3.1 | 补 3 页机制页：`/guides/beginner-guide/`、`/guides/roulette-and-ice-pick/`、`/cards/` |
| 11 | §8、§11 | D3 验收改为"sitemap 已提交 + 核心页请求收录 + 首页 site: 可查" |
| 12 | §11 | 外链口径改为"来源站的链接或提及"，nofollow 不计引用域 |
| 13 | §10 | 版权表述改用哥飞 5 群（2024-12-08）"引用目的"说法 |
| 14 | §12 | 新增 3 条待核实：成人内容判定、本地搜索用词、成就数是否为 35 |
