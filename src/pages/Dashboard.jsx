import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { scanAPI } from '../api'
import { useAuth } from '../context/AuthContext'

export default function Dashboard() {
  const { user } = useAuth()
  const [scans, setScans] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    scanAPI.history()
      .then((res) => setScans(res.data.scans))
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  return (
    <div className="min-h-screen pt-24 px-6 pb-16">
      <div className="absolute inset-0 bg-gradient-radial from-blue-900/10 via-transparent to-transparent pointer-events-none" />
      <div className="relative max-w-4xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>
            <p className="text-gray-400 mt-1">Welcome back, {user?.name}</p>
          </div>
          <Link
            to="/scan"
            className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl font-medium hover:opacity-90 transition-opacity glow"
          >
            New Scan
          </Link>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="glass p-6 text-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              {scans.length}
            </div>
            <p className="text-gray-400 text-sm mt-1">Total Scans</p>
          </div>
          <div className="glass p-6 text-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent">
              {scans.filter((s) => s.conditions?.length).length}
            </div>
            <p className="text-gray-400 text-sm mt-1">Conditions Detected</p>
          </div>
          <div className="glass p-6 text-center">
            <div className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
              {scans.reduce((a, s) => a + (s.medicines?.length || 0), 0)}
            </div>
            <p className="text-gray-400 text-sm mt-1">Medicines Suggested</p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Scan History</h2>
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
            </div>
          ) : scans.length === 0 ? (
            <div className="glass p-12 text-center space-y-4">
              <span className="text-4xl">🔍</span>
              <p className="text-gray-400">No scans yet</p>
              <Link
                to="/scan"
                className="px-6 py-3 bg-blue-600 rounded-xl inline-block hover:bg-blue-500 transition-colors"
              >
                Start Your First Scan
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {scans.map((scan, i) => (
                <div key={i} className="glass p-6 space-y-3">
                  <div className="flex items-center justify-between text-sm text-gray-400">
                    <span>{new Date(scan.createdAt).toLocaleDateString()}</span>
                    <span className="px-3 py-1 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400">
                      {scan.conditions?.length || 0} conditions
                    </span>
                  </div>
                  <p className="text-gray-300">{scan.diagnosis}</p>
                  <div className="flex flex-wrap gap-2">
                    {scan.conditions?.map((c, j) => (
                      <span key={j} className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-400">
                        {c}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
