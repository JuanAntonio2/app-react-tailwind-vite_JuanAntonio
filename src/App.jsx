import MiBoton from './components/ui/MiBoton'

function App() {
  return (
    <div className="App">
      <h1 className="text-2xl font-bold">Mi Aplicación</h1>
      <MiBoton variant="error" size="xl">Botón JSX</MiBoton>
      <MiBoton variant="warning" size="s">Botón JSX</MiBoton>
    </div>
  )
}

export default App
