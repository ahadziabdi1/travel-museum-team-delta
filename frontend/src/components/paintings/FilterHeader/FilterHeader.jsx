import React from "react";
const FilterHeader = ({ children }) => {
    return (
        <div className="filter-header">
            <div className="filter-controls-row">
                {children}
            </div>
        </div>
    );
};


export default FilterHeader;
