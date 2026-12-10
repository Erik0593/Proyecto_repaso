import { useState } from "react"
import { Greeting } from "../Components/componente1"
import { AuthContext } from "../authContext/authContext"
import { useContext } from "react"

export function Otro() {

  const { showUp, nombre, setShowUp, setNombre } = useContext(AuthContext)

    function handleChange(e){
    const nombre = e.target.value
    console.log(nombre)
    setNombre(nombre)  
    }

    const todos = [
    {id: 1, text: "Aprender React"},
    {id: 2, text: "Aprender Angular"},
    {id: 3, text: "Aprender Vue"},
    ]


    return (
    <div>
      <button onClick={() => setShowUp(!showUp)}>{showUp ? "Ocultar Saludo" : "Mostrar Saludo"}</button>
      {showUp && <Greeting name={nombre} age={33} />}
      <p>Bienvenidos a mi proyecto</p>

      <h2>Ingresa tu Nombre</h2>
      <input 
        placeholder="Name..." 
        onChange={handleChange}/>
      <div>
          <h1>Este es un ejemplo de lista de tareas</h1>
          <ul>
            {todos.map((todo) => (
              <li key={todo.id}>{todo.text}</li>
            ))}
          </ul>
      </div>
    </div>
    )
}