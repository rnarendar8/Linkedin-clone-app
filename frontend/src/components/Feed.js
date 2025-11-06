import { useEffect, useState } from 'react';
import { API_BASE } from '../config';

export default function Feed({ token }){
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  const load = async () => {
    setLoading(true);
    try{
      const res = await fetch(`${API_BASE}/api/posts`);
      const data = await res.json();
      if(res.ok) setPosts(data);
    }catch(err){}
    setLoading(false);
  };

  useEffect(()=> {
    load();
    const handler = ()=> load();
    window.addEventListener('new-post', handler);
    return ()=> window.removeEventListener('new-post', handler);
  }, []);

  return (
    <div style={{marginTop:20}}>
      <h3>Feed</h3>
      {loading && <div>Loading...</div>}
      {!loading && posts.length===0 && <div>No posts yet</div>}
      {posts.map(p => (
        <div key={p._id} className="post">
          <div style={{fontWeight:700}}>{p.name}</div>
          <div style={{fontSize:12, color:'#666'}}>{new Date(p.createdAt).toLocaleString()}</div>
          <div style={{marginTop:8}}>{p.text}</div>
        </div>
      ))}
    </div>
  );
}
