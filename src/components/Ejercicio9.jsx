// 9. Lista de tareas con LocalStorage
// - Objetivo del ejercicio:
// Practicar persistencia de datos con localStorage.
// - Ejercicio:
// Crea una aplicación de lista de tareas.
// • Cada tarea debe incluir un texto y un checkbox para marcarla como completada.
// • Las tareas se deben guardar en localStorage para que persistan incluso si la página se recarga.
// • Debe incluir un botón para limpiar todas las tareas completadas y actualizar el localStorage.

import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import "./Ejercicio9.css"

const cargarDesdeLocalStorage = () => {
  const data = localStorage.getItem("tareas")
  return data ? JSON.parse(data) : []
}

const Ejercicio9 = () => {
  const [tareas, setTareas] = useState(cargarDesdeLocalStorage)
  const [text, setText] = useState("")

  useEffect(() => {
    localStorage.setItem("tareas", JSON.stringify(tareas))
  }, [tareas])

  const handleAdd = () => {
    const texto = text.trim()
    if (texto === "") return
    setTareas([...tareas, { texto, completada: false }])
    setText("")
  }

  const handleCheck = (index) => {
    const newTareas = tareas.map((tarea, i) =>
      i === index ? { ...tarea, completada: !tarea.completada } : tarea
    )
    setTareas(newTareas)
  }

  const handleLimpiar = () => {
    setTareas(tareas.filter((tarea) => !tarea.completada))
  }

  return (
    <div>
      <h1>Lista de tareas con LocalStorage</h1>
      <form>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="ejercicio9-button" type="button" onClick={handleAdd}>Agregar</button>
      </form>
      <ul className="ejercicio9-list">
        {tareas.map((tarea, index) => (
          <li key={index} className="ejercicio9-item">
            <input
              type="checkbox"
              checked={tarea.completada}
              onChange={() => handleCheck(index)}
            />
            <span>{tarea.texto}</span>
          </li>
        ))}
      </ul>
      {tareas.length > 0 && (
        <button type="button" onClick={handleLimpiar}>Limpiar lista</button>
      )}
      <Link className="ejercicio-link" to="/">⬅ Index</Link>
    </div>
  )
}

export default Ejercicio9
