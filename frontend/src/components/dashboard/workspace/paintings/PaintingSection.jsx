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

import { usePaintings } from "./usePaintings";
import { createPainting, updatePainting } from "@/api/PaintingApi";
import { useTableActions } from "@hooks/useTableAction";
import { getTableConfig } from "@helper/PreprocessTableData";

import { Card } from "react-bootstrap";
import TitleText from "@common/sectionTitle/SectionTitle";
import FilterSection from "../filters/FilterSection";
import GenericTable from "@/components/common/GenericTable/GenericTable";
import PaintingForm from "./paintingForm/PaintingForm";
import Pagination from "@common/PaginationComponent/PaginationComponent";
import ConfirmModal from "@/components/common/confirmModal/ConfirmModal";

export default function PaintingSection() {
  const dispatch = useDispatch();
  const formVisible = useSelector(selectFormVisible);
  const formType = useSelector(selectFormType);
  const selected = useSelector(selectSelectedEntity);
  const readOnly = useSelector(selectFormReadOnly);
  const currentUser = useSelector(selectCurrentUser);

  const [filters, setFilters] = useState({});
  const [search, setSearch] = useState("");
  const [searchKey, setSearchKey] = useState(0);
  const [page, setPage] = useState(1);
  const pageSize = 10;


  const {
    paintings,
    total,
    loading,
    error,
    fetchPaintings
  } = usePaintings();

  useEffect(() => {
    fetchPaintings({ 
      page, 
      limit: pageSize, 
      search, 
      ...filters       // spreads in { artistId, style } 
    });
  }, [page, pageSize, search, filters, fetchPaintings]);
  

  const handleSave = async (values) => {
    // PaintingForm already built the FormData for you
    if (selected?.painting_id) {
      await updatePainting(selected.painting_id, values);
    } else {
      await createPainting(values);
    }

    // adjust page if new
    const newTotal = selected ? total : total + 1;
    const lastPage = selected ? page : Math.ceil(newTotal / pageSize);
    setPage(lastPage);

    await fetchPaintings(lastPage, pageSize, filters, search);
    dispatch(closeForm());
  };

  const { handleEdit, handleDelete } = useTableActions("paintings", {
    onDelete: () => fetchPaintings(page, pageSize, filters, search),
  });

  const [showDel, setShowDel] = useState(false);
  const [toDelete, setToDelete] = useState(null);
  const onDeleteClick = (row) => { setToDelete(row); setShowDel(true); };
  const confirmDelete = async () => {
    await handleDelete(toDelete);
    setShowDel(false);
    setToDelete(null);
  };

  const { columns, data } = getTableConfig(
    "paintings",
    paintings,
    currentUser.role,
    currentUser
  );

  return (
    <>
      <TitleText className="mb-4">Paintings</TitleText>

      {formVisible && formType === "paintings" && (
        <PaintingForm
          defaultValues={selected || {}}
          onSave={handleSave}
          onCancel={() => dispatch(closeForm())}
          readOnly={readOnly}
        />
      )}

      <Card className="mb-4">
        <Card.Body>
          <FilterSection
            section="paintings"
            onSearch={setSearch}
            onChange={setSearch}
            searchKey={searchKey}
            onClearFilters={() => {
              setFilters({});
              setSearch("");
              setSearchKey(Date.now());
            }}
            onFilterChange={(k, v) => setFilters((f) => ({ ...f, [k]: v }))}
            onAddClick={() =>
              dispatch(openForm({ formType: "paintings", data: null }))
            }
            filterValues={filters}
            addDisabled={formVisible}
          />
          <GenericTable
            columns={columns}
            data={data}
            onEdit={handleEdit}
            onDelete={currentUser.role === "curator" ? undefined : onDeleteClick}
            rowKeyFn={r => r.painting_id}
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
        title="Delete Painting?"
        onCancel={() => setShowDel(false)}
        onConfirm={confirmDelete}
        confirmText="Delete"
        cancelText="Cancel"
        confirmVariant="danger"
      >
        Are you sure you want to delete{" "}
        <strong>{toDelete?.painting_title}</strong>?
      </ConfirmModal>
    </>
  );
}
