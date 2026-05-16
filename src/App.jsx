import React, { useState, useEffect, useRef } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import sampleMarkdown from '../sampel.md?raw'

function App() {
  const [markdown, setMarkdown] = useState('')
  const [fileName, setFileName] = useState('sampel.md')
  const [filePath, setFilePath] = useState('')
  const [files, setFiles] = useState([])
  const [loading, setLoading] = useState(false)
  const fileInputRef = useRef(null)

  useEffect(() => {
    setMarkdown(sampleMarkdown)
  }, [])

  useEffect(() => {
    // Load file list from public folder if exists
    const loadFileList = async () => {
      try {
        const response = await fetch('/files/')
        if (response.ok) {
          const text = await response.text()
          const fileMatches = text.match(/href="([^"]+\.md)"/g) || []
          const mdFiles = fileMatches.map(m => m.replace('href="', '').replace('"', '').replace('.md"', '.md'))
          if (mdFiles.length > 0) {
            setFiles(mdFiles)
          }
        }
      } catch (e) {
        // No files folder
      }
    }
    loadFileList()
  }, [])

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      setFileName(file.name)
      setLoading(true)
      const reader = new FileReader()
      reader.onload = (event) => {
        setMarkdown(event.target.result)
        setLoading(false)
      }
      reader.readAsText(file)
    }
  }

  const handlePathSubmit = (e) => {
    e.preventDefault()
    if (filePath.trim()) {
      setLoading(true)
      fetch(`/files/${filePath.trim()}`)
        .then(res => {
          if (!res.ok) throw new Error('File not found')
          return res.text()
        })
        .then(text => {
          setMarkdown(text)
          setFileName(filePath.trim())
          setLoading(false)
        })
        .catch(err => {
          alert('File not found: ' + filePath)
          setLoading(false)
        })
    }
  }

  const handleFileSelect = (filename) => {
    setLoading(true)
    fetch(`/files/${filename}`)
      .then(res => res.text())
      .then(text => {
        setMarkdown(text)
        setFileName(filename)
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }

  return (
    <div className="app">
      <div className="glow-orb glow-orb-1"></div>
      <div className="glow-orb glow-orb-2"></div>
      <div className="glow-orb glow-orb-3"></div>

      <header className="header">
        <h1 className="title">
          <span className="glow-text">RAMA</span>
          <span className="glow-text accent">IT</span>
          <span className="glow-text">SERVICES</span>
        </h1>

        {/* <div className="controls">
          <form onSubmit={handlePathSubmit} className="path-form">
            <input
              type="text"
              value={filePath}
              onChange={(e) => setFilePath(e.target.value)}
              placeholder="Enter filename (e.g., notes.md)"
              className="path-input"
            />
            <button type="submit" className="path-button">Load</button>
          </form>

          <label className="file-label">
            <span className="glow-icon">&#x2B21;</span>
            Browse Files
            <input
              ref={fileInputRef}
              type="file"
              accept=".md,.markdown,.txt"
              onChange={handleFileChange}
              className="file-input"
            />
          </label>
        </div>

        {files.length > 0 && (
          <div className="file-list">
            {files.map(f => (
              <button
                key={f}
                onClick={() => handleFileSelect(f)}
                className="file-button"
              >
                {f}
              </button>
            ))}
          </div>
        )} */}
      </header>

      <main className="content">
        {loading && <div className="loading">Loading...</div>}
        <article className="markdown-body">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {markdown}
          </ReactMarkdown>
        </article>
      </main>

      <footer className="footer">
        <p className="footer-text">- RAMA IT SERVICES -</p>
      </footer>
    </div>
  )
}

export default App