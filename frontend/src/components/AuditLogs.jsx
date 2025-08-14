import React from "react";
import styles from "../styles/components/KeywordManager.module.css";

const AuditLogs = ({ logs }) => {
  return (
    <div className={styles.container}>
      <h2>Audit Logs</h2>
      <div className={styles.tableContainer}>
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Extension</th>
              <th>Details</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {logs.map((log) => (
              <tr key={log._id}>
                <td>{log.type}</td>
                <td>{log.extensionRef?.name || "System"}</td>
                <td>{JSON.stringify(log.details)}</td>
                <td>{new Date(log.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AuditLogs;
