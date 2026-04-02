import { useState, useEffect, useCallback } from 'react'
import { getCampaigns, createCampaign, sendEvent, getStats } from './api/index.js'
import Header from './components/Header.jsx'
import CampaignForm from './components/CampaignForm.jsx'
import EventForm from './components/EventForm.jsx'
import CampaignList from './components/CampaignList.jsx'
import Stats from './components/Stats.jsx'
import Toast from './components/Toast.jsx'

export default function App() {
  const [campaigns, setCampaigns] = useState([])
  const [stats, setStats]         = useState([])
  const [loading, setLoading]     = useState(true)
  const [toast, setToast]         = useState(null)

  const notify = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() })
  }, [])

  const refresh = useCallback(async () => {
    try {
      const [c, s] = await Promise.all([getCampaigns(), getStats()])
      setCampaigns(c)
      setStats(s)
    } catch {
      notify('Failed to load data. Check connection.', 'error')
    } finally {
      setLoading(false)
    }
  }, [notify])

  useEffect(() => { refresh() }, [refresh])

  const handleCreateCampaign = async (name) => {
    await createCampaign(name)
    notify('Campaign created successfully.')
    refresh()
  }

  const handleSendEvent = async (campaignId, type) => {
    await sendEvent(campaignId, type)
    notify(`Event "${type}" recorded.`)
    refresh()
  }

  return (
    <div className="app">
      <Header />
      <main className="container">
        {loading ? (
          <div className="loader-wrap">
            <span className="loader" />
          </div>
        ) : (
          <>
            <Stats stats={stats} />
            <div className="forms-grid">
              <CampaignForm onSubmit={handleCreateCampaign} />
              <EventForm campaigns={campaigns} onSubmit={handleSendEvent} />
            </div>
            <CampaignList campaigns={campaigns} />
          </>
        )}
      </main>
      {toast && (
        <Toast key={toast.id} message={toast.message} type={toast.type} onClose={() => setToast(null)} />
      )}
    </div>
  )
}
