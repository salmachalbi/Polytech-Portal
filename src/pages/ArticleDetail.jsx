
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleDetail() {
  // 1. Lire le segment :id dans l'URL
  // Exemple : /articles/2 -> id = "2"
  const { id } = useParams();

  const navigate = useNavigate();

  const [article, setArticle] = useState(null);
  const [loading, setLoading] = useState(true);

  // Nouvel état pour la suppression
  const [deleting, setDeleting] = useState(false);

  // 2. Récupérer un article précis depuis le Backend
  useEffect(() => {
    async function fetchOne() {
      try {
        const res = await api.get(`/articles/${id}`);

        setArticle(res.data);
      } catch (err) {
        console.error('Erreur lors du chargement de l’article :', err);
        setArticle(null);
      } finally {
        setLoading(false);
      }
    }

    fetchOne();
  }, [id]);

  // 3. Gestion de la suppression DELETE
  const handleDelete = async () => {
    const confirmation = window.confirm(
      'Voulez-vous vraiment supprimer cet article ?'
    );

    if (!confirmation) return;

    try {
      setDeleting(true);

      // Envoyer la requête DELETE au serveur Express
      await api.delete(`/articles/${id}`);

      alert('Article supprimé avec succès !');

      // Redirection vers la liste des articles
      navigate('/articles');

    } catch (err) {
      console.error('Erreur lors de la suppression :', err);
      alert('Erreur lors de la suppression de l’article.');

      setDeleting(false);
    }
  };

  // 4. Gestion du chargement
  if (loading) {
    return <p>Chargement...</p>;
  }

  // 5. Gestion de l'article introuvable
  if (!article) {
    return <p>Article introuvable.</p>;
  }

  // 6. Affichage des détails de l'article
  return (
    <article
      style={{
        background: 'white',
        padding: '24px',
        borderRadius: '12px',
      }}
    >
      <span className="badge">{article.categorie}</span>

      <h1>{article.titre}</h1>

      <p>{article.contenu}</p>

      <br />

      <Link to="/articles">
        &larr; Retour à la liste
      </Link>

      <br /><br />

      {/* Bouton Supprimer */}
      <button
        onClick={handleDelete}
        disabled={deleting}
        style={{
          backgroundColor: '#dc2626',
          color: 'white',
          padding: '10px 18px',
          border: 'none',
          borderRadius: '6px',
          cursor: 'pointer',
        }}
      >
        {deleting ? 'Suppression...' : 'Supprimer l’article'}
      </button>

    </article>
  );
}