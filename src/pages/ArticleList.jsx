
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleList() {
  // 1. Déclarer le triptyque d'état
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  //Défi 2 : Filtrage Instantané par Catégorie ([Niveau 2])
  // NOUVEAU : État pour la catégorie active
  const [categorieActive, setCategorieActive] = useState('Tous');

  // 2. Déclencher la requête HTTP GET au montage du composant
  useEffect(() => {
    async function fetchArticles() {
      try {
        setLoading(true);

        const res = await api.get('/articles');

        // Axios place le JSON reçu dans res.data
        setArticles(res.data);
      } catch (err) {
        setError(
          'Impossible de contacter le serveur Express (port 5000).'
        );
      } finally {
        setLoading(false);
      }
    }

    fetchArticles();
  }, []);
//Défi 2 : Filtrage Instantané par Catégorie ([Niveau 2])
  // NOUVEAU : Filtrer les articles selon la catégorie choisie
  const articlesFiltres =
    categorieActive === 'Tous'
      ? articles
      : articles.filter(
          (article) => article.categorie === categorieActive
        );

  // 3. Gardes d'affichage
  if (loading) {
    return <p>Chargement des articles depuis Express...</p>;
  }

  if (error) {
    return <div style={{ color: 'red' }}>Erreur : {error}</div>;
  }

  // 4. Affichage nominal
  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '20px',
        }}
      >
        <h2>
          Catalogue des Articles ({articlesFiltres.length})
        </h2>

        <Link to="/nouveau" className="btn-primary">
          + Nouvel Article
        </Link>
      </div>
      {/* Défi 2 : Filtrage Instantané par Catégorie ([Niveau 2]) */}
      {/* NOUVEAU : Boutons de filtrage par catégorie */}
      <div
        style={{
          display: 'flex',
          gap: '10px',
          marginBottom: '25px',
          flexWrap: 'wrap',
        }}
      >
        {['Tous', 'Architecture', 'Front-End', 'Back-End','Cybersecurité'].map(
          (categorie) => (
            <button
              key={categorie}
              onClick={() => setCategorieActive(categorie)}
              style={{
                padding: '10px 18px',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',

                // Couleur du bouton actif
                backgroundColor:
                  categorieActive === categorie
                    ? '#2563eb'
                    : '#e5e7eb',

                color:
                  categorieActive === categorie
                    ? 'white'
                    : '#111827',
              }}
            >
              {categorie}
            </button>
          )
        )}
      </div>

      {/* Affichage des articles filtrés */}
      <div className="card-grid">
        {articlesFiltres.length === 0 ? (
          <p>Aucun article dans cette catégorie.</p>
        ) : (
          articlesFiltres.map((article) => (
            <div key={article.id} className="card">
              <span className="badge">{article.categorie}</span>

              <h3>{article.titre}</h3>

              <p>{article.contenu}</p>

              {/* Lien dynamique vers /articles/:id */}
              <Link to={`/articles/${article.id}`}>
                Lire le détail &rarr;
              </Link>
            </div>
          ))
        )}
      </div>
    </div>
  );
}