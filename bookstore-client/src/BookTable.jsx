import { useEffect, useState } from 'react';

function BookTable() {
  const [books, setBooks] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [sortOrder, setSortOrder] = useState('asc');

  useEffect(() => {
    fetch('http://localhost:5252/api/books')
      .then(res => res.json())
      .then(data => setBooks(data));
  }, []);

  const sorted = [...books].sort((a, b) => {
    const cmp = a.title.localeCompare(b.title);
    return sortOrder === 'asc' ? cmp : -cmp;
  });

  const totalPages = Math.ceil(sorted.length / pageSize);
  const paginated = sorted.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  function handlePageSizeChange(e) {
    setPageSize(Number(e.target.value));
    setCurrentPage(1);
  }

  function handleSortToggle() {
    setSortOrder(prev => (prev === 'asc' ? 'desc' : 'asc'));
    setCurrentPage(1);
  }

  return (
    <div>
      <div className="d-flex align-items-center gap-3 mb-3">
        <label className="form-label mb-0">Results per page:</label>
        <select className="form-select w-auto" value={pageSize} onChange={handlePageSizeChange}>
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={25}>25</option>
        </select>
      </div>

      <table className="table table-striped table-bordered">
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
            </tr>
          ))}
        </tbody>
      </table>

      <div className="d-flex align-items-center gap-2">
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
          disabled={currentPage === 1}
        >
          Previous
        </button>
        <span>Page {currentPage} of {totalPages || 1}</span>
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
          disabled={currentPage === totalPages || totalPages === 0}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default BookTable;
