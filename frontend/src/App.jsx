import { useEffect, useRef, useState } from 'react';
import IncidentList from './components/IncidentList';
import IncidentForm from './components/IncidentForm';
import './App.css';

function App() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const wsRef = useRef(null);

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

  useEffect(() => {
    const ws = new WebSocket('ws://localhost:8080/ws/incidents');
    wsRef.current = ws;

    ws.onmessage = (event) => {
      const newIncident = JSON.parse(event.data);
      setIncidents(prev => [...prev, newIncident]);
    };

    return () => {
      ws.close();
    };
  }, []);

  function handleIncidentCreated(newIncident) {
    //setIncidents(prev => [...prev, newIncident]);
    //Fonction dépréciée depuis l'utilisation du WebSocket
  }

  if (loading) return <p>Chargement...</p>;
  if (error) return <p>Erreur : {error}</p>;

  return (
    <div>
      <h1>Incidents de la copropriété</h1>
      <IncidentForm onCreated={handleIncidentCreated} />
      <IncidentList incidents={incidents} />
    </div>
  );
}

export default App;