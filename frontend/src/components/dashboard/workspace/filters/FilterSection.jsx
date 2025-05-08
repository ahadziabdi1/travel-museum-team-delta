// src/components/dashboard/workspace/filters/FilterSection.jsx
import React, { useState, useEffect } from "react";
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
  // static config for render
  const filters = filterConfig[section] || [];
  const hasFilters = filters.length > 0;

  // dynamic store for any fetched options
  const [dynamicOptions, setDynamicOptions] = useState({});

  // run fetchers whenever `section` changes
  useEffect(() => {
    // recompute filters here so we don't close over the outer `filters`
    const fs = filterConfig[section] || [];
    fs.forEach((f) => {
      if (typeof f.optionsFetcher === "function") {
        f.optionsFetcher().then((opts) => {
          setDynamicOptions((prev) => ({ ...prev, [f.key]: opts }));
        });
      }
    });
    // clear old dynamicOptions on section switch
    return () => setDynamicOptions({});
  }, [section]);  // ← only `section` listed, no ESLint warning

  return (
    <Row className="gx-3 gy-2 align-items-center mb-4">
      {hasFilters && (
        <>
          <Col xs="auto" className="d-flex align-items-center">
            <Form.Label className="mb-0 fw-semibold fs-5">
              Filter by:
            </Form.Label>
          </Col>

          {filters.map((f) => {
            // use fetched if available, otherwise static, or empty array
            const opts = dynamicOptions[f.key] ?? f.options ?? [];
            return (
              <Col
                xs="auto"
                key={f.key}
                className="d-flex align-items-center"
              >
                <DropdownFilter
                  label={f.label}
                  value={filterValues[f.key]}
                  options={opts}
                  onChange={(v) => onFilterChange(f.key, v)}
                />
              </Col>
            );
          })}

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
