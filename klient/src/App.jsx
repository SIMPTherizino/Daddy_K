import { useState, useEffect } from "react";
import "./App.css";

const API = "http://localhost:4000/api/anime";

function App() {
  const [anime, setAnime] = useState([]);
  const [zanrFiltr, setZanrFiltr] = useState("");
  const [hledani, setHledani] = useState("");
  const [vybraneAnime, setVybraneAnime] = useState(null); // anime pro modal
  const [otevrenaSezona, setOtevrenaSezona] = useState(null); // index rozkliknute sezony
  const [formOtevreny, setFormOtevreny] = useState(false);
  const [editId, setEditId] = useState(null);
  const [editVModalu, setEditVModalu] = useState(false); // editace primo v modalu
  const [jazyk, setJazyk] = useState("en"); // "en" nebo "jp"
  const [formular, setFormular] = useState({
    nazev: "", nazevJP: "", autor: "", studio: "", studioUrl: "",
    rok: "", zanr: "", epizody: "", hodnoceni: "", obrazek: "", odKdy: "", doKdy: ""
  });

  // Prazdny formular
  const prazdnyForm = {
    nazev: "", nazevJP: "", autor: "", studio: "", studioUrl: "",
    rok: "", zanr: "", epizody: "", hodnoceni: "", obrazek: "", odKdy: "", doKdy: ""
  };

  // Nacteni dat z API
  const nactiAnime = async () => {
    const params = new URLSearchParams();
    if (zanrFiltr) params.append("zanr", zanrFiltr);
    if (hledani) params.append("hledat", hledani);
    const res = await fetch(`${API}?${params}`);
    const data = await res.json();
    setAnime(data);
  };

  useEffect(() => { nactiAnime(); }, [zanrFiltr, hledani]);

  // Odeslani formulare
  const odeslatFormular = async (e) => {
    e.preventDefault();
    const url = editId ? `${API}/${editId}` : API;
    await fetch(url, {
      method: editId ? "PUT" : "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formular),
    });
    setFormular(prazdnyForm);
    setEditId(null);
    setFormOtevreny(false);
    setEditVModalu(false);
    setVybraneAnime(null);
    nactiAnime();
  };

  // Editace
  const zacniEditovat = (item) => {
    setFormular({
      nazev: item.nazev, nazevJP: item.nazevJP || "", autor: item.autor,
      studio: item.studio, studioUrl: item.studioUrl || "",
      rok: item.rok, zanr: item.zanr, epizody: item.epizody,
      hodnoceni: item.hodnoceni, obrazek: item.obrazek,
      odKdy: item.odKdy, doKdy: item.doKdy
    });
    setEditId(item.id);
    setEditVModalu(true);
  };

  // Smazani
  const smazat = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" });
    setVybraneAnime(null);
    nactiAnime();
  };

  // Otevreni modalu
  const otevriDetail = (item) => {
    setVybraneAnime(item);
    setOtevrenaSezona(null);
  };

  // Zavreni modalu
  const zavriDetail = () => {
    setVybraneAnime(null);
    setOtevrenaSezona(null);
    setEditVModalu(false);
    setEditId(null);
    setFormular(prazdnyForm);
  };

  // Pomocne
  const zanry = ["Akční", "Drama", "Fantasy", "Sci-Fi", "Komedie", "Romance", "Thriller", "Horor"];
  const zanrBarvy = {
    "Akční": "#ef4444", "Drama": "#8b5cf6", "Fantasy": "#f59e0b", "Sci-Fi": "#06b6d4",
    "Komedie": "#22c55e", "Romance": "#ec4899", "Thriller": "#f97316", "Horor": "#64748b",
  };
  const hvezdicky = (h) => "★".repeat(Math.floor(h / 2)) + "☆".repeat(5 - Math.floor(h / 2));
  const zmen = (pole, hodnota) => setFormular({ ...formular, [pole]: hodnota });

  // Nazev podle jazyka
  const getNazev = (item) => jazyk === "jp" && item.nazevJP ? item.nazevJP : item.nazev;

  return (
    <div className="app">
      {/* === HLAVICKA === */}
      <header className="header">
        <div className="header-left">
          <h1><span className="logo">⛩️</span> AniList</h1>
          <p className="podnadpis">Tvůj osobní seznam anime</p>
        </div>
        <div className="header-right">
          {/* Prepinani jazyka */}
          <div className="jazyk-toggle">
            <button className={`jazyk-btn ${jazyk === "en" ? "aktivni" : ""}`} onClick={() => setJazyk("en")}>EN</button>
            <button className={`jazyk-btn ${jazyk === "jp" ? "aktivni" : ""}`} onClick={() => setJazyk("jp")}>日本語</button>
          </div>
          <button className="btn-pridat" onClick={() => {
            setFormOtevreny(!formOtevreny); setEditId(null); setFormular(prazdnyForm);
          }}>
            {formOtevreny ? "✕ Zavřít" : "＋ Přidat"}
          </button>
        </div>
      </header>

      {/* === FORMULAR === */}
      {formOtevreny && (
        <div className="formular-wrap">
          <form className="formular" onSubmit={odeslatFormular}>
            <h2>{editId ? "✏️ Upravit anime" : "➕ Nové anime"}</h2>
            <div className="form-grid">
              <input placeholder="Název (EN) *" value={formular.nazev} onChange={(e) => zmen("nazev", e.target.value)} required />
              <input placeholder="Název (JP)" value={formular.nazevJP} onChange={(e) => zmen("nazevJP", e.target.value)} />
              <input placeholder="Autor *" value={formular.autor} onChange={(e) => zmen("autor", e.target.value)} required />
              <input placeholder="Studio" value={formular.studio} onChange={(e) => zmen("studio", e.target.value)} />
              <input placeholder="Studio URL" value={formular.studioUrl} onChange={(e) => zmen("studioUrl", e.target.value)} />
              <select value={formular.zanr} onChange={(e) => zmen("zanr", e.target.value)} required>
                <option value="">Žánr *</option>
                {zanry.map((z) => <option key={z} value={z}>{z}</option>)}
              </select>
              <input type="number" placeholder="Rok *" value={formular.rok} onChange={(e) => zmen("rok", e.target.value)} required />
              <input type="number" placeholder="Epizody" value={formular.epizody} onChange={(e) => zmen("epizody", e.target.value)} />
              <input type="number" step="0.1" min="0" max="10" placeholder="Hodnocení" value={formular.hodnoceni} onChange={(e) => zmen("hodnoceni", e.target.value)} />
              <input placeholder="URL obrázku" value={formular.obrazek} onChange={(e) => zmen("obrazek", e.target.value)} />
              <input placeholder="Od kdy (2020-04)" value={formular.odKdy} onChange={(e) => zmen("odKdy", e.target.value)} />
              <input placeholder="Do kdy (2023-12)" value={formular.doKdy} onChange={(e) => zmen("doKdy", e.target.value)} />
            </div>
            <div className="form-btns">
              <button type="submit" className="btn-submit">{editId ? "💾 Uložit" : "➕ Přidat"}</button>
              <button type="button" className="btn-zrusit" onClick={() => { setFormOtevreny(false); setEditId(null); }}>Zrušit</button>
            </div>
          </form>
        </div>
      )}

      {/* === FILTRY === */}
      <div className="filtry">
        <div className="hledani-wrap">
          <span className="hledani-icon">🔍</span>
          <input type="text" placeholder="Hledat anime nebo studio..." value={hledani} onChange={(e) => setHledani(e.target.value)} />
        </div>
        <select value={zanrFiltr} onChange={(e) => setZanrFiltr(e.target.value)}>
          <option value="">Všechny žánry</option>
          {zanry.map((z) => <option key={z} value={z}>{z}</option>)}
        </select>
        <div className="pocet">Nalezeno: <strong>{anime.length}</strong></div>
      </div>

      {/* === GRID KARET === */}
      <div className="grid">
        {anime.map((item) => (
          <div className="karta" key={item.id} onClick={() => otevriDetail(item)}>
            <div className="karta-obrazek">
              {item.obrazek ? <img src={item.obrazek} alt={item.nazev} /> : <div className="placeholder-img">🎬</div>}
            </div>
            <div className="karta-obsah">
              <div className="karta-top">
                <h3>{getNazev(item)}</h3>
                <span className="badge" style={{ background: zanrBarvy[item.zanr] || "#666" }}>{item.zanr}</span>
              </div>
              {jazyk === "jp" && item.nazevJP && <p className="sub-nazev">{item.nazev}</p>}
              {jazyk === "en" && item.nazevJP && <p className="sub-nazev">{item.nazevJP}</p>}
              <p className="studio-text">🏢 {item.studio}</p>
              <div className="karta-meta">
                <span>📅 {item.odKdy} → {item.doKdy}</span>
                <span>📺 {item.epizody} ep.</span>
              </div>
              <div className="hodnoceni">
                <span className="hvezdicky">{hvezdicky(item.hodnoceni)}</span>
                <span className="skore">{item.hodnoceni}/10</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {anime.length === 0 && <p className="prazdno">😢 Žádné anime nenalezeno</p>}

      {/* === MODAL === */}
      {vybraneAnime && (
        <div className="modal-overlay" onClick={zavriDetail}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-zavrit" onClick={zavriDetail}>✕</button>

            <div className="modal-top">
              <div className="modal-obrazek">
                {vybraneAnime.obrazek ? <img src={vybraneAnime.obrazek} alt={vybraneAnime.nazev} /> : <div className="placeholder-img">🎬</div>}
              </div>
              <div className="modal-info">
                <h2>{getNazev(vybraneAnime)}</h2>
                {vybraneAnime.nazevJP && jazyk === "en" && <p className="modal-jp">{vybraneAnime.nazevJP}</p>}
                {vybraneAnime.nazevJP && jazyk === "jp" && <p className="modal-jp">{vybraneAnime.nazev}</p>}
                <span className="badge badge-lg" style={{ background: zanrBarvy[vybraneAnime.zanr] || "#666" }}>{vybraneAnime.zanr}</span>

                <div className="modal-detaily">
                  <div className="detail-row">
                    <span className="detail-label">Autor</span>
                    <span>{vybraneAnime.autor}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Studio</span>
                    {vybraneAnime.studioUrl ? (
                      <a href={vybraneAnime.studioUrl} target="_blank" rel="noopener noreferrer" className="studio-link">
                        {vybraneAnime.studio} ↗
                      </a>
                    ) : (
                      <span>{vybraneAnime.studio}</span>
                    )}
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Vysíláno</span>
                    <span>{vybraneAnime.odKdy} → {vybraneAnime.doKdy}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Epizody</span>
                    <span>{vybraneAnime.epizody}</span>
                  </div>
                  <div className="detail-row">
                    <span className="detail-label">Hodnocení</span>
                    <span>
                      <span className="hvezdicky">{hvezdicky(vybraneAnime.hodnoceni)}</span>
                      <span className="skore"> {vybraneAnime.hodnoceni}/10</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Sezony v modalu */}
            {vybraneAnime.sezony && vybraneAnime.sezony.length > 0 && (
              <div className="modal-sezony">
                <h3>📋 Sezóny ({vybraneAnime.sezony.length})</h3>
                {vybraneAnime.sezony.map((s, i) => (
                  <div key={i} className="sezona-blok">
                    <div className="sezona-header" onClick={() => setOtevrenaSezona(otevrenaSezona === i ? null : i)}>
                      <div className="sezona-nazev">
                        <span className="sezona-sipka">{otevrenaSezona === i ? "▼" : "▶"}</span>
                        {s.nazev}
                      </div>
                      <span className="sezona-info">{s.epizody} ep. • {s.rok}</span>
                    </div>
                    {otevrenaSezona === i && s.nazevEpizod && (
                      <div className="epizody-list">
                        {s.nazevEpizod.map((ep, j) => (
                          <div className="epizoda" key={j}>
                            <span className="ep-cislo">E{j + 1}</span>
                            <span className="ep-nazev">{ep}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}

            {/* Editace v modalu */}
            {editVModalu ? (
              <div className="modal-edit-form">
                <h3>✏️ Upravit anime</h3>
                <form onSubmit={odeslatFormular}>
                  <div className="form-grid">
                    <input placeholder="Název (EN) *" value={formular.nazev} onChange={(e) => zmen("nazev", e.target.value)} required />
                    <input placeholder="Název (JP)" value={formular.nazevJP} onChange={(e) => zmen("nazevJP", e.target.value)} />
                    <input placeholder="Autor *" value={formular.autor} onChange={(e) => zmen("autor", e.target.value)} required />
                    <input placeholder="Studio" value={formular.studio} onChange={(e) => zmen("studio", e.target.value)} />
                    <input placeholder="Studio URL" value={formular.studioUrl} onChange={(e) => zmen("studioUrl", e.target.value)} />
                    <select value={formular.zanr} onChange={(e) => zmen("zanr", e.target.value)} required>
                      <option value="">Žánr *</option>
                      {zanry.map((z) => <option key={z} value={z}>{z}</option>)}
                    </select>
                    <input type="number" placeholder="Rok *" value={formular.rok} onChange={(e) => zmen("rok", e.target.value)} required />
                    <input type="number" placeholder="Epizody" value={formular.epizody} onChange={(e) => zmen("epizody", e.target.value)} />
                    <input type="number" step="0.1" min="0" max="10" placeholder="Hodnocení" value={formular.hodnoceni} onChange={(e) => zmen("hodnoceni", e.target.value)} />
                    <input placeholder="URL obrázku" value={formular.obrazek} onChange={(e) => zmen("obrazek", e.target.value)} />
                    <input placeholder="Od kdy (2020-04)" value={formular.odKdy} onChange={(e) => zmen("odKdy", e.target.value)} />
                    <input placeholder="Do kdy (2023-12)" value={formular.doKdy} onChange={(e) => zmen("doKdy", e.target.value)} />
                  </div>
                  <div className="form-btns">
                    <button type="submit" className="btn-submit">💾 Uložit</button>
                    <button type="button" className="btn-zrusit" onClick={() => { setEditVModalu(false); setEditId(null); setFormular(prazdnyForm); }}>Zrušit</button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="modal-akce">
                <button className="btn-edit" onClick={() => zacniEditovat(vybraneAnime)}>✏️ Upravit</button>
                <button className="btn-smazat" onClick={() => smazat(vybraneAnime.id)}>🗑️ Smazat</button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
