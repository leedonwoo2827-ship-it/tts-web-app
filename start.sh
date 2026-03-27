#!/bin/bash
echo "========================================"
echo "🚀 TTS 웹 애플리케이션 시작"
echo "========================================"
echo
echo "서버를 시작하는 중..."
echo
echo "📍 프론트엔드: http://localhost:3000"
echo "📍 백엔드 API: http://localhost:8000"
echo "📚 API 문서: http://localhost:8000/docs"
echo
echo "브라우저가 자동으로 열립니다!"
echo "종료하려면 Ctrl+C를 누르세요."
echo
echo "========================================"
echo

cd tts-web
npm run dev
