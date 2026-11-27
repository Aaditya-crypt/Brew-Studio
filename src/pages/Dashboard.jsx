import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import MethodCard from '../components/MethodCard';
import PageHeader from '../components/PageHeader';
import Timer from '../components/Timer';
import { PRESETS } from '../data/presets';
import { selectMethod } from '../features/timerSlice';

export default function Dashboard() {
  const dispatch = useDispatch();
  const { methodId, status } = useSelector((s) => s.timer);
  const name = useSelector((s) => s.settings.displayName.trim());
  const total = useSelector((s) => s.history.length);
  const busy = status === 'running' || status === 'paused';

  return (
    <>
      <PageHeader eyebrow={name ? `Welcome back, ${name}` : 'Welcome to your studio'}
        title="Perfect coffee. Every single time."
        action={<Link to="/history" className="stat"><strong>{total}</strong> completed {total === 1 ? 'brew' : 'brews'}</Link>} />

      <div className="dashboard">
        <section aria-labelledby="methods-title">
          <h2 id="methods-title">Choose your method</h2>
          <p className="muted hint">
            {busy ? 'Reset the timer to switch methods.' : 'Pick one and the timer is set for you.'}
          </p>
          <div className="methods">
            {PRESETS.map((preset) => (
              <MethodCard key={preset.id} preset={preset} selected={preset.id === methodId}
                disabled={busy && preset.id !== methodId}
                onSelect={(id) => id !== methodId && dispatch(selectMethod(id))} />
            ))}
          </div>
        </section>
        <Timer />
      </div>
    </>
  );
}
