import React from "react";
import styles from "../styles/components/Filters.module.css";

const SearchBar = ({ query, onSearch }) => {
  return (
    <div className={styles.searchContainer}>
      <input
        type="text"
        placeholder="Search extensions..."
        value={query}
        onChange={(e) => onSearch(e.target.value)}
        className={styles.searchInput}
      />
    </div>
  );
};

export default SearchBar;
