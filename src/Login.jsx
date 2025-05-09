import "bulma/css/bulma.min.css";
import { useContext, useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { tokenContexte } from "./Routeur.jsx";
import { Menu } from "./MenuBar.jsx";

export function Login() {
  const navigate = useNavigate();
  const { setToken } = useContext(tokenContexte);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [erreur, setErreur] = useState("");
  const erreurRef = useRef();

  useEffect(() => {
    const usernameSave = localStorage.getItem("preUsername");
    if (usernameSave) {
      setUsername(usernameSave);
      localStorage.removeItem("preUsername");
    }
  }, []);

  async function loginAvecJeton() {
    setErreur("");
    try {
      const res = await fetch("https://tvshowdbapi.herokuapp.com/auth/token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      if (res.ok) {
        const data = await res.json();
        setToken(data.token);
        localStorage.setItem("token", data.token);
        navigate("/");
      } else {
        setErreur("Mauvais username ou mot de passe.");
        setTimeout(() => erreurRef.current?.focus(), 100);
      }
    } catch (error) {
      setErreur("Erreur de connexion.");
    }
  }

  function handleHome() {
    navigate("/");
  }

  return (
    <>
      <Menu />
      <div className="container" role="main">
        <div className="section">
        <h1 className="title is-1 has-text-centered">Login</h1>
          <div className="content">
            {erreur && (
              <div
                className="notification is-danger"
                role="alert"
                tabIndex={-1}
                ref={erreurRef}
                aria-describedby="erreur-message"
              >
                <p id="erreur-message">{erreur}</p>
              </div>
            )}
            <div className="field">
              <label htmlFor="username" className="label">Username</label>
              <div className="control has-icons-left">
                <input
                  id="username"
                  type="username"
                  placeholder="e1234567"
                  className="input"
                  autoComplete="username"
                  required
                  aria-required="true"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
                <span className="icon is-small is-left"><i className="fa fa-envelope"></i></span>
              </div>
            </div>
            <div className="field">
              <label htmlFor="password" className="label">Password</label>
              <div className="control has-icons-left">
                <input
                  id="password"
                  type="password"
                  placeholder="*******"
                  className="input"
                  autoComplete="current-password"
                  required
                  aria-required="true"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <span className="icon is-small is-left"><i className="fa fa-lock"></i></span>
              </div>
            </div>
            <div className="field is-grouped">
              <div className="control">
                <button onClick={loginAvecJeton} className="button is-success">Connexion</button>
              </div>
              <div className="control">
                <button onClick={handleHome} className="button is-danger">Annuler</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}