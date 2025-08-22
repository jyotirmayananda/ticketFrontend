export function AgentSuggestion({ draft, citations = [], confidence = 0, status }) {
  if (!draft) return null
  const statusInfo = {
    auto_closed: { label: 'Auto-closed', icon: '🔒' },
    waiting_human: { label: 'Waiting human', icon: '🧑' },
  }[status]

  return (
    <div className="card-glass p-3">
      <div className="flex items-center justify-between mb-2">
        <div className="font-medium">AI Draft Reply</div>
        <div className="text-xs text-muted">Confidence: <span className="px-2 py-0.5 rounded" style={{background:'rgba(153,44,255,0.15)', color:'#d8b4fe'}}>{confidence.toFixed(2)}</span></div>
      </div>
      {statusInfo && (
        <div className="text-xs text-muted mb-2">{statusInfo.icon} {statusInfo.label}</div>
      )}
      <div className="prose max-w-none whitespace-pre-wrap">{draft}</div>
      {citations.length > 0 && (
        <div className="mt-3">
          <div className="text-xs font-medium mb-1">Citations</div>
          <ul className="list-disc list-inside text-xs text-muted">
            {citations.map((c, idx) => (
              <li key={idx}>{c.title ?? 'Source'} — {c.url}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}


