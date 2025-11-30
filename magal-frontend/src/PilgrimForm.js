import React, { useState } from 'react';
import axios from 'axios';

function PilgrimForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://127.0.0.1:8000/api/pilgrims', { name, email, phone });
      alert('Inscription réussie !');
      setName(''); setEmail(''); setPhone('');
    } catch (err) {
      alert('Erreur : ' + err.response?.data?.message || err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Inscription Pèlerin</h2>
      <input placeholder="Nom" value={name} onChange={e=>setName(e.target.value)} required/>
      <input placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required/>
      <input placeholder="Téléphone" value={phone} onChange={e=>setPhone(e.target.value)} />
      <button type="submit">S’inscrire</button>
    </form>
  );
}

export default PilgrimForm;
