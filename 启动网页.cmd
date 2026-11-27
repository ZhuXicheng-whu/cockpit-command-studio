@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"
where node >nul 2>nul
if %errorlevel%==0 (
  node scripts/server.mjs --open
) else (
  if exist "C:\Program Files\WindowsApps\OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt\dependencies\node\bin\node.exe" (
    "C:\Program Files\WindowsApps\OpenAI.CodexPrimaryRuntime.v26-1123-915-0_26.1123.915.0_x64__3k8sg7r9htsxt\dependencies\node\bin\node.exe" scripts/server.mjs --open
  ) else (
    echo 请先安装 Node.js 22 或更新版本，然后重新打开此文件。
  )
)
pause
