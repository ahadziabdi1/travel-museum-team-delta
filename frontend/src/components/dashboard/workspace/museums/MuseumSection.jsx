// src/components/dashboard/workspace/museums/MuseumSection.jsx
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  selectFormVisible,
  selectFormType,
  selectSelectedEntity,
  selectFormReadOnly,
} from "@features/ui/UISelectors";
import { selectCurrentUser } from "@features/auth/AuthSelectors";
import { openForm, closeForm } from "@features/ui/UISlice";

import { useMuseums } from "./useMuseums";
import { createMuseum, updateMuseum } from "@/api/MuseumApi";
import { useTableActions } from "@hooks/useTableAction";
import { getTableConfig } from "@helper/PreprocessTableData";

import { Card } from "react-bootstrap";
import TitleText from "@common/sectionTitle/SectionTitle";
import FilterSection from "../filters/FilterSection";
import GenericTable from "@/components/common/GenericTable/GenericTable";
import MuseumForm from "./museumForm/MuseumForm";
import Pagination from "@common/PaginationComponent/PaginationComponent";
import ConfirmModal from "@common/confirmModal/ConfrimModal";

export default function MuseumSection() {
  const dispatch    = useDispatch();
  const formVisible = useSelector(selectFormVisible);
  const formType    = useSelector(selectFormType);
  const selected    = useSelector(selectSelectedEntity);
  const readOnly    = useSelector(selectFormReadOnly);
  const currentUser = useSelector(selectCurrentUser);

  const [filters, setFilters]     = useState({});
  const [search, setSearch]       = useState("");
  const [searchKey, setSearchKey] = useState(0);
  const [page, setPage]           = useState(1);
  const pageSize                  = 10;

  const { museums, total, loading, error, fetchMuseums } = useMuseums();

  useEffect(() => {
    fetchMuseums(page, pageSize, filters, search);
  }, [page, filters, search, fetchMuseums]);

  const handleSave = async (payload) => {
    const isEdit = !!selected?.museum_id;
    if (isEdit) {
      await updateMuseum(selected.museum_id, payload);
      await fetchMuseums(page, pageSize, filters, search);
    } else {
      await createMuseum(payload);
      const newTotal = total + 1;
      const lastPage = Math.ceil(newTotal / pageSize);
      setPage(lastPage);
      await fetchMuseums(lastPage, pageSize, filters, search);
    }
    dispatch(closeForm());
  };

  const {
    handleEdit,
    handleDelete
  } = useTableActions("museums", {
    onDelete: () => fetchMuseums(page, pageSize, filters, search)
  });

  // state for delete‐confirmation
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [toDelete, setToDelete]               = useState(null);

  const onDeleteClick = (row) => {
    setToDelete(row);
    setShowDeleteModal(true);
  };
  const confirmDelete = async () => {
    await handleDelete(toDelete);
    setShowDeleteModal(false);
    setToDelete(null);
  };

  const { columns, data } = getTableConfig(
    "museums",
    museums,
    currentUser.role,
    currentUser
  );

  return (
    <>
      <TitleText className="mb-4">Museums</TitleText>

      {formVisible && formType === "museums" && (
        <MuseumForm
          defaultValues={selected || {}}
          onSave={handleSave}
          onCancel={() => dispatch(closeForm())}
          readOnly={readOnly}
        />
      )}

      <Card className="mb-4">
        <Card.Body>
          <FilterSection
            section="museums"
            onSearch={setSearch}
            onChange={setSearch}
            searchKey={searchKey}
            onClearFilters={() => {
              setFilters({});
              setSearch("");
              setSearchKey(Date.now());
            }}
            onFilterChange={(k, v) => setFilters(f => ({ ...f, [k]: v }))}
            onAddClick={() =>
              dispatch(openForm({ formType: "museums", data: null }))
            }
            filterValues={filters}
            addDisabled={formVisible}
          />

          <GenericTable
            columns={columns}
            data={data}
            onEdit={handleEdit}
            onDelete={onDeleteClick}
            rowKeyFn={r => r.museum_id}
            isLoading={loading}
            error={error}
            actionsDisabled={loading}
          />

          {total > pageSize && (
            <div className="d-flex justify-content-center mt-3">
              <Pagination
                currentPage={page}
                totalPages={Math.ceil(total / pageSize)}
                setCurrentPage={setPage}
              />
            </div>
          )}
        </Card.Body>
      </Card>

      {/* one shared, reusable delete‐confirmation modal */}
          <ConfirmModal
       show={showDeleteModal}
       title="Delete Museum?"
       onCancel={() => setShowDeleteModal(false)}
       onConfirm={confirmDelete}
       confirmText="Delete"
       cancelText="Cancel"
       confirmVariant="brown"
     >
       Are you sure you want to delete{" "}
       <strong>{toDelete?.museum_name}</strong>?
     </ConfirmModal>
    </>
  );
}
