import { useState } from 'react'

const products = [
  { id: 1, name: 'Laptop', category: 'Electronics', price: 50000 },
  { id: 2, name: 'Shirt', category: 'Clothing', price: 800 },
  { id: 3, name: 'Mobile', category: 'Electronics', price: 20000 },
  { id: 4, name: 'Jeans', category: 'Clothing', price: 1500 },
  { id: 5, name: 'Novel', category: 'Books', price: 300 },
]

export default function App() {
  const [category, setCategory] = useState('All')
  const [sortBy, setSortBy] = useState('none')

  const filteredProducts = products.filter(
    (product) => category === 'All' || product.category === category
  )

  // sort() changes the original array, so sort a copy
  const sortedProducts = [...filteredProducts]
  if (sortBy === 'low') sortedProducts.sort((a, b) => a.price - b.price)
  if (sortBy === 'high') sortedProducts.sort((a, b) => b.price - a.price)
  if (sortBy === 'name') sortedProducts.sort((a, b) => a.name.localeCompare(b.name))

  return (
    <div>
      <h1>Filter and Sort</h1>
      <label>
        Category:{' '}
        <select value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="All">All</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Books">Books</option>
        </select>
      </label>{' '}
      <label>
        Sort by:{' '}
        <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
          <option value="none">None</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
          <option value="name">Name: A to Z</option>
        </select>
      </label>

      <ul>
        {sortedProducts.map((product) => (
          <li key={product.id}>
            {product.name} - {product.category} - Rs. {product.price}
          </li>
        ))}
      </ul>
    </div>
  )
}
