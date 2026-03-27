function CartPage({ cart, cartTotal, updateQuantity, removeFromCart, continueShopping }) {
  if (cart.length === 0) {
    return (
      <div className="text-center my-5">
        <h2>Your Cart is Empty</h2>
        <p className="text-muted">Add some books to get started!</p>
        <button className="btn btn-primary" onClick={continueShopping}>
          Continue Shopping
        </button>
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-3">Shopping Cart</h2>
      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>Title</th>
            <th>Price</th>
            <th style={{ width: '130px' }}>Quantity</th>
            <th>Subtotal</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {cart.map(item => (
            <tr key={item.bookID}>
              <td>{item.title}</td>
              <td>${item.price.toFixed(2)}</td>
              <td>
                <div className="input-group input-group-sm">
                  <button
                    className="btn btn-outline-secondary"
                    onClick={() => updateQuantity(item.bookID, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span className="input-group-text">{item.quantity}</span>
                  <button
                    className="btn btn-outline-secondary"
                    onClick={() => updateQuantity(item.bookID, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>
              </td>
              <td>${(item.price * item.quantity).toFixed(2)}</td>
              <td>
                <button
                  className="btn btn-sm btn-outline-danger"
                  onClick={() => removeFromCart(item.bookID)}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr className="table-success fw-bold">
            <td colSpan="3" className="text-end">Total:</td>
            <td>${cartTotal.toFixed(2)}</td>
            <td></td>
          </tr>
        </tfoot>
      </table>
      <button className="btn btn-primary" onClick={continueShopping}>
        Continue Shopping
      </button>
    </div>
  );
}

export default CartPage;
