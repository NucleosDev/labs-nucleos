'use client'

import Sidebar from '@/components/Sidebar'
import TopBar from '@/components/TopBar'
import { ExternalLink } from 'lucide-react'

const environments = [
  {
    name: 'Local',
    status: 'active',
    url: process.env.NEXT_PUBLIC_FRONT_URL || 'http://localhost:3000',
    services: 4,
    description: 'Development environment on local machine',
  },
  {
    name: 'Development (Labs)',
    status: 'healthy',
    url: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:7000/api/v1',
    services: 4,
    description: 'Shared development environment',
  },
  {
    name: 'Production',
    status: 'healthy',
    url: process.env.NEXT_PUBLIC_PROD_URL || 'https://nucleoslabs.app',
    services: 4,
    description: 'Live production environment',
  },
]

export default function EnvironmentsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <TopBar />

      <main className="ml-64 mt-16 p-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="animate-fade-in">
            <h1 className="text-4xl font-bold text-foreground mb-2">Environments</h1>
            <p className="text-muted-foreground">View and manage your deployment environments</p>
          </div>

          {/* Environments Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {environments.map((env, index) => (
              <div key={env.name} className="bg-card border border-border rounded-lg p-6 animate-fade-in" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="space-y-4">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">{env.name}</h3>
                      <p className="text-sm text-muted-foreground mt-1">{env.description}</p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${
                        env.status === 'active'
                          ? 'bg-blue-500/20 text-blue-500'
                          : 'bg-green-500/20 text-green-500'
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full ${env.status === 'active' ? 'bg-blue-500' : 'bg-green-500'}`} />
                      {env.status}
                    </span>
                  </div>

                  <div className="pt-2 border-t border-border">
                    <p className="text-xs text-muted-foreground mb-2">URL</p>
                    <p className="text-sm text-foreground break-all font-mono">{env.url}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Services</p>
                      <p className="text-xl font-bold text-foreground">{env.services}</p>
                    </div>
                    <div className="flex justify-end">
                      <button className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 hover:bg-primary/20 text-primary transition-colors">
                        <ExternalLink className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </div>
  )
}
