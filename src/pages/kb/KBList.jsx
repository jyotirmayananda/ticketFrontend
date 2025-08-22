import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../../api/client.js'
import { showToast } from '../../components/Toaster.jsx'

export default function KBList() {
  const [items, setItems] = useState([])
  const [query, setQuery] = useState('')
  const [tag, setTag] = useState('')

  useEffect(() => {
    api.get('/kb').then((res) => setItems(res.data ?? []))
  }, [])

  const filtered = useMemo(() => {
    return items.filter((i) => {
      const matchesQuery = !query || i.title?.toLowerCase().includes(query.toLowerCase())
      const matchesTag = !tag || (i.tags ?? []).includes(tag)
      return matchesQuery && matchesTag
    })
  }, [items, query, tag])

  async function remove(id) {
    const previous = items
    setItems((list) => list.filter((i) => i.id !== id))
    try {
      await api.delete(`/kb/${id}`)
      showToast('Deleted')
    } catch (e) {
      setItems(previous)
      showToast('Delete failed')
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">Knowledge Base</h1>
        <Link className="btn-primary text-sm" to="/kb/new">New Article</Link>
      </div>
      <div className="flex gap-2">
        <input placeholder="Search" className="input !py-1" value={query} onChange={(e) => setQuery(e.target.value)} />
        <input placeholder="Filter tag" className="input !py-1" value={tag} onChange={(e) => setTag(e.target.value)} />
      </div>
      {filtered.length === 0 ? (
        <div className="text-sm text-gray-500">No articles</div>
      ) : (
        <ul className="divide-y divide-gray-800 card-glass">
          {filtered.map((i) => (
            <li key={i.id} className="p-3 flex items-center justify-between">
              <div>
                <Link className="font-medium link-primary" to={`/kb/${i.id}`}>{i.title}</Link>
                <div className="text-xs text-muted">{(i.tags ?? []).join(', ')}</div>
              </div>
              <div className="flex gap-2">
                <Link className="text-sm link-primary" to={`/kb/${i.id}`}>Edit</Link>
                <button className="text-sm" style={{color:'#f87171'}} onClick={() => remove(i.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}


