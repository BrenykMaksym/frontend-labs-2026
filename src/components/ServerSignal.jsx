import { useTrafficLightsContext } from '../TrafficLightsContext.jsx';
import { signalNames } from '../signals.js';
import RequestFeedback from './RequestFeedback.jsx';

export default function ServerSignal({ readOnly = false }) {
  const { load, save, savedRecord, reloadTrafficLights, saveCurrentSignal } = useTrafficLightsContext();
  return (
    <section className="card panel" aria-labelledby="server-heading">
      <h2 id="server-heading">Сигнал у Google Таблицях</h2>
      {load.status === 'loading' && (
        <RequestFeedback kind="loading">Завантаження даних світлофора…</RequestFeedback>
      )}
      {load.status === 'error' && (
        <RequestFeedback kind="error" onRetry={reloadTrafficLights}>
          Не вдалося завантажити збережений сигнал. {load.message}
        </RequestFeedback>
      )}
      {savedRecord && <p>Збережений сигнал <strong>{signalNames[savedRecord.currentSignal]}</strong></p>}
      {!readOnly && (
        <>
          <button className="btn btn-primary whitespace-normal" type="button"
            disabled={load.status !== 'success' || save.status === 'saving'} onClick={saveCurrentSignal}>
            Зберегти поточний сигнал
          </button>
          {load.status !== 'success' && <p>Збереження доступне після завантаження даних.</p>}
          {save.status === 'saving' && <RequestFeedback kind="loading">Збереження…</RequestFeedback>}
          {save.status === 'success' && <RequestFeedback kind="success">Збереження підтверджено.</RequestFeedback>}
          {save.status === 'error' && (
            <RequestFeedback kind="error" onRetry={saveCurrentSignal}>
              Збереження не підтверджено. {save.message}
            </RequestFeedback>
          )}
        </>
      )}
    </section>
  );
}
