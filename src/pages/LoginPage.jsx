import { useState } from 'react';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext.jsx';

export default function LoginPage() {
  const { isAuthenticated, login } = useAuth();
  const { state } = useLocation();
  const navigate = useNavigate();
  const [error, setError] = useState(false);
  const from = state?.from ?? '/control';

  if (isAuthenticated) return <Navigate to={from} replace />;

  function handleSubmit(event) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    if (!login({ username: fields.get('username').trim(), password: fields.get('password') })) {
      setError(true);
      return;
    }
    navigate(from, { replace: true });
  }

  return (
    <>
      <h1>Вхід</h1>
      <form className="card panel max-w-md" onSubmit={handleSubmit}
        onChange={() => setError(false)}>
        <p>Навчальний вхід. Ім’я користувача <code>student</code>, пароль <code>traffic</code>.</p>
        <label className="grid gap-1">
          Ім’я користувача
          <input className="input w-full" name="username" autoComplete="username" required />
        </label>
        <label className="grid gap-1">
          Пароль
          <input className="input w-full" type="password" name="password"
            autoComplete="current-password" required />
        </label>
        {error && <p className="alert alert-error" role="alert">Неправильне ім’я користувача або пароль.</p>}
        <button className="btn btn-primary" type="submit">Увійти</button>
      </form>
    </>
  );
}
