"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { dict, type DictKey, type Lang } from "@/lib/i18n";
import { StoreProvider } from "@/lib/store";

type Theme = "light" | "dark";

interface ShellState {
  lang: Lang;
  setLang: (l: Lang) => void;
  theme: Theme;
  toggleTheme: () => void;
  t: (key: DictKey) => string;
}

const ShellContext = createContext<ShellState | null>(null);

export function useShell(): ShellState {
  const ctx = useContext(ShellContext);
  if (!ctx) throw new Error("useShell must be used inside Providers");
  return ctx;
}

export default function Providers({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("my");
  const [theme, setTheme] = useState<Theme>("dark");

  useEffect(() => {
    const savedLang = localStorage.getItem("stailla-hotel-lang");
    if (savedLang === "my" || savedLang === "en") setLangState(savedLang);
    const savedTheme = localStorage.getItem("stailla-hotel-theme");
    const initial: Theme = savedTheme === "light" ? "light" : "dark";
    setTheme(initial);
    document.documentElement.dataset.theme = initial;
  }, []);

  const setLang = (l: Lang) => {
    setLangState(l);
    localStorage.setItem("stailla-hotel-lang", l);
    document.documentElement.lang = l === "my" ? "my" : "en";
  };

  const toggleTheme = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    localStorage.setItem("stailla-hotel-theme", next);
  };

  const t = (key: DictKey) => dict[key][lang];

  return (
    <ShellContext.Provider value={{ lang, setLang, theme, toggleTheme, t }}>
      <StoreProvider>{children}</StoreProvider>
    </ShellContext.Provider>
  );
}
