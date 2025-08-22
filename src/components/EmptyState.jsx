export function EmptyState({ title = 'Nothing here', description }) {
  return (
    <div className="text-center card-glass p-6">
      <div className="font-medium">{title}</div>
      {description && <div className="text-sm text-muted">{description}</div>}
    </div>
  )
}


