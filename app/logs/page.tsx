'use client'

import Sidebar from '@/components/Sidebar'
import TopBar from '@/components/TopBar'
import { Play, Copy } from 'lucide-react'

const mockLogs = [
  '[2024-01-15 09:23:45] INFO: Server started on port 5000',
  '[2024-01-15 09:23:46] DEBUG: Connected to PostgreSQL database',
  '[2024-01-15 09:23:47] DEBUG: Redis cache initialized',
  '[2024-01-15 09:24:12] INFO: API health check passed',
  '[2024-01-15 09:24:15] DEBUG: User authentication middleware loaded',
  '[2024-01-15 09:24:20] INFO: All services ready',
  '[2024-01-15 09:25:33] DEBUG: GET /api/services - 200 OK (12ms)',
  '[2024-01-15 09:25:45] DEBUG: GET /api/status - 200 OK (8ms)',
  '[2024-01-15 09:26:10] DEBUG: POST /api/logs - 201 Created (45ms)',
  '[2024-01-15 09:26:55] WARN: Memory usage at 78%',
  '[2024-01-15 09:27:12] DEBUG: GET /api/metrics - 200 OK (15ms)',
  '[2024-01-15 09:27:45] INFO: Hourly backup completed successfully',
  '[2024-01-15 09:28:33] DEBUG: Cache hit rate: 87%',
  '[2024-01-15 09:29:10] INFO: All systems operational',
]

export default function LogsPage() {
  const handleCopyLogs = () => {
    navigator.clipboard.writeText(mockLogs.join('\n'))
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <TopBar />

      <main className="ml-64 mt-16 p-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="animate-fade-in">
            <h1 className="text-4xl font-bold text-foreground mb-2">Logs</h1>
            <p className="text-muted-foreground">Real-time system logs and events</p>
          </div>

          {/* Log Viewer */}
          <div className="bg-card border border-border rounded-lg overflow-hidden flex flex-col h-[600px]">
            {/* Toolbar */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-border bg-secondary/20">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
                <span className="text-sm text-foreground font-medium">Live Feed Active</span>
              </div>
              <button
                onClick={handleCopyLogs}
                className="flex items-center gap-2 px-3 py-2 text-sm rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
              >
                <Copy className="w-4 h-4" />
                Copy
              </button>
            </div>

            {/* Logs Container */}
            <div className="flex-1 overflow-y-auto p-6 bg-background/50">
              <div className="font-mono text-sm space-y-2">
                {mockLogs.map((log, index) => {
                  const isInfo = log.includes('INFO')
                  const isDebug = log.includes('DEBUG')
                  const isWarn = log.includes('WARN')

                  let textColor = 'text-muted-foreground'
                  if (isInfo) textColor = 'text-blue-400'
                  if (isDebug) textColor = 'text-green-400'
                  if (isWarn) textColor = 'text-yellow-400'

                  return (
                    <div key={index} className={`${textColor} leading-relaxed`}>
                      {log}
                    </div>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Log Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 animate-fade-in">
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-xs text-muted-foreground mb-1">Total Logs</p>
              <p className="text-2xl font-bold text-foreground">14</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-xs text-muted-foreground mb-1">Info</p>
              <p className="text-2xl font-bold text-blue-400">5</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-xs text-muted-foreground mb-1">Debug</p>
              <p className="text-2xl font-bold text-green-400">8</p>
            </div>
            <div className="bg-card border border-border rounded-lg p-4">
              <p className="text-xs text-muted-foreground mb-1">Warnings</p>
              <p className="text-2xl font-bold text-yellow-400">1</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
