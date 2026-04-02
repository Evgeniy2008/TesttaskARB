function CtrBadge({ ctr }) {
  const level = ctr >= 5 ? 'high' : ctr >= 1 ? 'mid' : 'low'
  return <span className={`ctr-badge ctr-badge--${level}`}>{ctr.toFixed(2)}%</span>
}

export default function Stats({ stats }) {
  const totals = stats.reduce(
    (acc, row) => {
      acc.clicks      += row.clicks
      acc.impressions += row.impressions
      return acc
    },
    { clicks: 0, impressions: 0 }
  )

  const totalCtr = totals.impressions
    ? ((totals.clicks / totals.impressions) * 100).toFixed(2)
    : '0.00'

  const cards = [
    { label: 'Total Campaigns', value: stats.length,       icon: '▤', accent: 'var(--accent)' },
    { label: 'Total Clicks',    value: totals.clicks,      icon: '⊙', accent: 'var(--green)' },
    { label: 'Impressions',     value: totals.impressions, icon: '◉', accent: 'var(--blue)' },
    { label: 'Overall CTR',     value: `${totalCtr}%`,     icon: '◈', accent: 'var(--orange)' },
  ]

  return (
    <>
      <section className="stats-grid">
        {cards.map((c) => (
          <div className="stat-card" key={c.label}>
            <span className="stat-icon" style={{ color: c.accent }}>{c.icon}</span>
            <div>
              <p className="stat-value">{c.value}</p>
              <p className="stat-label">{c.label}</p>
            </div>
          </div>
        ))}
      </section>

      {stats.length > 0 && (
        <div className="card">
          <h2 className="card-title">Statistics per Campaign</h2>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>Campaign</th>
                  <th>Clicks</th>
                  <th>Impressions</th>
                  <th>CTR</th>
                </tr>
              </thead>
              <tbody>
                {stats.map((row) => (
                  <tr key={row.id}>
                    <td className="td-name">{row.name}</td>
                    <td><span className="badge badge--green">{row.clicks}</span></td>
                    <td><span className="badge badge--blue">{row.impressions}</span></td>
                    <td><CtrBadge ctr={row.ctr} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  )
}
