import { Link } from "react-router-dom"

const ejercicios = [
  { path: "/ejercicio1", title: "Cambiador de color de fondo" },
  { path: "/ejercicio2", title: "Contador de clics" },
  { path: "/ejercicio3", title: "Lista dinámica" },
  { path: "/ejercicio4", title: "Filtro de búsqueda en tiempo real" },
  { path: "/ejercicio5", title: "Calculadora sencilla" },
  { path: "/ejercicio6", title: "Temporizador con Inicio, Pausa y Reinicio" },
  { path: "/ejercicio7", title: "Generador de contraseñas aleatorias" },
  { path: "/ejercicio8", title: "Contador de palabras y caracteres" },
  { path: "/ejercicio9", title: "Lista de tareas con LocalStorage" },
]

const Index = () => {
  return (
    <div>
      <h1>REACT Entrega ejercicios</h1>
      <ol>
        {ejercicios.map((ej) => (
          <li key={ej.path}>
            <Link to={ej.path}>{ej.title}</Link>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default Index
