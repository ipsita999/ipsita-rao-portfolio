/**
 * Light and dark mode.
 *
 * The active theme is stored as a data-theme attribute on <html>, and the
 * CSS variables in globals.css switch based on it. The visitor's choice is
 * saved in localStorage; first-time visitors get their system setting.
 */

export type Theme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'ipsita-theme';

/** Browser UI color (address bar on phones) for each theme. */
export const THEME_COLOR: Record<Theme, string> = {
  light: '#F4EEE4',
  dark: '#1A1433',
};

/**
 * Runs in <head> before the page paints, so dark-mode visitors never see a
 * flash of the light theme. Kept as a plain string because it must run
 * before React loads.
 */
export const themeInitScript = `(function () {
  try {
    var theme = localStorage.getItem('${THEME_STORAGE_KEY}');
    if (theme !== 'light' && theme !== 'dark') {
      theme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    document.documentElement.dataset.theme = theme;
  } catch (e) {
    document.documentElement.dataset.theme = 'light';
  }
})();`;

/** Reads the theme the init script applied. */
export function getCurrentTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

/** Switches the page to a theme and remembers the choice. */
export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme;

  document
    .querySelectorAll('meta[name="theme-color"]')
    .forEach((meta) => meta.setAttribute('content', THEME_COLOR[theme]));

  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be blocked (for example in private browsing); the theme still applies.
  }
}
