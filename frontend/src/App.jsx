import React, { useState, useEffect } from 'react'

const api = import.meta.env.DEV ? 'http://127.0.0.1:5050' : ''
const url = api + '/api/messages'

export default function App() {
  const [text, setText] = useState('')
  const [rows, setRows] = useState([])
  const [status, setStatus] = useState('Loading messages...')
  const [busy, setBusy] = useState(false)

  useEffect(() => {
    fetch(url).then(async response => {
      if (!response.ok) throw new Error()
      const data = await response.json()
      setRows(data)
      setStatus('')
    }).catch(() => setStatus('Cannot load messages. Check the API and refresh.'))
  }, [])

  async function post(event) {
    event.preventDefault()
    setBusy(true)
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      })
      const reply = await response.json()
      if (!response.ok) return setStatus(reply.error)
      setRows(old => [reply, ...old].slice(0, 10))
      setText('')
      setStatus('Message saved.')
    } catch {
      setStatus('Cannot reach the API. Check the backend and refresh.')
    } finally {
      setBusy(false)
    }
  }

  return (
    <main>
      <h1>Class message board</h1>
      <form onSubmit={post}>
        <label htmlFor="entry">Message</label>
        <div className="compose">
          <input id="entry" value={text} placeholder="What did you learn today?"
            onChange={e => setText(e.target.value)} />
          <button disabled={busy}>{busy ? 'Saving...' : 'Post'}</button>
        </div>
        <div className="hint">Use 1 to 80 characters. Everyone can read your message.</div>
        <p role="status">{status}</p>
      </form>
      <h2>Latest messages</h2>
      {rows.length === 0 && !status && <p>No messages yet.</p>}
      <ul>{rows.map(row => <li key={row._id}>{row.text}</li>)}</ul>
    </main>
  )
}
