import {useState, useEffect, useRef} from "react";
import { Menu } from "./MenuBar.jsx";
import { sha1 } from "./sha1.js";
export function Signup() {
    const [errorMessage, setErrorMessage] = useState([])
    const [courriel, setCourriel] = useState("")
    const [password, setPassword] = useState("")
    const [username, setUsername] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const errorMessageRef = useRef(null);

    useEffect(() => {
        if (errorMessageRef && errorMessageRef.current) {
            errorMessageRef.current.focus();
        }
    }, [errorMessage])

    function annuler() {
        setCourriel("");
        setPassword("");
        setConfirmPassword("");
        setUsername("");
        setErrorMessage([]);
    }

    async function isPasswordPwned(password) {
        const hash = (await sha1(password)).toUpperCase();
        const prefix = hash.slice(0, 5);
        const suffix = hash.slice(5);

        const API_KEY = "9bc96211-6977-4970-a3de-c913ec9d17f7";
        const url = `https://pwnedpasswords.herokuapp.com/api/v1/range?firstfive=${prefix}&key=${API_KEY}`;

        const res = await fetch(url, { headers: { accept: "application/json" } });

        if (!res.ok) return false;

        const data = await res.json();
        return data.some(entry => entry.sha1.endsWith(suffix));
    }

    async function validation() {
        let valide = true;
        let em = [];

        const r = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[!@#$%&*])[a-zA-Z\d!@#$%&*]{8,30}$/;
        if (!r.test(password)) {
            em.push("Le mot de passe doit contenir entre 8 et 30 caractères, au moins une lettre, un chiffre et un caractère spécial.");
            valide = false;
        }

        if (await isPasswordPwned(password)) {
            em.push("Le mot de passe est compromis selon la base de données PwnedPasswords.");
            valide = false;
        }

        if (password !== confirmPassword) {
            em.push("Le mot de passe de confirmation n'est pas la même que le mot de passe.");
            valide = false;
        }

        const r2 = /^[^\s@]{1,}@[^@\s]{1,}\.[^@\s]{2,}$/;
        if (!r2.test(courriel) || courriel.length < 5 || courriel.length > 50) {
            em.push("L'email doit contenir entre 5 et 50 caractères et contenir un @.");
            valide = false;
        }

        const r3 = /^[a-zA-Z][a-zA-Z0-9_]{4,29}$/;
        if (!r3.test(username)) {
            em.push("Le nom d'utilisateur doit commencer par une lettre, contenir uniquement des lettres, chiffres ou _ et avoir entre 5 et 30 caractères.");
            valide = false;
        }

        if (!username) {
            em.push("Le nom d'utilisateur est requis.");
            valide = false;
        }

        if (valide) {
            try {
                const res = await fetch("https://tvshowdbapi.herokuapp.com/auth/register", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        email: courriel,
                        password: password,
                        username: username
                    })
                });

                const data = await res.json();

                if (!res.ok) {
                    em.push(data.message || "Une erreur est survenue.");
                    setErrorMessage(em);
                } else if (res.status === 201) {
                    alert("Inscription réussie !");
                    localStorage.setItem("preUsername", username);
                    navigate("/login");
                    annuler();
                }
            } catch (error) {
                em.push("Erreur de connexion au serveur.");
                setErrorMessage(em);
            }
        } else {
            setErrorMessage(em);
        }
    }

    return (
        <>
            <Menu />
            <div className="section">
                <h1 className="title is-1 has-text-centered">Sign Up</h1>
                {
                    errorMessage.length !== 0 &&
                    <div className="block">
                        <div className="title is-3 boiteRouge"
                            tabIndex="0"
                            role="alert"
                            id="errorDiv"
                            aria-live="assertive"
                            ref={errorMessageRef}>
                            {
                                errorMessage.map((error) => {
                                    return <span key={error}>{error}<br /></span>
                                })
                            }
                        </div>
                    </div>
                }
                <div role="form">
                    <div className="field">
                        <label className="label" htmlFor="email">Email</label>
                        <div className="control has-icons-left">
                            <input id="email"
                                value={courriel}
                                onChange={(e) => setCourriel(e.target.value)}
                                className="input"
                                placeholder="Entrez votre email"
                                autoComplete="email"
                                aria-required="true"
                                aria-describedby="email-desc"
                                alt="input email"
                            />
                            <span className="icon is-small is-left"><i className="fa fa-envelope" aria-hidden="true"></i></span>
                        </div>
                    </div>

                    <div className="field">
                        <label className="label" htmlFor="username">Username</label>
                        <div className="control has-icons-left">
                            <input id="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="input"
                                placeholder="Entrez votre username"
                                autoComplete="username"
                                aria-required="true"
                                aria-describedby="username-desc"
                                alt="input username"
                            />
                            <span className="icon is-small is-left"><i className="fa fa-user" aria-hidden="true"></i></span>
                        </div>
                    </div>

                    <div className="field">
                        <label className="label" htmlFor="mdp">Mot de passe</label>
                        <div className="control has-icons-left">
                            <input id="mdp"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="input"
                                type="password"
                                placeholder="*********"
                                autoComplete="new-password"
                                aria-required="true"
                                aria-describedby="password-desc"
                                alt="input mdp"
                            />
                            <span className="icon is-small is-left"><i className="fa fa-lock" aria-hidden="true"></i></span>
                        </div>
                    </div>

                    <div className="field">
                        <label className="label" htmlFor="confirmMdp">Confirmer mot de passe</label>
                        <div className="control has-icons-left">
                            <input id="confirmMdp"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="input"
                                type="password"
                                placeholder="*********"
                                autoComplete="new-password"
                                aria-required="true"
                                aria-describedby="confirm-desc"
                                alt="input mdp confirmer"
                            />
                            <span className="icon is-small is-left"><i className="fa fa-lock" aria-hidden="true"></i></span>
                        </div>
                    </div>

                    <div className="field">
                        <div className="control">
                            <button className="button is-success mr-2" onClick={validation}>
                                Sign up
                            </button>
                            <button className="button is-danger" onClick={annuler}>
                                Annuler
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

