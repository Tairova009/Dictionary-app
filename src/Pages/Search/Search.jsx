import { useState, useEffect } from "react";
import "./Search.css";

function Search({ isDark, t, Nav }) {

    const [word, setWord] = useState("")
    const [vocabulary, setVocabulary] = useState([])
    const [favorites, setFavorites] = useState(() =>
        JSON.parse(localStorage.getItem("favorites") || "[]")
    )
    const [topWords, setTopWords] = useState(() =>
        JSON.parse(localStorage.getItem("topWords") || "[]")
    )
    const [visible, setVisible] = useState(false)

    useEffect(() => {
        const timer = setTimeout(() => setVisible(true), 50)
        return () => clearTimeout(timer)
    }, [])

    useEffect(() => {
        if (!word) { setVocabulary([]); return }
        const letter = word[0].toLowerCase()
        import(`../../vocabularies/${letter}.js`)
            .then(m => setVocabulary(m.default))
            .catch(() => setVocabulary([]))
    }, [word])

    useEffect(() => {
        window.history.pushState(null, "", window.location.href)
        const handleBack = () => {
            window.history.pushState(null, "", window.location.href)
            if (window.confirm("Ilovadan chiqmoqchimisiz?")) {
                window.history.go(-2)
            }
        }
        window.addEventListener("popstate", handleBack)
        return () => window.removeEventListener("popstate", handleBack)
    }, [])

    // Faqat kartaga bosganida hisoblash
    const trackWord = (obj) => {
        const stats = JSON.parse(localStorage.getItem("wordStats") || "{}")
        stats[obj.eng] = (stats[obj.eng] || 0) + 1
        localStorage.setItem("wordStats", JSON.stringify(stats))

        const allData = JSON.parse(localStorage.getItem("topWordsData") || "[]")
        if (!allData.find(w => w.eng === obj.eng)) {
            allData.push(obj)
            localStorage.setItem("topWordsData", JSON.stringify(allData))
        }

        const sorted = Object.entries(stats)
            .sort((a, b) => b[1] - a[1])
            .slice(0, 6)
            .map(([eng]) => eng)

        const topData = sorted
            .map(eng => allData.find(w => w.eng === eng))
            .filter(Boolean)

        setTopWords(topData)
        localStorage.setItem("topWords", JSON.stringify(topData))
    }

    const toggleFavorite = (obj) => {
        const isSaved = favorites.some(f => f.eng === obj.eng)
        const updated = isSaved ? favorites.filter(f => f.eng !== obj.eng) : [...favorites, obj]
        setFavorites(updated)
        localStorage.setItem("favorites", JSON.stringify(updated))
    }

    const removeTopWord = (eng, e) => {
        e.stopPropagation()
        const stats = JSON.parse(localStorage.getItem("wordStats") || "{}")
        delete stats[eng]
        localStorage.setItem("wordStats", JSON.stringify(stats))
        const allData = JSON.parse(localStorage.getItem("topWordsData") || "[]")
        localStorage.setItem("topWordsData", JSON.stringify(allData.filter(w => w.eng !== eng)))
        const updated = topWords.filter(w => w.eng !== eng)
        setTopWords(updated)
        localStorage.setItem("topWords", JSON.stringify(updated))
    }

    const filtered = word === "" ? [] : vocabulary.filter(o =>
        o.eng.toLowerCase().startsWith(word.toLowerCase())
    )

    return (
        <div className={`page ${isDark ? "dark" : ""} ${visible ? "visible" : ""}`}>
            <div className="search-area">

                <div className="search-box">
                    <input
                        className="search-input"
                        type="text"
                        placeholder={t?.placeholder || "So'z qidiring ..."}
                        value={word}
                        onChange={e => setWord(e.target.value)}
                    />
                </div>

                {word && filtered.length === 0 && (
                    <p className="not-found">{t?.notFound || "So'z topilmadi"}</p>
                )}

                {filtered.map((obj, i) => {
                    const isFav = favorites.some(f => f.eng === obj.eng)
                    return (
                        <div key={i} className="word-card"
                            style={{ animationDelay: `${i * 40}ms` }}
                            onClick={() => trackWord(obj)}
                        >
                            <div className="word-card-top">
                                <h3>{obj.eng}</h3>
                                <button
                                    className={`fav-btn ${isFav ? "active" : ""}`}
                                    onClick={(e) => { e.stopPropagation(); toggleFavorite(obj) }}
                                >
                                    {isFav ? "⭐" : "☆"}
                                </button>
                            </div>
                            <p><b>{obj.type}</b> | <i>{obj.tran}</i> | <i>{obj.uzb}</i></p>
                        </div>
                    )
                })}

                {!word && topWords.length > 0 && (
                    <div className="top-section">
                        <h2 className="top-title">🔥 {t?.topWords || "Eng ko'p qidirilgan"}</h2>
                        <div className="top-list">
                            {topWords.map((obj, i) => (
                                <div key={i} className="top-card"
                                    onClick={() => setWord(obj.eng)}
                                    style={{ animationDelay: `${i * 60}ms` }}>
                                    <div className="top-rank">#{i + 1}</div>
                                    <div className="top-info">
                                        <span className="top-eng">{obj.eng}</span>
                                        <span className="top-uzb">{obj.uzb}</span>
                                    </div>
                                    <button
                                        className="top-remove-btn"
                                        onClick={(e) => removeTopWord(obj.eng, e)}
                                    >✕</button>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

            </div>
            <Nav />
        </div>
    )
}

export default Search;
