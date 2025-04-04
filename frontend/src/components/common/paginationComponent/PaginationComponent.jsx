import React from "react";
import { Pagination } from "react-bootstrap";

const PaginationComponent = ({ totalPages, currentPage, setCurrentPage }) => {
    if (totalPages <= 1) return null;

    const pageNumbers = [];
    const maxPagesToShow = 5;

    const addPage = (page) => {
        pageNumbers.push(
            <Pagination.Item
                key={page}
                active={page === currentPage}
                onClick={() => setCurrentPage(page)}
                className="btn-custom"
            >
                {page}
            </Pagination.Item>
        );
    };

    const addEllipsis = (key) => {
        pageNumbers.push(
            <Pagination.Ellipsis key={key} className="btn-custom disabled" />
        );
    };

    // If total pages <= maxPagesToShow, show all
    if (totalPages <= maxPagesToShow) {
        for (let i = 1; i <= totalPages; i++) {
            addPage(i);
        }
    } else {
        addPage(1); // First page always

        if (currentPage > 3) {
            addEllipsis("start-ellipsis");
        }

        const start = Math.max(2, currentPage - 1);
        const end = Math.min(totalPages - 1, currentPage + 1);

        for (let i = start; i <= end; i++) {
            addPage(i);
        }

        if (currentPage < totalPages - 2) {
            addEllipsis("end-ellipsis");
        }

        addPage(totalPages); // Last page always
    }

    return (
        <Pagination className="paginationBtn">
            <Pagination.Prev
                className="btn-custom"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
            />
            {pageNumbers}
            <Pagination.Next
                className="btn-custom"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
            />
        </Pagination>
    );
};

export default PaginationComponent;
