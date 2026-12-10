import { useContext } from "react"
import { AuthContext } from "../authContext/authContext"

export function About() {

    const {nombre} = useContext(AuthContext)


    return(
        <div>
            <h1>About</h1>
            <p>Este es un proyecto de React de {nombre}</p>
        </div>
    )
}