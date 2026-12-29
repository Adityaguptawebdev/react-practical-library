export default function Cart({ items, onChangeQuantity, onRemove }) {
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  if (items.length === 0) {
    return (
      <div>
        <h2>Cart</h2>
        <p>Cart is empty</p>
      </div>
    )
  }

  return (
    <div>
      <h2>Cart</h2>
      <ul>
        {items.map((item) => (
          <li key={item.id}>
            {item.name} - Rs. {item.price} x {item.quantity}{' '}
            <button onClick={() => onChangeQuantity(item.id, -1)}>-</button>
            <button onClick={() => onChangeQuantity(item.id, 1)}>+</button>
            <button onClick={() => onRemove(item.id)}>Remove</button>
          </li>
        ))}
      </ul>
      <h3>Total: Rs. {total}</h3>
    </div>
  )
}
