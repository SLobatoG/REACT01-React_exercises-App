// 4. Filtro de búsqueda en tiempo real
// - Objetivo del ejercicio:
// Practicar la interacción entre eventos del DOM y lógica en JavaScript.
// - Ejercicio:
// Crea una página con un campo de texto y una lista predefinida de elementos.
// ● Mientras el usuario escribe en el campo, la lista debe actualizarse en tiempo real para mostrar solo los elementos que contienen el texto escrito.
// Ejemplo: Si la lista contiene ["Perro", "Gato", "Pez"] y el usuario escribe "Ga", solo "Gato" debe quedar visible.

import { Link } from "react-router-dom"
import { useState } from "react"
import "./Ejercicio4.css"

const animals = ["Perro", "Gato", "Pez", "Conejo", "Tortuga", "Hamster"]

const Ejercicio4 = () => {
  const [search, setSearch] = useState("")
  const filteredAnimals = animals.filter((animal) =>
    animal.toLowerCase().includes(search.toLowerCase()))

  return (
    <div>
      <h1>Filtro de búsqueda en tiempo real</h1>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Busca un animal..."
      />
      <ul className="ejercicio4-ul">
        {filteredAnimals.map((animal, index) => (
          <li key={index}>{animal}</li>
        ))}
      </ul>
      <Link className="ejercicio-link" to="/">⬅ Index</Link>
    </div>
  )
}

export default Ejercicio4
