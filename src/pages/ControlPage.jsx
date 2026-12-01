import TrafficControls from '../components/TrafficControls.jsx';
import ServerSignal from '../components/ServerSignal.jsx';
import { useTrafficLightsContext } from '../TrafficLightsContext.jsx';

export default function ControlPage() {
  const traffic = useTrafficLightsContext();
  return (
    <>
      <h1>Керування</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <section className="card panel">
          <h2>Сигнали світлофора</h2>
          <TrafficControls {...traffic} />
        </section>
        <ServerSignal />
      </div>
    </>
  );
}
