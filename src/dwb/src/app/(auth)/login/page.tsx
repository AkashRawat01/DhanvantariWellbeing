'use client'
import { useState } from 'react'
import { postJSON } from '@/lib/api'
import { setToken } from '@/lib/auth'

export default function Login(){
  const [email,setEmail]=useState('')
  const [password,setPassword]=useState('')
  const [loading,setLoading]=useState(false)
  const [error,setError]=useState<string| null>(null)

  const onSubmit=async(e:React.FormEvent)=>{
    e.preventDefault()
    setError(null); setLoading(true)
    try{
      const res = await postJSON<{access_token:string}>('/auth/login', {email, password})
      setToken(res.access_token)
      window.location.href = '/profile'
    }catch(err:any){
      setError(err.message || 'Login failed')
    }finally{
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-md rounded-2xl border bg-white p-6 shadow">
      <h1 className="mb-4 text-2xl font-semibold">Login</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <input className="w-full rounded-md border px-3 py-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="w-full rounded-md border px-3 py-2" placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button disabled={loading} className="w-full rounded-md bg-blue-600 px-4 py-2 text-white">{loading ? 'Signing in…' : 'Sign in'}</button>
      </form>
    </div>
  )
}
