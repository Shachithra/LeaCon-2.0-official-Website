import { createContext, useContext, useEffect, useLayoutEffect, useState, type ReactNode } from 'react'

type Preference = 'light' | 'dark' | 'system'
const valid = (value: string | null): Preference => value === 'light' || value === 'dark' ? value : 'system'
function readPreference() {
  try { return valid(localStorage.getItem('leacon-theme')) } catch { return 'system' }
}
const query = window.matchMedia('(prefers-color-scheme: dark)')
const Theme = createContext({ preference: 'system' as Preference, dark: false, set: (_value: Preference) => {} })

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState(readPreference)
  const [systemDark, setSystemDark] = useState(query.matches)
  const dark = preference === 'dark' || (preference === 'system' && systemDark)
  useEffect(() => {
    const sync = (event: StorageEvent) => {
      if (event.key === 'leacon-theme' || event.key === null) setPreference(readPreference())
    }
    window.addEventListener('storage', sync)
    return () => window.removeEventListener('storage', sync)
  }, [])
  useLayoutEffect(() => {
    if (preference !== 'system') return
    const update = () => setSystemDark(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [preference])
  useLayoutEffect(() => {
    const mode = dark ? 'dark' : 'light'
    document.documentElement.dataset.theme = mode
    document.documentElement.style.colorScheme = mode
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#0c2118' : '#f6f2e9')
  }, [dark])
  function set(value: Preference) {
    document.documentElement.classList.add('appearance-chosen')
    setPreference(value)
    try { localStorage.setItem('leacon-theme', value) } catch { /* session-only choice */ }
  }
  return <Theme.Provider value={{ preference, dark, set }}>{children}</Theme.Provider>
}

export function ThemeToggle() {
  const { dark, set } = useContext(Theme)
  return <button className="theme-toggle" aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`} onClick={() => set(dark ? 'light' : 'dark')}>
    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      {dark ? <path d="M20 14a8.6 8.6 0 0 1-10-11 9 9 0 1 0 10 11Z"/> : <><circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/></>}
    </svg>
  </button>
}

export function ThemeSelect() {
  const { preference, set } = useContext(Theme)
  return <label className="theme-select">Appearance <select value={preference} onChange={e => set(valid(e.target.value))}>
    <option value="light">Light</option><option value="dark">Dark</option><option value="system">System</option>
  </select></label>
}

