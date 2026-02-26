import React, { useState } from 'react'
import { supabase } from './supabaseClient'

export default function Header({ user }) {
  const [email, setEmail] = useState('')

  const login = async () => {
    if (!email) {
      alert('メールアドレスを入力してください')
      return
    }

    const { error } = await supabase.auth.signInWithOtp({ email })
    if (error) alert('ログインリンク送信失敗: ' + error.message)
    else alert('ログインリンクをメールで送信しました。確認してください。')
  }

  const logout = async () => {
    await supabase.auth.signOut()
    alert('ログアウトしました')
  }

  return (
    <header style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'12px', backgroundColor:'#001F54', color:'#fff' }}>
      <h1>MY BLOG</h1>
      <div>
        {user ? (
          <button onClick={logout} style={{ backgroundColor:'#FF4B4B', color:'#fff', marginLeft:'8px' }}>ログアウト</button>
        ) : (
          <>
            <input
              type="email"
              placeholder="メールアドレス"
              value={email}
              onChange={e => setEmail(e.target.value)}
              style={{ padding:'4px 8px', borderRadius:'4px', border:'1px solid #ccc' }}
            />
            <button onClick={login} style={{ backgroundColor:'#0070F3', color:'#fff', marginLeft:'8px' }}>Magic Link ログイン</button>
          </>
        )}
      </div>
    </header>
  )
}