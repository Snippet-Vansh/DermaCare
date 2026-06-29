import { useRef, useState, useCallback } from 'react'
import Webcam from 'react-webcam'

export default function FaceScanner({ onCapture }) {
  const webcamRef = useRef(null)
  const [streaming, setStreaming] = useState(false)
  const [captured, setCaptured] = useState(null)

  const capture = useCallback(() => {
    const imageSrc = webcamRef.current?.getScreenshot()
    if (imageSrc) {
      setCaptured(imageSrc)
      setStreaming(false)
    }
  }, [])

  const reset = () => {
    setCaptured(null)
    setStreaming(true)
  }

  const analyze = () => {
    if (captured) onCapture(captured)
  }

  const videoConstraints = {
    width: 640,
    height: 480,
    facingMode: 'user',
  }

  return (
    <div className="space-y-6">
      <div className="relative w-full max-w-md mx-auto rounded-2xl overflow-hidden border border-white/20 bg-gray-900">
        {!streaming && !captured && (
          <div className="aspect-[4/3] flex items-center justify-center">
            <button
              onClick={() => setStreaming(true)}
              className="px-6 py-3 bg-blue-600 rounded-xl font-medium hover:bg-blue-500 transition-colors"
            >
              Open Camera
            </button>
          </div>
        )}
        {streaming && (
          <div className="relative">
            <Webcam
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              videoConstraints={videoConstraints}
              className="w-full aspect-[4/3] object-cover"
              mirrored
            />
            <div className="absolute inset-0 border-2 border-blue-400/50 rounded-2xl pointer-events-none">
              <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-blue-400" />
              <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-blue-400" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-blue-400" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-blue-400" />
            </div>
            <button
              onClick={capture}
              className="absolute bottom-6 left-1/2 -translate-x-1/2 w-16 h-16 bg-white rounded-full border-4 border-blue-500 hover:scale-105 transition-transform"
            />
          </div>
        )}
        {captured && (
          <div className="relative">
            <img src={captured} alt="Captured" className="w-full aspect-[4/3] object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>
        )}
      </div>

      {captured && (
        <div className="flex justify-center gap-4">
          <button
            onClick={reset}
            className="px-6 py-3 bg-white/10 border border-white/20 rounded-xl hover:bg-white/20 transition-all"
          >
            Retake
          </button>
          <button
            onClick={analyze}
            className="px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl font-semibold hover:opacity-90 transition-opacity glow"
          >
            Analyze Skin
          </button>
        </div>
      )}
    </div>
  )
}
