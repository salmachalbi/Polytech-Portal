import  { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

export default function ArticleCreate() {
  const [titre, setTitre] = useState('');
  const [categorie, setCategorie] = useState('Architecture');
  const [contenu, setContenu] = useState('');
  const [erreur, setErreur] = useState('');

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!titre.trim() || !contenu.trim()) {
      setErreur('Veuillez remplir le titre et le contenu.');
      return;
    }

    setErreur('');

    try {
      // 1. Envoyer le nouvel article au serveur Express via POST
      await api.post('/articles', {
        titre,
        categorie,
        contenu,
      });

      // 2. Rediriger vers la liste des articles
      navigate('/articles');
    } catch (error) {
      console.error("Erreur lors de la création de l'article :", error);
      setErreur(
        "Impossible de créer l'article. Vérifiez le serveur Express."
      );
    }
  };

  return (
    <div
      style={{
        maxWidth: '580px',
        margin: '0 auto',
        background: 'white',
        padding: '26px',
        borderRadius: '12px',
        border: '1px solid #e2e8f0',
      }}
    >
      <h2
        style={{
          fontSize: '1.5rem',
          fontWeight: 'bold',
          marginBottom: '16px',
        }}
      >
        Publier un Nouvel Article
      </h2>

      {erreur && (
        <p
          style={{
            background: '#fef2f2',
            color: '#b91c1c',
            padding: '10px',
            borderRadius: '6px',
            marginBottom: '12px',
          }}
        >
          {erreur}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '14px',
        }}
      >
        <div>
          <label
            htmlFor="titre"
            style={{
              display: 'block',
              fontWeight: 'bold',
              fontSize: '0.85rem',
              marginBottom: '4px',
            }}
          >
            Titre
          </label>

          <input
            id="titre"
            type="text"
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
            placeholder="Entrez le titre de l'article"
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #cbd5e1',
              boxSizing: 'border-box',
            }}
          />
        </div>

        <div>
          <label
            htmlFor="categorie"
            style={{
              display: 'block',
              fontWeight: 'bold',
              fontSize: '0.85rem',
              marginBottom: '4px',
            }}
          >
            Catégorie
          </label>

          <select
            id="categorie"
            value={categorie}
            onChange={(e) => setCategorie(e.target.value)}
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #cbd5e1',
              boxSizing: 'border-box',
            }}
          >
            <option value="Architecture">Architecture</option>
            <option value="Front-End">Front-End</option>
            <option value="Back-End">Back-End</option>
            <option value="Cybersecurité">Cybersecurité</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="contenu"
            style={{
              display: 'block',
              fontWeight: 'bold',
              fontSize: '0.85rem',
              marginBottom: '4px',
            }}
          >
            Contenu
          </label>

          <textarea
            id="contenu"
            rows="4"
            value={contenu}
            onChange={(e) => setContenu(e.target.value)}
            placeholder="Rédigez votre article..."
            style={{
              width: '100%',
              padding: '10px',
              borderRadius: '6px',
              border: '1px solid #cbd5e1',
              boxSizing: 'border-box',
            }}
          />
        </div>

        <button type="submit" className="btn-primary">
          Enregistrer sur Express
        </button>
      </form>
    </div>
  );
}