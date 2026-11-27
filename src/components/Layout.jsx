import { useCallback, useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import Navigation, { Logo } from './Navigation';
import Toast from './Toast';
import { useBrewTimer } from '../hooks/useBrewTimer';

export default function Layout() {
  const theme = useSelector((s) => s.settings.theme);
  const [toast, setToast] = useState(null);
  const notify = useCallback((title, message) => setToast({ title, message }), []);
  const closeToast = useCallback(() => setToast(null), []);

  useBrewTimer(notify);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  return (
    <div className="app">
      <Navigation />
      <header className="mobile-header"><Logo /></header>
      <main className="content">
        <Outlet context={{ notify }} />
      </main>
      <Toast toast={toast} onClose={closeToast} />
    </div>
  );
}
