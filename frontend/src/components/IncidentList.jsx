function IncidentList({ incidents }) {
  if (incidents.length === 0) {
    return <p>Aucun incident pour le moment.</p>;
  }

  return (
    <ul>
      {incidents.map(incident => (
        <li key={incident.id}>
          {incident.type} — {incident.description}
        </li>
      ))}
    </ul>
  );
}

export default IncidentList;