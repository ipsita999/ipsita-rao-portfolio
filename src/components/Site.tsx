'use client';
import { useCallback, useEffect, useState } from 'react';
import LightSite from './themes/LightSite';
import DarkSite from './themes/DarkSite';

type Mode = 'light' | 'dark';
const KEY = 'ipsita-theme';
const THEME_COLOR: Record<Mode, string> = { light: '#F4EEE4', dark: '#1A1433' };

export default function Site() {
  const [mode, setMode] = useState<Mode>('light');

  // Use the visitor's saved choice, otherwise their system setting.
  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === 'light' || saved === 'dark') setMode(saved);
      else if (window.matchMedia('(prefers-color-scheme: dark)').matches) setMode('dark');
    } catch {
      /* storage unavailable: keep the default */
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    document.documentElement.style.colorScheme = mode;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[mode]);
  }, [mode]);

  const toggle = useCallback(() => {
    setMode((m) => {
      const next: Mode = m === 'light' ? 'dark' : 'light';
      try {
        localStorage.setItem(KEY, next);
      } catch {
        /* ignore */
      }
      return next;
    });
  }, []);

  return mode === 'dark' ? <DarkSite onToggle={toggle} /> : <LightSite onToggle={toggle} />;
}
