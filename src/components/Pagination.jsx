import React from "react"

export default function Pagination({ currentPage, totalPages, onPageChange }) {
return (
<div className="flex justify-center mt-4 space-x-2">
<button className="px-3 py-1 bg-gray-200" disabled={currentPage === 1} onClick={() => onPageChange(currentPage - 1)}>Prev</button>
<span className="px-3 py-1">{currentPage} / {totalPages}</span>
<button className="px-3 py-1 bg-gray-200" disabled={currentPage === totalPages} onClick={() => onPageChange(currentPage + 1)}>Next</button>
</div>
);
}