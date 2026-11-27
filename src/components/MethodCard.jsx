import { useState } from 'react';
import Icon from './Icon';
import { formatDuration } from '../utils/format';

export default function MethodCard({ preset, selected, disabled, onSelect }) {
  const [failed, setFailed] = useState(false);

  return (
    <button type="button" className={`card method ${selected ? 'selected' : ''}`}
      onClick={() => onSelect(preset.id)} disabled={disabled} aria-pressed={selected}>
      <span className="method-image">
        {failed
          ? <Icon name="cup" size={40} />
          : <img src={preset.image} alt={`${preset.name} coffee`} onError={() => setFailed(true)} />}
        <span className="badge">{formatDuration(preset.duration)}</span>
      </span>
      <span className="method-body">
        <span className="method-name">
          {preset.name}
          {selected && <span className="tick"><Icon name="check" size={14} /></span>}
        </span>
        <span className="muted">{preset.description}</span>
      </span>
    </button>
  );
}
