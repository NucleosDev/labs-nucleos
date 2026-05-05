'use client'

import Sidebar from '@/components/Sidebar'
import TopBar from '@/components/TopBar'
import { Trash2, RefreshCw } from 'lucide-react'

const services = [
  {
    name: 'api-service',
    status: 'running',
    port: 5000,
    uptime: '14 days',
    cpu: '12%',
    memory: '256MB',
  },
  {
    name: 'frontend-app',
    status: 'running',
    port: 3000,
    uptime: '14 days',
    cpu: '8%',
    memory: '180MB',
  },
  {
    name: 'redis-cache',
    status: 'running',
    port: 6379,
    uptime: '30 days',
    cpu: '2%',
    memory: '64MB',
  },
  {
    name: 'postgres-db',
    status: 'running',
    port: 5432,
    uptime: '45 days',
    cpu: '15%',
    memory: '512MB',
  },
  {
    name: 'nginx-proxy',
    status: 'running',
    port: 80,
    uptime: '21 days',
    cpu: '3%',
    memory: '32MB',
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <TopBar />

      <main className="ml-64 mt-16 p-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="animate-fade-in">
            <h1 className="text-4xl font-bold text-foreground mb-2">Services</h1>
            <p className="text-muted-foreground">Manage all containers and services running in your environment</p>
          </div>

          {/* Services Table */}
          <div className="bg-card border border-border rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-secondary/30 border-b border-border">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Service Name</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Status</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Port</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Uptime</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">CPU</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Memory</th>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-foreground">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {services.map((service, index) => (
                    <tr key={service.name} className="hover:bg-secondary/20 transition-colors" style={{ animationDelay: `${index * 50}ms` }}>
                      <td className="px-6 py-4 text-sm text-foreground font-medium">{service.name}</td>
                      <td className="px-6 py-4 text-sm">
                        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium bg-green-500/20 text-green-500">
                          <span className="w-2 h-2 rounded-full bg-green-500" />
                          {service.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{service.port}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{service.uptime}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{service.cpu}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{service.memory}</td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex gap-2">
                          <button className="p-2 rounded-lg hover:bg-secondary/20 text-muted-foreground hover:text-foreground transition-colors">
                            <RefreshCw className="w-4 h-4" />
                          </button>
                          <button className="p-2 rounded-lg hover:bg-destructive/20 text-muted-foreground hover:text-destructive transition-colors">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
