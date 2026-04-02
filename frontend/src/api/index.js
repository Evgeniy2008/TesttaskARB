const BASE = '/api'

async function request(path, options = {}) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })
  const json = await res.json()
  if (!res.ok) throw new Error(json.error ?? 'Request failed')
  return json.data
}

export const getCampaigns = () => request('/campaigns')

export const createCampaign = (name) =>
  request('/campaigns', {
    method: 'POST',
    body: JSON.stringify({ name }),
  })

export const sendEvent = (campaign_id, type) =>
  request('/events', {
    method: 'POST',
    body: JSON.stringify({ campaign_id, type }),
  })

export const getStats = () => request('/stats')
