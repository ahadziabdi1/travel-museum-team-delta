import React from "react";
import { Row, Col, Button } from "react-bootstrap";
import SearchBar from "@common/searchBar/SearchBar";
import filterConfig from "@helper/DashboardFilterConfig";
import FilterCard from "../filters/FilterCard/FilterCard";

const FilterSection = ({
  section,
  onSearch,
  onChange,
  onFilterChange,
  onClearFilters,
  onAddClick,
  filterValues,
  searchKey,
  addDisabled // ← add this
}) => {
  const filters = filterConfig[section] || [];

  return (
    <div className="wrapper mb-4">
      <Row className="gx-3 gy-3 align-items-stretch">
        {/* Search bar */}
        <Col xs={12} md={4}>
          <SearchBar
            key={searchKey} // ← ovo prisiljava SearchBar da se rerenderuje i izbriše tekst
            onSearch={onSearch}
            onChange={onChange}
            placeholder="Search"
          />

        </Col>

        {/* FilterCard if exists */}
        {filters.length > 0 && (
          <Col xs="auto">
            <FilterCard
              filters={filters}
              filterValues={filterValues}
              onFilterChange={onFilterChange}
              onClearFilters={onClearFilters}
            />
          </Col>
        )}

        {/* Spacer that pushes buttons to the right */}
        <Col className="d-none d-md-block" />

        {/* Buttons aligned to the far right */}
        <Col xs={12} md="auto" className="d-flex justify-content-end align-items-stretch gap-2">
          <Button
            variant="outline-brown"
            size="lg"
            className="px-4 py-2 h-100 text-decoration-none"
            onClick={onClearFilters}
          >
            Clear filters
          </Button>
          <Button
            variant="brown"
            size="lg"
            className="px-4 py-2 h-100"
            onClick={onAddClick}
            disabled={addDisabled}
          >
            Add
          </Button>
        </Col>
      </Row>
    </div>
  );
};

export default FilterSection;
