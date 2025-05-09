import { useEffect, useState } from "react";
import { Home } from './Home.jsx';
import { Menu } from "./MenuBar.jsx";
import "bulma/css/bulma.min.css";

function App() {
  const [studios, setStudios] = useState([]);
  const [tvshows, setTvshows] = useState([]);
  const [studioFiltrer, setStudioFiltrer] = useState("");
  const [titreFiltrer, setTitreFiltrer] = useState("");

  const [pageActuelle, setPageActuelle] = useState(1);
  const [parPage, setParPage] = useState(() => {
    return parseInt(localStorage.getItem("parPage")) || 8;
  });

  useEffect(() => {
    localStorage.setItem("parPage", parPage);
  }, [parPage]);

  useEffect(() => {
    async function fetchStudio() {
        const rep = await fetch("https://tvshowdbapi.herokuapp.com/studios");
        if (rep.ok) {
            const data = await rep.json();
            setStudios(data);
        }
    }
    fetchStudio();
    });

  useEffect(() => {
    async function getTvshow() {
      const rep = await fetch("https://tvshowdbapi.herokuapp.com/tvshows");
      if (rep.ok) {
        const data = await rep.json();
        setTvshows(data);
      }
    }
    getTvshow();
  }, []);

  const filteredTvShows = tvshows.filter(tvshow => {
    return (
        tvshow.title.toLowerCase().includes(titreFiltrer.toLowerCase()) &&
        (!studioFiltrer || tvshow.studio.name.toLowerCase().includes(studioFiltrer.toLowerCase()))
    );
});

const totalPages = Math.ceil(filteredTvShows.length / parPage);
const startIndex = (pageActuelle - 1) * parPage;
const endIndex = startIndex + parPage;
const tvshowsAffiches = filteredTvShows.slice(startIndex, endIndex);

return (
  <>
  <Menu />
<div className="columns is-centered is-vcentered is-multiline mb-4">
  <div className="column is-narrow">
    <div className="field is-grouped is-align-items-center">
      <label className="label mr-2" htmlFor="titre">Title:</label>
      <p className="control">
        <input
          id="titre"
          className="input"
          type="text"
          placeholder="Name"
          value={titreFiltrer}
          onChange={(e) => {
            setTitreFiltrer(e.target.value);
            setPageActuelle(1);
          }}
        />
      </p>
    </div>
  </div>

  <div className="column is-narrow">
    <div className="field is-grouped is-align-items-center">
      <label className="label mr-2" htmlFor="studio">Studio:</label>
      <div className="control">
        <div className="select is-fullwidth">
          <select
            id="studio"
            value={studioFiltrer}
            onChange={(e) => {
              setStudioFiltrer(e.target.value)
              setPageActuelle(1);
            }}
          >
            <option value=""></option>
            {studios.map((studio) => (
              <option key={studio.id} value={studio.id}>
                {studio.name}
              </option>
            ))}
          </select>
        </div>
      </div>
    </div>
  </div>
</div>

<div className="container">
        <div className="section">
          <div className="columns is-multiline is-variable is-4">
            {tvshowsAffiches.map((tv) => (
              <Home key={tv.tvshowId} tvshow={tv} />
            ))}
          </div>
        </div>
      </div>

      <div className="has-text-centered mt-4">
        <nav className="pagination is-centered" role="navigation" aria-label="pagination">
          <button
            className="pagination-previous"
            onClick={() => setPageActuelle(prev => Math.max(prev - 1, 1))}
            disabled={pageActuelle === 1}
          >
            Précédent
          </button>
          <button
            className="pagination-next"
            onClick={() => setPageActuelle(prev => Math.min(prev + 1, totalPages))}
            disabled={pageActuelle === totalPages}
          >
            Suivant
          </button>
          <ul className="pagination-list">
            {Array.from({ length: totalPages }, (_, i) => (
              <li key={i}>
                <button
                  className={`pagination-link ${pageActuelle === i + 1 ? "is-current" : ""}`}
                  onClick={() => setPageActuelle(i + 1)}
                >
                  {i + 1}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="select mt-3">
          <select value={parPage} onChange={(e) => {
            setParPage(parseInt(e.target.value));
            setPageActuelle(1);
          }}>
            {[4, 8, 12, 16].map(n => (
              <option key={n} value={n}>{n} téléséries par page</option>
            ))}
          </select>
        </div>
      </div>
    </>
  );
}

export default App
