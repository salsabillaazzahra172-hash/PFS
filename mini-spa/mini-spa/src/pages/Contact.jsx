import { useState } from 'react'

export default function Contact() {
  const [name, setName] = useState('')
  const [msg, setMsg] = useState('')
  const handleSubmit = (e) => {
    e.preventDefault()
    alert(`Terima kasih, ${name}! Pesan terkirim.`)
    setName(''); setMsg('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Contact</h2>
      <label>Nama<br/>
        <input value={name} onChange={e=>setName(e.target.value)} required className="input" />
      </label>
      <label>Pesan<br/>
        <textarea value={msg} onChange={e=>setMsg(e.target.value)} required className="input" />
      </label>
      <button type="submit" className="button">Kirim</button>
    </form>
  )
}
