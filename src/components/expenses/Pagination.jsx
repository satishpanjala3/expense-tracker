const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  return (
    <div className="flex items-center justify-between mt-6">

      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="px-4 py-2 rounded-lg bg-slate-200 disabled:opacity-50"
      >
        Previous
      </button>

      <div className="flex gap-2">

        {Array.from(
          { length: totalPages },
          (_, index) => (

            <button
              key={index}
              onClick={() => onPageChange(index + 1)}
              className={`w-10 h-10 rounded-lg ${
                currentPage === index + 1
                  ? "bg-blue-600 text-white"
                  : "bg-slate-200"
              }`}
            >
              {index + 1}
            </button>

          )
        )}

      </div>

      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="px-4 py-2 rounded-lg bg-slate-200 disabled:opacity-50"
      >
        Next
      </button>

    </div>
  );
};

export default Pagination;