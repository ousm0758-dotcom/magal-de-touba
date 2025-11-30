import React, { useEffect, useState } from 'react';
import axios from 'axios';

function SchedulesList() {
  const [schedules, setSchedules] = useState([]);
  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/schedules')
      .then(res => setSchedules(res.data))
      .catch(err => console.error(err));
  }, []);
  return (
    <div>
      <h2>Horaires</h2>
      <ul>
        {schedules.map(s => <li key={s.id}>{s.event} à {s.time}</li>)}
      </ul>
    </div>
  );
}

export default SchedulesList;
