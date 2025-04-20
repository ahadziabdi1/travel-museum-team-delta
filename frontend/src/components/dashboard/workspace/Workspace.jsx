import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import {
  selectSelectedTab,
  selectFormVisible,
  selectFormType,
  selectSelectedEntity,
  selectFormReadOnly
} from "@features/ui/UISelectors";
import { openForm, closeForm } from "@features/ui/UISlice";
import { selectUser, selectUserRole } from "@features/auth/AuthSelectors";

import { getTableConfig } from "@helper/PreprocessTableData";

import { Container, Row, Col } from "react-bootstrap";

import TitleText from "@common/sectionTitle/SectionTitle";
import FilterSection from "./filters/FilterSection";
import Table from "./table/Table";
import PaginationComponent from "@common/PaginationComponent/PaginationComponent";
import LogisticsPage from "@/components/dashboard/workspace/logistics/logisticsSection/Logistics";
import UserForm from "./modifyForms/userForm/UserForm";

import { getAllUsers, createUser, updateUser } from "@/api/UserApi";

import { io } from "socket.io-client";

const Workspace = () => {
  const dispatch = useDispatch();

  const selected = useSelector(selectSelectedTab);
  const user = useSelector(selectUser);
  const role = useSelector(selectUserRole);
  const formVisible = useSelector(selectFormVisible);
  const formType = useSelector(selectFormType);
  const selectedEntity = useSelector(selectSelectedEntity);
  const readOnly = useSelector(selectFormReadOnly);

  const [filters, setFilters] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [backendUsers, setBackendUsers] = useState([]);

  const rawData = {
    exhibitions: [],
    users: backendUsers,
    artists: [],
    paintings: [],
    museums: [],
  };
  useEffect(() => {
    getAllUsers()
      .then((res) => setBackendUsers(res.data))
      .catch(() => toast.error("Failed to fetch users"));
  }, []);

  const getConfig = () => {
    if (selected === "logistics") return { data: [] };
    return getTableConfig(selected, rawData[selected], role, user, rawData["exhibitions"]);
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
      Object.values(item).some((val) => val?.toString().toLowerCase().includes(searchQuery.toLowerCase()))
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
    dispatch(openForm({ formType: selected, data: null }));
  };

  const handleSaveUser = (formData) => {
    const isEdit = !!selectedEntity?.user_id;

    const apiCall = isEdit
      ? () => updateUser(selectedEntity.user_id, formData)
      : () => createUser(formData);

    return apiCall()
      .then((res) => {
        const updatedUser = res.data;
        dispatch(closeForm());
        setBackendUsers((prev) => {
          if (isEdit) {
            return prev.map((u) => (u.user_id === updatedUser.user_id ? updatedUser : u));
          } else {
            return [...prev, updatedUser];
          }
        });
      })
      .catch((err) => {
        throw err;
      });
  };



  useEffect(() => {
    setFilters({});
    setSearchQuery("");
    setCurrentPage(1);
    dispatch(closeForm());
  }, [selected, dispatch]);

  return (
    <Container fluid className="py-4">
      <Row className="justify-content-center">
        <Col xs={12} lg={11} xl={10}>
          {selected === "logistics" ? (
            <LogisticsPage />
          ) : (
            <>
              <TitleText className="mb-4">{selected}</TitleText>

              {formVisible && selected === "users" && formType === "users" && (
                <UserForm
                  defaultValues={selectedEntity || {}}
                  onSave={handleSaveUser}
                  onCancel={() => dispatch(closeForm())}
                  readOnly={readOnly}
                />
              )}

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
                  onEdit={(user) => dispatch(openForm({ formType: selected, data: user, readOnly: false }))}
                  onBlock={(updatedUser) => {
                    setBackendUsers((prev) =>
                      prev.map((u) => (u.user_id === updatedUser.user_id ? updatedUser : u))
                    );
                  }}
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
