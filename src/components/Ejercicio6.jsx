// 6. Temporizador con Inicio, Pausa y Reinicio
// - Objetivo del ejercicio:
// Practicar manejo de eventos, funciones de temporización y manipulación del DOM.
// - Ejercicio:
// Crea una página con un temporizador que comience en 00:00:00. Incluye tres botones: “Iniciar”, “Pausar” y “Reiniciar”.
// • Al hacer clic en “Iniciar”, el temporizador debe comenzar a contar los segundos, minutos y horas.
// • “Pausar” detiene el conteo pero mantiene el tiempo actual.
// • “Reiniciar” pone el temporizador en 00:00:00.

import { Link } from "react-router-dom"
import { useState, useEffect, useRef } from "react"
import "./Ejercicio6.css"

const Ejercicio6 = () => {
  const [time, setTime] = useState(0)
  const [running, setRunning] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 10)
      }, 10)
    } else {
      clearInterval(intervalRef.current)
    }
    return () => clearInterval(intervalRef.current)
  }, [running])

  const format = (t) => {
    const ms = Math.floor((t % 1000) / 10)
    const s = Math.floor((t / 1000) % 60)
    const m = Math.floor(t / 60000)
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}:${String(ms).padStart(2, "0")}`
  }

  const handleReset = () => {
    setRunning(false)
    setTime(0)
  }

  return (
    <div>
      <h1>Temporizador con Inicio, Pausa y Reinicio</h1>
      <span className="ejercicio6-display">{format(time)}</span>
      <button className="ejercicio6-button" onClick={() => setRunning(true)}>Iniciar</button>
      <button className="ejercicio6-button" onClick={() => setRunning(false)}>Pausar</button>
      <button className="ejercicio6-button" onClick={handleReset}>Reiniciar</button>
      <Link className="ejercicio-link" to="/">⬅ Index</Link>
    </div>
  )
}

export default Ejercicio6
