import { useCallback, useEffect, useState } from 'react';

const f1Interval = 10_000;
const phases = [
  { color: 'red', duration: 3000 },
  { color: 'yellow', duration: 1200 },
  { color: 'green', duration: 2500 },
  { color: 'yellow', duration: 1200 },
];

function withPhase(state, phase) {
  return { ...state, phase, f1Starting: phases[phase].color !== 'green' && state.f1Starting };
}

function toggleF1Signal(state) {
  if (phases[state.phase].color === 'green') return state;
  return { ...state, f1Starting: !state.f1Starting };
}

export default function useTrafficLights() {
  const [{ phase, f1Starting }, setSignals] = useState({ phase: 0, f1Starting: false });
  const currentSignal = phases[phase].color;
  const [counts, setCounts] = useState({ red: 0, yellow: 0, green: 0 });
  const [orientation, setOrientation] = useState('vertical');
  const [automatic, setAutomatic] = useState(false);

  useEffect(() => {
    if (!automatic) return;

    const timer = setTimeout(() => {
      setSignals(state => withPhase(state, (state.phase + 1) % phases.length));
    }, phases[phase].duration);

    return () => clearTimeout(timer);
  }, [automatic, phase]);

  function toggleF1() {
    setSignals(toggleF1Signal);
  }

  useEffect(() => {
    const timer = setInterval(() => setSignals(toggleF1Signal), f1Interval);
    return () => clearInterval(timer);
  }, []);

  const restoreSignal = useCallback(color => {
    const nextPhase = phases.findIndex(phase => phase.color === color);
    setSignals(state => withPhase(state, nextPhase));
  }, []);

  function selectSignal(color) {
    if (automatic) return;
    restoreSignal(color);
    setCounts(previous => ({ ...previous, [color]: previous[color] + 1 }));
  }

  function start() {
    setSignals(state => withPhase(state, 0));
    setAutomatic(true);
  }

  function stop() {
    setAutomatic(false);
  }

  return {
    currentSignal, f1Starting, f1Locked: currentSignal === 'green', toggleF1,
    counts, orientation, automatic, selectSignal, setOrientation, start, stop, restoreSignal,
  };
}
