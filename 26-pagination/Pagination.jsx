export default function Pagination({ currentPage, totalPages, onPageChange }) {
  // [1, 2, 3 ... totalPages]
  const pageNumbers = Array.from({ length: totalPages }, (_, index) => index + 1)

  return (
    <div>
      <button disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)}>
        Previous
      </button>

      {pageNumbers.map((page) => (
        <button key={page} disabled={page === currentPage} onClick={() => onPageChange(page)}>
          {page}
        </button>
      ))}

      <button disabled={currentPage === totalPages} onClick={() => onPageChange(currentPage + 1)}>
        Next
      </button>
      <p>
        Page {currentPage} of {totalPages}
      </p>
    </div>
  )
}
