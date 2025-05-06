import { Link } from "react-router-dom";

export function Home(props) {
  return (
    <div className="column is-3-desktop is-4-tablet is-6-mobile is-flex" role="listitem">
      <Link to={`/details/${props.tvshow.tvshowId}`} aria-label={`Voir les détails de ${props.tvshow.title}`}>
        <div
          className="card is-flex is-flex-direction-column is-fullheight has-text-black"
          style={{ width: "100%" }}
          role="article"
          aria-describedby={`desc-${props.tvshow.tvshowId}`}
        >
          <div className="card-image">
            <figure className="image is-square">
              <img src={props.tvshow.imgURL} alt={`Affiche de ${props.tvshow.title}`} />
            </figure>
          </div>
          <div className="card-content is-flex-grow-1">
            <div className="content" id={`desc-${props.tvshow.tvshowId}`}>
              <h3 className="title is-4 has-text-centered has-text-black">{props.tvshow.title}</h3>
              <div className="mb-2">
                <span className="has-text-weight-bold">Studio : </span>
                <span>{props.tvshow.studio.name}</span>
              </div>
              <div className="mb-2">
                <span className="has-text-weight-bold">Genres : </span>
                <span>{props.tvshow.genres.map((genre) => genre.name).join(", ")}</span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}