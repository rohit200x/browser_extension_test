import React, { useState } from "react";
import RiskBadge from "./RiskBadge";
import styles from "../styles/components/ExtensionTable.module.css";

const ExtensionTable = ({ extensions, loading, onRowClick }) => {
  const [selectedExtension, setSelectedExtension] = useState(null);

  if (loading) {
    return <div className={styles.loading}>Loading extensions...</div>;
  }

  return (
    <div className={styles.container}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Browser</th>
            <th>Name</th>
            <th>Developer</th>
            <th>Users</th>
            <th>Rating</th>
            <th>Last Updated</th>
            <th>Risk</th>
            <th>Keywords</th>
          </tr>
        </thead>
        <tbody>
          {extensions.map((ext) => (
            <tr
              key={`${ext.store}-${ext.extensionId}`}
              onClick={() => setSelectedExtension(ext)}
            >
              <td>{ext.store}</td>
              <td>{ext.name}</td>
              <td>{ext.developer}</td>
              <td>{ext.users?.toLocaleString() || "N/A"}</td>
              <td>{ext.rating || "N/A"}</td>
              <td>
                {ext.lastUpdated
                  ? new Date(ext.lastUpdated).toLocaleDateString()
                  : "N/A"}
              </td>
              <td>
                <RiskBadge level={ext.riskLabel} />
              </td>
              <td>{ext.keywordsMatched.length > 0 ? "✅" : "❌"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {selectedExtension && (
        <ExtensionDetails
          extension={selectedExtension}
          onClose={() => setSelectedExtension(null)}
        />
      )}
    </div>
  );
};

export default ExtensionTable;
