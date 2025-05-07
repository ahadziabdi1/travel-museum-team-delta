import React from "react";
import { Row, Col, Button, Form } from "react-bootstrap";
import SearchBar from "@common/searchBar/SearchBar";
import filterConfig from "@helper/DashboardFilterConfig";
import DropdownFilter from "@common/dropdownFilter/DropdownFilter";
import IconImage from "@/components/common/IconImage/IconImage";

export default function FilterSection({
  section,
  onSearch,
  onChange,
  onFilterChange,
  onClearFilters,
  onAddClick,
  filterValues,
  searchKey,
  addDisabled,
}) {
  const filters = filterConfig[section] || [];
  const hasFilters = filters.length > 0;

  return (
    <Row className="gx-3 gy-2 align-items-center mb-4">
      {hasFilters && (
        <>
          <Col xs="auto" className="d-flex align-items-center">
            <Form.Label className="mb-0 fw-semibold fs-5">
              Filter by:
            </Form.Label>
          </Col>

          {filters.map((f) => (
            <Col xs="auto" key={f.key} className="d-flex align-items-center">
              <DropdownFilter
                label={f.label}
                value={filterValues[f.key]}
                options={f.options}
                onChange={(v) => onFilterChange(f.key, v)}
              />
            </Col>
          ))}

          <Col xs="auto" className="d-flex align-items-center">
            <Button
              variant="outline-danger"
              className="filter-btn"
              onClick={onClearFilters}
              title="Clear filters"
            >
              <IconImage iconClass="x-lg" className="fs-5" />
            </Button>

          </Col>
        </>
      )}

      <Col xs="auto" md="auto" className="ms-auto">
        <SearchBar
          className="filter-search w-auto mx-0"
          key={searchKey}
          onSearch={onSearch}
          onChange={onChange}
          placeholder="Search"
        />
      </Col>

      <Col xs="auto" className="d-flex align-items-center">
        <Button
          variant="outline-brown"
          className="filter-btn"
          onClick={onAddClick}
          disabled={addDisabled}
          title="Add"
        >
          <IconImage iconClass="plus-lg" className="fs-5" />
        </Button>
      </Col>
    </Row>
  );
}
