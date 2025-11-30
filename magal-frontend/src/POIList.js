import React, { useEffect, useState } from 'react';
import axios from 'axios';

function POIList() {
  const [pois, setPois] = useState([]);
  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/pois')
      .then(res => setPois(res.data))
      .catch(err => console.error(err));
  }, []);
  return (
    <div>
      <h2>Points d’intérêt</h2>
      <ul>
        {pois.map(p => <li key={p.id}>{p.name} - {p.location} : {p.description}</li>)}
      </ul>
    </div>
  );
}

export default POIList;
