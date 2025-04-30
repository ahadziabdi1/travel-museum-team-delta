import React, { useEffect, useState, useCallback } from "react";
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
import {
  selectUser,
  selectUserRole,
  selectMuseumId
} from "@features/auth/AuthSelectors";

// Components
import { Container, Row, Col } from "react-bootstrap";
import TitleText from "@common/sectionTitle/SectionTitle";
import DashboardOverview from "./dashboardOverview/DashboardOverview";
import FilterSection from "./filters/FilterSection";
import Table from "./table/Table";
import PaginationComponent from "@common/PaginationComponent/PaginationComponent";
import LogisticsPage from "@/components/dashboard/workspace/logistics/logisticsSection/Logistics";
import UserForm from "./modifyForms/userform/UserForm";
import MuseumForm from "./modifyForms/museumform/MuseumForm";

// API
import { getUsers, createUser, updateUser } from "@/api/UserApi";
import { getMuseums, createMuseum, updateMuseum } from "@/api/MuseumApi";

const Workspace = () => {
  const dispatch = useDispatch();
  const selected = useSelector(selectSelectedTab);
  const user = useSelector(selectUser);
  const role = useSelector(selectUserRole);
  const museumId = useSelector(selectMuseumId);
  const formVisible = useSelector(selectFormVisible);
  const formType = useSelector(selectFormType);
  const selectedEntity = useSelector(selectSelectedEntity);
  const readOnly = useSelector(selectFormReadOnly);

  const [filters, setFilters] = useState({});
  const [searchQuery, setSearchQuery] = useState("");
  const [searchKey, setSearchKey] = useState(Date.now());

  const itemsPerPage = 10;
  const [currentPage, setCurrentPage] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [rows, setRows] = useState([]);

  useEffect(() => {
    dispatch(closeForm());
  }, [selected, dispatch]);
  const fetchPage = useCallback(
    (page) => {
      if (selected === "users") {
        getUsers(page, itemsPerPage, { ...filters, search: searchQuery })
          .then((res) => {
            const { users, total } = res.data.data;
            setRows(users);
            setTotalItems(total);
          })
          .catch(() => toast.error("Failed to fetch users"));
      } else if (selected === "museums") {
        getMuseums(1, 9999, searchQuery)
          .then((res) => {
            // — filter only if you’re a curator
            const allMuseums =
              role === "curator"
                ? res.data.filter(
                  m => String(m.museum_id) === String(museumId)
                )
                : res.data;

            // — then paginate and set state as before
            const start = (page - 1) * itemsPerPage;
            setRows(allMuseums.slice(start, start + itemsPerPage));
            setTotalItems(allMuseums.length);
          })
          .catch(() => toast.error("Failed to fetch museums"));
      }
    },
    [selected, filters, searchQuery, role, museumId, itemsPerPage]);

  useEffect(() => {
    fetchPage(currentPage);
  }, [selected, currentPage, fetchPage]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selected, filters, searchQuery]);

  const handleSave = (formData) => {
    if (selected === "users") {
      const isEdit = !!selectedEntity?.user_id;
      const apiCall = isEdit
        ? () => updateUser(selectedEntity.user_id, formData)
        : () => createUser(formData);

      return apiCall()
        .then(() => {
          dispatch(closeForm());
          if (!isEdit) setCurrentPage(1);
          fetchPage(isEdit ? currentPage : 1);
        })
        .catch((err) => {
          throw err;
        });
    } else if (selected === "museums") {
      const isEdit = !!selectedEntity?.museum_id;
      const apiCall = isEdit
        ? () => updateMuseum(selectedEntity.museum_id, formData)
        : () => createMuseum(formData);

      return apiCall()
        .then(() => {
          dispatch(closeForm());
          if (!isEdit) setCurrentPage(1);
          fetchPage(isEdit ? currentPage : 1);
        })
        .catch((err) => {
          throw err;
        });
    }
  };

  const handleAddClick = () => {
    if (selected === "museums" && role === "curator") {
      toast.error("Curators are not allowed to add museums.");
      return;
    }
    dispatch(openForm({ formType: selected, data: null }));
  };

  return (
    <Container fluid className="py-4">
      <Row className="justify-content-center">
        <Col xs={12} lg={11} xl={10}>
          {selected === "logistics" ? (
            <LogisticsPage />
          ) : selected === "dashboard" ? (
            <DashboardOverview role={role} user={user} />
          ) : (
            <>
              <TitleText className="mb-4">{selected}</TitleText>

              {formVisible && selected === "users" && formType === "users" && (
                <UserForm
                  defaultValues={selectedEntity || {}}
                  onSave={handleSave}
                  onCancel={() => dispatch(closeForm())}
                  readOnly={readOnly}
                />
              )}
              {formVisible && selected === "museums" && formType === "museums" && (
                <MuseumForm
                  defaultValues={selectedEntity || {}}
                  onSave={handleSave}
                  onCancel={() => dispatch(closeForm())}
                  readOnly={readOnly}
                />
              )}

              <FilterSection
                section={selected}
                onSearch={(q) => setSearchQuery(q)}
                onChange={(q) => setSearchQuery(q)}
                onClearFilters={() => {
                  setFilters({});
                  setSearchQuery("");
                  setSearchKey(Date.now());
                }}
                onFilterChange={(k, v) =>
                  setFilters((prev) => ({ ...prev, [k]: v }))
                }
                onAddClick={handleAddClick}
                filterValues={filters}
                searchKey={searchKey}
                addDisabled={
                  (formVisible && formType === selected) ||
                  (selected === "museums" && role === "curator")
                }
                searchPlaceholder="Search…"
              />

              <div className="p-3 bg-white rounded shadow-sm overflow-auto">
                <Table
                  flag={selected}
                  data={rows}
                  actionsDisabled={formVisible}
                  role={role}
                  user={user}
                  onEdit={(row) =>
                    dispatch(
                      openForm({ formType: selected, data: row, readOnly: false })
                    )
                  } //workspace tabela koja će nadograditi table.jsx, kompleksnija logika i funkcionalnosti će se prenijeti u novu komponenta, subfolder
                  onBlock={(updatedRow) => {
                    setRows((prev) =>
                      prev.map((r) =>
                        selected === "users" && r.user_id === updatedRow.user_id
                          ? updatedRow
                          : selected === "museums" &&
                            r.museum_id === updatedRow.museum_id
                            ? updatedRow
                            : r
                      )
                    );
                  }}
                  onDelete={(deletedRow) => {
                    setRows((prev) =>
                      prev.filter((r) => r.museum_id !== deletedRow.museum_id)
                    );
                    setTotalItems((prev) => prev - 1);
                  }}
                />
              </div>

              {totalItems > itemsPerPage && (
                <div className="d-flex justify-content-center mt-4">
                  <PaginationComponent
                    totalPages={Math.ceil(totalItems / itemsPerPage)}
                    currentPage={currentPage}
                    setCurrentPage={setCurrentPage}
                  />
                </div>
              )}
            </>
          )}
        </Col>
      </Row>
    </Container>
  );
};

export default Workspace;
