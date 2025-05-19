import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  selectFormVisible,
  selectFormType,
  selectSelectedEntity,
  selectFormReadOnly,
} from "@features/ui/UISelectors";
import { selectCurrentUser } from "@features/auth/AuthSelectors";
import { closeForm } from "@features/ui/UISlice";

import { useDraftExhibitions } from "./useDrafts";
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
import ExhibitionForm from "../exhibition/exhibitionForm/ExhibitionForm";
import Pagination from "@common/PaginationComponent/PaginationComponent";
import ConfirmModal from "@/components/common/ConfirmModal/ConfirmModal";

export default function DraftSection() {
  const dispatch = useDispatch();
  const formVisible = useSelector(selectFormVisible);
  const formType = useSelector(selectFormType);
  const selected = useSelector(selectSelectedEntity);
  const readOnly = useSelector(selectFormReadOnly);
  const currentUser = useSelector(selectCurrentUser);

  const [filters, setFilters] = useState({});
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const {
    exhibitions,
    total,
    loading,
    error,
    fetchExhibitions,
  } = useDraftExhibitions();

  useEffect(() => {
    fetchExhibitions({
      page,
      limit: pageSize,
      search,
      ...filters,
    });
  }, [page, pageSize, search, filters, fetchExhibitions]);

  const handleSave = async (values) => {
    const id = values.exhibition_id;

    if (id) {
      await updateExhibition(id, values);
    } else {
      await createExhibition(values);
    }

    const newTotal = id ? total : total + 1;
    const lastPage = id ? page : Math.ceil(newTotal / pageSize);
    setPage(lastPage);

    await fetchExhibitions({
      page: lastPage,
      limit: pageSize,
      search,
      ...filters,
    });

    dispatch(closeForm());
  };

  const { handleEdit, handleDelete } = useTableActions("exhibitions", {
    onDelete: () =>
      fetchExhibitions({
        page,
        limit: pageSize,
        search,
        ...filters,
      }),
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
    await fetchExhibitions({
      page,
      limit: pageSize,
      search,
      ...filters,
    });
  };

  const { columns, data } = getTableConfig(
    "exhibitions",
    exhibitions,
    currentUser.role,
    currentUser
  );

  return (
    <>
      <TitleText className="mb-4">Draft Exhibitions</TitleText>

      {formVisible && formType === "exhibitions" && (
        <ExhibitionForm
          fromDrafts={true}
          defaultValues={selected || {}}
          onSave={handleSave}
          onCancel={() => dispatch(closeForm())}
          readOnly={readOnly}
        />
      )}

      <Card className="mb-4">
        <Card.Body>
          <FilterSection
            section="drafts"
            onSearch={setSearch}
            onChange={setSearch}
            searchKey={search}
            onClearFilters={() => {
              setFilters({});
              setSearch("");
              setPage(1);
            }}
            onFilterChange={(key, value) =>
              setFilters((fs) => ({ ...fs, [key]: value }))
            }
            filterValues={filters}
            showAdd={false}
          />

          <GenericTable
            columns={columns}
            data={data}
            onEdit={handleEdit}
            onDelete={onDeleteClick}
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
        Are you sure you want to delete <strong>{toDelete?.exhibition_name}</strong>?
      </ConfirmModal>
    </>
  );
}
