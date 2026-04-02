import { useState } from 'react'

export default function CampaignForm({ onSubmit }) {
  const [name, setName]       = useState('')
  const [busy, setBusy]       = useState(false)
  const [error, setError]     = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    const trimmed = name.trim()
    if (trimmed.length < 2) {
      setError('Name must be at least 2 characters.')
      return
    }
    setBusy(true)
    setError('')
    try {
      await onSubmit(trimmed)
      setName('')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="card">
      <h2 className="card-title">New Campaign</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <label htmlFor="camp-name" className="field-label">Campaign name</label>
          <input
            id="camp-name"
            className={`field-input${error ? ' field-input--error' : ''}`}
            type="text"
            placeholder="Summer Sale 2025"
            maxLength={255}
            value={name}
            onChange={(e) => { setName(e.target.value); setError('') }}
            disabled={busy}
            autoComplete="off"
          />
          {error && <p className="field-error">{error}</p>}
        </div>
        <button className="btn btn--primary" type="submit" disabled={busy}>
          {busy ? <span className="btn-spinner" /> : 'Create Campaign'}
        </button>
      </form>
    </div>
  )
}
