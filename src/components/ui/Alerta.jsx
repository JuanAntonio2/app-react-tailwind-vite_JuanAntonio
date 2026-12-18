import { useState } from 'react'

const variantes = {
    primary: "flex items-center w-full mb-3 rounded-lg border shadow-xs text-primary-800 bg-primary-50 border-primary-300",
    secondary: "flex items-center w-full mb-3 rounded-lg border shadow-xs text-secondary-800 bg-secondary-50 border-secondary-300",
    success: "flex items-center w-full mb-3 rounded-lg border shadow-xs text-success-800 bg-success-50 border-success-300",
    error: "flex items-center w-full mb-3 rounded-lg border shadow-xs text-error-800 bg-error-50 border-error-300",
    warning: "flex items-center w-full mb-3 rounded-lg border shadow-xs text-warning-800 bg-warning-50 border-warning-300",
};

const tallas = {
    xs: "text-xs p-2 max-w-xs",
    s: "text-sm p-3 max-w-sm",
    m: "text-sm p-4 max-w-md",
    l: "text-base p-4 max-w-lg",
    xl: "text-base p-5 max-w-xl",
};

const iconos = {
    primary: "M10 11h2v5m-2 0h4m-2.592-8.5h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
    secondary: "M10 11h2v5m-2 0h4m-2.592-8.5h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
    success: "M5 11.917 9.724 16.5 19 7.5",
    error: "M6 18 17.94 6M18 18 6.06 6",
    warning: "M12 13V8m0 8h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z",
};

function Alerta({ children = "Alerta jsx", variant = "primary", size = "m" }) {
  const [visible, setVisible] = useState(true)

  if (!visible) {
    return null
  }

  return (
    <div role="alert" className={`${variantes[variant]} ${tallas[size]}`}>
      <svg className="w-5 h-5 shrink-0" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={iconos[variant]} />
      </svg>
      <div className="ms-3 font-medium">{children}</div>
      <button
        type="button"
        onClick={() => setVisible(false)}
        className="ms-auto flex items-center justify-center rounded-lg h-8 w-8 hover:bg-white focus:outline-none focus:ring-4 focus:ring-background-300"
        aria-label="Cerrar"
      >
        <svg className="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18 17.94 6M18 18 6.06 6" />
        </svg>
      </button>
    </div>
  );
}

export default Alerta;
