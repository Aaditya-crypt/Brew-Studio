import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { complete, tick } from '../features/timerSlice';
import { addSession } from '../features/historySlice';
import { getPreset } from '../data/presets';
import { playChime } from '../utils/sound';
import { formatClock } from '../utils/format';

// Mounted once in Layout, so the countdown continues on every page
// and there is never more than one interval.
export function useBrewTimer(notify) {
  const dispatch = useDispatch();
  const { status, endsAt, methodId, durationMs, remainingMs } = useSelector((s) => s.timer);
  const sound = useSelector((s) => s.settings.sound);

  useEffect(() => {
    if (status !== 'running') return undefined;
    let finished = false;

    const update = () => {
      if (finished) return;
      const now = Date.now();
      if (now < endsAt) {
        dispatch(tick(now));
        return;
      }
      finished = true;
      const method = getPreset(methodId);
      // The id is derived from endsAt, so a second tab cannot save it twice.
      dispatch(addSession({
        id: `${methodId}-${endsAt}`,
        methodId,
        method: method.name,
        duration: durationMs / 1000,
        completedAt: endsAt,
      }));
      dispatch(complete());
      if (sound) playChime();
      notify('Your coffee is ready!', `${method.name} brew complete and saved to history.`);
      if (window.Notification?.permission === 'granted') {
        try {
          new Notification('Your coffee is ready!', { body: `${method.name} brew complete.` });
        } catch {
          // Some mobile browsers do not allow this constructor; the toast still shows.
        }
      }
    };

    update();
    const interval = setInterval(update, 100);
    // Background tabs throttle intervals, so catch up as soon as the tab returns.
    document.addEventListener('visibilitychange', update);
    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', update);
    };
  }, [status, endsAt, methodId, durationMs, sound, notify, dispatch]);

  useEffect(() => {
    const active = status === 'running' || status === 'paused';
    document.title = active ? `${formatClock(remainingMs)} · BrewStudio` : 'BrewStudio';
  }, [status, remainingMs]);
}
