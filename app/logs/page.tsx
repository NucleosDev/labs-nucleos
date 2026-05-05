'use client'

import Sidebar from '@/components/Sidebar'
import TopBar from '@/components/TopBar'
import { Copy, RefreshCw } from 'lucide-react'
import { useEffect, useState } from 'react'

export default function LogsPage() {
  const [logs, setLogs] = useState<string[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const fetchLogs = async () => {
    setLoading(true)
    setError('')
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/logs`)
      if (!res.ok) throw new Error('Erro ao buscar logs')
      const data = await res.json()
      setLogs(data)
    } catch (err) {
      setError('Não foi possível conectar com o servidor.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchLogs()
  }, [])

  const handleCopyLogs = () => {
    navigator.clipboard.writeText(logs.join('\n'))
  }

  const info  = logs.filter(l => l.includes('INFO')).length
  const debug = logs.filter(l => l.includes('DEBUG')).length
  const warn  = logs.filter(l => l.includes('WARN')).length
  const errorCount = logs.filter(l => l.includes('ERROR')).length
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <TopBar />

      <main className="ml-64 mt-16 p-8">
        <div className="space-y-6">
          <div className="animate-fade-in">
            <h1 className="text-4xl font-bold text-foreground mb-2">Logs</h1>
            <p className="text-muted-foreground">Real-time system logs and events</p>
          </div>

          <div className="bg-card border border-border rounded-lg overflow-hidden flex flex-col h-[600px]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-secondary/20">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm text-foreground font-medium">Live Feed Active</span>
              </div>
              <div className="flex gap-2">
                <button onClick={fetchLogs} className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition-colors">
                  <RefreshCw className="w-4 h-4" />
                  Refresh
                </button>
                <button onClick={handleCopyLogs} className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition-colors">
                  <Copy className="w-4 h-4" />
                  Copy
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-6 bg-background/50">
              {loading && <p className="text-muted-foreground font-mono text-sm">Carregando logs...</p>}
              {error && <p className="text-red-500 font-mono text-sm">{error}</p>}
              {!loading && !error && (
                <div className="font-mono text-sm space-y-2">
                  {logs.map((log, index) => {
                    let textColor = 'text-muted-foreground'
                    if (log.includes('INFO'))  textColor = 'text-blue-400'
                    if (log.includes('DEBUG')) textColor = 'text-green-400'
                    if (log.includes('WARN'))  textColor = 'text-yellow-400'
                    if (log.includes('ERROR')) textColor = 'text-red-400'
                    return <div key={index} className={`${textColor} leading-relaxed`}>{log}</div>
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 animate-fade-in">
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-xs text-muted-foreground mb-1">Total Logs</p>
              <p className="text-2xl font-bold text-foreground">{logs.length}</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-xs text-muted-foreground mb-1">Info</p>
              <p className="text-2xl font-bold text-blue-400">{info}</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-xs text-muted-foreground mb-1">Debug</p>
              <p className="text-2xl font-bold text-green-400">{debug}</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-xs text-muted-foreground mb-1">Warnings</p>
              <p className="text-2xl font-bold text-yellow-400">{warn}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}