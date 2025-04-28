import React from "react";
import { Table as RBTable, Button } from "react-bootstrap";
import IconImage from "@/components/common/IconImage/IconImage";
import { getTableConfig } from "@/helper/PreprocessTableData";
import { useDispatch } from "react-redux";
import { openForm } from "@features/ui/UISlice";
import { toggleBlockUser } from "@/api/UserApi";
import { toast } from "react-toastify";
import { deleteMuseum } from "@/api/MuseumApi";
import styles from "./Table.module.css";
const Table = ({ flag, data, role = "admin", user = {}, onEdit, onBlock, onDelete, actionsDisabled = false }) => {
  const dispatch = useDispatch();
  const { columns, data: processedData } = getTableConfig(flag, data, role, user);

  if (!columns.length || !processedData.length) {
    return <p className="text-muted text-center py-4">No data to display.</p>;
  }

  const handleEdit = (row) => {
    if (actionsDisabled) return;
    onEdit ? onEdit(row) : dispatch(openForm({ formType: flag, data: row, readOnly: false }));
  };

  const handleToggleBlock = async (row) => {
    if (actionsDisabled) return;
    try {
      const res = await toggleBlockUser(row.user_id);
      const updated = res.data.user;
      toast.success(`User ${updated.name} ${updated.is_blocked ? 'blocked' : 'unblocked'}`);
      if (onBlock) onBlock(updated);
    } catch (err) {
      console.error(err);
      toast.error("Failed to toggle block status");
    }
  };


  // ── NEW: delete handler for museums -- handle delete univerzalan, ne samo za muzej, generički poziv gdje se proslijedi muzej, paintings i sl
  const handleDeleteMuseum = async (row) => {
    if (actionsDisabled) return;
    try {
      await deleteMuseum(row.museum_id);
      toast.success(`Museum "${row.museum_name}" deleted`);
      if (onDelete) onDelete(row);
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete museum");
    }
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return "-";
    return new Intl.DateTimeFormat("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(dateString));
  };

  const handleDoubleClick = (row) => {
    if (actionsDisabled) return;
    dispatch(openForm({ formType: flag, data: row, readOnly: true }));
  };

  return (
    <div className="table-wrapper">
      <RBTable bordered hover responsive size="sm" className={`align-middle text-nowrap ${styles.table}`}>
        <thead>
          <tr>
            {columns.map((col) => {
              const isHidden = col.key === "museum";
              return (
                <th key={col.key} className={isHidden ? "d-none d-md-table-cell" : ""}>
                  {col.label}
                </th>
              );
            })}
            <th key="action" className="text-center">Action</th>
          </tr>
        </thead>
        <tbody>

          {processedData
            .filter(r => r != null)
            .map((row, idx) => {
              const f = flag.toLowerCase();
              let pk;

              if (f === "users") {
                pk = row.user_id;
              } else if (f === "museums") {
                pk = row.museum_id;
              } else if (f === "artists") {
                pk = row.artist_id;
              } else if (f === "exhibitions") {
                pk = row.exhibition_id;
              } else if (f === "paintings") {
                pk = row.painting_id;
              }

              // if no PK at all, at least fall back on idx
              if (pk === undefined || pk === null) {
                pk = idx;
              }

              // combine pk + idx to guarantee uniqueness
              const rowKey = `${pk}-${idx}`;

              return (
                <tr
                  key={rowKey}
                  onDoubleClick={() => handleDoubleClick(row)}
                >
                  {columns.map(col => (
                    <td
                      key={col.key}
                      className={col.key === "museum" ? "d-none d-md-table-cell" : ""}
                    >
                      {col.key === "updatedAt"
                        ? formatDateTime(row.updatedAt)
                        : String(row[col.key] ?? "")}
                    </td>
                  ))}
                  <td className="text-center">
                    {/* EDIT */}
                    <Button
                      variant="outline-secondary"
                      size="sm"
                      className="me-2 rounded-2"
                      onClick={() => handleEdit(row)}
                      disabled={actionsDisabled}
                    >
                      <IconImage iconClass="pencil-square" label="Edit" />
                    </Button>

                    {flag === "users" && (
                      <Button
                        variant={row.is_blocked ? "outline-success" : "outline-danger"}
                        size="sm"
                        className="me-2 rounded-2"
                        onClick={() => handleToggleBlock(row)}
                        disabled={actionsDisabled}
                      >
                        <IconImage
                          iconClass={row.is_blocked ? "unlock" : "lock-fill"}
                          label={row.is_blocked ? "Unblock" : "Block"}
                        />
                      </Button>
                    )}


                    {/* DELETE (museums only, admins only) */}
                    {flag === "museums" && role === "admin" && (
                      <Button
                        variant="outline-danger"
                        size="sm"
                        className="rounded-2"
                        onClick={() => handleDeleteMuseum(row)}
                        disabled={actionsDisabled}
                      >
                        <IconImage iconClass="trash-fill" label="Delete" />
                      </Button>
                    )}
                  </td>
                </tr>
              );
            })}
        </tbody>
      </RBTable>
    </div>
  );
};

export default Table;
