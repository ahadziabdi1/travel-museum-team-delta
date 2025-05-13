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

import { useArtists } from "./useArtists";
import { createArtist, updateArtist } from "@/api/ArtistApi";
import { useTableActions } from "@hooks/useTableAction";
import { getTableConfig } from "@helper/PreprocessTableData";

import { Card } from "react-bootstrap";
import TitleText from "@common/sectionTitle/SectionTitle";
import FilterSection from "../filters/FilterSection";
import GenericTable from "@/components/common/GenericTable/GenericTable";
import ArtistForm from "./artistForm/ArtistForm";
import Pagination from "@common/PaginationComponent/PaginationComponent";
import ConfirmModal from "@/components/common/confirmModal/ConfirmModal";

export default function ArtistSection() {
  const dispatch      = useDispatch();
  const formVisible   = useSelector(selectFormVisible);
  const formType      = useSelector(selectFormType);
  const selected      = useSelector(selectSelectedEntity);
  const readOnly      = useSelector(selectFormReadOnly);
  const currentUser   = useSelector(selectCurrentUser);

  const [filters, setFilters] = useState({});
  const [search, setSearch]   = useState("");
  const [searchKey, setSearchKey] = useState(0);
  const [page, setPage]       = useState(1);
  const pageSize             = 10;

  // grab our hook
 // in ArtistSection.jsx
 const { artists, total, loading, error, fetchArtists } = useArtists();

 useEffect(() => {
   fetchArtists(page, pageSize, filters, search);
 }, [page, filters, search, fetchArtists]);

  // save (create or update) then re-fetch
  const handleSave = async (payload) => {
    const isEdit = !!selected?.artist_id;
    if (isEdit) {
      await updateArtist(selected.artist_id, payload);
    } else {
      await createArtist(payload);
    }
    // re-load current page (or jump to last page on new)
    const newTotal = isEdit ? total : total + 1;
    const lastPage = isEdit ? page : Math.ceil(newTotal / pageSize);
    setPage(lastPage);
    await fetchArtists(lastPage, pageSize, filters, search);
    dispatch(closeForm());
  };

  const { handleEdit, handleDelete } = useTableActions("artists", {
    onDelete: () => fetchArtists(page, pageSize, filters, search),
  });

  // delete-confirm modal state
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
    "artists",
    artists,
    currentUser.role,
    currentUser
  );

  return (
    <>
      <TitleText className="mb-4">Artists</TitleText>

      {formVisible && formType === "artists" && (
        <ArtistForm
          defaultValues={selected || {}}
          onSave={handleSave}
          onCancel={() => dispatch(closeForm())}
          readOnly={readOnly}
        />
      )}

      <Card className="mb-4">
        <Card.Body>
          <FilterSection
            section="artists"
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
              dispatch(openForm({ formType: "artists", data: null }))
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
            rowKeyFn={(r) => r.artist_id}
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
        show={showDeleteModal}
        title="Delete Artist?"
        onCancel={() => setShowDeleteModal(false)}
        onConfirm={confirmDelete}
        confirmText="Delete"
        cancelText="Cancel"
        confirmVariant="brown"
      >
        Are you sure you want to delete{" "}
        <strong>{toDelete?.artist_name}</strong>?
      </ConfirmModal>
    </>
  );
}
