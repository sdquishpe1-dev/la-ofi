import { useEffect, useState } from 'react';

export function useAutoDarkMode() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedPreference = localStorage.getItem('dark-mode');

    // Si el usuario ya eligió (guardado en localStorage)
    if (savedPreference !== null) {
      const isDark = savedPreference === 'true';
      setDarkMode(isDark);
      updateBodyClass(isDark);
      return;
    }

    // Si no hay preferencia, usamos prefers-color-scheme del sistema
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setDarkMode(true);
      updateBodyClass(true);
      return;
    }

    // Si no hay preferencia del usuario ni del sistema, usamos la hora
    const hour = new Date().getHours();
    const isNight = hour >= 18 || hour < 6;
    setDarkMode(isNight);
    updateBodyClass(isNight);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    updateBodyClass(newMode);
    localStorage.setItem('dark-mode', newMode);
  };

  const updateBodyClass = (isDark) => {
    document.body.classList.toggle('dark-mode', isDark);
  };

  return { darkMode, toggleDarkMode };
}
