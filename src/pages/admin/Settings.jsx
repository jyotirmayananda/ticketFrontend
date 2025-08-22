import { useEffect, useState } from 'react'
import { api } from '../../api/client.js'
import { showToast } from '../../components/Toaster.jsx'

export default function Settings() {
  const [autoCloseEnabled, setAutoCloseEnabled] = useState(false)
  const [confidenceThreshold, setConfidenceThreshold] = useState(0.5)
  const [slaHours, setSlaHours] = useState(24)

  useEffect(() => {
    api.get('/config').then((res) => {
      setAutoCloseEnabled(res.data.autoCloseEnabled ?? false)
      setConfidenceThreshold(res.data.confidenceThreshold ?? 0.5)
      setSlaHours(res.data.slaHours ?? 24)
    })
  }, [])

  async function save() {
    try {
      await api.put('/config', { autoCloseEnabled, confidenceThreshold: Number(confidenceThreshold), slaHours: Number(slaHours) })
      showToast('Settings saved')
    } catch (e) {
      showToast('Failed to save settings')
    }
  }

  return (
    <div className="max-w-xl mx-auto card-glass space-y-4">
      <h1 className="text-xl font-semibold">Admin Settings</h1>
      
      <div className="space-y-4">
        <label className="flex items-center gap-3 cursor-pointer">
          <input 
            type="checkbox" 
            checked={autoCloseEnabled} 
            onChange={(e) => setAutoCloseEnabled(e.target.checked)}
            className="w-4 h-4 text-primary bg-gray-100 border-gray-300 rounded focus:ring-primary focus:ring-2"
          />
          <span className="text-sm font-medium">Auto Close Enabled</span>
        </label>
        
        <div>
          <label className="block text-sm font-medium mb-2">
            Confidence Threshold: {Number(confidenceThreshold).toFixed(2)}
          </label>
          <input 
            type="range" 
            min="0" 
            max="1" 
            step="0.01" 
            value={confidenceThreshold} 
            onChange={(e) => setConfidenceThreshold(e.target.value)}
            className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer slider"
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium mb-2">SLA Hours</label>
          <input 
            type="number" 
            className="input" 
            value={slaHours} 
            onChange={(e) => setSlaHours(e.target.value)}
            min="1"
            max="168"
          />
        </div>
        
        <button className="btn-primary w-full" onClick={save}>
          Save Settings
        </button>
      </div>
    </div>
  )
}


