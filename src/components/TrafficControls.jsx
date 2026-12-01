import OrientationSelect from './OrientationSelect.jsx';
import TrafficLights from './TrafficLights.jsx';
import { signalNames } from '../signals.js';

export default function TrafficControls({
  currentSignal, orientation, setOrientation, selectSignal, automatic, start, stop,
}) {
  return (
    <>
      <OrientationSelect orientation={orientation} onChange={setOrientation} />
      <TrafficLights orientation={orientation} currentSignal={currentSignal}
        onSelect={selectSignal} disabled={automatic} />
      <p>Поточний сигнал <strong>{signalNames[currentSignal]}</strong></p>
      {automatic && <p>Зупиніть цикл, щоб вибрати сигнал вручну.</p>}
      <p>Режим <strong>{automatic ? 'Автоматичний' : 'Ручний'}</strong></p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button type="button" className="btn btn-primary" onClick={start} disabled={automatic}>Запустити</button>
        <button type="button" className="btn btn-error" onClick={stop} disabled={!automatic}>Зупинити</button>
      </div>
    </>
  );
}
