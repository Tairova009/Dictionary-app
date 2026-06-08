import { useState, useEffect } from "react";
import "./Favorites.css";

function Favorites({ isDark, Nav }) {
    const [favorites, setFavorites] = useState(() =>
        JSON.parse(localStorage.getItem("favorites") || "[]")
    )
    const [visible, setVisible] = useState(false)
    useEffect(() => { const t = setTimeout(() => setVisible(true), 50); return () => clearTimeout(t) }, [])

    const removeFavorite = (eng) => {
        const updated = favorites.filter(w => w.eng !== eng)
        setFavorites(updated)
        localStorage.setItem("favorites", JSON.stringify(updated))
    }

    return (
        <div className={`favorites-page ${isDark ? "dark" : ""} ${visible ? "visible" : ""}`}>

            <h1 className="favorites-title">⭐ Favorites</h1>

            {favorites.length === 0 ? (
                <div className="favorites-empty">
                    <p className="empty-icon">🔖</p>
                    <p className="empty-text">Hozircha saqlangan so'zlar yo'q</p>
                    <p className="empty-sub">Qidiruvdan so'zlarni yulduzchaga bosib saqlashingiz mumkin</p>
                </div>
            ) : (
                <div className="favorites-list">
                    {favorites.map((obj, i) => (
                        <div key={i} className="word-card" style={{ animationDelay: `${i * 40}ms` }}>
                            <div className="word-card-top">
                                <h3>{obj.eng}</h3>
                                <button className="remove-btn" onClick={() => removeFavorite(obj.eng)}>✕</button>
                            </div>
                            <p><b>{obj.type}</b> | <i>{obj.tran}</i> | <i>{obj.uzb}</i></p>
                        </div>
                    ))}
                </div>
            )}

            <Nav />
        </div>
    )
}

export default Favorites;
