import "./Coffee.css";

function Coffee({ isDark, t, Nav }) {
    return (
        <div className={`coffee-page ${isDark ? "dark" : ""}`}>

            <div className="coffee-card">
                <div className="coffee-icon">☕</div>

                <h1 className="coffee-title">Buy me a coffee</h1>

                <p className="coffee-desc">
                    If you like this dictionary app and want to support its development,
                    you can send me a small donation. Thank you!
                </p>

                <div className="coffee-card-number">
                    5614 6820 1110 8596
                </div>
            </div>

            {Nav && <Nav />}

        </div>
    )
}

export default Coffee;
