import { useState } from 'react';
import BookTable from './BookTable';
import CartPage from './CartPage';

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [lastPage, setLastPage] = useState(1);
  const [lastCategory, setLastCategory] = useState('');

  function addToCart(book) {
    setCart(prev => {
      const existing = prev.find(item => item.bookID === book.bookID);
      if (existing) {
        return prev.map(item =>
          item.bookID === book.bookID
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...book, quantity: 1 }];
    });
  }

  function removeFromCart(bookID) {
    setCart(prev => prev.filter(item => item.bookID !== bookID));
  }

  function updateQuantity(bookID, quantity) {
    if (quantity < 1) {
      removeFromCart(bookID);
      return;
    }
    setCart(prev =>
      prev.map(item =>
        item.bookID === bookID ? { ...item, quantity } : item
      )
    );
  }

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function onNavigationChange(page, category) {
    setLastPage(page);
    setLastCategory(category);
  }

  function goToCart() {
    setShowCart(true);
  }

  function continueShopping() {
    setShowCart(false);
  }

  return (
    <div className="container my-4">
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark rounded mb-4 px-3">
        <span className="navbar-brand">Online Bookstore</span>
        <button
          className="btn btn-outline-light ms-auto position-relative"
          onClick={goToCart}
        >
          Cart
          {cartItemCount > 0 && (
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              {cartItemCount}
            </span>
          )}
        </button>
      </nav>

      {showCart ? (
        <CartPage
          cart={cart}
          cartTotal={cartTotal}
          updateQuantity={updateQuantity}
          removeFromCart={removeFromCart}
          continueShopping={continueShopping}
        />
      ) : (
        <BookTable
          addToCart={addToCart}
          cart={cart}
          cartTotal={cartTotal}
          cartItemCount={cartItemCount}
          goToCart={goToCart}
          initialPage={lastPage}
          initialCategory={lastCategory}
          onNavigationChange={onNavigationChange}
        />
      )}
    </div>
  );
}

export default App;
