import { useLocation, Link } from 'react-router-dom'

function MedicineCard({ med }) {
  return (
    <div className="glass p-5 space-y-2 hover:border-blue-500/30 transition-colors">
      <div className="flex items-start justify-between">
        <h3 className="font-semibold text-lg">{med.name}</h3>
        <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-xs text-blue-400">
          {med.dosage}
        </span>
      </div>
      <p className="text-gray-400 text-sm">{med.info}</p>
    </div>
  )
}

function RoutineCard({ item }) {
  const colors = { Morning: 'bg-yellow-500/10 border-yellow-500/20 text-yellow-400', Evening: 'bg-purple-500/10 border-purple-500/20 text-purple-400', Weekly: 'bg-green-500/10 border-green-500/20 text-green-400' }
  const color = colors[item.time] || 'bg-blue-500/10 border-blue-500/20 text-blue-400'

  return (
    <div className="glass p-5 flex gap-4 items-start">
      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${color}`}>
        {item.time}
      </span>
      <p className="text-gray-300 text-sm leading-relaxed">{item.task}</p>
    </div>
  )
}

export default function Results() {
  const location = useLocation()
  const result = location.state?.result

  if (!result) {
    return (
      <div className="min-h-screen pt-24 px-6 flex items-center justify-center">
        <div className="text-center space-y-4">
          <p className="text-gray-400">No scan results found.</p>
          <Link to="/scan" className="px-6 py-3 bg-blue-600 rounded-xl inline-block hover:bg-blue-500 transition-colors">
            Start a Scan
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-24 px-6 pb-16">
      <div className="absolute inset-0 bg-gradient-radial from-blue-900/10 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-4xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/20 rounded-full text-sm text-green-400">
            Scan Complete
          </div>
          <h1 className="text-4xl font-bold">Your Skin Analysis</h1>
        </div>

        <div className="glass p-8 space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <span className="text-2xl">🔬</span> Diagnosis
          </h2>
          <p className="text-gray-300 leading-relaxed text-lg">{result.diagnosis}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {result.conditions?.map((c, i) => (
              <span key={i} className="px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-sm text-blue-400">
                {c}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            <span className="text-2xl">💊</span> Recommended Medicines
          </h2>
          <div className="grid md:grid-cols-3 gap-4">
            {result.medicines?.map((med, i) => (
              <MedicineCard key={i} med={med} />
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            <span className="text-2xl">📋</span> Daily Routine
          </h2>
          <div className="space-y-4">
            {result.routine?.map((item, i) => (
              <RoutineCard key={i} item={item} />
            ))}
          </div>
        </div>

        <div className="glass p-8 space-y-4">
          <h2 className="text-xl font-semibold flex items-center gap-2">
            <span className="text-2xl">⚠️</span> Precautions
          </h2>
          <ul className="grid md:grid-cols-2 gap-3">
            {result.precautions?.map((p, i) => (
              <li key={i} className="flex items-start gap-3 text-gray-300">
                <span className="text-blue-400 mt-1">•</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-center">
          <Link
            to="/scan"
            className="px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl font-semibold hover:opacity-90 transition-opacity glow"
          >
            New Scan
          </Link>
        </div>
      </div>
    </div>
  )
}
