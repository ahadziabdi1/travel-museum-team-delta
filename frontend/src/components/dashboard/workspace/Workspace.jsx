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

import { Container, Row, Col } from "react-bootstrap";

import TitleText from "@common/sectionTitle/SectionTitle";
import FilterSection from "./filters/FilterSection";
import Table from "./table/Table";
import PaginationComponent from "@common/PaginationComponent/PaginationComponent";
import LogisticsPage from "@/components/dashboard/workspace/logistics/logisticsSection/Logistics";
import UserForm from "./modifyForms/userForm/UserForm";

import { getUsers, createUser, updateUser } from "@/api/UserApi";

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
  const itemsPerPage = 10;

  // pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [totalUsers, setTotalUsers] = useState(0);
  const [backendUsers, setBackendUsers] = useState([]);

  // fetch page on mount and when currentPage changes
  useEffect(() => {
    fetchPage(currentPage);
  }, [currentPage]);


  const handleSearch = (query) => {
    setSearchQuery(query);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setSearchQuery(""); // resetiraj search bar
    setFilters({});     // resetiraj sve comboboxe

    // automatski pozovi backend sa praznim filterima
    fetchPage(1);        // po želji resetuj na prvu stranicu
  };


  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const handleAddClick = () => {
    dispatch(openForm({ formType: selected, data: null }));
  };
  const fetchPage = (page) => {
    getUsers(page, itemsPerPage)
      .then(res => {
        setBackendUsers(res.data.users);
        setTotalUsers(res.data.total);
      })
      .catch(() => toast.error("Failed to fetch users"));
  };


  const handleSaveUser = (formData) => {
    const isEdit = !!selectedEntity?.user_id;
    const apiCall = isEdit
      ? () => updateUser(selectedEntity.user_id, formData)
      : () => createUser(formData);

    return apiCall()
      .then(res => {
        const saved = res.data;
        dispatch(closeForm());

        if (!isEdit) {
          // old optimistic prepend
          if (currentPage === 1) {
            setBackendUsers(prev => [saved, ...prev.slice(0, itemsPerPage - 1)]);
          } else {
            setCurrentPage(1);
          }
          setTotalUsers(prev => prev + 1);
          setCurrentPage(1);
          fetchPage(1);
        } else {
          // editing: update in place
          setBackendUsers(prev =>
            prev.map(u => u.user_id === saved.user_id ? saved : u)
          );
        }
      })
      .catch(err => { throw err; });
  };


  // prepare data for table (simple client‐side filter & search on current page)
  let displayData = [...backendUsers];
  // apply filters (if any)
  Object.entries(filters).forEach(([key, value]) => {
    if (!value || value === "all") return;
    displayData = displayData.filter(item =>
      item[key]?.toString().toLowerCase().includes(value.toLowerCase())
    );
  });
  // apply search
  if (searchQuery) {
    displayData = displayData.filter(item =>
      Object.values(item).some(val =>
        val?.toString().toLowerCase().includes(searchQuery.toLowerCase())
      )
    );
  }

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
                filterValues={filters}
                onFilterChange={handleFilterChange}
                onAddClick={handleAddClick}
                onClearFilters={handleClearFilters} 
                addDisabled={formVisible}
                searchPlaceholder="Search"
              />


              <div className="p-3 bg-white rounded shadow-sm overflow-auto">
                {selected === "logistics" ? (
                  <LogisticsPage />
                ) : (
                  <Table
                    flag={selected}
                    data={displayData}
                    actionsDisabled={formVisible}
                    role={role}
                    user={user}
                    onEdit={row =>
                      dispatch(openForm({ formType: selected, data: row, readOnly: false }))
                    }
                    onBlock={updated =>
                      setBackendUsers(prev =>
                        prev.map(u => u.user_id === updated.user_id ? updated : u)
                      )
                    }
                  />
                )}
              </div>

              <div className="d-flex justify-content-center mt-4">
                <PaginationComponent
                  totalPages={Math.ceil(totalUsers / itemsPerPage)}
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
