import { BrowserRouter, Link, NavLink, Outlet, Route, Routes } from 'react-router-dom';
import { TrafficLightsProvider } from './TrafficLightsContext.jsx';
import TrafficLightPage from './pages/TrafficLightPage.jsx';
import StatsPage from './pages/StatsPage.jsx';

function Layout() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-6 sm:px-8 sm:py-10">
      <nav className="navbar mb-8 flex-wrap gap-2 rounded-box bg-base-100 shadow-sm" aria-label="Основна навігація">
        <NavLink className="btn btn-ghost" to="/" end>Головна</NavLink>
        <NavLink className="btn btn-ghost" to="/traffic-light">Світлофор</NavLink>
        <NavLink className="btn btn-ghost" to="/stats">Статистика</NavLink>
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
        <p>Перемикайте сигнали вручну або запустіть автоматичний цикл. На сторінці статистики можна переглянути кількість ручних натискань і поточний стан.</p>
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
    <BrowserRouter>
      <TrafficLightsProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="traffic-light" element={<TrafficLightPage />} />
            <Route path="stats" element={<StatsPage />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </TrafficLightsProvider>
    </BrowserRouter>
  );
}
