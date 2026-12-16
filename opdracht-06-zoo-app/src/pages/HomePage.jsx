import { useState } from 'react'
import data from '../animals.js'
import Animal from '../components/Animal.jsx'
import { useNavigate } from 'react-router'

const HomePage = () => {
    const[animals, setAnimals] = useState(data)
    const navigate = useNavigate()

    const goToDetail = (animalId) => {
     navigate(`/animals/${animalId}`);
  }
    return ( 
       <> 
        <h1>Home pagina</h1>

        {animals.map(animal => (
          <Animal key={animal.id} animal={animal} onShowDetail={goToDetail}/>
        ))}
       </>
     );
}
 
export default HomePage;