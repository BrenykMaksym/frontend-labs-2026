import { Link } from 'react-router-dom';
import F1TrafficLight from '../components/F1TrafficLight.jsx';
import TrafficLights from '../components/TrafficLights.jsx';
import { signalNames } from '../signals.js';
import { useTrafficLightsContext } from '../TrafficLightsContext.jsx';

export default function F1TrafficLightPage() {
  const { currentSignal, orientation, f1Starting, f1Locked, toggleF1 } = useTrafficLightsContext();

  return (
    <>
      <h1>Світлофор F1</h1>
      <div className="grid gap-4 md:grid-cols-2">
        <section className="card panel">
          <h2>Автомобільний світлофор</h2>
          <div><TrafficLights currentSignal={currentSignal} orientation={orientation} /></div>
          <p>Поточний сигнал <strong>{signalNames[currentSignal]}</strong></p>
          <Link className="btn btn-outline" to="/control">Керувати сигналами авто</Link>
        </section>
        <section className="card panel">
          <h2>Стартові сигнали F1</h2>
          <F1TrafficLight starting={f1Starting} />
          <button className="btn btn-primary whitespace-normal" type="button" disabled={f1Locked}
            aria-describedby="f1-status" onClick={toggleF1}>
            Перемкнути сигнал F1
          </button>
          <p id="f1-status" role="status">
            {f1Locked
              ? 'Перемикання заблоковано, бо автомобільний сигнал зелений.'
              : 'Автоматичне перемикання кожні 10 секунд.'}
          </p>
        </section>
      </div>
    </>
  );
}
