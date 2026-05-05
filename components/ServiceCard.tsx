'use client'

import { ExternalLink, Activity } from 'lucide-react'
import { cn } from '@/lib/utils'

interface ServiceCardProps {
  name: string
  status: 'online' | 'offline' | 'error'
  url?: string
  description: string
  icon: React.ReactNode
  onOpen?: () => void
  onViewLogs?: () => void
}

const statusConfig = {
  online: { bg: 'bg-green-500/20', text: 'text-green-500', dot: 'bg-green-500', label: 'Online' },
  offline: { bg: 'bg-yellow-500/20', text: 'text-yellow-500', dot: 'bg-yellow-500', label: 'Offline' },
  error: { bg: 'bg-red-500/20', text: 'text-red-500', dot: 'bg-red-500', label: 'Error' },
}

export default function ServiceCard({
  name,
  status,
  url,
  description,
  icon,
  onOpen,
  onViewLogs,
}: ServiceCardProps) {
  const config = statusConfig[status]

  return (
    <div className="group relative bg-card border border-border rounded-lg p-6 transition-all duration-200 hover:border-primary/50 hover:shadow-lg">
      {/* Background glow effect on hover */}
      <div className="absolute inset-0 rounded-lg bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />

      <div className="relative space-y-4">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="flex-shrink-0">{icon}</div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">{name}</h3>
              <p className="text-sm text-muted-foreground mt-0.5">{description}</p>
            </div>
          </div>
          <div className={cn('flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium', config.bg, config.text)}>
            <span className={cn('w-2 h-2 rounded-full', config.dot)} />
            {config.label}
          </div>
        </div>

        {/* URL */}
        {url && (
          <div className="pt-2">
            <p className="text-xs text-muted-foreground break-all">{url}</p>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <button
            onClick={onOpen}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg transition-colors text-sm font-medium"
          >
            <ExternalLink className="w-4 h-4" />
            Open
          </button>
          <button
            onClick={onViewLogs}
            className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-secondary/20 hover:bg-secondary/30 text-secondary-foreground rounded-lg transition-colors text-sm font-medium"
          >
            <Activity className="w-4 h-4" />
            Logs
          </button>
        </div>
      </div>
    </div>
  )
}
