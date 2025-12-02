import React from "react";
import "./DataTable.css";

export default function DataTable({ rows = [] }) {
  return (
    <div className="table-box">
      <h3>Quick Actions</h3>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Company</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((u) => (
            <tr key={u.id}>
              <td>{u.firstName}</td>
              <td>{u.email}</td>
              <td>{u.company?.name || "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
