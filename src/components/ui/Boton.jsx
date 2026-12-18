const variantes={
    primary: "bg-white box-border border focus:ring-4 focus:outline-none shadow-xs font-medium leading-5 rounded-lg me-2 mb-2 text-primary-700 border-primary-500 hover:bg-primary-500 hover:text-body-950 focus:ring-primary-300",
    secondary: "bg-white box-border border focus:ring-4 focus:outline-none shadow-xs font-medium leading-5 rounded-lg me-2 mb-2 text-secondary-700 border-secondary-500 hover:bg-secondary-500 hover:text-white focus:ring-secondary-300",
    success: "bg-white box-border border focus:ring-4 focus:outline-none shadow-xs font-medium leading-5 rounded-lg me-2 mb-2 text-success-700 border-success-500 hover:bg-success-500 hover:text-body-950 focus:ring-success-300",
    error: "bg-white box-border border focus:ring-4 focus:outline-none shadow-xs font-medium leading-5 rounded-lg me-2 mb-2 text-error-700 border-error-500 hover:bg-error-500 hover:text-white focus:ring-error-300",
    warning: "bg-white box-border border focus:ring-4 focus:outline-none shadow-xs font-medium leading-5 rounded-lg me-2 mb-2 text-warning-700 border-warning-500 hover:bg-warning-500 hover:text-body-950 focus:ring-warning-300"
};

const tallas = {
    xs: "text-xs px-2 py-1.5",
    s: "text-sm px-3 py-2",
    m: "text-sm px-4 py-2.5",
    l: "text-base px-5 py-3",
    xl: "text-base px-6 py-3.5",
};

function Boton({ children = "Boton jsx", variant = "primary", size = "l", onClick }) {
  return (
    <div>
    <button type="button" className={`bg-white box-border border focus:ring-4 focus:outline-none shadow-xs font-medium leading-5 rounded-lg me-2 mb-2 ${variantes[variant]} ${tallas[size]}`} onClick={onClick}>
    {children}
    </button>
    </div>);
}

export default Boton;