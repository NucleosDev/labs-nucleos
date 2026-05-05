'use client'

import { useState } from 'react'
import Sidebar from '@/components/Sidebar'
import TopBar from '@/components/TopBar'
import { Save, Moon, Sun } from 'lucide-react'

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(true)
  const [apiUrl, setApiUrl] = useState(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:7000/api/v1')
  const [environment, setEnvironment] = useState(
    process.env.NODE_ENV === 'production' ? 'production' : 'local'
  )

  const handleSaveSettings = () => {
    localStorage.setItem('settings', JSON.stringify({ darkMode, apiUrl, environment }))
    alert('Configurações salvas!')
  }

  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <TopBar />

      <main className="ml-64 mt-16 p-8">
        <div className="space-y-6 max-w-2xl">
          {/* Header */}
          <div className="animate-fade-in">
            <h1 className="text-4xl font-bold text-foreground mb-2">Settings</h1>
            <p className="text-muted-foreground">Configure your dashboard preferences</p>
          </div>

          {/* Settings Cards */}
          <div className="space-y-6">
            {/* Theme Settings */}
            <div className="bg-card border border-border rounded-lg p-6 animate-fade-in">
              <h2 className="text-xl font-semibold text-foreground mb-4">Appearance</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Dark Mode</p>
                    <p className="text-sm text-muted-foreground">Enable dark mode for better visibility at night</p>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={`relative inline-flex h-8 w-14 items-center rounded-full transition-colors ${
                      darkMode ? 'bg-primary' : 'bg-secondary'
                    }`}
                  >
                    <span
                      className={`inline-block h-6 w-6 transform rounded-full bg-white transition-transform ${
                        darkMode ? 'translate-x-7' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* API Configuration */}
            <div className="bg-card border border-border rounded-lg p-6 animate-fade-in" style={{ animationDelay: '100ms' }}>
              <h2 className="text-xl font-semibold text-foreground mb-4">API Configuration</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">API Base URL</label>
                  <input
                    type="text"
                    value={apiUrl}
                    onChange={(e) => setApiUrl(e.target.value)}
                    className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground placeholder:text-muted-foreground"
                    placeholder="http://localhost:5000"
                  />
                  <p className="text-xs text-muted-foreground mt-2">The base URL for API requests</p>
                </div>
              </div>
            </div>

            {/* Environment Selection */}
            <div className="bg-card border border-border rounded-lg p-6 animate-fade-in" style={{ animationDelay: '200ms' }}>
              <h2 className="text-xl font-semibold text-foreground mb-4">Environment</h2>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Active Environment</label>
                  <select
                    value={environment}
                    onChange={(e) => setEnvironment(e.target.value)}
                    className="w-full px-4 py-2 bg-input border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-foreground"
                  >
                    <option value="local">Local</option>
                    <option value="development">Development (Labs)</option>
                    <option value="production">Production</option>
                  </select>
                  <p className="text-xs text-muted-foreground mt-2">Select which environment to monitor</p>
                </div>
              </div>
            </div>

            {/* Notifications */}
            <div className="bg-card border border-border rounded-lg p-6 animate-fade-in" style={{ animationDelay: '300ms' }}>
              <h2 className="text-xl font-semibold text-foreground mb-4">Notifications</h2>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-foreground">Service Alerts</p>
                    <p className="text-sm text-muted-foreground">Receive notifications when services go down</p>
                  </div>
                  <button className="relative inline-flex h-8 w-14 items-center rounded-full bg-primary transition-colors">
                    <span className="inline-block h-6 w-6 transform rounded-full bg-white transition-transform translate-x-7" />
                  </button>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div>
                    <p className="font-medium text-foreground">Performance Warnings</p>
                    <p className="text-sm text-muted-foreground">Alert on high CPU or memory usage</p>
                  </div>
                  <button className="relative inline-flex h-8 w-14 items-center rounded-full bg-primary transition-colors">
                    <span className="inline-block h-6 w-6 transform rounded-full bg-white transition-transform translate-x-7" />
                  </button>
                </div>
              </div>
            </div>

            {/* Save Button */}
            <button
              onClick={handleSaveSettings}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:opacity-90 transition-opacity animate-fade-in"
              style={{ animationDelay: '400ms' }}
            >
              <Save className="w-5 h-5" />
              Save Settings
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
