import {useState} from 'react'
import { AuthContext } from './authContext/authContext.jsx'
import './App.css'
import { Greeting } from './Components/componente1.jsx'
import { NavBar } from './Components/navbar'
import { Routes,Route } from 'react-router-dom'
import { Home } from './Pages/Home'
import { About } from './Pages/About'
import { Otro } from './Pages/Otro'

function App() {

//Para Manejar el estado de la aplicación, se utiliza el hook useState. 
//En este caso, se crea un estado llamado showUp que se inicializa en false. 
//La función setShowUp se utiliza para actualizar el valor de showUp.

const [showUp, setShowUp] = useState(false);
const [otroShow, setOtroShow] = useState(false);
const [nombre, setNombre] = useState("");

return (

  <div>
      <NavBar />
      <AuthContext.Provider value={{ showUp, nombre, setShowUp, setNombre, otroShow, setOtroShow }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/otro" element={<Otro />} />
        </Routes>
      </AuthContext.Provider>
  </div>
  )
  
}

export default App
