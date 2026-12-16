// src/Pages/ProductDetail.jsx
import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import  data  from '../animals.js';

const DetailPage = () => {
  const { animalId } = useParams();
  const navigate = useNavigate();
  const [animals, setAnimals] = useState(data);
  
  // Zoek het juiste product
  const animal = animals.find(p => p.id === Number(animalId));

  if (!animal) {
    return <p>Dier niet gevonden!</p>;
  }

  return (
    <section>
      <button onClick={() => navigate('/')}>
        ← Terug naar home
      </button>

      <img src={animal.imageUrl} alt='' />
      <h2>{animal.name}</h2>
      <p>Habitat: {animal.habitat}</p>
      <p>Dieet: {animal.diet}</p>
      <p>{animal.description}</p>
    </section>
  );
};

export default DetailPage;