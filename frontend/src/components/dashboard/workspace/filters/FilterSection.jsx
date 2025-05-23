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
  hideSearch = false,
  showAdd = true,
}) {
  const filters = filterConfig[section] || [];
  const hasFilters = filters.length > 0;
  const isLogistics = section === "logistics";

  const [dynamicOptions, setDynamicOptions] = useState({});

  useEffect(() => {
    const fs = filterConfig[section] || [];
    fs.forEach((f) => {
      if (typeof f.optionsFetcher === "function") {
        f.optionsFetcher().then((opts) => {
          setDynamicOptions((prev) => ({ ...prev, [f.key]: opts }));
        });
      }
    });
    return () => setDynamicOptions({});
  }, [section]);

  return (
    <Row className="gx-3 gy-2 align-items-center mb-4">
      <Col className="d-flex flex-wrap align-items-center">
        {hasFilters && (
          <>
            <Form.Label className="mb-0 fw-semibold fs-5 me-3">
              Filter by:
            </Form.Label>

            {filters.map((f) => {
              const opts = dynamicOptions[f.key] ?? f.options ?? [];
              return (
                <div key={f.key} className="me-2 mb-2">
                  <DropdownFilter
                    label={f.label}
                    value={filterValues[f.key]}
                    options={opts}
                    onChange={(v) => onFilterChange(f.key, v)}
                  />
                </div>
              );
            })}

            <div className="me-3 mb-2">
              <Button
                variant="outline-danger"
                className="filter-btn"
                onClick={onClearFilters}
                title="Clear filters"
              >
                <IconImage iconClass="x-lg" className="fs-5" />
              </Button>
            </div>
          </>
        )}

        {!hideSearch && (
          <div className="ms-auto me-3 mb-2">
            <SearchBar
              className="filter-search w-auto mx-0"
              value={searchKey}
              onSearch={onSearch}
              onChange={onChange}
              placeholder="Search"
            />
          </div>
        )}

        {showAdd && (
          <div className={`mb-2 ${isLogistics ? "ms-auto" : ""}`}>
            <Button
              variant="outline-brown"
              className="filter-btn"
              onClick={onAddClick}
              disabled={addDisabled}
              title="Add"
            >
              <IconImage iconClass="plus-lg" className="fs-5" />
            </Button>
          </div>
        )}
      </Col>
    </Row>
  );
}
