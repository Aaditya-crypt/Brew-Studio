import { useDispatch, useSelector } from 'react-redux';
import PageHeader from '../components/PageHeader';
import { PRESETS } from '../data/presets';
import { updateSettings } from '../features/settingsSlice';
import { selectMethod } from '../features/timerSlice';
import { playChime } from '../utils/sound';

function Toggle({ label, hint, checked, onChange }) {
  return (
    <label className="setting">
      <span><strong>{label}</strong><span className="muted">{hint}</span></span>
      <input type="checkbox" role="switch" className="switch" checked={checked}
        onChange={(e) => onChange(e.target.checked)} />
    </label>
  );
}

export default function Settings() {
  const dispatch = useDispatch();
  const settings = useSelector((s) => s.settings);
  const status = useSelector((s) => s.timer.status);
  const set = (changes) => dispatch(updateSettings(changes));

  const changeDefault = (id) => {
    set({ defaultMethod: id });
    // Do not interrupt a brew that is in progress.
    if (status === 'idle' || status === 'done') dispatch(selectMethod(id));
  };

  return (
    <>
      <PageHeader eyebrow="Make it yours" title="Settings">Changes are saved automatically.</PageHeader>

      <div className="card settings">
        <Toggle label="Dark mode" hint="A softer look for evening brews."
          checked={settings.theme === 'dark'} onChange={(on) => set({ theme: on ? 'dark' : 'light' })} />
        <Toggle label="Sound" hint="Play a chime when your coffee is ready."
          checked={settings.sound} onChange={(on) => { set({ sound: on }); if (on) playChime(); }} />
        <label className="setting stack">
          <span><strong>Display name</strong><span className="muted">Shown on your dashboard.</span></span>
          <input type="text" className="field" maxLength={30} placeholder="Your name"
            value={settings.displayName} onChange={(e) => set({ displayName: e.target.value })} />
        </label>
        <label className="setting stack">
          <span><strong>Default brewing method</strong><span className="muted">Selected when you open the app.</span></span>
          <select className="field" value={settings.defaultMethod} onChange={(e) => changeDefault(e.target.value)}>
            {PRESETS.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
          </select>
        </label>
      </div>
    </>
  );
}
