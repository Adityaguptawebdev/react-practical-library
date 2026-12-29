import { useState } from 'react'
import ProductList from './ProductList.jsx'
import Cart from './Cart.jsx'

const products = [
  { id: 1, name: 'Book', price: 200 },
  { id: 2, name: 'Pen', price: 20 },
  { id: 3, name: 'Bag', price: 900 },
]

export default function App() {
  const [cartItems, setCartItems] = useState([])

  function addToCart(product) {
    const alreadyInCart = cartItems.some((item) => item.id === product.id)

    if (alreadyInCart) {
      changeQuantity(product.id, 1)
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }])
    }
  }

  // change is +1 or -1. Items with quantity 0 are removed by filter.
  function changeQuantity(id, change) {
    setCartItems(
      cartItems
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + change } : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  function removeFromCart(id) {
    setCartItems(cartItems.filter((item) => item.id !== id))
  }

  return (
    <div>
      <h1>Shopping Cart</h1>
      <ProductList products={products} onAdd={addToCart} />
      <Cart items={cartItems} onChangeQuantity={changeQuantity} onRemove={removeFromCart} />
    </div>
  )
}
