import { useState } from 'react'

const EVENT_TYPES = ['click', 'impression']

export default function EventForm({ campaigns, onSubmit }) {
  const [campaignId, setCampaignId] = useState('')
  const [type, setType]             = useState('click')
  const [busy, setBusy]             = useState(false)
  const [error, setError]           = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!campaignId) {
      setError('Please select a campaign.')
      return
    }
    setBusy(true)
    setError('')
    try {
      await onSubmit(Number(campaignId), type)
      setCampaignId('')
      setType('click')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="card">
      <h2 className="card-title">Record Event</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="event-campaign" className="field-label">Campaign</label>
          <select
            id="event-campaign"
            className={`field-input field-select${error ? ' field-input--error' : ''}`}
            value={campaignId}
            onChange={(e) => { setCampaignId(e.target.value); setError('') }}
            disabled={busy || campaigns.length === 0}
          >
            <option value="">
              {campaigns.length === 0 ? 'No campaigns yet' : '— select campaign —'}
            </option>
            {campaigns.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
          {error && <p className="field-error">{error}</p>}
        </div>

        <div className="field">
          <label className="field-label">Event type</label>
          <div className="toggle-group">
            {EVENT_TYPES.map((t) => (
              <button
                key={t}
                type="button"
                className={`toggle-btn${type === t ? ' toggle-btn--active' : ''}`}
                onClick={() => setType(t)}
                disabled={busy}
              >
                {t === 'click' ? '⊙ Click' : '◉ Impression'}
              </button>
            ))}
          </div>
        </div>

        <button className="btn btn--secondary" type="submit" disabled={busy || campaigns.length === 0}>
          {busy ? <span className="btn-spinner" /> : 'Send Event'}
        </button>
      </form>
    </div>
  )
}
