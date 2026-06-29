import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const features = [
  { title: 'AI Face Scan', desc: 'Upload or capture a photo and let our AI detect skin conditions in seconds', icon: '🔍' },
  { title: 'Smart Medicine Suggestions', desc: 'Get medicine recommendations sourced from medical databases', icon: '💊' },
  { title: 'Daily Routine Planner', desc: 'Personalized morning, evening, and weekly skincare routines', icon: '📋' },
]

export default function Home() {
  const { user } = useAuth()

  return (
    <div className="pt-16">
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-radial from-blue-900/20 via-transparent to-transparent" />
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-sm text-blue-400">
              <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              Powered by AI
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              Your Personal
              <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                AI Dermatologist
              </span>
            </h1>
            <p className="text-lg text-gray-400 leading-relaxed max-w-2xl mx-auto">
              Detect skin conditions, get medicine suggestions, and follow personalized skincare routines — all powered by advanced AI.
            </p>
            <div className="flex gap-4 justify-center">
              <Link
                to={user ? '/scan' : '/register'}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl font-semibold text-lg hover:opacity-90 transition-opacity glow"
              >
                {user ? 'Start Scan' : 'Get Started Free'}
              </Link>
              <Link
                to="/scan"
                className="px-8 py-4 bg-white/5 border border-white/20 rounded-2xl font-semibold text-lg hover:bg-white/10 transition-all"
              >
                Try Demo
              </Link>
            </div>
            <div className="flex items-center justify-center gap-8 text-sm text-gray-500">
              <span>✦ No credit card</span>
              <span>✦ Free to use</span>
              <span>✦ Private & secure</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-4xl font-bold">Everything you need for perfect skin</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              From AI-powered detection to personalized medicine recommendations
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <div key={i} className="glass p-6 hover:scale-105 transition-transform duration-300">
                <span className="text-3xl">{f.icon}</span>
                <h3 className="text-lg font-semibold mt-4 mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 py-8 text-center text-gray-500 text-sm">
        © 2026 DermaCare — AI-Powered Skincare Solutions
      </footer>
    </div>
  )
}
