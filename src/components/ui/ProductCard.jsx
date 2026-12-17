import Button from './Button'
import ProductBadge from './ProductBadge'

const star =
  'M13.849 4.22c-.684-1.626-3.014-1.626-3.698 0L8.397 8.387l-4.552.361c-1.775.14-2.495 2.331-1.142 3.477l3.468 2.937-1.06 4.392c-.413 1.713 1.472 3.067 2.992 2.149L12 19.35l3.897 2.354c1.52.918 3.405-.436 2.992-2.15l-1.06-4.39 3.468-2.938c1.353-1.146.633-3.336-1.142-3.477l-4.552-.36-1.754-4.17Z'

const price = new Intl.NumberFormat('es-ES', { style: 'currency', currency: 'EUR' })

function ProductCard({ title, amount, rating, badge }) {
  return (
    <div className="w-full max-w-sm bg-white p-6 border border-background-200 rounded-lg shadow-xs">
      <div className="flex items-center justify-center aspect-video mb-6 rounded-lg bg-background-100 text-background-400">
        <svg className="w-12 h-12" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="m3 16 5-7 6 6.5m6.5 2.5L16 13l-4.286 6M14 10h.01M4 19h16a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1Z" />
        </svg>
      </div>
      {badge && <ProductBadge type={badge} />}
      <div className="flex items-center space-x-3 mb-4">
        <div className="flex items-center space-x-1">
          {[1, 2, 3, 4, 5].map((position) => (
            <svg
              key={position}
              className={`w-5 h-5 ${position <= Math.round(rating) ? 'text-warning-400' : 'text-background-200'}`}
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d={star} />
            </svg>
          ))}
        </div>
        <span className="bg-primary-50 border border-primary-200 text-primary-700 text-xs font-medium px-1.5 py-0.5 rounded-sm">
          {rating.toLocaleString('es-ES')} de 5
        </span>
      </div>
      <h5 className="text-xl text-body-950 font-semibold tracking-tight">{title}</h5>
      <div className="flex items-center justify-between mt-6">
        <span className="text-3xl font-extrabold text-body-950">{price.format(amount)}</span>
        <Button color="primary" className="inline-flex items-center">
          <svg className="w-4 h-4 me-1.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 4h1.5L9 16m0 0h8m-8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm8 0a2 2 0 1 0 0 4 2 2 0 0 0 0-4Zm-8.5-3h9.25L19 7H7.312" />
          </svg>
          Añadir al carrito
        </Button>
      </div>
    </div>
  )
}

export default ProductCard
