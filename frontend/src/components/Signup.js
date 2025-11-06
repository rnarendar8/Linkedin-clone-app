import { useState } from 'react';
import { API_BASE } from '../config';

export default function Signup({ onSignup }){
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setMsg('');
    try{
      const res = await fetch(`${API_BASE}/api/auth/signup`, {
        method:'POST', headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ name, email, password })
      });
      const data = await res.json();
      if(res.ok){
        onSignup();
      }else{
        setMsg(data.message || 'Signup failed');
      }
    }catch(err){
      setMsg('Network error');
    }
  };

  return (
    <form onSubmit={submit} style={{marginTop:20}}>
      <h3>Signup</h3>
      {msg && <div style={{color:'red'}}>{msg}</div>}
      <input placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} />
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button type="submit">Create account</button>
    </form>
  );
}
