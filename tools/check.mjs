#!/usr/bin/env node
// link-tidy 仓库自检。零依赖，只读，不联网，不改文件。
//
// 用法： node tools/check.mjs [--verbose]
// 退出码：0 = 全部通过；1 = 有检查失败。
//
// 为什么需要它：README 里有几处「写死的数字」（认几种盘、多大体积），
// 这些数字和 index.html 里的规则表会各自漂移。这里把两边的真相对起来。

import { readFileSync, existsSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = dirname(dirname(fileURLToPath(import.meta.url)));
const VERBOSE = process.argv.includes('--verbose');

let failed = 0;
const ok = (label, detail = '') => console.log(`✅ ${label}${detail ? ` —— ${detail}` : ''}`);
const bad = (label, detail = '') => { failed++; console.log(`❌ ${label}${detail ? ` —— ${detail}` : ''}`); };
const note = (msg) => { if (VERBOSE) console.log(`   · ${msg}`); };

const read = (p) => readFileSync(join(ROOT, p), 'utf8');

// ---------------------------------------------------------------- 1. 规则表
// index.html 里 PROVIDERS 数组的字面量：{id:"quark", name:"夸克", re:/…/}
const html = read('index.html');
const providers = [...html.matchAll(/\{\s*id\s*:\s*"([^"]+)"\s*,\s*name\s*:\s*"([^"]+)"/g)]
  .map((m) => ({ id: m[1], name: m[2] }));

if (providers.length === 0) {
  bad('规则表', 'index.html 里找不到任何 {id:…, name:…} 规则');
} else {
  ok('规则表', `${providers.length} 条：${providers.map((p) => p.name).join(' / ')}`);
}

// ---------------------------------------------------------------- 2. 数字一致
// README 里写「共 N 种」，英文写「— N services」。两处都必须等于规则表条数。
const claims = [
  ['README.md', /共\s*(\d+)\s*种/],
  ['README.en.md', /—\s*(\d+)\s+services/],
];
for (const [file, re] of claims) {
  if (!existsSync(join(ROOT, file))) { bad(`${file} 存在`); continue; }
  const m = read(file).match(re);
  if (!m) { bad(`${file} 的盘数声明`, '找不到「共 N 种」/「— N services」这类句子'); continue; }
  const n = Number(m[1]);
  if (n === providers.length) ok(`${file} 盘数`, `${n} 种，与规则表一致`);
  else bad(`${file} 盘数`, `写的是 ${n} 种，规则表里是 ${providers.length} 条`);
}

// 中英 README 列出的盘名要真的在规则表里出现（防止列了没实现的盘）
for (const file of ['README.md', 'README.en.md']) {
  if (!existsSync(join(ROOT, file))) continue;
  const body = read(file);
  const missing = providers.filter((p) => !body.includes(p.name));
  if (missing.length === 0) note(`${file} 覆盖了全部盘名`);
  else note(`${file} 未提及：${missing.map((p) => p.name).join(' / ')}（仅提示，不判失败）`);
}

// ---------------------------------------------------------------- 3. 纯本地
// 「纯本地、没有 fetch」是对外承诺，也是它敢让你粘内容进来的理由。
const networkCalls = [
  ['fetch(', /\bfetch\s*\(/],
  ['XMLHttpRequest', /XMLHttpRequest/],
  ['WebSocket', /\bWebSocket\b/],
  ['sendBeacon', /sendBeacon/],
  ['<script src=…>', /<script[^>]+\bsrc\s*=/i],
  ['外链 <link href="http…">', /<link[^>]+href\s*=\s*["']https?:/i],
  ['外链 <img src="http…">', /<img[^>]+src\s*=\s*["']https?:/i],
];
const hits = networkCalls.filter(([, re]) => re.test(html));
if (hits.length === 0) ok('纯本地', 'index.html 无 fetch / XHR / WebSocket / 外链资源');
else bad('纯本地', `index.html 里出现：${hits.map(([n]) => n).join('、')}`);

// ---------------------------------------------------------------- 4. 双语互链
const langPairs = [['README.md', 'README.en.md'], ['README.en.md', 'README.md']];
for (const [self, other] of langPairs) {
  if (!existsSync(join(ROOT, other))) { bad(`双语：${other} 存在`); continue; }
  // 切换链接有两种写法：markdown 的 (README.en.md) 与 badge 的 href="README.en.md"
  const body = read(self);
  if (body.includes(`(${other})`) || body.includes(`href="${other}"`)) ok(`双语：${self} → ${other}`);
  else bad(`双语：${self} → ${other}`, '顶部切换链接缺失');
}

// ---------------------------------------------------------------- 5. 体积声明
// README 用 shields badge 写「13 KB」（URL 里是 13%20KB，%20 是空格），按 HTML 实际字节数复核，允许 ±2 KB。
const sizeClaim = read('README.md').match(/(\d+)(?:%20|\s)KB/);
if (sizeClaim) {
  const claimed = Number(sizeClaim[1]);
  const actual = Math.round(statSync(join(ROOT, 'index.html')).size / 1024);
  if (Math.abs(actual - claimed) <= 2) ok('体积声明', `README ${claimed} KB，index.html 实测 ${actual} KB`);
  else bad('体积声明', `README 写 ${claimed} KB，index.html 实测 ${actual} KB`);
} else {
  note('README 里没有 KB 体积声明，跳过');
}

// ---------------------------------------------------------------- 6. 必需文件
for (const f of ['index.html', 'README.md', 'README.en.md', 'CHANGELOG.md', 'LICENSE', 'build.sh',
                 'docs/social-preview.png']) {
  if (existsSync(join(ROOT, f))) note(`存在 ${f}`);
  else bad(`必需文件 ${f}`);
}
if (existsSync(join(ROOT, 'docs/social-preview.png'))) ok('社交预览图存在');

// ---------------------------------------------------------------- 汇总
console.log(failed === 0 ? '\n✅ 全部通过' : `\n❌ ${failed} 项失败`);
process.exit(failed === 0 ? 0 : 1);
