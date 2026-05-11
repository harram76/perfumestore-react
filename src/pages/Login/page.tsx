import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Login() {
  const { login, user, logout } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [success, setSuccess]   = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    const ok = login(email, password);
    if (ok) {
      setSuccess('Login successful! Redirecting...');
      setTimeout(() => navigate('/dashboard'), 1200);
    } else {
      setError('Invalid email or password. Please try again.');
    }
  };

  /* ── Already logged in view ── */
  if (user) {
    return (
      <>
        <h1 className="page-title">Login</h1>
        <div className="page">
          <div className="form-container" style={{ maxWidth: '400px', margin: 'auto', textAlign: 'center' }}>
            <p style={{ marginBottom: '15px', fontSize: '16px' }}>
              You are logged in as <strong>{user.name}</strong> ({user.email})
            </p>
            <button className="link-button" onClick={logout}>Logout</button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <h1 className="page-title">Login</h1>

      <div className="page">
        <div className="form-container" style={{ maxWidth: '400px', margin: 'auto' }}>
          <form onSubmit={handleSubmit}>

            {error && (
              <p style={{ color: '#c0392b', background: '#fdecea', padding: '10px', borderRadius: '5px', fontSize: '14px' }}>
                {error}
              </p>
            )}
            {success && (
              <p style={{ color: '#27ae60', background: '#eafaf1', padding: '10px', borderRadius: '5px', fontSize: '14px' }}>
                {success}
              </p>
            )}

            <div>
              <label>Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label>Password</label>
              <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button className="link-button" type="submit">Login</button>

            <p style={{ marginTop: '10px', textAlign: 'center' }}>
              Don't have an account? <Link to="/signup">Signup</Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
