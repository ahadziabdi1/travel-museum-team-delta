import React from "react";
import { Pagination } from "react-bootstrap";
import { useMediaQuery } from "react-responsive";

const PaginationComponent = ({ totalPages, currentPage, setCurrentPage }) => {
    const isMobile = useMediaQuery({ maxWidth: 768 });
    if (totalPages <= 1) return null;

    const pageNumbers = [];
    const maxPagesToShow = isMobile ? 3 : 5;

    const addPage = (page) => {
        pageNumbers.push(
            <Pagination.Item
                key={page}
                active={page === currentPage}
                onClick={() => {
                    setCurrentPage(page);
                    window.scrollTo(0, 0);  
                }}
                className="btn-custom"
                size={isMobile ? "sm" : undefined}
            >
                {page}
            </Pagination.Item>
        );
    };

    const addEllipsis = (key) => {
        pageNumbers.push(
            <Pagination.Ellipsis
                key={key}
                className="btn-custom disabled"
                size={isMobile ? "sm" : undefined}
            />
        );
    };

    addPage(1);

    if (isMobile) {
        if (totalPages <= 2) {
            if (totalPages > 1) {
                addPage(totalPages);
            }
        } else {
            if (currentPage > 2 && currentPage < totalPages - 1) {
                addEllipsis("left-mobile");
                addPage(currentPage);
                addEllipsis("right-mobile");
            }
            else if (currentPage === 1) {
                addPage(2);
                addEllipsis("right-mobile");
            }
            else if (currentPage === totalPages) {
                addEllipsis("left-mobile");
                addPage(totalPages - 1);
            }
            else {
                if (currentPage === 2 && totalPages > 3) {
                    addEllipsis("right-mobile");
                } else if (currentPage === totalPages - 1 && totalPages > 3) {
                    addEllipsis("left-mobile");
                }
            }

            if (totalPages > 1) {
                addPage(totalPages);
            }
        }
    }
    else {
        if (totalPages <= maxPagesToShow) {
            for (let i = 2; i <= totalPages; i++) {
                addPage(i);
            }
        } else {
            let start = 2;
            let end = totalPages - 1;

            if (currentPage > 3) {
                addEllipsis("left-desktop");
                start = currentPage - 1;
            }

            if (currentPage < totalPages - 2) {
                end = currentPage + 1;
            }

            for (let i = start; i <= end; i++) {
                addPage(i);
            }

            if (currentPage < totalPages - 2) {
                addEllipsis("right-desktop");
            }

            addPage(totalPages);
        }
    }

    return (
        <Pagination className="paginationBtn justify-content-center flex-wrap">
            <Pagination.Prev
                className="btn-custom"
                size={isMobile ? "sm" : undefined}
                disabled={currentPage === 1}
                onClick={() => {
                    setCurrentPage((prev) => Math.max(prev - 1, 1));
                    window.scrollTo(0, 0);  // Scroll to the top of the page
                }}
            />
            {pageNumbers}
            <Pagination.Next
                className="btn-custom"
                size={isMobile ? "sm" : undefined}
                disabled={currentPage === totalPages}
                onClick={() => {
                    setCurrentPage((prev) => Math.min(prev + 1, totalPages));
                    window.scrollTo(0, 0);  // Scroll to the top of the page
                }}
            />
        </Pagination>
    );
};

export default PaginationComponent;
