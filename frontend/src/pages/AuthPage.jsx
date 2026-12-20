import { useState } from 'react';
import { login, signup } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function AuthPage() {
  const { saveAuth } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ username: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const data = isLogin
        ? await login({ email: form.email, password: form.password })
        : await signup(form);
      saveAuth(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap">
      <div className="auth-side">
        <h1>Social HUB</h1>
        <p>Share what's on your mind, see what others are up to. Take a seat.</p>
      </div>

      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>{isLogin ? 'Welcome back' : 'Create your account'}</h2>

        {!isLogin && (
          <input name="username" placeholder="Username" value={form.username} onChange={handleChange} required />
        )}
        <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input
          name="password"
          type="password"
          placeholder="Password (min 6 characters)"
          value={form.password}
          onChange={handleChange}
          required
        />

        {error && <p className="error">{error}</p>}

        <button className="btn btn-primary" disabled={loading}>
          {loading ? 'Please wait...' : isLogin ? 'Login' : 'Sign up'}
        </button>

        <p className="switch">
          {isLogin ? "New here? " : 'Already have an account? '}
          <button type="button" className="link" onClick={() => { setIsLogin(!isLogin); setError(''); }}>
            {isLogin ? 'Sign up' : 'Login'}
          </button>
        </p>
      </form>
    </div>
  );
}
