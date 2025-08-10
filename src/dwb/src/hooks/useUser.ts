'use client'
import { useEffect, useState } from 'react'
import { getJSON } from '@/lib/api'
import { authHeaders, clearToken } from '@/lib/auth'

export function useUser() {
  const [user, setUser] = useState<{id:string,email:string}|null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function run() {
      try {
        const data = await getJSON<{user:{id:string,email:string}}>('/auth/me', authHeaders())
        setUser(data.user)
      } catch {
        setUser(null)
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [])
  return { user, loading, logout: () => { clearToken(); window.location.href='/' } }
}

