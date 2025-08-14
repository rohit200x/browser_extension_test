import React from "react";
import RiskBadge from "./RiskBadge";
import styles from "../styles/components/ExtensionTable.module.css";

const ExtensionDetails = ({ extension, onClose }) => {
  return (
    <div className={styles.detailsOverlay}>
      <div className={styles.detailsContent}>
        <button onClick={onClose} className={styles.closeButton}>
          ×
        </button>
        <h2>{extension.name}</h2>
        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>Browser:</span>
          <span>{extension.store}</span>
        </div>
        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>Developer:</span>
          <span>{extension.developer}</span>
        </div>
        <div className={styles.detailRow}>
          <span className={styles.detailLabel}>Risk Level:</span>
          <RiskBadge level={extension.riskLabel} />
        </div>
        <div className={styles.detailSection}>
          <h3>Description</h3>
          <p>{extension.description}</p>
        </div>
        <div className={styles.detailSection}>
          <h3>Permissions</h3>
          <ul>
            {extension.permissions.map((perm, i) => (
              <li key={i}>{perm}</li>
            ))}
          </ul>
        </div>
        {extension.lastChangeSummary && (
          <div className={styles.detailSection}>
            <h3>Recent Changes</h3>
            <ul>
              {extension.lastChangeSummary.map((change, i) => (
                <li key={i}>
                  {change.field}: {change.from} → {change.to}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
};

export default ExtensionDetails;
