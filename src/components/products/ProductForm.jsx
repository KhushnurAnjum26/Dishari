import { useState } from 'react'
import { productCategories } from '../../data/products'

// Empty values for the "Add product" form.
// Price and stock are kept as text while typing, and turned into numbers on save.
const emptyProduct = { name: '', category: 'Electronics', price: '', stock: '' }

// The form inside the Add / Edit product pop-up.
// Props:
//   product  - the product being edited, or null when adding a new one
//   onSave   - called with the form data when the form is valid
//   onCancel - called when Cancel is clicked
function ProductForm({ product, onSave, onCancel }) {
  const [formData, setFormData] = useState(product || emptyProduct)
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setFormData({ ...formData, [name]: value })
  }

  function handleSubmit(event) {
    event.preventDefault()

    const name = formData.name.trim()
    const price = Number(formData.price)
    const stock = Number(formData.stock)

    if (name === '') {
      setError('Please enter a product name.')
      return
    }
    // formData.price === '' catches an empty box, because Number('') is 0
    if (formData.price === '' || price <= 0) {
      setError('Price must be more than 0.')
      return
    }
    if (formData.stock === '' || stock < 0 || !Number.isInteger(stock)) {
      setError('Stock must be a whole number, 0 or more.')
      return
    }

    onSave({ ...formData, name, price, stock })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="product-name" className="label">
          Product name
        </label>
        <input id="product-name" name="name" value={formData.name} onChange={handleChange} className="input" />
      </div>

      <div>
        <label htmlFor="product-category" className="label">
          Category
        </label>
        <select
          id="product-category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          className="input"
        >
          {productCategories.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="product-price" className="label">
            Price (৳)
          </label>
          <input
            id="product-price"
            name="price"
            type="number"
            min="1"
            value={formData.price}
            onChange={handleChange}
            className="input"
          />
        </div>

        <div>
          <label htmlFor="product-stock" className="label">
            Stock
          </label>
          <input
            id="product-stock"
            name="stock"
            type="number"
            min="0"
            step="1"
            value={formData.stock}
            onChange={handleChange}
            className="input"
          />
        </div>
      </div>

      {error && <p className="text-sm text-red-600 dark:text-red-400">{error}</p>}

      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onCancel} className="btn-secondary">
          Cancel
        </button>
        <button type="submit" className="btn-primary">
          {product ? 'Save changes' : 'Add product'}
        </button>
      </div>
    </form>
  )
}

export default ProductForm