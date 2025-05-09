import { Menu } from './MenuBar.jsx';

export function About() {
    return (
        <>
        <Menu />
        <h1 className="title has-text-centered">About</h1>
        <div>
            <h2 className='title has-text-centered'>Fonctionnalités supplémentaires à apporter dans le projet</h2>
            <ul className="has-text-centered" style={{ listStyleType: 'disc', paddingLeft: '20px', listStylePosition: 'inside' }}>
                <li>Ajouter un système de notation pour les séries</li>
                <li>Ajouter un système de commentaires pour les séries</li>
                <li>Ajouter un système de favoris pour les séries</li>
                <li>Ajouter un système de notifications pour les nouvelles saisons</li>
            </ul>
            <h2 className='title has-text-centered'>Améliorations à apporter au cours</h2>
            <ul className="has-text-centered" style={{ listStyleType: 'disc', paddingLeft: '20px', listStylePosition: 'inside'  }}>
                <li>Montrer comment intégrer des logins par github ou par google par exemple dans un site</li>
                <li>Montrer comment faire des animations dans un site</li>
                <li>Montrer comment faire un système de messagerie</li>
                <li>Montrer comment ajouter dans un site un ChatBot pour aider les users</li>
            </ul>
        </div>
        </>
    );
}
