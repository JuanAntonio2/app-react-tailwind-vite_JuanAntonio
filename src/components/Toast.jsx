import { useState } from 'react'

const types = {
  info: {
    colors: 'text-secondary-700 bg-secondary-100',
    icon: 'M10 11h2v5m-2 0h4m-2.592-8.5h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  },
  success: {
    colors: 'text-success-700 bg-success-100',
    icon: 'M5 11.917 9.724 16.5 19 7.5',
  },
  warning: {
    colors: 'text-warning-700 bg-warning-100',
    icon: 'M12 13V8m0 8h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z',
  },
  error: {
    colors: 'text-error-700 bg-error-100',
    icon: 'M6 18 17.94 6M18 18 6.06 6',
  },
}

function Toast({ type = 'info', children }) {
  const [visible, setVisible] = useState(true)

  if (!visible) {
    return null
  }

  const { colors, icon } = types[type]

  return (
    <div
      className="flex items-center w-full max-w-sm p-4 mb-3 text-body-900 bg-white rounded-lg shadow-xs border border-background-200"
      role="alert"
    >
      <div className={`inline-flex items-center justify-center shrink-0 w-7 h-7 rounded ${colors}`}>
        <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={icon} />
        </svg>
      </div>
      <div className="ms-3 text-sm font-normal">{children}</div>
      <button
        type="button"
        onClick={() => setVisible(false)}
        className="ms-auto flex items-center justify-center text-body-700 hover:text-body-950 bg-transparent hover:bg-background-100 focus:ring-4 focus:ring-background-300 rounded h-8 w-8 focus:outline-none"
        aria-label="Cerrar"
      >
        <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18 17.94 6M18 18 6.06 6" />
        </svg>
      </button>
    </div>
  )
}

export default Toast
