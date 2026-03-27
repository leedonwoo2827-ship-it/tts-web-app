#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
FastAPI 백엔드 서버 - TTS API
"""

from fastapi import FastAPI, File, UploadFile, Form, HTTPException
from fastapi.responses import FileResponse
from fastapi.middleware.cors import CORSMiddleware
import pyttsx3
import tempfile
import os
from pathlib import Path

app = FastAPI(title="TTS API", description="로컬 오프라인 TTS API")

# CORS 설정 (Next.js와 통신하기 위해)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],  # Next.js 기본 포트
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

def get_voices_list():
    """사용 가능한 목소리 목록 반환"""
    engine = pyttsx3.init()
    voices = engine.getProperty('voices')
    engine.stop()

    voice_list = []
    for idx, voice in enumerate(voices):
        is_korean = 'korean' in voice.name.lower() or 'heami' in voice.name.lower() or 'ko-kr' in voice.id.lower()
        voice_list.append({
            "id": idx,
            "name": voice.name,
            "isKorean": is_korean
        })

    return voice_list

@app.get("/")
async def root():
    """루트 엔드포인트"""
    return {
        "message": "TTS API Server",
        "status": "running",
        "docs": "http://localhost:8000/docs"
    }

@app.get("/voices")
async def get_voices():
    """사용 가능한 목소리 목록 가져오기"""
    try:
        voices = get_voices_list()
        return {"voices": voices}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/generate")
async def generate_tts(
    file: UploadFile = File(...),
    voice_index: int = Form(0),
    speed: int = Form(150)
):
    """텍스트 파일을 음성으로 변환"""
    try:
        # 텍스트 파일 읽기
        content = await file.read()
        text = content.decode('utf-8')

        if not text.strip():
            raise HTTPException(status_code=400, detail="텍스트 파일이 비어있습니다")

        # TTS 엔진 초기화
        engine = pyttsx3.init()

        # 목소리 설정
        voices = engine.getProperty('voices')
        if 0 <= voice_index < len(voices):
            engine.setProperty('voice', voices[voice_index].id)

        # 속도 설정
        engine.setProperty('rate', speed)

        # 임시 출력 파일 생성
        temp_output = tempfile.NamedTemporaryFile(delete=False, suffix=".mp3")
        output_path = temp_output.name
        temp_output.close()

        # 음성 생성
        engine.save_to_file(text, output_path)
        engine.runAndWait()
        engine.stop()

        # 파일이 생성되었는지 확인
        if not os.path.exists(output_path):
            raise HTTPException(status_code=500, detail="음성 파일 생성 실패")

        # 파일 반환
        return FileResponse(
            output_path,
            media_type="audio/mpeg",
            filename=f"{Path(file.filename).stem}_audio.mp3",
            background=None
        )

    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    print("=" * 50)
    print("🚀 TTS API 서버 시작")
    print("=" * 50)
    print("📍 서버 주소: http://localhost:8000")
    print("📚 API 문서: http://localhost:8000/docs")
    print("🌐 Next.js: http://localhost:3000")
    print("=" * 50)
    print("종료하려면 Ctrl+C를 누르세요.")
    print("=" * 50)

    uvicorn.run(app, host="127.0.0.1", port=8000)
