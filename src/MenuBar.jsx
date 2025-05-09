import "bulma/css/bulma.min.css";
import { useNavigate } from "react-router";
import { useContext } from "react";
import { tokenContexte } from "./Routeur.jsx";
    export function Menu() {
    const navigate = useNavigate();
    const { token, setToken } = useContext(tokenContexte);

    function handleLogin() {
        if (token) {
            setToken("");
            navigate("/Login");
        } else {
            navigate("/Login");
        }
    }

    function handleHome() {
        navigate("/");
    }

    function handleAbout() {
        navigate("/About");
    }

    function handleInscription() {
        navigate("/Signup");
    }

    function handleHistory() {
        navigate("/History");
    }

    function handleProfile() {
        navigate("/Profile");
    }

    return (
        <nav id="buttons-container" className="navbar is-link" role="navigation">
            <div className="navbar-start">
                <button onClick={handleHome} className="button is-link">TP2</button>
            </div>
            <div className="navbar-end">
                {!token ? (
                    <>
                        <button onClick={handleLogin} className="button is-link">Login</button>
                        <button onClick={handleInscription} className="button is-link">Sign up</button>
                    </>
                ) : (
                    <>
                        <button onClick={handleHistory} className="button is-link">History</button>
                        <button onClick={handleProfile} className="button is-link">Profile</button>
                        <button onClick={handleLogin} className="button is-link">Logout</button>
                    </>
                )}
                <button onClick={handleAbout} className="button is-link">About</button>
            </div>
        </nav>
    );
}