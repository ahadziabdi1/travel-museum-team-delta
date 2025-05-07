import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  selectCurrentUser,
} from "@features/auth/AuthSelectors";
import { selectFormVisible } from "@features/ui/UISelectors";
import { openForm } from "@features/ui/UISlice";

import { useArtists } from "./useArtists";
import { getTableConfig } from "@helper/PreprocessTableData";
import { useTableActions } from "@hooks/useTableAction";

import TitleText from "@common/sectionTitle/SectionTitle";
import FilterSection from "../filters/FilterSection";
import GenericTable from "@/components/common/GenericTable/GenericTable";
import Pagination from "@common/PaginationComponent/PaginationComponent";
import ConfirmModal from "@common/confirmModal/ConfrimModal";
import { Card } from "react-bootstrap";

export default function ArtistSection() {
  const dispatch = useDispatch();
  const currentUser = useSelector(selectCurrentUser);
  const formVisible = useSelector(selectFormVisible);

  const [filters, setFilters] = useState({});
  const [search, setSearch] = useState("");
  const [searchKey, setSearchKey] = useState(0);
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  const { artists, total, loading, error, fetchArtists } = useArtists();

  useEffect(() => {
    fetchArtists(page, pageSize, filters, search);
  }, [page, filters, search, fetchArtists]);

  const { handleEdit, handleDelete } = useTableActions("artists", {
    onDelete: () => fetchArtists(page, pageSize, filters, search),
  });

  const onDeleteClick = (row) => {
    setToDelete(row);
    setShowDeleteModal(true);
  };

  const confirmDelete = async () => {
    await handleDelete(toDelete);
    setShowDeleteModal(false);
    setToDelete(null);
  };

  const { columns, data } = getTableConfig("artists", artists, currentUser.role, currentUser);

  return (
    <>
      <TitleText className="mb-4">Artists</TitleText>

      <Card className="mb-4">
        <Card.Body>
          <FilterSection
            section="artists"
            onSearch={setSearch}
            onChange={setSearch}
            onClearFilters={() => {
              setFilters({});
              setSearch("");
              setSearchKey(Date.now());
            }}
            onFilterChange={(k, v) => setFilters(f => ({ ...f, [k]: v }))}
            onAddClick={() =>
              dispatch(openForm({ formType: "artists", data: null }))
            }
            filterValues={filters}
            searchKey={searchKey}
            addDisabled={formVisible}
          />

          <GenericTable
            columns={columns}
            data={data}
            onEdit={handleEdit}
            onDelete={onDeleteClick}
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
