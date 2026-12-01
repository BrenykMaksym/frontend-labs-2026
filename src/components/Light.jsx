import { signalNames } from '../signals.js';

const signalColors = {
  red: 'bg-red-500',
  yellow: 'bg-amber-400',
  green: 'bg-emerald-500',
};

export default function Light({ color, active, disabled, onSelect }) {
  const attributes = {
    className: `light ${signalColors[color]}`,
    'data-active': active,
    'data-color': color,
    'aria-label': !onSelect && active ? `${signalNames[color]} (активний)` : signalNames[color],
  };

  if (!onSelect) return <span {...attributes} role="img" />;

  return (
    <button {...attributes} type="button" aria-pressed={active} disabled={disabled}
      onClick={() => onSelect(color)} />
  );
}
