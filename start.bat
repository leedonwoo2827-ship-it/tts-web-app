@echo off
chcp 65001 >nul
echo ========================================
echo 🚀 TTS 웹 애플리케이션 시작
echo ========================================
echo.
echo 서버를 시작하는 중...
echo.
echo 📍 프론트엔드: http://localhost:3000
echo 📍 백엔드 API: http://localhost:8000
echo 📚 API 문서: http://localhost:8000/docs
echo.
echo 브라우저가 자동으로 열립니다!
echo 종료하려면 이 창을 닫으세요.
echo.
echo ========================================
echo.

REM 현재 디렉토리 저장
set "ROOT_DIR=%CD%"

REM Python API 서버를 새 창에서 시작
start "Python API Server" cmd /c "cd /d %ROOT_DIR% && python api_server.py"

REM 3초 대기 (API 서버가 시작될 시간)
echo Python API 서버 시작 중... (3초 대기)
timeout /t 3 /nobreak >nul

REM Next.js 서버 시작
echo.
echo Next.js 서버 시작 중...
cd /d "%ROOT_DIR%\tts-web"
call npm run dev:next
