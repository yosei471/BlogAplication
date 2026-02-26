import React, { useState } from 'react'
import { supabase } from './supabaseClient'

export default function PostForm({ user, onPostCreated }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!user) {
      alert('投稿するにはログインしてください')
      return
    }

    const { data, error } = await supabase
      .from('posts')
      .insert([{ title, content, user_id: user.id }])
      .select()

    if (error) console.error('投稿エラー:', error)
    else {
      onPostCreated(data[0])
      setTitle('')
      setContent('')
      alert('投稿成功！')
    }
  }

  return (
    <form onSubmit={handleSubmit} style={{ margin:'24px 0' }}>
      <input
        type="text"
        placeholder="タイトル"
        value={title}
        onChange={e => setTitle(e.target.value)}
        style={{ width:'100%', padding:'8px', marginBottom:'8px', borderRadius:'4px', border:'1px solid #ccc' }}
      />
      <textarea
        placeholder="内容"
        value={content}
        onChange={e => setContent(e.target.value)}
        style={{ width:'100%', padding:'8px', marginBottom:'8px', borderRadius:'4px', border:'1px solid #ccc', minHeight:'80px' }}
      />
      <button type="submit" style={{ backgroundColor:'#0070F3', color:'#fff', padding:'8px 16px' }}>投稿する</button>
    </form>
  )
}