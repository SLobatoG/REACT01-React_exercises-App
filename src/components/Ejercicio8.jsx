// 8. Contador de palabras y caracteres
// - Objetivo del ejercicio:
// Practicar eventos en tiempo real y manipulación avanzada del DOM.
// - Ejercicio:
// Crea una página con un campo de texto donde el usuario pueda escribir un párrafo.
// • Muestra en tiempo real el número de caracteres y palabras ingresados debajo del campo.
// • Palabras deben ser separadas por espacios, y los caracteres no deben incluir espacios ni saltos de línea.

import { Link } from "react-router-dom"
import { useState } from "react"
import "./Ejercicio8.css"

const Ejercicio8 = () => {
  const [text, setText] = useState("")

  const wordsCount = text.trim() === "" ? 0 : text.trim().split(/\s+/).length
  const charsCount = text.replace(/\s/g, '').length

  return (
    <div>
      <h1>Contador de palabras y caracteres</h1>
      <div>
        <textarea
          className="ejercicio8-textarea"
          rows="16"
          cols="58"
          placeholder="Escribe un párrafo aquí..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <p>Número de palabras: <span>{wordsCount}</span></p>
        <p>Número de carácteres: <span>{charsCount}</span></p>
      </div>
      <Link className="ejercicio-link" to="/">⬅ Index</Link>
    </div>
  )
}

export default Ejercicio8
