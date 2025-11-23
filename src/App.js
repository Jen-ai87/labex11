import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { login, logout } from './store';

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [decodedToken, setDecodedToken] = useState(null);

  // SUBSCRIBE (5) - useSelector subscribes to store changes
  const { user, token, isAuthenticated, message } = useSelector(state => state);
  
  // DISPATCH (4) - used to send actions to the store
  const dispatch = useDispatch();

  // Decode JWT when token changes
  useEffect(() => {
    if (token) {
      try {
        // JWT format: header.payload.signature
        const parts = token.split('.');
        if (parts.length === 3) {
          const payload = JSON.parse(atob(parts[1]));
          setDecodedToken(payload);
        }
      } catch (error) {
        console.error('Invalid token');
      }
    } else {
      setDecodedToken(null);
    }
  }, [token]);

  const handleLogin = (e) => {
    e.preventDefault();
    // DISPATCH (4) - sending login action
    dispatch(login(username, password));
  };

  const handleLogout = () => {
    // DISPATCH (4) - sending logout action
    dispatch(logout());
    setUsername('');
    setPassword('');
  };

  return (
    <div style={styles.container}>
      <h1>Redux + JWT Demo</h1>
      
      {!isAuthenticated ? (
        <div style={styles.card}>
          <h2>Login</h2>
          <form onSubmit={handleLogin} style={styles.form}>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={styles.input}
            />
            <input
              type="password"
              placeholder="Password (use: password123)"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              style={styles.input}
            />
            <button type="submit" style={styles.button}>
              Login
            </button>
          </form>
          {message && <p style={styles.message}>{message}</p>}
        </div>
      ) : (
        <div style={styles.card}>
          <h2>Welcome, {user}!</h2>
          
          <div style={styles.info}>
            <h3>Current State:</h3>
            <pre style={styles.code}>
              {JSON.stringify({ user, isAuthenticated, message }, null, 2)}
            </pre>
          </div>

          <div style={styles.info}>
            <h3>JWT Token:</h3>
            <pre style={styles.code}>
              {token?.substring(0, 50)}...
            </pre>
          </div>

          {decodedToken && (
            <div style={styles.info}>
              <h3>Decoded JWT:</h3>
              <pre style={styles.code}>
                {JSON.stringify(decodedToken, null, 2)}
              </pre>
            </div>
          )}

          <button onClick={handleLogout} style={styles.button}>
            Logout
          </button>
        </div>
      )}

      <div style={styles.footer}>
        <h3>Redux Concepts Demonstrated:</h3>
        <ul style={styles.list}>
          <li><strong>State:</strong> User info, token, and authentication status</li>
          <li><strong>Store:</strong> Centralized state in store.js</li>
          <li><strong>Reducer:</strong> authReducer handles LOGIN/LOGOUT actions</li>
          <li><strong>Actions:</strong> login() and logout() action creators</li>
          <li><strong>Dispatch:</strong> dispatch(login()) sends actions to store</li>
          <li><strong>Subscribe:</strong> useSelector subscribes to state changes</li>
        </ul>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '600px',
    margin: '50px auto',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
  },
  card: {
    backgroundColor: '#f5f5f5',
    padding: '30px',
    borderRadius: '8px',
    marginBottom: '20px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  input: {
    padding: '10px',
    fontSize: '16px',
    borderRadius: '4px',
    border: '1px solid #ccc',
  },
  button: {
    padding: '10px',
    fontSize: '16px',
    backgroundColor: '#007bff',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  },
  message: {
    marginTop: '10px',
    color: '#d9534f',
    fontWeight: 'bold',
  },
  info: {
    marginBottom: '20px',
  },
  code: {
    backgroundColor: '#272822',
    color: '#f8f8f2',
    padding: '15px',
    borderRadius: '4px',
    overflow: 'auto',
    fontSize: '14px',
  },
  footer: {
    backgroundColor: '#e9ecef',
    padding: '20px',
    borderRadius: '8px',
  },
  list: {
    lineHeight: '1.8',
  },
};

export default App;