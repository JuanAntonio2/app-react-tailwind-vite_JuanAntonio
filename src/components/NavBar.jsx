import { useState } from 'react'

const links = ['Inicio', 'Productos', 'Sobre nosotros', 'Contacto']

function NavBar() {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('Inicio')

  return (
    <nav className="bg-white w-full border-b border-background-200">
      <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
        <a href="#" className="flex items-center space-x-3">
          <img src="/favicon.svg" className="h-7" alt="Logo" />
          <span className="self-center text-xl text-body-950 font-semibold whitespace-nowrap">appdiw</span>
        </a>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-body-900 rounded-lg md:hidden hover:bg-background-100 focus:outline-none focus:ring-2 focus:ring-background-300"
          aria-controls="navbar-menu"
          aria-expanded={open}
          aria-label="Abrir menú"
        >
          <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="M5 7h14M5 12h14M5 17h14" />
          </svg>
        </button>
        <div className={`${open ? 'block' : 'hidden'} w-full md:block md:w-auto`} id="navbar-menu">
          <ul className="font-medium flex flex-col p-4 md:p-0 mt-4 border border-background-200 rounded-lg bg-background-50 md:flex-row md:space-x-8 md:mt-0 md:border-0 md:bg-white">
            {links.map((link) => (
              <li key={link}>
                <a
                  href="#"
                  onClick={() => setActive(link)}
                  aria-current={active === link ? 'page' : undefined}
                  className={
                    active === link
                      ? 'block py-2 px-3 text-body-950 bg-primary-500 rounded md:bg-transparent md:text-primary-700 md:p-0'
                      : 'block py-2 px-3 text-body-900 rounded hover:bg-background-100 md:hover:bg-transparent md:hover:text-primary-700 md:p-0'
                  }
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default NavBar
