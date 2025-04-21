import React from "react";
import { Row, Col, Dropdown, Stack, Button } from "react-bootstrap";
import SearchBar from "@common/searchBar/SearchBar";
import filterConfig from "@helper/DashboardFilterConfig";
import styles from "./FilterSection.module.css";

const FilterSection = ({
  section,
  onSearch,
  onChange,
  onFilterChange,
  onAddClick,
  filterValues,
  addDisabled = false, 
}) => {
  const filters = filterConfig[section] || [];
  const shouldShowFilters = filters.length > 0;

  return (
    <div className="mb-4">
      <Row className="g-3 align-items-stretch">
        <Col lg={4}>
          <SearchBar
            key={section}
            onSearch={onSearch}
            onChange={onChange}
            placeholder="Search"
          />
        </Col>

        <Col className="d-flex align-items-center">
          <Stack direction="horizontal" gap={3} className="w-100">
            {shouldShowFilters && (
              <div className={`filter-card d-flex align-items-center flex-wrap px-3 py-2 ${styles["filter-card"]}`}>
                <span className={`me-3 ${styles["filter-label"]}`}>Filter by:</span>
                {filters.map((filter) => (
                  <Dropdown
                    key={filter.key}
                    onSelect={(val) => onFilterChange(filter.key, val)}
                    className="me-2"
                  >
                    <Dropdown.Toggle className={styles.dropdownToggle}>
                      {filterValues[filter.key]
                        ? filter.options.find((opt) => opt.value === filterValues[filter.key])?.label
                        : filter.label}
                    </Dropdown.Toggle>
                    <Dropdown.Menu className={styles.dropdownMenu}>
                      {filter.options.map((opt) => (
                        <Dropdown.Item key={opt.value} eventKey={opt.value}>
                          {opt.label}
                        </Dropdown.Item>
                      ))}
                    </Dropdown.Menu>
                  </Dropdown>
                ))}
              </div>
            )}

            <Button
              size="lg"
              className="ms-auto btn-accent"
              onClick={onAddClick}
              disabled={addDisabled}
            >
              Add
            </Button>

          </Stack>
        </Col>
      </Row>
    </div>
  );
};

export default FilterSection;
