# 变更记录

每次改动对应仓库里的一次提交。

## 参赛状态

- **2026-11-29** 提交到小米浏览器创作中心
- **2026-11-30** ✅ **通过审核，已上线**
- 作品页：<https://ai.search.miui.com/plaza/detail/?appid=app-0253000c07564f2c993f7f2ac09e4bc3>
- 作品 ID：`app-0253000c07564f2c993f7f2ac09e4bc3`，显示名「链接整理LinkTidy」
- 赛道：互动应用 · 个性工具
- 提交版本：**0.1.0**（`链接整理-0.1.0.zip`，5.2 KB）

## 仓库（未发版）
- 新增仓库自检 `tools/check.mjs` + GitHub Actions（`.github/workflows/check.yml`）：规则表条数 ↔ README 的「共 N 种」、「纯本地」不许出现 fetch/XHR/外链、中英互链、体积声明；失败只标红，不改文件不自动提交
- 新增 `docs/social-preview.png`（1280×640 社交预览图，界面截图取自真实运行结果）
- `build.sh` 在缺 `zip` 命令时给出可直接照做的提示（原先只报 `command not found`）
- README（中英）注明打包依赖 `zip`：macOS / Linux 自带，Windows 用 Git Bash 或 `winget install GnuWin32.Zip`

## 0.1.0 — 首版

- 支持 9 种网盘识别：夸克 / 百度 / 阿里云盘 / UC / 115 / 天翼 / 迅雷 / 123 / PikPak
- 去重：去掉 `?query`、`#hash` 与末尾斜杠后比对，同一分享只算一条
- 提取码配对：从「提取码 / 访问码 / 密码」文字里取，也从 URL 的 `pwd` / `password` / `code` 参数取
- 按盘分组显示，重复标灰、缺提取码标黄、未知站点标红
- 一键复制完整链接（按站点拼 `pwd=` / `password=` / `code=`）
- 导出 Markdown 清单
- `localStorage` 自动保存粘贴内容
- 纯前端单文件，无任何网络请求、无密钥

## 备注

- 打包脚本 `build.sh` 只把 `index.html` 收进 zip，符合互动应用提交规格（纯静态、无服务端脚本）
