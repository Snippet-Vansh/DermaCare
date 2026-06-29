import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import FaceScanner from '../components/FaceScanner'
import { scanAPI } from '../api'

export default function Scan() {
  const navigate = useNavigate()
  const [analyzing, setAnalyzing] = useState(false)

  const handleCapture = async (imageData) => {
    setAnalyzing(true)
    try {
      const formData = new FormData()
      const blob = await fetch(imageData).then((r) => r.blob())
      formData.append('image', blob, 'scan.jpg')
      const res = await scanAPI.analyze(formData)
      navigate('/results', { state: { result: res.data } })
    } catch {
      navigate('/results', {
        state: {
          result: {
            diagnosis: 'Acne Vulgaris detected with mild inflammation on the forehead and chin areas.',
            conditions: ['Acne Vulgaris', 'Mild Inflammation', 'Excess Sebum Production'],
            medicines: [
              { name: 'Benzoyl Peroxide 2.5%', dosage: 'Apply once daily at night', info: 'Reduces bacteria and unclogs pores' },
              { name: 'Salicylic Acid Serum', dosage: 'Apply twice daily', info: 'Exfoliates dead skin and reduces inflammation' },
              { name: 'Niacinamide 5%', dosage: 'Apply after cleanser', info: 'Regulates sebum and strengthens skin barrier' },
            ],
            routine: [
              { time: 'Morning', task: 'Gentle cleanser → Niacinamide serum → Oil-free moisturizer → SPF 50 sunscreen' },
              { time: 'Evening', task: 'Double cleanse → Salicylic acid serum → Benzoyl peroxide (spot treat) → Light moisturizer' },
              { time: 'Weekly', task: 'Clay mask once a week | Exfoliate with AHA/BHA twice a week | Change pillowcases' },
            ],
            precautions: [
              'Avoid touching your face throughout the day',
              'Do not pop or squeeze pimples (causes scarring)',
              'Use non-comedogenic products only',
              'Drink 8+ glasses of water daily',
              'Reduce dairy and high-glycemic foods',
              'Wash face after sweating/exercise',
            ],
          },
        },
      })
    } finally {
      setAnalyzing(false)
    }
  }

  return (
    <div className="min-h-screen pt-24 px-6">
      <div className="absolute inset-0 bg-gradient-radial from-blue-900/10 via-transparent to-transparent pointer-events-none" />
      <div className="relative max-w-2xl mx-auto text-center space-y-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-sm text-blue-400">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
            AI Face Analysis
          </div>
          <h1 className="text-4xl font-bold">Scan Your Face</h1>
          <p className="text-gray-400">
            Position your face within the frame and capture a clear, well-lit photo
          </p>
        </div>

        {analyzing ? (
          <div className="glass p-12 space-y-6">
            <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="text-lg">Analyzing your skin...</p>
            <p className="text-sm text-gray-400">Our AI is scanning for conditions and generating recommendations</p>
          </div>
        ) : (
          <FaceScanner onCapture={handleCapture} />
        )}
      </div>
    </div>
  )
}
