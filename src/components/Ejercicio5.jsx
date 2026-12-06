// 5. Calculadora sencilla
// - Objetivo del ejercicio:
// Practicar la manipulación de formularios, eventos, y lógica básica de JavaScript.
// - Ejercicio:
// Crea una página con dos campos de entrada de números y cuatro botones: "Sumar", "Restar", "Multiplicar", y "Dividir".
// ● Al hacer clic en cualquiera de los botones, debe mostrarse el resultado de la operación en un área de texto o debajo de los botones.
// ● Asegúrate de validar los datos para evitar errores (como división por cero o entradas vacías).

import { Link } from "react-router-dom"
import { useState } from "react"
import "./Ejercicio5.css"

const Ejercicio5 = () => {
  const [a, setA] = useState("")
  const [b, setB] = useState("")
  const [result, setResult] = useState("")
  const [activeOp, setActiveOp] = useState(null)

  const calcular = (operacion) => {
    setActiveOp(operacion)

    if (a === "" || b === "") {
      setResult("Error: introduce ambos números")
      return
    }

    const numA = parseFloat(a)
    const numB = parseFloat(b)

    switch (operacion) {
      case "+":
        setResult(numA + numB)
        break
      case "-":
        setResult(numA - numB)
        break
      case "x":
        setResult(numA * numB)
        break
      case "/":
        if (numB === 0) {
          setResult("Error: división entre 0")
          return
        }
        setResult(numA / numB)
        break
    }
  }

  return (
    <div>
      <h1>Calculadora sencilla</h1>
      <form>
        <input className="ejercicio5-input"
          type="number"
          value={a}
          onChange={(e) => setA(e.target.value)}
        />
        <button
          type="button"
          className={activeOp === "+" ? "ejercicio5-button active" : "ejercicio5-button"}
          onClick={() => calcular("+")}
        >+</button>
        <button
          type="button"
          className={activeOp === "-" ? "ejercicio5-button active" : "ejercicio5-button"}
          onClick={() => calcular("-")}
        >-</button>
        <button
          type="button"
          className={activeOp === "x" ? "ejercicio5-button active" : "ejercicio5-button"}
          onClick={() => calcular("x")}
        >x</button>
        <button
          type="button"
          className={activeOp === "/" ? "ejercicio5-button active" : "ejercicio5-button"}
          onClick={() => calcular("/")}
        >/</button>
        <input className="ejercicio5-input"
          type="number"
          value={b}
          onChange={(e) => setB(e.target.value)}
        />
        <span> = </span>
        <output>{result}</output>
      </form>
      <Link className="ejercicio-link" to="/">⬅ Index</Link>
    </div>
  )
}

export default Ejercicio5
