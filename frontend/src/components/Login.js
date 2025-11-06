import { useState } from 'react';
import { API_BASE } from '../config';

export default function Login({ onLogin }){
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [msg, setMsg] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setMsg('');
    try{
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method:'POST', headers:{ 'Content-Type':'application/json' },
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if(res.ok && data.token){
        onLogin(data.token);
      }else{
        setMsg(data.message || 'Login failed');
      }
    }catch(err){
      setMsg('Network error');
    }
  };

  return (
    <form onSubmit={submit} style={{marginTop:20}}>
      <h3>Login</h3>
      {msg && <div style={{color:'red'}}>{msg}</div>}
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
      <button type="submit">Login</button>
    </form>
  );
}
