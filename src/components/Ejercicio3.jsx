// 3. Lista dinámica
// - Objetivo del ejercicio:
// Trabajar con la creación, eliminación y manipulación de elementos del DOM.
// - Ejercicio:
// Crea una página con un campo de texto, un botón que diga "Agregar", y una lista vacía debajo.
// ● Cuando el usuario escriba un texto y haga clic en "Agregar", el texto debe añadirse como un nuevo elemento de la lista.
// ● Añade un botón al lado de cada elemento para eliminarlo de la lista.

import { Link } from "react-router-dom"
import { useState } from "react"
import "./Ejercicio3.css"

const Ejercicio3 = () => {
  const [items, setItems] = useState([])
  const [newItem, setNewItem] = useState("")
  const handleAdd = () => {
    if (newItem.trim() === "") return
    setItems([...items, newItem])
    setNewItem("")
  }
  const handleDelete = (index) => {
    const newItems = items.filter((_, i) => i !== index)
    setItems(newItems)
  }

  return (
    <div>
      <h1>Lista dinámica</h1>
      <input
        type="text"
        value={newItem}
        onChange={(e) => setNewItem(e.target.value)}
        placeholder="Nombre de elemento"
      />
      <button onClick={handleAdd}>Agregar</button>
      <ul className="ejercicio3-ul">
        {items.map((item, index) => (
          <li key={index}>
            <button onClick={() => handleDelete(index)}>-</button>
            <span> {item}</span>
          </li>
        ))}
      </ul>
      <Link className="ejercicio-link" to="/">⬅ Index</Link>
    </div>
  )

}

export default Ejercicio3
