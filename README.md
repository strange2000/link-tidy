<div align="center">

<img src="assets/banner.svg" alt="link-tidy — 把散落在聊天记录里的网盘链接，整理成一份能直接用的清单" width="100%">

<h1>🔗 链接整理 · Link Tidy</h1>

<p>
<b>🌐 语言 / Language</b><br>
<a href="README.md"><img src="https://img.shields.io/badge/%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-%E5%BD%93%E5%89%8D-brightgreen?style=for-the-badge" alt="current" height="28"></a>
<a href="README.en.md"><img src="https://img.shields.io/badge/English-%E5%88%87%E6%8D%A2%E8%AF%AD%E8%A8%80-2f6feb?style=for-the-badge" alt="switch language" height="28"></a><br>
<sub>当前：简体中文　·　Switch to English →</sub>
</p>

<p>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-3da639?style=for-the-badge" alt="MIT"></a>
<a href="CHANGELOG.md"><img src="https://img.shields.io/badge/version-0.1.0-ff8f2e?style=for-the-badge" alt="0.1.0"></a>
<a href="#"><img src="https://img.shields.io/badge/platform-%E5%B0%8F%E7%B1%B3%E6%B5%8F%E8%A7%88%E5%99%A8%20%C2%B7%20%E4%BA%92%E5%8A%A8%E5%BA%94%E7%94%A8-2f6feb?style=for-the-badge" alt="platform"></a>
<br>
<a href="#-隐私"><img src="https://img.shields.io/badge/%E4%B8%8D%E8%81%94%E7%BD%91-%E7%BA%AF%E6%9C%AC%E5%9C%B0-2dd4bf?style=for-the-badge" alt="offline"></a>
<a href="#"><img src="https://img.shields.io/badge/size-13%20KB-c85cff?style=for-the-badge" alt="size"></a>
<a href="https://github.com/strange2000/link-tidy/actions/workflows/check.yml"><img src="https://img.shields.io/github/actions/workflow/status/strange2000/link-tidy/check.yml?style=for-the-badge&amp;label=check" alt="check"></a>
</p>

<p><b>把聊天记录里散落的网盘分享链接，整理成一份能直接用的清单。</b><br>
粘一段混杂文本，自动识别盘类型、去重、把提取码配回链接、导出 Markdown。</p>

</div>

> ### 🎯 它解决的问题
> 朋友发来的分享链接、自己收藏的资料，通常散在几十条聊天记录里：**链接一个、提取码一个**，有的重复好几遍，有的复制时把尾巴截断了。要用的时候得一条条翻、一条条拼回去。
>
> 复制这段文本，它替你把这件事做完。

## ✨ 能做什么

| 能力 | 说明 |
| --- | --- |
| 🔍 识别盘类型 | 夸克 / 百度 / 阿里云盘 / UC / 115 / 天翼 / 迅雷 / 123 / PikPak，共 9 种 |
| 🧹 去重 | 同一分享链接的不同参数视为同一条，重复项标灰 |
| 🔑 配提取码 | 把「提取码: x9k2」这类文字挂回对应链接 |
| 📚 分组 | 按网盘类型分开显示，一眼看清有几条 |
| ⚠️ 标记异常 | 缺提取码标黄，认不出的站点标红 |
| 📤 导出 | 一键复制全部完整链接（自动拼 `pwd=` / `password=` / `code=`），或导出 Markdown 清单 |

## 🚀 怎么用

直接用浏览器打开 `index.html`，不需要服务器、不需要构建。

1. 把混杂的文本粘进输入框
2. 点「整理」
3. 每条结果都能单独复制完整链接或打开；底部可以一次性复制全部、或导出 Markdown

粘过的内容会留在本机，下次打开还在（点「清空」即删）。

## 🔒 隐私

- **不联网**：代码里没有任何 `fetch` / `XMLHttpRequest`，不发一个请求
- **不收集、不上传**：没有统计、没有账号
- **不含密钥**：不需要任何 API key
- **数据在本机**：只存在浏览器 `localStorage`

## 🧩 原理

三件事，全在本地做：

1. **正则抓链接**：从每行文本里抽出 `http(s)://` 地址
2. **域名匹配类型**：用 9 条正则判断属于哪个网盘
3. **去重键**：去掉 `?query`、`#hash` 和末尾斜杠后取小写，同一分享只算一次

提取码优先从「提取码 / 访问码 / 密码」后面抓，其次从 URL 的 `pwd` / `password` / `code` 参数里取。

## 🛠️ 打包

```sh
sh build.sh          # 产出 链接整理-<version>.zip
```

zip 里只有 `index.html`，符合小米浏览器互动应用的提交规格（纯前端静态资源、无服务端脚本）。

`build.sh` 需要 `zip` 命令：macOS / Linux 自带；Windows 用 Git Bash，或 `winget install GnuWin32.Zip`。

## 📄 许可

[MIT](LICENSE) —— 随便用、随便改，保留版权声明即可。

---

<sub>小米浏览器 Vibe Coding 大赛参赛作品 · 互动应用 · 个性工具赛道</sub>
