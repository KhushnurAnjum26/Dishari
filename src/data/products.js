// Starting list of products. Prices are in Taka (BDT).
// Stock status (in stock / low / out) is worked out from `stock`, so it isn't stored here.
const products = [
  { id: 1, name: 'Wireless Earbuds', category: 'Electronics', price: 2450, stock: 34 },
  { id: 2, name: 'Smart Watch', category: 'Electronics', price: 5200, stock: 8 },
  { id: 3, name: 'Power Bank 20000mAh', category: 'Electronics', price: 1850, stock: 0 },
  { id: 4, name: 'Bluetooth Speaker', category: 'Electronics', price: 3100, stock: 15 },
  { id: 5, name: 'Cotton Panjabi', category: 'Fashion', price: 1650, stock: 42 },
  { id: 6, name: 'Jamdani Saree', category: 'Fashion', price: 8500, stock: 5 },
  { id: 7, name: 'Leather Wallet', category: 'Fashion', price: 950, stock: 27 },
  { id: 8, name: 'Nakshi Kantha Cushion Cover', category: 'Home', price: 780, stock: 19 },
  { id: 9, name: 'Ceramic Dinner Set', category: 'Home', price: 4200, stock: 3 },
  { id: 10, name: 'Rice Cooker 1.8L', category: 'Home', price: 3650, stock: 12 },
  { id: 11, name: 'Bengali Cookbook', category: 'Books', price: 450, stock: 60 },
  { id: 12, name: 'Programming for Beginners', category: 'Books', price: 890, stock: 0 },
]

// The categories a product can belong to (used in filters and forms)
export const productCategories = ['Electronics', 'Fashion', 'Home', 'Books']

export default products