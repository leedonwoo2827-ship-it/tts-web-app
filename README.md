# 🎤 TTS Web App - 텍스트 음성 변환기

Next.js + React + FastAPI로 만든 모던한 텍스트 음성 변환 웹 애플리케이션입니다.
**완전히 오프라인으로 작동**하며, 로컬에서 텍스트를 음성으로 변환할 수 있습니다!

![Screenshot](https://via.placeholder.com/800x400.png?text=TTS+Web+App+Screenshot)

## ✨ 주요 기능

- 🌐 **모던 웹 인터페이스** - Next.js 14 + React 18 + TypeScript + Tailwind CSS
- 📄 **드래그앤드롭** - 텍스트 파일을 쉽게 업로드
- 🎤 **목소리 선택** - 한국어 포함 다양한 목소리 지원 (🇰🇷 표시)
- ⚡ **속도 조절** - 슬라이더로 쉽게 조절 (100-200 WPM)
- 🔊 **실시간 재생** - 생성된 음성을 바로 들을 수 있음
- 💾 **다운로드** - MP3 파일로 저장
- 🔒 **완전 오프라인** - 인터넷 연결 불필요!

## 🚀 빠른 시작

### 1️⃣ 설치

```bash
# 저장소 클론
git clone https://github.com/yourusername/tts-web-app.git
cd tts-web-app

# Python 패키지 설치
pip install -r requirements.txt

# Node.js 패키지 설치
cd tts-web
npm install
cd ..
```

### 2️⃣ 실행

**방법 1: 터미널 2개로 실행 (정석)**

터미널 1 - Python API 서버:
```bash
python api_server.py
```

터미널 2 - Next.js 개발 서버:
```bash
cd tts-web
npm run dev:next
```

**방법 2: 자동 실행 스크립트 (초보자용)**

Windows:
```bash
start.bat
```

Mac/Linux:
```bash
chmod +x start.sh
./start.sh
```

### 3️⃣ 사용

브라우저에서 자동으로 열리거나, 수동으로 접속:
- 🌐 **웹 앱**: http://localhost:3000
- 🔧 **API**: http://localhost:8000
- 📚 **API 문서**: http://localhost:8000/docs

1. 텍스트 파일 (.txt) 업로드 (드래그앤드롭 가능!)
2. 목소리 선택 (한국어는 🇰🇷 표시)
3. 속도 조절
4. "🎙️ 음성 생성" 버튼 클릭
5. 재생 및 다운로드!

## 📁 프로젝트 구조

```
tts-web-app/
├── tts-web/                    # Next.js 프론트엔드
│   ├── app/
│   │   ├── page.tsx            # 메인 페이지
│   │   ├── layout.tsx          # 레이아웃
│   │   └── globals.css         # 스타일
│   ├── package.json
│   └── ...
│
├── api_server.py               # FastAPI 백엔드
├── requirements.txt            # Python 의존성
├── start.bat                   # Windows 실행 스크립트
├── start.sh                    # Mac/Linux 실행 스크립트
├── .gitignore
└── README.md
```

## 🛠️ 기술 스택

### Frontend
- **Next.js 14** - React 프레임워크
- **React 18** - UI 라이브러리
- **TypeScript** - 타입 안정성
- **Tailwind CSS** - 유틸리티 우선 CSS
- **axios** - HTTP 클라이언트
- **react-dropzone** - 파일 업로드

### Backend
- **FastAPI** - Python 웹 프레임워크
- **pyttsx3** - 로컬 TTS 엔진
- **uvicorn** - ASGI 서버

## 📋 요구사항

- **Node.js** 18.0 이상
- **Python** 3.7 이상
- **npm** 또는 **yarn**

## 🌐 API 엔드포인트

### `GET /voices`
사용 가능한 목소리 목록 가져오기

**응답:**
```json
{
  "voices": [
    {
      "id": 0,
      "name": "Microsoft Heami Desktop - Korean",
      "isKorean": true
    }
  ]
}
```

### `POST /generate`
텍스트 파일을 음성으로 변환

**파라미터:**
- `file`: 텍스트 파일 (.txt)
- `voice_index`: 목소리 인덱스 (기본값: 0)
- `speed`: 속도 WPM (기본값: 150)

**응답:** MP3 오디오 파일

## 💡 사용 팁

1. **한국어 텍스트**는 한국어 목소리 (🇰🇷) 선택
2. **학습용**: 느린 속도 (100-120 WPM)
3. **일반 청취**: 보통 속도 (150 WPM)
4. **빠른 습득**: 빠른 속도 (180-200 WPM)

## 🐛 문제 해결

### 브라우저가 자동으로 열리지 않음
수동으로 http://localhost:3000 접속

### "Python API 서버에 연결할 수 없습니다"
- Python API 서버가 실행 중인지 확인
- http://localhost:8000 접속 확인
- 방화벽 설정 확인

### 포트가 이미 사용 중
**Next.js 포트 변경:**
```bash
cd tts-web
npm run dev:next -- -p 3001
```

**API 포트 변경:**
`api_server.py` 파일에서 `port=8000`을 다른 번호로 변경

### 한국어 목소리가 없음
- **Windows**: 설정 → 시간 및 언어 → 음성에서 한국어 음성 추가
- **Mac**: 시스템 환경설정 → 손쉬운 사용 → 음성
- **Linux**: `sudo apt-get install espeak`

## 🎨 스크린샷

<details>
<summary>웹 인터페이스</summary>

![Main Interface](https://via.placeholder.com/800x600.png?text=Main+Interface)
![File Upload](https://via.placeholder.com/800x600.png?text=File+Upload)
![Voice Selection](https://via.placeholder.com/800x600.png?text=Voice+Selection)

</details>

## 📦 프로덕션 빌드

```bash
cd tts-web
npm run build
npm start
```

## 🤝 기여

이슈와 Pull Request를 환영합니다!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

MIT License - 자유롭게 사용하세요!

## 🙏 감사합니다

이 프로젝트는 다음 오픈소스 프로젝트들을 사용합니다:
- [Next.js](https://nextjs.org/)
- [React](https://reactjs.org/)
- [FastAPI](https://fastapi.tiangolo.com/)
- [pyttsx3](https://github.com/nateshmbhat/pyttsx3)
- [Tailwind CSS](https://tailwindcss.com/)

---

Made with ❤️ by [Your Name]
