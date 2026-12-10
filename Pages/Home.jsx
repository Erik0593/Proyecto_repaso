import { useContext } from "react"
import { AuthContext } from "../authContext/authContext"

export function Home() {

    const {nombre,showUp} = useContext(AuthContext)


    return (
        <div>
            <h1>Bienvenidos a mi proyecto de {nombre}</h1>
            <p>Este es un proyecto de React</p>
            {showUp ? <button>Logg Out</button> : <button>Logg In</button>}
        </div>
    )
}