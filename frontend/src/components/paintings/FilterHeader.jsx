import React from "react";
import { BsPalette } from "react-icons/bs";

const FilterHeader = ({
    title = "Paintings",
    icon: Icon = BsPalette,
    children, 
}) => {
    return (
        <div className="filter-header">
            <div className="filter-controls-row">
                {children}
            </div>
        </div>
    );
};

export default FilterHeader;
