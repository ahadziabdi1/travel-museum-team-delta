import React from "react";
import {
  Table as RBTable,
  Button,
  Spinner,
  Alert,
} from "react-bootstrap";
import IconImage from "@/components/common/IconImage/IconImage";
import PropTypes from "prop-types";
import { normalizeUrl } from "@/utils/normalizeUrl";


export default function GenericTable({
  columns = [],
  data = [],
  onEdit,
  flag,
  onBlock,
  onDelete,
  renderExtraActions,
  actionsDisabled = false,
  hideActionsColumn = false,
  rowKeyFn,
  onSort,
  isLoading = false,
  error = "",
}) {
  // loading
  if (isLoading) {
    return (
      <div className="generic-table-wrapper p-4 text-center">
        <Spinner animation="border" />
      </div>
    );
  }

  // error
  if (error) {
    return (
      <div className="generic-table-wrapper p-4">
        <Alert variant="danger">{error}</Alert>
      </div>
    );
  }

  // empty
  if (!columns.length || !data.length) {
    return (
      <div className="generic-table-wrapper p-4">
        <Alert variant="info" className="text-center">
          No data to display.
        </Alert>
      </div>
    );
  }

  return (
    <div className="generic-table-wrapper">
      <RBTable bordered hover responsive className="generic-table text-nowrap">
        <thead>
          <tr>
            {columns.map(({ key, label, hiddenOnSmall }, idx) => {
              const hideClass = hiddenOnSmall ? "d-none d-md-table-cell" : "";
              const safeKey = typeof key === "function" ? `col-${idx}` : key;

              return (
                <th
                  key={safeKey}
                  onClick={onSort && typeof key === "string" ? () => onSort(key) : undefined}
                  role={onSort && typeof key === "string" ? "button" : undefined}
                  className={`${hideClass} ${idx === 0 ? "th-first" : "th-center"}`}
                >
                  {label}
                </th>
              );
            })}
            {!hideActionsColumn && <th className="th-last">Actions</th>}
          </tr>
        </thead>


        <tbody>
          {data.map((row, rowIdx) => {
            const rawKey = rowKeyFn ? rowKeyFn(row, rowIdx) : rowIdx;
            const rowKey = rawKey === undefined || rawKey === null || rawKey === '' ? `fallback-${rowIdx}` : rawKey;
            return (
              <tr key={rowKey} onDoubleClick={() => onEdit(row, true)}>
                {columns.map(({ key, hiddenOnSmall, renderCell }, colIdx) => {
                  const hideClass = hiddenOnSmall ? "d-none d-md-table-cell" : "";
                  const cellKey = `row-${rowKey}-col-${colIdx}`;

                  return (
                    <td key={cellKey} className={`${hideClass} ${colIdx === 0 ? "td-first" : "td-center"}`}>
                      {(() => {
                        if (key === "damagedPic_url" && row[key]) {
                          return (
                            <img
                              src={normalizeUrl(row[key])}
                              alt="Damage"
                              className="table-img"
                            />
                          );
                        }
                        return renderCell ? renderCell(row) : String(row[key] ?? "—");
                      })()}
                    </td>
                  );
                })}


                {/* Actions cell */}
                {!hideActionsColumn && (
                  <td className="td-last">
                    {flag !== "logistics" && (
                      <Button
                        variant="outline-secondary"
                        size="sm"
                        className="me-2 rounded-2"
                        onClick={() => onEdit(row)}
                        disabled={actionsDisabled}
                      >
                        <IconImage iconClass="pencil-square" label="Edit" />
                      </Button>
                    )}

                    {onBlock && (
                      <Button
                        variant={row.is_blocked ? "outline-success" : "outline-danger"}
                        size="sm"
                        className="me-2 rounded-2"
                        onClick={() => onBlock(row)}
                        disabled={actionsDisabled}
                      >
                        <IconImage
                          iconClass={row.is_blocked ? "unlock" : "lock-fill"}
                          label={row.is_blocked ? "Unblock" : "Block"}
                        />
                      </Button>
                    )}

                    {onDelete && (
                      <Button
                        variant="outline-danger"
                        size="sm"
                        className="rounded-2"
                        onClick={() => onDelete(row)}
                        disabled={actionsDisabled}
                      >
                        <IconImage iconClass="trash-fill" label="Delete" />
                      </Button>
                    )}

                    {renderExtraActions?.(row, actionsDisabled)}
                  </td>
                )}

              </tr>
            );
          })}
        </tbody>
      </RBTable>
    </div>
  );
}

GenericTable.propTypes = {
  columns: PropTypes.array.isRequired,
  data: PropTypes.array.isRequired,
  onEdit: PropTypes.func.isRequired,
  onBlock: PropTypes.func,
  onDelete: PropTypes.func,
  renderExtraActions: PropTypes.func,
  actionsDisabled: PropTypes.bool,
  rowKeyFn: PropTypes.func,
  onSort: PropTypes.func,
  sortState: PropTypes.shape({
    key: PropTypes.string,
    direction: PropTypes.oneOf(["asc", "desc"]),
  }),
  isLoading: PropTypes.bool,
  error: PropTypes.string,
};
