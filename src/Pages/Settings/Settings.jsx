import { useEffect, useState } from "react";
import "./Setting.css";

function Settings({ isDark, lang, setLang, theme, setTheme, fontSize, setFontSize, t, Nav }) {
    const [visible, setVisible] = useState(false)
    useEffect(() => { const t = setTimeout(() => setVisible(true), 50); return () => clearTimeout(t) }, [])

    return (
        <div className={`settings-page ${isDark ? "dark" : ""} ${visible ? "visible" : ""}`}>

            <h1 className="settings-title">{t.title}</h1>

            <div className="settings-card">
                <label className="settings-label">{t.themeLabel}</label>
                <select className="settings-select" value={theme} onChange={e => setTheme(e.target.value)}>
                    <option value="Light">{t.light}</option>
                    <option value="Dark">{t.dark}</option>
                </select>
            </div>

            <div className="settings-card">
                <label className="settings-label">{t.langLabel}</label>
                <select className="settings-select" value={lang} onChange={e => setLang(e.target.value)}>
                    <option value="O'zbekcha">O'zbekcha</option>
                    <option value="English">English</option>
                </select>
            </div>

            <div className="settings-card">
                <label className="settings-label">{t.fontLabel}</label>
                <select className="settings-select" value={fontSize} onChange={e => setFontSize(e.target.value)}>
                    <option value="Small">{t.small}</option>
                    <option value="Medium">{t.medium}</option>
                    <option value="Large">{t.large}</option>
                </select>
            </div>

            <div className="coffee-card">
                <div className="coffee-icon">☕</div>
                <h2 className="coffee-title">Buy me a coffee</h2>
                <p className="coffee-desc">
                    If you like this dictionary app and want to support its development,
                    you can send me a small donation. Thank you!
                </p>
                <div className="coffee-number">5614 6820 1110 8596</div>
            </div>

            <Nav />
        </div>
    )
}

export default Settings;
