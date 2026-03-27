import { useEffect, useState } from 'react';

function BookTable({ addToCart, cart, cartTotal, cartItemCount, goToCart, initialPage, initialCategory, onNavigationChange }) {
  const [books, setBooks] = useState([]);
  const [categories, setCategories] = useState([]);
  const [currentPage, setCurrentPage] = useState(initialPage || 1);
  const [pageSize, setPageSize] = useState(5);
  const [sortOrder, setSortOrder] = useState('asc');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || '');

  useEffect(() => {
    fetch('http://localhost:5252/api/books')
      .then(res => res.json())
      .then(data => setBooks(data));
    fetch('http://localhost:5252/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data));
  }, []);

  const filtered = selectedCategory
    ? books.filter(b => b.category === selectedCategory)
    : books;

  const sorted = [...filtered].sort((a, b) => {
    const cmp = a.title.localeCompare(b.title);
    return sortOrder === 'asc' ? cmp : -cmp;
  });

  const totalPages = Math.ceil(sorted.length / pageSize);
  const paginated = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  function handlePageSizeChange(e) {
    setPageSize(Number(e.target.value));
    setCurrentPage(1);
    onNavigationChange(1, selectedCategory);
  }

  function handleSortToggle() {
    setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
    setCurrentPage(1);
    onNavigationChange(1, selectedCategory);
  }

  function handleCategoryChange(category) {
    setSelectedCategory(category);
    setCurrentPage(1);
    onNavigationChange(1, category);
  }

  function handlePageChange(page) {
    setCurrentPage(page);
    onNavigationChange(page, selectedCategory);
  }

  return (
    <div>
      <div className="row mb-4">
        <div className="col-md-8">
          {/* Category filter buttons using Bootstrap button group */}
          <div className="btn-group flex-wrap" role="group">
            <button
              className={`btn ${selectedCategory === '' ? 'btn-primary' : 'btn-outline-primary'}`}
              onClick={() => handleCategoryChange('')}
            >
              All
            </button>
            {categories.map(cat => (
              <button
                key={cat}
                className={`btn ${selectedCategory === cat ? 'btn-primary' : 'btn-outline-primary'}`}
                onClick={() => handleCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
        <div className="col-md-4">
          {/* Cart summary card */}
          {cartItemCount > 0 && (
            <div className="card border-success">
              <div className="card-body p-2">
                <h6 className="card-title mb-1">
                  Cart Summary
                  <span className="badge bg-success ms-2">{cartItemCount} items</span>
                </h6>
                <p className="card-text mb-1">Total: <strong>${cartTotal.toFixed(2)}</strong></p>
                <button className="btn btn-success btn-sm" onClick={goToCart}>
                  View Cart
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="row mb-3">
        <div className="col">
          <div className="d-flex align-items-center gap-3">
            <label className="form-label mb-0">Results per page:</label>
            <select className="form-select w-auto" value={pageSize} onChange={handlePageSizeChange}>
              <option value={5}>5</option>
              <option value={10}>10</option>
              <option value={25}>25</option>
            </select>
            <span className="text-muted">
              Showing {sorted.length} book{sorted.length !== 1 ? 's' : ''}
              {selectedCategory && ` in "${selectedCategory}"`}
            </span>
          </div>
        </div>
      </div>

      <div className="row">
        <div className="col-12">
          <table className="table table-striped table-bordered table-hover">
            <thead className="table-dark">
              <tr>
                <th>
                  <button className="btn btn-sm btn-outline-light" onClick={handleSortToggle}>
                    Title {sortOrder === 'asc' ? '▲' : '▼'}
                  </button>
                </th>
                <th>Author</th>
                <th>Publisher</th>
                <th>ISBN</th>
                <th>Classification</th>
                <th>Category</th>
                <th>Pages</th>
                <th>Price</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map(book => (
                <tr key={book.bookID}>
                  <td>{book.title}</td>
                  <td>{book.author}</td>
                  <td>{book.publisher}</td>
                  <td>{book.isbn}</td>
                  <td>{book.classification}</td>
                  <td>{book.category}</td>
                  <td>{book.pageCount}</td>
                  <td>${book.price.toFixed(2)}</td>
                  <td>
                    <button
                      className="btn btn-sm btn-outline-success"
                      onClick={() => addToCart(book)}
                    >
                      Add to Cart
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="d-flex align-items-center gap-2">
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
          <button
            key={page}
            className={`btn btn-sm ${page === currentPage ? 'btn-primary' : 'btn-outline-secondary'}`}
            onClick={() => handlePageChange(page)}
          >
            {page}
          </button>
        ))}
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage === totalPages || totalPages === 0}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default BookTable;
