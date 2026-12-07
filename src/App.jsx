import { useState } from 'react'
import { FaInstagramSquare } from "react-icons/fa";
// import './App.css'

function App() {
  // 1. On crée l'état "compteur" qui démarre à 0
  const [compteur, setCompteur] = useState(0)

  // 2. Fonction appelée au clic sur le bouton
  function incrementer() {
    setCompteur(compteur + 1)
  }

  // 3. On renvoie le JSX avec return ( ... )
  return (
    <>
      <h1>Hello</h1>
      <p>Compteur : {compteur}</p>
      <button onClick={incrementer}>+</button>
      <FaInstagramSquare />
    </>
  )
}

export default App