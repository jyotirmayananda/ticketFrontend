import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { api } from '../../api/client.js'
import { showToast } from '../../components/Toaster.jsx'

export default function KBEditor() {
  const { id } = useParams()
  const isNew = id === 'new'
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [tags, setTags] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    if (!isNew) {
      api.get(`/kb/${id}`).then((res) => {
        setTitle(res.data.title ?? '')
        setContent(res.data.content ?? '')
        setTags((res.data.tags ?? []).join(','))
      })
    }
  }, [id, isNew])

  async function save() {
    const payload = { title, content, tags: tags.split(',').map((t) => t.trim()).filter(Boolean) }
    try {
      if (isNew) {
        const res = await api.post('/kb', payload)
        showToast('Created')
        navigate(`/kb/${res.data.id}`)
      } else {
        await api.put(`/kb/${id}`, payload)
        showToast('Saved')
      }
    } catch (e) {
      showToast('Save failed')
    }
  }

  return (
    <div className="max-w-3xl mx-auto card-glass space-y-4">
      <h1 className="text-xl font-semibold">{isNew ? 'New Article' : 'Edit Article'}</h1>
      <div>
        <label className="label">Title</label>
        <input className="input" value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div>
        <label className="label">Content</label>
        <textarea className="input" rows="8" value={content} onChange={(e) => setContent(e.target.value)} />
      </div>
      <div>
        <label className="label">Tags (comma separated)</label>
        <input className="input" value={tags} onChange={(e) => setTags(e.target.value)} />
      </div>
      <div className="flex gap-2">
        <button className="btn-primary" onClick={save}>Save</button>
      </div>
    </div>
  )
}


