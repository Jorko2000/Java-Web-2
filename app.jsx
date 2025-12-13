```jsx
import React, {useState} from 'react'
import axios from 'axios'

export default function App(){
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [token, setToken] = useState(null);

  async function signin(){
    const res = await axios.post('/api/auth/signin', { username, password });
    setToken(res.data.token);
    axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
  }

  async function users(){
    const res = await axios.get('/api/users');
    alert(JSON.stringify(res.data));
  }

  return (
    <div style={{padding:20}}>
      <h2>Senior Demo App</h2>
      <div>
        <input placeholder="username" value={username} onChange={e => setUsername(e.target.value)} />
        <input placeholder="password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
        <button onClick={signin}>Sign In</button>
        <button onClick={users}>Get Users</button>
        {token && <div>Token: {token.slice(0,20)}...</div>}
      </div>
    </div>
  )
}
```
