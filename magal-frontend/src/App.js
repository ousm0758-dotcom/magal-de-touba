import React from 'react';
import PilgrimForm from './components/PilgrimForm';
import SchedulesList from './components/SchedulesList';
import NotificationsList from './components/NotificationsList';
import POIList from './components/POIList';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>Magal de Touba</h1>
      <PilgrimForm />
      <SchedulesList />
      <NotificationsList />
      <POIList />
    </div>
  );
}

export default App;
