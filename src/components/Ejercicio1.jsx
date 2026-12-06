// 1. Cambiador de color de fondo
// - Objetivo del ejercicio:
// Practicar eventos en JavaScript y manipulación de estilos del DOM.
// - Ejercicio:
// Crea una página web con un botón que diga "Cambiar color". Cada vez que el usuario haga clic en el botón, el color de fondo de la página debe cambiar a un color aleatorio.

import { Link } from "react-router-dom"
import { useState, useEffect } from "react"

const randomColor = () =>
  `rgb(${Math.floor(Math.random()*256)}, ${Math.floor(Math.random()*256)}, ${Math.floor(Math.random()*256)})`

const Ejercicio1 = () => {
  const [bgColor, setBgColor] = useState("white")

  useEffect(() => {
    document.body.style.backgroundColor = bgColor
    return () => {
      document.body.style.backgroundColor = ""
    }
  }, [bgColor])

  return (
    <div>
      <h1>Cambiador de color de fondo</h1>
      <button onClick={() => setBgColor(randomColor())}>Cambiar color</button>
      <Link className="ejercicio-link" to="/">⬅ Index</Link>
    </div>
  )
}

export default Ejercicio1
