import { BrowserRouter, Route, Routes } from "react-router-dom";
import App from "./App.jsx";
import { Details } from "./Details.jsx";
import { Login } from "./Login.jsx";
import { Signup } from "./Signup.jsx";
import { Season } from "./Season.jsx";
import { JouerEpisode } from "./JouerEpisode.jsx";
import { useState, createContext, useEffect } from "react";

export const tokenContexte = createContext();

export function Routeur() {
  const [token, setToken] = useState("");
  const [isLoadingToken, setIsLoadingToken] = useState(true);

  useEffect(() => {
    const tokenSauvegarde = localStorage.getItem("token");
    if (tokenSauvegarde) {
      setToken(tokenSauvegarde);
    }
    setIsLoadingToken(false);
  }, []);

  const objetContexte = {
    token,
    setToken: (nouveauToken) => {
      setToken(nouveauToken);
      if (nouveauToken) {
        localStorage.setItem("token", nouveauToken);
      } else {
        localStorage.removeItem("token");
      }
    }
  };

  if (isLoadingToken) {
    return (
      <div className="section has-text-centered">
        <p className="title is-4">Chargement de la session...</p>
      </div>
    );
  }

  return (
    <tokenContexte.Provider value={objetContexte}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<App />} />
          <Route path="/details/:tvshowId" element={<Details />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/seasons/:seasonId" element={<Season />} />
          <Route path="/jouerepisode/:episodeId" element={<JouerEpisode />} />
        </Routes>
      </BrowserRouter>
    </tokenContexte.Provider>
  );
}