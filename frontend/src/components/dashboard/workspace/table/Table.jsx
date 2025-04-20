import React from "react";
import { Table as RBTable, Button } from "react-bootstrap";
import IconImage from "@/components/common/IconImage/IconImage";
import { getTableConfig } from "@helper/PreprocessTableData";
import { useDispatch } from "react-redux";
import { openForm } from "@features/ui/UISlice";
import { toggleBlockUser } from "@/api/UserApi";
import { toast } from "react-toastify";
import styles from "./Table.module.css";

const Table = ({ flag, data, role = "admin", user = {}, refresh }) => {
  const dispatch = useDispatch();
  const { columns, data: processedData } = getTableConfig(flag, data, role, user);

  if (!columns.length || !processedData.length) {
    return <p className="text-muted text-center py-4">No data to display.</p>;
  }

  const handleEdit = (row) => {
    dispatch(openForm({ formType: flag, data: row }));
  };

  const handleToggleBlock = async (row) => {
    try {
      const res = await toggleBlockUser(row.user_id);
      const updated = res.data.user;
      toast.success(`User ${updated.name} ${updated.is_blocked ? 'blocked' : 'unblocked'}`);
      if (refresh) refresh(updated); // šaljemo usera nazad
    } catch (err) {
      console.error(err);
      toast.error("Failed to toggle block status");
    }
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
            <th className="text-center">Action</th>
          </tr>
        </thead>
        <tbody>
          {processedData.map((row) => (
            <tr
            key={row.user_id}
              onDoubleClick={() =>
                dispatch(openForm({ formType: flag, data: row, readOnly: true }))
              }
            >
              {columns.map((col) => {
                const isHidden = col.key === "museum";
                return (
                  <td key={col.key} className={isHidden ? "d-none d-md-table-cell" : ""}>
                    {row[col.key]?.toString()}
                  </td>
                );
              })}
              <td className="text-center">
                {/* EDIT */}
                <Button
                  variant="outline-secondary"
                  size="sm"
                  className="me-2 rounded-2"
                  onClick={() => handleEdit(row)}
                >
                  <IconImage iconClass="pencil-square" label="Edit" />
                </Button>

                {/* BLOCK / UNBLOCK */}
                <Button
                  variant={row.is_blocked ? "outline-success" : "outline-danger"}
                  size="sm"
                  className="rounded-2"
                  onClick={() => handleToggleBlock(row)}
                >
                  <IconImage
                    iconClass={row.is_blocked ? "unlock" : "lock-fill"}
                    label={row.is_blocked ? "Unblock" : "Block"}
                  />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </RBTable>
    </div>
  );
};

export default Table;
