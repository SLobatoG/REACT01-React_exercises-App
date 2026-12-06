// 7. Generador de contraseñas aleatorias
// - Objetivo del ejercicio:
// Practicar generación de cadenas aleatorias y uso de formularios.
// - Ejercicio:
// Crea una página con un campo de entrada para especificar la longitud de una contraseña y un botón que diga “Generar contraseña”.
// • Al hacer clic en el botón, se debe mostrar una contraseña generada aleatoriamente usando letras, números y caracteres especiales.
// • Si la longitud es menor a 4 o el campo está vacío, muestra un mensaje de error indicando que la longitud debe ser mayor o igual a 4.

import { Link } from "react-router-dom"
import { useState } from "react"
import "./Ejercicio7.css"

const letras = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
const numeros = "0123456789"
const especiales = "!@#$%^&*()_+[]{}|;:,.<>?"
const caracteres = letras + numeros + especiales

const generarPassword = (longitud) => {
  if (!longitud || longitud < 4) {
    return "Error: la longitud debe ser >= 4"
  }
  let password = ""
  for (let i = 0; i < longitud; i++) {
    const indice = Math.floor(Math.random() * caracteres.length)
    password += caracteres[indice]
  }
  return password
}

const Ejercicio7 = () => {
  const [length, setLength] = useState("")
  const [password, setPassword] = useState("")
  const handleClick = () => {
    const longitud = parseInt(length)
    setPassword(generarPassword(longitud))
  }
  return (
    <div>
      <h1>Generador de contraseñas aleatorias</h1>
      <div>
        <input
          className="ejercicio7-input"
          type="number"
          value={length}
          onChange={(e) => setLength(e.target.value)}
          placeholder="Longitud contraseña"
        />
        <button className="ejercicio7-button" onClick={handleClick}>Generar contraseña</button>
        <output>{password}</output>
      </div>
      <Link className="ejercicio-link" to="/">⬅ Index</Link>
    </div>
  )
}

export default Ejercicio7
