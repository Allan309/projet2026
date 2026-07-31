import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://localhost:8080/api/incidents')
      .then(res => res.json())
      .then(data => {
        setIncidents(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>Erreur : {error}</p>;

  return (
    <div>
      <h1>Incidents de la copropriété</h1>
      <ul>
        {incidents.map(incident => (
          <li key={incident.id}>
            {incident.type} — {incident.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;