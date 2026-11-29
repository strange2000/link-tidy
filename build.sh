#!/bin/sh
# 把 index.html 打成可提交的小米浏览器互动应用 zip。
# 用法：sh build.sh
set -e
cd "$(dirname "$0")" || exit 1

[ -f index.html ] || { echo "缺少 index.html"; exit 1; }

VER="0.1.0"
OUT="链接整理-$VER.zip"

rm -f "$OUT"
zip -X "$OUT" index.html > /dev/null

echo "已生成 $OUT"
unzip -l "$OUT"

# 简单自检：包里不能有服务端脚本
BAD=$(unzip -l "$OUT" | grep -cE '\.(sh|bat|php|jsp|exe)$' || true)
if [ "$BAD" != "0" ]; then
  echo "警告：包里包含可执行或服务端脚本，互动应用审核会拒"
  exit 2
fi
echo "自检通过：纯静态资源"
