import React, { useEffect, useState } from 'react';
import axios from 'axios';

function NotificationsList() {
  const [notifications, setNotifications] = useState([]);
  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/notifications')
      .then(res => setNotifications(res.data))
      .catch(err => console.error(err));
  }, []);
  return (
    <div>
      <h2>Notifications</h2>
      <ul>
        {notifications.map(n => <li key={n.id}>{n.title} : {n.message}</li>)}
      </ul>
    </div>
  );
}

export default NotificationsList;
