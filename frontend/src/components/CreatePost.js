import { useState } from 'react';
import { API_BASE } from '../config';

export default function CreatePost({ token }){
  const [text, setText] = useState('');
  const [msg, setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setMsg('');
    try{
      const res = await fetch(`${API_BASE}/api/posts`, {
        method:'POST', headers:{
          'Content-Type':'application/json',
          'Authorization': 'Bearer ' + token
        },
        body: JSON.stringify({ text })
      });
      const data = await res.json();
      if(res.ok){
        setText('');
        setMsg('Posted');
        window.dispatchEvent(new Event('new-post'));
      }else setMsg(data.message || 'Failed');
    }catch(err){
      setMsg('Network error');
    }
  };

  if(!token) return null;
  return (
    <form onSubmit={submit} style={{marginTop:20}}>
      <h3>Create Post</h3>
      {msg && <div>{msg}</div>}
      <textarea rows={3} placeholder="What's on your mind?" value={text} onChange={e=>setText(e.target.value)} />
      <button type="submit">Post</button>
    </form>
  );
}
