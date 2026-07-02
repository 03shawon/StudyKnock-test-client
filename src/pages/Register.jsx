import { Chrome } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { useAuth } from '../context/AuthContext.jsx';
import { useDocumentTitle } from '../hooks/useDocumentTitle.js';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', photoURL: '', password: '' });
  const [error, setError] = useState('');
  const { register, continueWithGoogle } = useAuth();
  const navigate = useNavigate();
  useDocumentTitle('Register');

  function passwordError(password) {
    if (password.length < 6) return 'Password must be at least 6 characters.';
    if (!/[A-Z]/.test(password)) return 'Password needs at least one uppercase letter.';
    if (!/[a-z]/.test(password)) return 'Password needs at least one lowercase letter.';
    return '';
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const validationMessage = passwordError(form.password);
    setError(validationMessage);
    if (validationMessage) return;

    try {
      await register(form);
      navigate('/login');
    } catch (apiError) {
      toast.error(apiError.message);
    }
  }

  async function handleGoogle() {
    try {
      await continueWithGoogle();
      navigate('/');
    } catch (apiError) {
      toast.error(apiError.message);
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        <span className="eyebrow">Create account</span>
        <h1>Register for StudyNook</h1>
        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Name
            <input required value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          </label>
          <label>
            Email
            <input
              required
              type="email"
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
            />
          </label>
          <label>
            Photo URL
            <input
              required
              type="url"
              value={form.photoURL}
              onChange={(event) => setForm({ ...form, photoURL: event.target.value })}
            />
          </label>
          <label>
            Password
            <input
              required
              type="password"
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
            />
          </label>
          {error && <p className="form-error">{error}</p>}
          <button className="button button--full" type="submit">
            Register
          </button>
        </form>
        <button className="button button--ghost button--full" type="button" onClick={handleGoogle}>
          <Chrome size={18} aria-hidden="true" /> Continue with Google
        </button>
        <p className="auth-switch">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </section>
  );
}
