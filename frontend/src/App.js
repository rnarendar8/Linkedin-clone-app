import { useEffect, useState } from 'react';
import CreatePost from './components/CreatePost';
import Feed from './components/Feed';
import Login from './components/Login';
import Signup from './components/Signup';

function App(){
  const [token, setToken] = useState(localStorage.getItem('token'));
  const [view, setView] = useState('feed'); // feed | login | signup

  useEffect(()=> {
    if(!token) setView('login');
    else setView('feed');
  }, [token]);

  const logout = () => {
    localStorage.removeItem('token');
    setToken(null);
    setView('login');
  };

  return (
    <div className="container">
      <div className="topbar">
        <h2>LinkedIn Clone</h2>
        <div>
          {token ? (
            <>
              <button onClick={()=> setView('feed')}>Feed</button>
              <button onClick={logout} style={{marginLeft:8}}>Logout</button>
            </>
          ) : (
            <>
              <button onClick={()=> setView('login')}>Login</button>
              <button onClick={()=> setView('signup')} style={{marginLeft:8}}>Signup</button>
            </>
          )}
        </div>
      </div>

      {view === 'login' && <Login onLogin={(t)=> { setToken(t); localStorage.setItem('token', t); }} />}
      {view === 'signup' && <Signup onSignup={()=> setView('login')} />}
      {view === 'feed' && <>
        <CreatePost token={token} />
        <Feed token={token} />
      </>}
    </div>
  );
}

export default App;
