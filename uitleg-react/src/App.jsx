import { useEffect, useState } from 'react'
import './App.css';
import MovieList from './components/MovieList';
import ProductList from './components/ProductList';

function App() {

      const [count, setCount] = useState(0)
      

       useEffect(() => {
         setCount(count + 1);
       }, [])



  return (
    <>
    <h1>Films</h1>

    <h2>{count}</h2>

    <MovieList />
    <ProductList />
    </>
  )
}

export default App
