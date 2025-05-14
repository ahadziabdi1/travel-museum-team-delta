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

import { useExhibitions } from "./useExhibition";
import {
  createExhibition,
  updateExhibition,
} from "@/api/ExhibitionApi";
import { useTableActions } from "@hooks/useTableAction";
import { getTableConfig } from "@helper/PreprocessTableData";

import { Card } from "react-bootstrap";
import TitleText from "@common/sectionTitle/SectionTitle";
import FilterSection from "../filters/FilterSection";
import GenericTable from "@/components/common/GenericTable/GenericTable";
import ExhibitionForm from "./exhibitionForm/ExhibitionForm";
import Pagination from "@common/PaginationComponent/PaginationComponent";
import ConfirmModal from "@/components/common/ConfirmModal/ConfirmModal";

export default function ExhibitionSection() {
  const dispatch    = useDispatch();
  const formVisible = useSelector(selectFormVisible);
  const formType    = useSelector(selectFormType);
  const selected    = useSelector(selectSelectedEntity);
  const readOnly    = useSelector(selectFormReadOnly);
  const currentUser = useSelector(selectCurrentUser);

  const [filters, setFilters] = useState({});
  const [search, setSearch]   = useState("");
  const [page, setPage]       = useState(1);
  const pageSize = 10;

  const {
    exhibitions,
    total,
    loading,
    error,
    fetchExhibitions
  } = useExhibitions();

  useEffect(() => {
    fetchExhibitions({ page, limit: pageSize, search, ...filters });
  }, [page, pageSize, search, filters, fetchExhibitions]);

  const handleSave = async (values) => {
    if (selected?.exhibition_id) {
      await updateExhibition(selected.exhibition_id, values);
    } else {
      await createExhibition(values);
    }

    const newTotal = selected ? total : total + 1;
    const lastPage = selected ? page : Math.ceil(newTotal / pageSize);
    setPage(lastPage);

    await fetchExhibitions({ page: lastPage, limit: pageSize, search, ...filters });
    dispatch(closeForm());
  };

  const { handleEdit, handleDelete } = useTableActions("exhibitions", {
    onDelete: () =>
      fetchExhibitions({ page, limit: pageSize, search, ...filters })
  });

  const [showDel, setShowDel] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const onDeleteClick = (row) => {
    setToDelete(row);
    setShowDel(true);
  };
  const confirmDelete = async () => {
    await handleDelete(toDelete);
    setShowDel(false);
    setToDelete(null);
    await fetchExhibitions({ page, limit: pageSize, search, ...filters });
  };

  const { columns, data } = getTableConfig(
    "exhibitions",
    exhibitions,
    currentUser.role,
    currentUser
  );

  return (
    <>
      <TitleText className="mb-4">Exhibitions</TitleText>

      {formVisible && formType === "exhibitions" && (
        <ExhibitionForm
          defaultValues={selected || {}}
          onSave={handleSave}
          onCancel={() => dispatch(closeForm())}
          readOnly={readOnly}
        />
      )}

      <Card className="mb-4">
        <Card.Body>
          <FilterSection
            section="exhibitions"
            onSearch={setSearch}
            onChange={setSearch}
            searchKey={search}
            onClearFilters={() => {
              setFilters({});
              setSearch("");
            }}
            onFilterChange={(key, value) =>
              setFilters((fs) => ({ ...fs, [key]: value }))
            }
            onAddClick={() =>
              dispatch(openForm({ formType: "exhibitions", data: null }))
            }
            filterValues={filters}
            addDisabled={formVisible}
          />

          <GenericTable
            columns={columns}
            data={data}
            onEdit={handleEdit}
            onDelete={
              currentUser.role === "curator" ? undefined : onDeleteClick
            }
            rowKeyFn={(r) => r.exhibition_id}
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

      <ConfirmModal
        show={showDel}
        title="Delete Exhibition?"
        onCancel={() => setShowDel(false)}
        onConfirm={confirmDelete}
        confirmText="Delete"
        cancelText="Cancel"
        confirmVariant="brown"
      >
        Are you sure you want to delete{" "}
        <strong>{toDelete?.exhibition_name}</strong>?
      </ConfirmModal>
    </>
  );
}
