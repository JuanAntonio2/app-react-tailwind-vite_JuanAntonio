function NotificationBadge({ count = 0 }) {
  return (
    <button
      type="button"
      className="relative p-3 me-4 mb-2 bg-white text-secondary-700 border border-secondary-500 hover:bg-secondary-500 hover:text-white focus:ring-4 focus:ring-secondary-300 focus:outline-none shadow-xs rounded-lg"
      aria-label={`Mensajes sin leer: ${count}`}
    >
      <svg className="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" strokeLinecap="round" strokeWidth="2" d="m3.5 5.5 7.893 6.036a1 1 0 0 0 1.214 0L20.5 5.5M4 19h16a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z" />
      </svg>
      {count > 0 && (
        <span className="absolute inline-flex items-center justify-center min-w-6 h-6 px-1 text-xs font-bold text-white bg-error-600 border-2 border-white rounded-full -top-2 -end-2">
          {count > 99 ? '99+' : count}
        </span>
      )}
    </button>
  )
}

export default NotificationBadge
