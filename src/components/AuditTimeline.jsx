export function AuditTimeline({ events }) {
  if (!events || events.length === 0) {
    return <div className="text-sm text-muted">No audit entries</div>
  }
  return (
    <ol className="relative border-s border-gray-800 pl-4 space-y-3">
      {events.map((e) => (
        <li key={e.id} className="ms-2">
          <div className="absolute -start-1.5 mt-1 h-3 w-3 rounded-full" style={{background:'#992cff'}} />
          <div className="text-sm">
            <span className="font-medium">{e.actor}</span> {e.action}
            <span className="text-muted"> • {new Date(e.timestamp).toLocaleString()}</span>
          </div>
          {e.meta && (
            <pre className="text-xs p-2 rounded overflow-auto max-h-40" style={{background:'rgba(255,255,255,0.03)', border:'1px solid #262626'}}>{JSON.stringify(e.meta, null, 2)}</pre>
          )}
        </li>
      ))}
    </ol>
  )
}


