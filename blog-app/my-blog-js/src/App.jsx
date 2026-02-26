import React, { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import Header from './Header'
import PostForm from './PostForm'

export default function App() {
  const [user, setUser] = useState(null)

  // 初回マウント時にセッションチェック & 認証変更監視
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null))
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null)
    })
    return () => listener.subscription.unsubscribe()
  }, [])

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto' }}>
      <Header user={user} />
      <PostForm user={user} onPostCreated={(post) => console.log('投稿成功:', post)} />
    </div>
  )
}