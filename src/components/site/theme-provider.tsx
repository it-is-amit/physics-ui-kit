"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";

type Theme = "light" | "dark";

type ThemeContextValue = {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  reducedMotion: boolean;
  setReducedMotion: (reduced: boolean) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function subscribe(callback: () => void) {
  window.addEventListener("kinetix:theme-change", callback);
  window.addEventListener("kinetix:motion-change", callback);
  return () => {
    window.removeEventListener("kinetix:theme-change", callback);
    window.removeEventListener("kinetix:motion-change", callback);
  };
}

function getThemeSnapshot(): Theme {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function getMotionSnapshot() {
  return document.documentElement.dataset.motion === "reduced";
}

export function ThemeProvider({ children }: Readonly<{ children: ReactNode }>) {
  const theme = useSyncExternalStore(subscribe, getThemeSnapshot, (): Theme => "light");
  const reducedMotion = useSyncExternalStore(subscribe, getMotionSnapshot, (): boolean => false);

  const setTheme = useCallback((nextTheme: Theme) => {
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("kinetix-theme-v2", nextTheme);
    window.dispatchEvent(new Event("kinetix:theme-change"));
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [setTheme, theme]);

  const setReducedMotion = useCallback((reduced: boolean) => {
    const root = document.documentElement;
    if (reduced) {
      root.dataset.motion = "reduced";
      window.localStorage.setItem("kinetix-motion", "reduced");
    } else {
      delete root.dataset.motion;
      window.localStorage.setItem("kinetix-motion", "full");
    }
    window.dispatchEvent(new Event("kinetix:motion-change"));
  }, []);

  const value = useMemo(
    () => ({ theme, setTheme, toggleTheme, reducedMotion, setReducedMotion }),
    [reducedMotion, setReducedMotion, setTheme, theme, toggleTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used inside ThemeProvider");
  return context;
}
