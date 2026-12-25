@echo off
setlocal
cd /d "%~dp0"
title PAXTEK Homepage
set "NODE_EXE=node"
where.exe node >nul 2>nul
if errorlevel 1 set "NODE_EXE=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
echo PAXTEK  http://localhost:3000/
echo Leave this window open while previewing. Press Ctrl+C to stop.
"%NODE_EXE%" ".\node_modules\vite\bin\vite.js" --open
if errorlevel 1 (
  echo If the server is already running, open http://localhost:3000/
  echo For setup instructions see README.md.
  pause
)
endlocal
