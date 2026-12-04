'use client';

import {
  createContext,
  useContext,
  useLayoutEffect,
  useState,
  type ReactNode,
} from 'react';

type ThemeContextType = {
  isDarkMode: boolean;
  toggleDarkMode: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

function readPreference() {
  try {
    const stored = localStorage.getItem('isDarkMode');
    if (stored !== null) return stored === 'true';
  } catch {
    // storage can be blocked (e.g. private mode)
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDarkMode, setIsDarkMode] = useState(false);

  useLayoutEffect(() => {
    const dark = readPreference();
    document.documentElement.classList.toggle('dark', dark);

    // The inline script already set the class before the first paint
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setIsDarkMode(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleDarkMode = () => {
    const next = !isDarkMode;
    setIsDarkMode(next);
    document.documentElement.classList.toggle('dark', next);

    try {
      localStorage.setItem('isDarkMode', String(next));
    } catch {
      // storage can be blocked (e.g. private mode)
    }
  };

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleDarkMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useDarkMode() {
  const context = useContext(ThemeContext);

  if (context === undefined) {
    throw new Error('useDarkMode must be used within a ThemeProvider');
  }

  return context;
}
