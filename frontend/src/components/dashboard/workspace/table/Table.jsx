import React from "react";
import { Table as RBTable, Button } from "react-bootstrap";
import IconImage from "@/components/common/IconImage/IconImage";
import { getTableConfig } from "@helper/PreprocessTableData";
import styles from "./Table.module.css";

const Table = ({ flag, data, role = "admin", user = {} }) => {
  const { columns, data: processedData } = getTableConfig(flag, data, role, user);

  if (!columns.length || !processedData.length) {
    return <p className="text-muted text-center py-4">No data to display.</p>;
  }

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
          {processedData.map((row, i) => (
            <tr key={i}>
              {columns.map((col) => {
                const isHidden = col.key === "museum";
                return (
                  <td key={col.key} className={isHidden ? "d-none d-md-table-cell" : ""}>
                    {row[col.key]}
                  </td>
                );
              })}
              <td className="text-center">
                <Button variant="outline-secondary" size="sm" className="me-2 rounded-2">
                  <IconImage iconClass="pencil-square" label="Edit" />
                </Button>
                <Button variant="outline-danger" size="sm" className="rounded-2">
                  <IconImage iconClass="trash" label="Delete" />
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
