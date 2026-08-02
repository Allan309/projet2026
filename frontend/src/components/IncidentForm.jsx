import { useState } from 'react';

function IncidentForm({ onCreated }) {
  const [description, setDescription] = useState('');
  const [type, setType] = useState('panne_ascenseur');
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);

    fetch('http://localhost:8080/api/incidents', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ description, type }),
    })
      .then(res => res.json())
      .then(newIncident => {
        onCreated(newIncident);
        setDescription('');
        setSubmitting(false);
      })
      .catch(() => setSubmitting(false));
  }

  return (
    <form onSubmit={handleSubmit}>
      <select value={type} onChange={e => setType(e.target.value)}>
        <option value="panne_ascenseur">Panne d'ascenseur</option>
        <option value="fuite_eau">Fuite d'eau</option>
        <option value="alerte_incendie">Alerte incendie</option>
        <option value="luminaire">Ampoule défectueuse</option>
        <option value="nettoyage">Nettoyage - Hygiène</option>
        <option value="degats_divers">Dégats divers</option>
        <option value="jardin">Entretien végétation</option>
        <option value="autre">Autre</option>
      </select>
      <input
        type="text"
        placeholder="Décris l'incident"
        value={description}
        onChange={e => setDescription(e.target.value)}
        required
      />
      <button type="submit" disabled={submitting}>
        {submitting ? 'Envoi...' : 'Signaler'}
      </button>
    </form>
  );
}

export default IncidentForm;