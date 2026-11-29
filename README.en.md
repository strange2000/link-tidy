<div align="center">

<img src="assets/banner.svg" alt="link-tidy — scattered netdisk links, in and out as one usable list" width="100%">

<h1>🔗 Link Tidy</h1>

<p>
<b>🌐 Language / 语言</b><br>
<a href="README.md"><img src="https://img.shields.io/badge/%E7%AE%80%E4%BD%93%E4%B8%AD%E6%96%87-%E5%88%87%E6%8D%A2%E8%AF%AD%E8%A8%80-2f6feb?style=for-the-badge" alt="switch language" height="28"></a>
<a href="README.en.md"><img src="https://img.shields.io/badge/English-current-brightgreen?style=for-the-badge" alt="current" height="28"></a><br>
<sub>Current: English　·　切换到简体中文 →</sub>
</p>

<p>
<a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-3da639?style=for-the-badge" alt="MIT"></a>
<a href="CHANGELOG.md"><img src="https://img.shields.io/badge/version-0.1.0-ff8f2e?style=for-the-badge" alt="0.1.0"></a>
<a href="#"><img src="https://img.shields.io/badge/platform-Mi%20Browser%20%C2%B7%20web%20app-2f6feb?style=for-the-badge" alt="platform"></a>
<br>
<a href="#-privacy"><img src="https://img.shields.io/badge/offline-no%20network-2dd4bf?style=for-the-badge" alt="offline"></a>
<a href="#"><img src="https://img.shields.io/badge/size-13%20KB-c85cff?style=for-the-badge" alt="size"></a>
<a href="https://github.com/strange2000/link-tidy/actions/workflows/check.yml"><img src="https://img.shields.io/github/actions/workflow/status/strange2000/link-tidy/check.yml?style=for-the-badge&amp;label=check" alt="check"></a>
</p>

<p><b>Turn a pile of scattered cloud-drive share links into one clean, usable list.</b><br>
Paste mixed text — it detects the drive type, removes duplicates, re-attaches extraction codes, and exports Markdown.</p>

</div>

> ### 🎯 The problem
> Shared links and saved resources usually live across dozens of chat messages: **a link here, an extraction code there**, some repeated several times, some truncated when copied. Finding one means scrolling and stitching by hand.
>
> Paste the whole block; let it do the stitching.

## ✨ What it does

| Capability | Detail |
| --- | --- |
| 🔍 Drive detection | Quark / Baidu / Aliyun / UC / 115 / Tianyi / Xunlei / 123 / PikPak — 9 services |
| 🧹 Deduplication | Same share with different params counts once; duplicates are greyed out |
| 🔑 Code pairing | Re-attaches `提取码: x9k2` style codes to the right link |
| 📚 Grouping | Sorted by drive type, with counts |
| ⚠️ Flagging | Missing code in amber, unknown host in red |
| 📤 Export | Copy all complete links (`pwd=` / `password=` / `code=` appended), or export Markdown |

## 🚀 Usage

Open `index.html` in any browser — no server, no build step.

1. Paste the mixed text
2. Hit “整理”
3. Copy a single complete link, open it, or copy/export everything at once

Your pasted text stays on this device and is restored next time (hit “清空” to delete).

## 🔒 Privacy

- **No network**: not a single `fetch` or `XMLHttpRequest`
- **No analytics, no accounts, no uploads**
- **No keys**: nothing to configure
- **Local only**: stored in `localStorage`

## 🧩 How it works

Three steps, all local:

1. **Regex-extract URLs** from each line
2. **Match the host** against 9 patterns to classify the drive
3. **Build a dedupe key** by stripping `?query`, `#hash` and trailing slashes, lowercased

Extraction codes are taken from after `提取码 / 访问码 / 密码`, or from `pwd` / `password` / `code` query params.

## 🛠️ Build

```sh
sh build.sh          # produces link-tidy-<version>.zip
```

The zip contains only `index.html`, matching the submission spec (pure static front-end, no server scripts).

`build.sh` needs the `zip` command: bundled with macOS / Linux; on Windows use Git Bash, or `winget install GnuWin32.Zip`.

## 📄 License

[MIT](LICENSE) — use it, change it, just keep the copyright notice.

---

<sub>Mi Browser Vibe Coding Contest entry · Interactive app · Personal tools track</sub>
