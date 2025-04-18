import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { selectSelectedTab } from "@features/ui/UISelectors";
import { selectUser, selectUserRole } from "@features/auth/AuthSelectors";
import { Container, Row, Col } from "react-bootstrap";

import TitleText from "@common/sectionTitle/SectionTitle";
import FilterSection from "./filters/FilterSection";
import Table from "./table/Table";
import PaginationComponent from "@common/PaginationComponent/PaginationComponent";
import LogisticsPage from "@/components/dashboard/workspace/logistics/logisticsSection/Logistics";
import UserForm from "./modifyForms/userForm/UserForm";


import { exhibitionsData, usersData } from "@/data/TableData";
import artistData from "@data/ArtistsData";
import paintings from "@data/PaintingsData";
import { museumsData } from "@/data/MuseumsData";
import { getTableConfig } from "@helper/PreprocessTableData";

const Workspace = () => {
  const selected = useSelector(selectSelectedTab);
  const user = useSelector(selectUser);
  const role = useSelector(selectUserRole);

  const [filters, setFilters] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const rawData = {
    exhibitions: exhibitionsData,
    users: usersData,
    artists: artistData,
    paintings: paintings,
    museums: museumsData,
  };

  const getConfig = () => {
    if (selected === "logistics") return { data: [] };
    return getTableConfig(
      selected,
      rawData[selected],
      role,
      user,
      rawData["exhibitions"]
    );
  };
  
  const { data } = getConfig();
  

  let filteredData = [...data];

  Object.entries(filters).forEach(([key, value]) => {
    if (!value || value === "all") return;

    if (key === "dateStatus" && selected === "exhibitions") {
      const today = new Date();
      filteredData = filteredData.filter((item) => {
        const start = new Date(item.start_date);
        const end = new Date(item.end_date);
        if (value === "past") return end < today;
        if (value === "ongoing") return start <= today && today <= end;
        if (value === "upcoming") return start > today;
        return true;
      });
    } else {
      filteredData = filteredData.filter((item) =>
        item[key]?.toString().toLowerCase().includes(value.toLowerCase())
      );
    }
  });

  if (searchQuery) {
    filteredData = filteredData.filter((item) =>
      Object.values(item).some((val) =>
        val?.toString().toLowerCase().includes(searchQuery.toLowerCase())
      )
    );
  }

  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedData = filteredData.slice(startIndex, startIndex + itemsPerPage);

  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleFilterChange = (key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleAddClick = () => {
    console.log("Add clicked for", selected);
  };

  useEffect(() => {
    setFilters({});
    setSearchQuery("");
    setCurrentPage(1);
  }, [selected]);

  return (
    <Container fluid className="py-4">
      <Row className="justify-content-center">
        <Col xs={12} lg={11} xl={10}>
          {selected === "logistics" ? (
            <LogisticsPage />
          ) : (
            <>
              <TitleText className="mb-4">{selected}</TitleText>

              <FilterSection
                section={selected}
                onSearch={handleSearch}
                onChange={handleSearch}
                filterValues={filters}
                onFilterChange={handleFilterChange}
                onAddClick={handleAddClick}
                searchPlaceholder="Search"
              />

              <div className="p-3 bg-white rounded shadow-sm overflow-auto">
                {selected === "logistics" ? (
                  <LogisticsPage />
                ) : (
                  <Table
                    flag={selected}
                    data={paginatedData}
                    role={role}
                    user={user}
                    filters={filters}
                    searchQuery={searchQuery}
                  />
                )}
              </div>

              <div className="d-flex justify-content-center mt-4">
                <PaginationComponent
                  totalPages={totalPages}
                  currentPage={currentPage}
                  setCurrentPage={setCurrentPage}
                />
              </div>
            </>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default Workspace;
