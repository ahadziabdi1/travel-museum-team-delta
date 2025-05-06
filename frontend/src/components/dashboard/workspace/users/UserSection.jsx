// src/components/dashboard/workspace/users/UserSection.jsx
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

import {
  createUser,
  updateUser,
} from "@/api/UserApi";
import { useUsers } from "./useUsers";
import { useTableActions } from "@hooks/useTableAction";
import { getTableConfig } from "@helper/PreprocessTableData";

import TitleText from "@common/sectionTitle/SectionTitle";
import FilterSection from "../filters/FilterSection";
import GenericTable from "@/components/common/GenericTable/GenericTable";
import Pagination from "@common/PaginationComponent/PaginationComponent";
import UserForm from "./userForm/UserForm";
import ConfirmModal from "@common/confirmModal/ConfrimModal";
import { Card } from "react-bootstrap";

export default function UserSection() {
  const dispatch      = useDispatch();
  const formVisible   = useSelector(selectFormVisible);
  const formType      = useSelector(selectFormType);
  const selectedUser  = useSelector(selectSelectedEntity);
  const readOnly      = useSelector(selectFormReadOnly);
  const currentUser   = useSelector(selectCurrentUser);

  // filters, search & pagination
  const [filters, setFilters]   = useState({});
  const [search, setSearch]     = useState("");
  const [searchKey, setSearchKey] = useState(0);
  const [page, setPage]         = useState(1);
  const pageSize                = 10;

  // state for block/unblock confirmation
  const [showBlockModal, setShowBlockModal] = useState(false);
  const [blockTarget, setBlockTarget]       = useState(null);

  const { users, total, loading, error, fetchUsers } = useUsers();

  useEffect(() => {
    fetchUsers(page, pageSize, filters, search);
  }, [page, filters, search, fetchUsers]);

  // create / update
  const handleSave = async (payload) => {
    const isEdit = Boolean(selectedUser?.user_id);
    if (isEdit) {
      await updateUser(selectedUser.user_id, payload);
    } else {
      await createUser(payload);
      setPage(1);
    }
    await fetchUsers(isEdit ? page : 1, pageSize, filters, search);
    dispatch(closeForm());
  };

  // edit + block/unblock
  const { handleEdit, handleToggleBlock } = useTableActions("users", {
    onBlock: () => fetchUsers(page, pageSize, filters, search),
  });

  // when user clicks the block icon, open our modal
  const onBlockClick = (user) => {
    setBlockTarget(user);
    setShowBlockModal(true);
  };

  // confirm and actually block/unblock
  const confirmBlock = async () => {
    await handleToggleBlock(blockTarget);
    setShowBlockModal(false);
    setBlockTarget(null);
  };

  // table config
  const { columns, data } = getTableConfig(
    "users",
    users,
    currentUser.role,
    currentUser
  );

  return (
    <>
      <TitleText className="mb-4">Users</TitleText>

      {formVisible && formType === "users" && (
        <UserForm
          defaultValues={selectedUser || {}}
          onSave={handleSave}
          onCancel={() => dispatch(closeForm())}
          readOnly={readOnly}
        />
      )}

      <Card className="mb-4">
        <Card.Body>
          <FilterSection
            section="users"
            onSearch={setSearch}
            onChange={setSearch}
            onClearFilters={() => {
              setFilters({});
              setSearch("");
              setSearchKey(Date.now());
            }}
            onFilterChange={(k, v) =>
              setFilters((f) => ({ ...f, [k]: v }))
            }
            onAddClick={() =>
              dispatch(openForm({ formType: "users", data: null }))
            }
            filterValues={filters}
            searchKey={searchKey}
            addDisabled={formVisible}
          />

          <GenericTable
            columns={columns}
            data={data}
            onEdit={handleEdit}
            onBlock={onBlockClick}           // use our modal
            rowKeyFn={(r) => r.user_id}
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

      {/* shared ConfirmModal for block/unblock */}
      <ConfirmModal
        show={showBlockModal}
        title={
          blockTarget?.is_blocked ? "Unblock User?" : "Block User?"
        }
        onCancel={() => setShowBlockModal(false)}
        onConfirm={confirmBlock}
        confirmText={
          blockTarget?.is_blocked ? "Unblock" : "Block"
        }
        confirmVariant="brown"
      >
        {blockTarget && (
          <>
            Are you sure you want to{" "}
            {blockTarget.is_blocked ? "unblock" : "block"}{" "}
            <strong>{blockTarget.name}</strong>?
          </>
        )}
      </ConfirmModal>
    </>
  );
}
