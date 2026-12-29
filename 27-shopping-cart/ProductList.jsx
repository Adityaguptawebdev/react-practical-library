export default function ProductList({ products, onAdd }) {
  return (
    <div>
      <h2>Products</h2>
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            {product.name} - Rs. {product.price}{' '}
            <button onClick={() => onAdd(product)}>Add to cart</button>
          </li>
        ))}
      </ul>
    </div>
  )
}
