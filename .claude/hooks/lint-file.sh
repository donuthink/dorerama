#!/bin/sh
# 고친 파일 하나를 ESLint와 Prettier 순서로 고치고, 남은 ESLint 오류를 Claude에게 돌려준다.
file=$(node -e 'let d="";process.stdin.on("data",c=>d+=c).on("end",()=>{try{process.stdout.write(JSON.parse(d).tool_input.file_path||"")}catch{}})')
case "$file" in
  *.ts|*.tsx|*.js|*.mjs) ;;
  *) exit 0 ;;
esac
cd "$CLAUDE_PROJECT_DIR" || exit 0
out=$(npx eslint --fix "$file" 2>&1)
status=$?
npx prettier --write --log-level warn "$file" >/dev/null 2>&1
[ $status -eq 0 ] || { echo "$out" >&2; exit 2; }
exit 0
