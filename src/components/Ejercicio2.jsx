// 2. Contador de clics
// - Objetivo del ejercicio:
// Practicar el manejo de eventos y la actualización del contenido del DOM.
// - Ejercicio:
// Crea una página con un botón que diga "Contar clics" y un texto inicial que muestre "Clics: 0". Cada vez que se haga clic en el botón, el texto debe actualizarse para mostrar el número total de clics realizados.

import { Link } from "react-router-dom"
import { useState } from "react"
import "./Ejercicio2.css"

const Ejercicio2 = () => {
  const [clics, setClics] = useState(0)

  return (
    <div>
      <h1>Contador de clics</h1>
      <div>
        <button className="ejercicio2-button" onClick={() => setClics(clics + 1)}>Contar clics →</button>
        <span> Clics: </span>
        <span>{clics}</span>
      </div>
      <Link className="ejercicio-link" to="/">⬅ Index</Link>
    </div>
  )
}

export default Ejercicio2
