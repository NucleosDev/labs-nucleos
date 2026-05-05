'use client'

import { useState, useCallback } from 'react'

export interface Notification {
  id: string
  message: string
  type: 'info' | 'success' | 'warning' | 'error'
  read: boolean
  timestamp: Date
}

const initialNotifications: Notification[] = [
  {
    id: '1',
    message: 'API service restarted successfully',
    type: 'success',
    read: false,
    timestamp: new Date(Date.now() - 5 * 60000),
  },
  {
    id: '2',
    message: 'Database backup completed',
    type: 'info',
    read: false,
    timestamp: new Date(Date.now() - 15 * 60000),
  },
  {
    id: '3',
    message: 'High memory usage detected on API service',
    type: 'warning',
    read: true,
    timestamp: new Date(Date.now() - 1 * 3600000),
  },
]

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications)

  const markAsRead = useCallback((id: string) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    )
  }, [])

  const addNotification = useCallback((message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') => {
    const newNotification: Notification = {
      id: Date.now().toString(),
      message,
      type,
      read: false,
      timestamp: new Date(),
    }
    setNotifications((prev) => [newNotification, ...prev])
  }, [])

  return { notifications, markAsRead, addNotification }
}
