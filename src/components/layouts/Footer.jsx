const links = ['Sobre nosotros', 'Política de privacidad', 'Aviso legal', 'Contacto']

const year = new Date().getFullYear()

function Footer() {
  return (
    <footer className="bg-white rounded-lg shadow-xs border border-background-200">
      <div className="w-full mx-auto max-w-screen-xl p-4 md:flex md:items-center md:justify-between">
        <span className="text-sm text-body-700 sm:text-center">
          © {year}{' '}
          <a href="#" className="hover:underline">
            appdiw
          </a>
          . Todos los derechos reservados.
        </span>
        <ul className="flex flex-wrap items-center mt-3 text-sm font-medium text-body-700 sm:mt-0">
          {links.map((link, index) => (
            <li key={link}>
              <a
                href="#"
                className={`hover:underline hover:text-primary-700 ${index < links.length - 1 ? 'me-4 md:me-6' : ''}`}
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}

export default Footer
