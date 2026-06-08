import { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";

import Search from "./Pages/Search/Search.jsx";
import Settings from "./Pages/Settings/Settings.jsx";
import Coffee from "./Pages/Coffee/Coffee.jsx";
import Favorites from "./Pages/Favorites/Favorites.jsx";
import Nav from "./Components/Navbar/Nav.jsx";

const logo = "/logo.png";

export const translations = {
  "O'zbekcha": {
    title: "Sozlamalar",
    themeLabel: "MAVZU",
    langLabel: "TIL",
    fontLabel: "SHRIFT O'LCHAMI",
    light: "Kunduzgi 🌕",
    dark: "Tungi 🌑",
    small: "Kichik",
    medium: "O'rta 🔸",
    large: "Katta",
    search: "Qidirish",
    settings: "Sozlamalar",
    favorites: "Sevimlilar",
    placeholder: "So'z qidiring...",
    notFound: "So'z topilmadi",
    topWords: "Eng ko'p qidirilgan",
  },
  "English": {
    title: "Settings",
    themeLabel: "THEME",
    langLabel: "LANGUAGE",
    fontLabel: "FONT SIZE",
    light: "Light 🌕",
    dark: "Dark 🌑",
    small: "Small",
    medium: "Medium 🔸",
    large: "Large",
    search: "Search",
    settings: "Settings",
    favorites: "Favorites",
    placeholder: "Search for a word...",
    notFound: "Word not found",
    topWords: "Most searched",
  },
}

// ===== SPLASH SCREEN =====
function SplashScreen({ onDone }) {
  const [hide, setHide] = useState(false)

  useEffect(() => {
    // 2 soniyadan keyin yashirish animatsiyasi
    const t1 = setTimeout(() => setHide(true), 2000)
    // animatsiya tugagach onDone chaqirish
    const t2 = setTimeout(() => onDone(), 2500)
    return () => { clearTimeout(t1); clearTimeout(t2) }
  }, [])

  return (
    <div className={`splash ${hide ? "splash-hide" : ""}`}>
      <div className="splash-content">
        <img src={logo} alt="LinguaUz" className="splash-logo" />
        <h1 className="splash-name">
          <span className="splash-lingua">Lingua</span>
          <span className="splash-uz">Uz</span>
        </h1>
      </div>
    </div>
  )
}

function App() {
  const [showSplash, setShowSplash] = useState(true)
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "Light")
  const [lang, setLang] = useState(() => localStorage.getItem("lang") || "O'zbekcha")
  const [fontSize, setFontSize] = useState(() => localStorage.getItem("fontSize") || "Medium")

  const isDark = theme === "Dark"
  const t = translations[lang]

  useEffect(() => { localStorage.setItem("theme", theme) }, [theme])
  useEffect(() => { localStorage.setItem("lang", lang) }, [lang])
  useEffect(() => {
    localStorage.setItem("fontSize", fontSize)
    const sizes = { Small: "13px", Medium: "15px", Large: "18px" }
    document.documentElement.style.setProperty("--font-size", sizes[fontSize])
  }, [fontSize])

  const NavComponent = () => (
    <Nav
      isDark={isDark}
      labels={{ search: t.search, settings: t.settings, favorites: t.favorites }}
    />
  )

  if (showSplash) {
    return <SplashScreen onDone={() => setShowSplash(false)} />
  }

  return (
    <Routes>
      <Route path="/" element={<Search isDark={isDark} t={t} Nav={NavComponent} />} />
      <Route path="/settings" element={
        <Settings isDark={isDark} lang={lang} setLang={setLang} theme={theme}
          setTheme={setTheme} fontSize={fontSize} setFontSize={setFontSize}
          t={t} Nav={NavComponent} />
      } />
      <Route path="/favorites" element={<Favorites isDark={isDark} Nav={NavComponent} />} />
      <Route path="/coffee" element={<Coffee isDark={isDark} t={t} Nav={NavComponent} />} />
    </Routes>
  )
}

export default App;
