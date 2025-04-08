import React from "react";

const FilterHeader = ({ children }) => {
    return (
        <div className="w-100">
            <div className="d-flex align-items-center gap-2 flex-wrap">
                {children}
            </div>
        </div>
    );
};

export default FilterHeader;
