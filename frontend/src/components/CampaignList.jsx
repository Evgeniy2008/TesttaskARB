function formatDate(iso) {
  return new Intl.DateTimeFormat('uk-UA', {
    day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit',
  }).format(new Date(iso))
}

export default function CampaignList({ campaigns }) {
  if (campaigns.length === 0) {
    return (
      <div className="card empty-state">
        <span className="empty-icon">▤</span>
        <p className="empty-text">No campaigns yet. Create your first one above.</p>
      </div>
    )
  }

  return (
    <section className="card">
      <h2 className="card-title">All Campaigns</h2>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Created</th>
            </tr>
          </thead>
          <tbody>
            {campaigns.map((c, i) => (
              <tr key={c.id}>
                <td className="td-id">{i + 1}</td>
                <td className="td-name">{c.name}</td>
                <td className="td-date">{formatDate(c.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
