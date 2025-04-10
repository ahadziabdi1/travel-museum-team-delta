import React from "react";
import { Table } from "react-bootstrap";

const LogisticsTable = ({ logisticsData }) => {
  if (logisticsData.length === 0) {
    return <label className="text-muted mt-3">No logistics entries yet.</label>;
  }

  return (
    <div className="mt-4">
      <Table bordered hover responsive>
        <thead>
          <tr>
            <th>Painting</th>
            <th>Location</th>
            <th>Status</th>
            <th>Exhibition</th>
            <th>Storage</th>
            <th>Damaged</th>
            <th>Image</th>
          </tr>
        </thead>
        <tbody>
          {logisticsData.map((entry) => (
            <tr key={entry.id}>
              <td>{entry.paintingName}</td>
              <td>{entry.location}</td>
              <td>{entry.status}</td>
              <td>{entry.exhibition}</td>
              <td>{entry.storage}</td>
              <td>{entry.damaged ? "Yes" : "No"}</td>
              <td>
                {entry.image ? (
                  <img
                    src={URL.createObjectURL(entry.image)}
                    alt="uploaded"
                    width="80"
                  />
                ) : (
                  "-"
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
};

export default LogisticsTable;
