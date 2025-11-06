import { useEffect, useMemo, useState } from 'react'

export default function Courses() {
  const [data, setData] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [query, setQuery] = useState('')

  useEffect(() => {
    fetch('/courses.json')
      .then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json() })
      .then(setData)
      .catch(e => setError(e.message))
      .finally(() => setLoading(false))
  }, [])

  const filtered = useMemo(() => {
    const q = query.toLowerCase()
    return data.filter(c => (c.code + ' ' + c.name).toLowerCase().includes(q))
  }, [data, query])

  if (loading) return <p>Loading…</p>
  if (error)   return <p style={{color:'crimson'}}>Oops: {error}</p>

  return (
    <section>
      <h2>Daftar Mata Kuliah</h2>
      <input
        placeholder="Cari mata kuliah…"
        value={query}
        onChange={e=>setQuery(e.target.value)}
        className="input"
      />
      <div className="grid">
        {filtered.map(c => (
          <article key={c.code} className="card">
            <h3>{c.code}</h3>
            <p>{c.name}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
