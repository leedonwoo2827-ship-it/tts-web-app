'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import axios from 'axios'

interface Voice {
  id: number
  name: string
  isKorean: boolean
}

export default function Home() {
  const [file, setFile] = useState<File | null>(null)
  const [voices, setVoices] = useState<Voice[]>([])
  const [selectedVoice, setSelectedVoice] = useState<number>(0)
  const [speed, setSpeed] = useState<number>(150)
  const [loading, setLoading] = useState<boolean>(false)
  const [audioUrl, setAudioUrl] = useState<string | null>(null)
  const [status, setStatus] = useState<string>('')

  // 목소리 목록 가져오기
  const fetchVoices = async () => {
    try {
      const response = await axios.get('http://localhost:8000/voices')
      setVoices(response.data.voices)
      if (response.data.voices.length > 0) {
        setSelectedVoice(response.data.voices[0].id)
      }
    } catch (error) {
      console.error('목소리 목록 가져오기 실패:', error)
      setStatus('❌ 서버에 연결할 수 없습니다. Python API 서버가 실행 중인지 확인하세요.')
    }
  }

  // 컴포넌트 마운트 시 목소리 목록 가져오기
  useState(() => {
    fetchVoices()
  })

  // 파일 드롭 처리
  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0])
      setStatus(`📄 파일 선택됨: ${acceptedFiles[0].name}`)
    }
  }, [])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/plain': ['.txt']
    },
    multiple: false
  })

  // TTS 생성
  const handleGenerate = async () => {
    if (!file) {
      setStatus('❌ 텍스트 파일을 먼저 업로드해주세요!')
      return
    }

    setLoading(true)
    setStatus('🎙️ 음성 생성 중...')
    setAudioUrl(null)

    try {
      const formData = new FormData()
      formData.append('file', file)
      formData.append('voice_index', selectedVoice.toString())
      formData.append('speed', speed.toString())

      const response = await axios.post('http://localhost:8000/generate', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        },
        responseType: 'blob'
      })

      // 음성 파일 URL 생성
      const audioBlob = new Blob([response.data], { type: 'audio/mpeg' })
      const url = URL.createObjectURL(audioBlob)
      setAudioUrl(url)
      setStatus('✅ 음성 생성 완료!')
    } catch (error: any) {
      console.error('음성 생성 실패:', error)
      setStatus(`❌ 오류 발생: ${error.response?.data?.detail || error.message}`)
    } finally {
      setLoading(false)
    }
  }

  // 다운로드
  const handleDownload = () => {
    if (audioUrl) {
      const a = document.createElement('a')
      a.href = audioUrl
      a.download = `${file?.name.replace('.txt', '')}_audio.mp3` || 'audio.mp3'
      document.body.appendChild(a)
      a.click()
      document.body.removeChild(a)
    }
  }

  return (
    <main className="min-h-screen p-8 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-4xl mx-auto">
        {/* 헤더 */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            🎤 텍스트 → 음성 변환기
          </h1>
          <p className="text-gray-600">
            로컬 오프라인 TTS (인터넷 연결 불필요!)
          </p>
        </div>

        {/* 메인 카드 */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          {/* 파일 업로드 */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              📄 1. 텍스트 파일 업로드
            </h2>
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-all ${
                isDragActive
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-300 hover:border-blue-400 hover:bg-gray-50'
              }`}
            >
              <input {...getInputProps()} />
              {file ? (
                <div>
                  <p className="text-green-600 font-medium">✓ {file.name}</p>
                  <p className="text-sm text-gray-500 mt-1">
                    클릭하거나 드래그하여 다른 파일 선택
                  </p>
                </div>
              ) : (
                <div>
                  <p className="text-gray-600 font-medium">
                    {isDragActive
                      ? '여기에 파일을 놓으세요'
                      : '텍스트 파일을 드래그하거나 클릭하여 선택'}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">(.txt 파일만 지원)</p>
                </div>
              )}
            </div>
          </div>

          {/* 목소리 선택 */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              🎤 2. 목소리 선택
            </h2>
            <select
              value={selectedVoice}
              onChange={(e) => setSelectedVoice(Number(e.target.value))}
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {voices.map((voice) => (
                <option key={voice.id} value={voice.id}>
                  {voice.isKorean ? '🇰🇷 ' : ''}{voice.name}
                </option>
              ))}
            </select>
            <p className="text-sm text-gray-500 mt-2">
              한국어 목소리는 🇰🇷 아이콘으로 표시됩니다
            </p>
          </div>

          {/* 속도 조절 */}
          <div className="mb-6">
            <h2 className="text-xl font-semibold text-gray-800 mb-3">
              ⚡ 3. 속도 조절
            </h2>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600 w-16">느림</span>
              <input
                type="range"
                min="100"
                max="200"
                step="10"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
              />
              <span className="text-sm text-gray-600 w-16">빠름</span>
            </div>
            <p className="text-center text-sm text-gray-600 mt-2">
              현재 속도: {speed} WPM
            </p>
          </div>

          {/* 생성 버튼 */}
          <button
            onClick={handleGenerate}
            disabled={loading || !file}
            className={`w-full py-4 rounded-lg font-semibold text-white transition-all ${
              loading || !file
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 active:scale-95'
            }`}
          >
            {loading ? '🎙️ 생성 중...' : '🎙️ 음성 생성'}
          </button>

          {/* 상태 메시지 */}
          {status && (
            <div className="mt-4 p-4 bg-gray-100 rounded-lg">
              <p className="text-gray-700 whitespace-pre-line">{status}</p>
            </div>
          )}

          {/* 오디오 플레이어 */}
          {audioUrl && (
            <div className="mt-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-3">
                🔊 4. 생성된 음성
              </h2>
              <audio controls src={audioUrl} className="w-full mb-4" />
              <button
                onClick={handleDownload}
                className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg transition-all active:scale-95"
              >
                💾 다운로드
              </button>
            </div>
          )}
        </div>

        {/* 푸터 */}
        <div className="mt-8 text-center text-gray-600 text-sm">
          <p>💡 완전히 오프라인으로 작동합니다 (인터넷 불필요!)</p>
          <p className="mt-2">⚙️ Python API: http://localhost:8000</p>
        </div>
      </div>
    </main>
  )
}
