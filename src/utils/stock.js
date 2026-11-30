// Works out a product's stock status from how many are left.
// lowStockLimit comes from Settings (10 by default).
export function getStockStatus(stock, lowStockLimit) {
  if (stock === 0) {
    return 'Out of stock'
  }
  if (stock <= lowStockLimit) {
    return 'Low stock'
  }
  return 'In stock'
}