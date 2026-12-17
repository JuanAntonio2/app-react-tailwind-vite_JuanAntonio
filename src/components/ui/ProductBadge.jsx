const types = {
  nuevo: { label: 'Nuevo', colors: 'text-secondary-700 bg-secondary-50 border-secondary-500' },
  oferta: { label: 'Oferta', colors: 'text-warning-700 bg-warning-50 border-warning-500' },
  stock: { label: 'En stock', colors: 'text-success-700 bg-success-50 border-success-500' },
  agotado: { label: 'Agotado', colors: 'text-error-700 bg-error-50 border-error-500' },
}

function ProductBadge({ type = 'nuevo' }) {
  const { label, colors } = types[type]

  return (
    <span className={`inline-block me-2 mb-2 border text-xs font-medium px-2.5 py-0.5 rounded-full ${colors}`}>
      {label}
    </span>
  )
}

export default ProductBadge
