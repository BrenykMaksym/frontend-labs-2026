import Light from './Light.jsx';

export default function F1TrafficLight({ starting }) {
  return (
    <div className="flex flex-wrap items-center gap-3" role="status">
      <div className="traffic-lights" aria-hidden="true">
        <Light color="red" active={!starting} />
        <Light color="green" active={starting} />
      </div>
      <strong>{starting ? 'Старт' : 'Стоп'}</strong>
    </div>
  );
}
