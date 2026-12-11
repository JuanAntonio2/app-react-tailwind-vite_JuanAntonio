const colors = {
  primary: 'text-primary-700 border-primary-500 hover:bg-primary-500 hover:text-body-950 focus:ring-primary-300',
  secondary: 'text-secondary-700 border-secondary-500 hover:bg-secondary-500 hover:text-white focus:ring-secondary-300',
  success: 'text-success-700 border-success-500 hover:bg-success-500 hover:text-body-950 focus:ring-success-300',
  error: 'text-error-700 border-error-500 hover:bg-error-500 hover:text-white focus:ring-error-300',
  warning: 'text-warning-700 border-warning-500 hover:bg-warning-500 hover:text-body-950 focus:ring-warning-300',
}

function Button({ color = 'primary', className = 'me-2 mb-2', children, ...props }) {
  return (
    <button
      type="button"
      className={`bg-white box-border border focus:ring-4 focus:outline-none shadow-xs font-medium leading-5 rounded-lg text-sm px-4 py-2.5 ${className} ${colors[color]}`}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button
