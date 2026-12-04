import { useState } from 'react'
import { Plus, Pencil, Trash2 } from 'lucide-react'
import useDashboard from '../hooks/useDashboard'
import { productCategories } from '../data/products'
import PageHeader from '../components/common/PageHeader'
import SearchBar from '../components/common/SearchBar'
import StatusBadge from '../components/common/StatusBadge'
import Modal from '../components/common/Modal'
import ConfirmModal from '../components/common/ConfirmModal'
import ProductForm from '../components/products/ProductForm'
import { formatCurrency } from '../utils/format'
import { getStockStatus } from '../utils/stock'

const stockFilters = ['All', 'In stock', 'Low stock', 'Out of stock']

function Products() {
  const { products, settings, addProduct, updateProduct, deleteProduct } = useDashboard()

  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [stockFilter, setStockFilter] = useState('All')

  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [productToDelete, setProductToDelete] = useState(null)

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = categoryFilter === 'All' || product.category === categoryFilter
    const stockStatus = getStockStatus(product.stock, settings.lowStockLimit)
    const matchesStock = stockFilter === 'All' || stockStatus === stockFilter
    return matchesSearch && matchesCategory && matchesStock
  })

  function openAddForm() {
    setEditingProduct(null)
    setIsFormOpen(true)
  }

  function openEditForm(product) {
    setEditingProduct(product)
    setIsFormOpen(true)
  }

  function closeForm() {
    setIsFormOpen(false)
    setEditingProduct(null)
  }

  function handleSave(productData) {
    if (editingProduct) {
      updateProduct(productData)
    } else {
      addProduct(productData)
    }
    closeForm()
  }

  function handleConfirmDelete() {
    deleteProduct(productToDelete.id)
    setProductToDelete(null)
  }

  return (
    <div className="space-y-6">
      <PageHeader description={`Products with ${settings.lowStockLimit} or fewer items left are marked low stock.`}>
        <button type="button" onClick={openAddForm} className="btn-primary">
          <Plus size={16} />
          Add product
        </button>
      </PageHeader>

      <div className="flex flex-col gap-3 sm:flex-row">
        <SearchBar value={search} onChange={setSearch} placeholder="Search products" />

        <select
          value={categoryFilter}
          onChange={(event) => setCategoryFilter(event.target.value)}
          className="input sm:w-44"
          aria-label="Filter by category"
        >
          <option value="All">All categories</option>
          {productCategories.map((category) => (
            <option key={category}>{category}</option>
          ))}
        </select>

        <select
          value={stockFilter}
          onChange={(event) => setStockFilter(event.target.value)}
          className="input sm:w-44"
          aria-label="Filter by stock"
        >
          {stockFilters.map((filter) => (
            <option key={filter} value={filter}>
              {filter === 'All' ? 'All stock levels' : filter}
            </option>
          ))}
        </select>
      </div>

      <div className="card overflow-x-auto p-0">
        <table className="data-table">
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th className="text-right">Price</th>
              <th className="text-right">Stock</th>
              <th>Status</th>
              <th className="text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id}>
                <td className="font-medium">{product.name}</td>
                <td className="muted">{product.category}</td>
                <td className="text-right">{formatCurrency(product.price)}</td>
                <td className="text-right">{product.stock}</td>
                <td>
                  <StatusBadge status={getStockStatus(product.stock, settings.lowStockLimit)} />
                </td>
                <td>
                  <div className="flex justify-end gap-1">
                    <button
                      type="button"
                      onClick={() => openEditForm(product)}
                      className="icon-btn"
                      aria-label={`Edit ${product.name}`}
                    >
                      <Pencil size={16} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setProductToDelete(product)}
                      className="icon-btn hover:text-red-600 dark:hover:text-red-400"
                      aria-label={`Delete ${product.name}`}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}

            {filteredProducts.length === 0 && (
              <tr>
                <td colSpan={6} className="muted py-10 text-center">
                  No products match your search.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <p className="muted text-sm">
        Showing {filteredProducts.length} of {products.length} products
      </p>

      {isFormOpen && (
        <Modal title={editingProduct ? 'Edit product' : 'Add product'} onClose={closeForm}>
          <ProductForm product={editingProduct} onSave={handleSave} onCancel={closeForm} />
        </Modal>
      )}

      {productToDelete && (
        <ConfirmModal
          title="Delete product?"
          message={`${productToDelete.name} will be removed from your store. This can't be undone.`}
          onConfirm={handleConfirmDelete}
          onCancel={() => setProductToDelete(null)}
        />
      )}
    </div>
  )
}

export default Products