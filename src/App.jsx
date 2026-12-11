import Button from './components/Button'
import Toast from './components/Toast'
import NotificationBadge from './components/NotificationBadge'
import ProductBadge from './components/ProductBadge'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import LoginForm from './components/LoginForm'
import ProductCard from './components/ProductCard'

function App() {
  return (
    <div className="p-6">
      <h1>Botones</h1>
      <Button color="primary">Primary</Button>
      <Button color="secondary">Secondary</Button>
      <Button color="success">Success</Button>
      <Button color="error">Error</Button>
      <Button color="warning">Warning</Button>

      <h1 className="mt-8 mb-2">Notificaciones</h1>
      <Toast type="info">Hay una nueva actualización disponible.</Toast>
      <Toast type="success">Producto añadido al carrito.</Toast>
      <Toast type="warning">Tu contraseña es poco segura.</Toast>
      <Toast type="error">No se ha podido eliminar el producto.</Toast>

      <h1 className="mt-8 mb-4">Insignias</h1>
      <NotificationBadge count={5} />
      <NotificationBadge count={120} />
      <div className="mt-2">
        <ProductBadge type="nuevo" />
        <ProductBadge type="oferta" />
        <ProductBadge type="stock" />
        <ProductBadge type="agotado" />
      </div>

      <h1 className="mt-8 mb-2">NavBar</h1>
      <NavBar />

      <h1 className="mt-8 mb-2">Footer</h1>
      <Footer />

      <h1 className="mt-8 mb-2">Formulario de inicio de sesión</h1>
      <LoginForm />

      <h1 className="mt-8 mb-2">Card de producto</h1>
      <ProductCard
        title="Auriculares inalámbricos con cancelación de ruido"
        amount={89.99}
        rating={4.8}
        badge="oferta"
      />
    </div>
  )
}

export default App
