import React from "react";
import { Table as RBTable, Button } from "react-bootstrap";
import IconImage from "../../common/IconImage/IconImage";
import { getTableConfig } from "../../../helper/PreprocessTableData";

const Table = ({ flag, data, role = "admin", user = {} }) => {
  const { columns, data: processedData } = getTableConfig(flag, data, role, user);

  if (!columns.length || !processedData.length) return <p>No data to display.</p>;

  return (
    <RBTable bordered hover responsive size="sm" className="align-middle text-nowrap">
      <thead className="table-light">
        <tr>
          {columns.map((col, idx) => {
            const isFirst = idx === 0;
            const isLast = idx === columns.length - 1;
            return (
              <th key={col.key} className={isFirst || isLast ? "" : "d-none d-sm-table-cell"}>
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
            {columns.map((col, idx) => {
              const isFirst = idx === 0;
              const isLast = idx === columns.length - 1;
              return (
                <td key={col.key} className={isFirst || isLast ? "" : "d-none d-sm-table-cell"}>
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
  );
};

export default Table;
