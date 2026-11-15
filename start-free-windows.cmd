@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js 22 이상을 https://nodejs.org 에서 설치하세요.
  pause
  exit /b 1
)
where ollama >nul 2>nul
if errorlevel 1 (
  echo Ollama를 https://ollama.com/download 에서 설치하고 다시 실행하세요.
  pause
  exit /b 1
)
echo 로컬 모델을 확인합니다. 최초 실행은 무료 모델 다운로드로 시간이 걸립니다.
ollama pull qwen3:1.7b
if errorlevel 1 (
  echo Ollama 앱 실행과 인터넷 연결을 확인하세요.
  pause
  exit /b 1
)
if not exist node_modules (
  call npm ci
  if errorlevel 1 exit /b 1
)
rem Override existing paid settings without modifying the user's .env file.
set APP_MODE=local
set TTS_ENABLED=false
set OLLAMA_MODEL=qwen3:1.7b
set OLLAMA_URL=http://127.0.0.1:11434
set PORT=3000
echo http://127.0.0.1:3000 을 브라우저에서 여세요.
echo 현재 버전은 실제 AI 대화와 자동 혼잣말의 자막 테스트입니다. 음성은 아직 연결되지 않았습니다.
call npm start
pause
