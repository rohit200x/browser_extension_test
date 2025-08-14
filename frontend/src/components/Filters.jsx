import React from "react";
import styles from "../styles/components/Filters.module.css";

const Filters = ({ filters, onFilterChange }) => {
  return (
    <div className={styles.container}>
      <div className={styles.filterGroup}>
        <label>Browser:</label>
        <select
          name="browser"
          value={filters.browser}
          onChange={onFilterChange}
        >
          <option value="">All</option>
          <option value="chrome">Chrome</option>
          <option value="firefox">Firefox</option>
        </select>
      </div>

      <div className={styles.filterGroup}>
        <label>Risk Level:</label>
        <select name="risk" value={filters.risk} onChange={onFilterChange}>
          <option value="">All</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div className={styles.filterGroup}>
        <label>Keyword Match:</label>
        <select
          name="keywordMatch"
          value={filters.keywordMatch}
          onChange={onFilterChange}
        >
          <option value="">All</option>
          <option value="true">Has Keywords</option>
          <option value="false">No Keywords</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
