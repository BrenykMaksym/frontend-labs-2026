import { Link } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext.jsx';
import ServerSignal from '../components/ServerSignal.jsx';
import TrafficLights from '../components/TrafficLights.jsx';
import { useTrafficLightsContext } from '../TrafficLightsContext.jsx';
import { signalNames } from '../signals.js';

export default function TrafficLightPage() {
  const { currentSignal, orientation, automatic } = useTrafficLightsContext();
  const { isAuthenticated } = useAuth();
  return (
    <>
      <h1>Світлофор</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <section className="card panel">
          <h2>Поточний стан</h2>
          <div><TrafficLights orientation={orientation} currentSignal={currentSignal} /></div>
          <p>Поточний сигнал <strong>{signalNames[currentSignal]}</strong></p>
          <p>Режим <strong>{automatic ? 'Автоматичний' : 'Ручний'}</strong></p>
          <Link className="btn btn-outline" to={isAuthenticated ? '/control' : '/login'}>
            {isAuthenticated ? 'До керування' : 'Увійти для керування'}
          </Link>
        </section>
        <ServerSignal readOnly />
      </div>
    </>
  );
}
