import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export default function Signup() {
  const { signup, user, logout } = useAuth();
  const navigate = useNavigate();

  const [name, setName]         = useState('');
  const [email, setEmail]       = useState('');
  const [password, setPassword] = useState('');
  const [error, setError]       = useState('');
  const [success, setSuccess]   = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!name || !email || !password) {
      setError('Please fill in all fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    signup(name, email, password);
    setSuccess('Account created! Redirecting...');
    setTimeout(() => navigate('/dashboard'), 1200);
  };

  /* ── Already logged in view ── */
  if (user) {
    return (
      <>
        <h1 className="page-title">Create an Account</h1>
        <div className="page">
          <div className="form-container" style={{ maxWidth: '400px', margin: 'auto', textAlign: 'center' }}>
            <p style={{ marginBottom: '15px', fontSize: '16px' }}>
              You are already signed in as <strong>{user.name}</strong>.
            </p>
            <button className="link-button" onClick={logout}>Logout</button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <h1 className="page-title">Create an Account</h1>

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
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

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
                placeholder="Create a password (min 6 chars)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button className="link-button" type="submit">Signup</button>

            <p style={{ marginTop: '10px', textAlign: 'center' }}>
              Already have an account? <Link to="/login">Login</Link>
            </p>
          </form>
        </div>
      </div>
    </>
  );
}
