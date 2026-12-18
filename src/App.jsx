import Boton from './components/ui/Boton'
import Alerta from './components/ui/Alerta'
import { useState } from 'react'

const textos = {
  primary: "Tienes un mensaje nuevo",
  secondary: "Hay una actualización disponible",
  success: "Guardado correctamente",
  error: "No se ha podido guardar",
  warning: "Revisa los campos del formulario",
}

function App() {
  const [mostrarAlerta, setMostrarAlerta] = useState(false)
  const [variante, setVariante] = useState("primary")
  const lanzarAlerta = (variant) => {
    setVariante(variant)
   
    setMostrarAlerta(true)
    setTimeout(() => {setMostrarAlerta(false)
    }, 3000)
  }

  return (
    <div className="App p-6">
      <h1 className="text-2xl font-bold">Mi Aplicación</h1>

      <h2 className="text-xl font-bold mt-6 mb-2">Botones</h2>
      <Boton onClick={() => lanzarAlerta("primary")} variant="primary">Primary</Boton>
      <Boton onClick={() => lanzarAlerta("secondary")} variant="secondary">Secondary</Boton>
      <Boton onClick={() => lanzarAlerta("success")} variant="success">Success</Boton>
      <Boton onClick={() => lanzarAlerta("error")} variant="error">Error</Boton>
      <Boton onClick={() => lanzarAlerta("warning")} variant="warning">Warning</Boton>

      {mostrarAlerta && <Alerta variant={variante}>{textos[variante]}</Alerta>}
    </div>
  )
}

export default App
