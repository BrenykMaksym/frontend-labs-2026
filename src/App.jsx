import { BrowserRouter, Link, NavLink, Outlet, Route, Routes, useNavigate } from 'react-router-dom';
import { TrafficLightsProvider } from './TrafficLightsContext.jsx';
import TrafficLightPage from './pages/TrafficLightPage.jsx';
import StatsPage from './pages/StatsPage.jsx';
import ControlPage from './pages/ControlPage.jsx';
import F1TrafficLightPage from './pages/F1TrafficLightPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import { AuthProvider, useAuth } from './auth/AuthContext.jsx';
import RequireAuth from './auth/RequireAuth.jsx';

function Layout() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate('/', { replace: true });
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-8 sm:py-10">
      <nav className="navbar mb-8 flex-wrap gap-2 rounded-box bg-base-100 shadow-sm" aria-label="Основна навігація">
        <NavLink className="btn btn-ghost" to="/" end>Головна</NavLink>
        <NavLink className="btn btn-ghost" to="/traffic-light">Світлофор</NavLink>
        <NavLink className="btn btn-ghost" to="/stats">Статистика</NavLink>
        {isAuthenticated ? (
          <>
            <NavLink className="btn btn-ghost" to="/control">Керування</NavLink>
            <NavLink className="btn btn-ghost" to="/f1-traffic-light">Світлофор F1</NavLink>
            <span className="px-2 text-sm">{user.name}</span>
            <button className="btn btn-outline" type="button" onClick={handleLogout}>Вийти</button>
          </>
        ) : <NavLink className="btn btn-ghost" to="/login">Увійти</NavLink>}
      </nav>
      <main><Outlet /></main>
    </div>
  );
}

function Home() {
  return (
    <>
      <h1>Світлофор</h1>
      <section className="card panel">
        <h2>Керування сигналами</h2>
        <p>Переглядайте поточний сигнал і статистику. Увійдіть, щоб керувати сигналами або запустити автоматичний цикл.</p>
        <Link className="btn btn-primary" to="/traffic-light">Відкрити світлофор</Link>
      </section>
    </>
  );
}

function NotFound() {
  return (
    <>
      <h1>Сторінку не знайдено</h1>
      <Link className="btn btn-primary" to="/">На головну</Link>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <AuthProvider>
        <TrafficLightsProvider>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="traffic-light" element={<TrafficLightPage />} />
              <Route path="stats" element={<StatsPage />} />
              <Route path="login" element={<LoginPage />} />
              <Route element={<RequireAuth />}>
                <Route path="control" element={<ControlPage />} />
                <Route path="f1-traffic-light" element={<F1TrafficLightPage />} />
              </Route>
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </TrafficLightsProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
