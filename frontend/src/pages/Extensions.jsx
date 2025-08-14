import React, { useState, useEffect } from "react";
import { getExtensions } from "../services/api";
import ExtensionTable from "../components/ExtensionTable";
import Filters from "../components/Filters";
import SearchBar from "../components/SearchBar";
import styles from "../styles/pages/Extensions.module.css";

const Extensions = () => {
  const [extensions, setExtensions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    browser: "",
    risk: "",
    keywordMatch: "",
    sort: "createdAt",
    order: "desc",
    page: 1,
    limit: 20,
  });
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchExtensions();
  }, [filters, searchQuery]);

  const fetchExtensions = async () => {
    try {
      setLoading(true);
      const params = {
        ...filters,
        q: searchQuery,
      };
      const data = await getExtensions(params);
      setExtensions(data.data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching extensions:", error);
      setLoading(false);
    }
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className={styles.container}>
      <h1>Browser Extensions</h1>
      <div className={styles.controls}>
        <SearchBar query={searchQuery} onSearch={setSearchQuery} />
        <Filters filters={filters} onFilterChange={handleFilterChange} />
      </div>
      <ExtensionTable extensions={extensions} loading={loading} />
    </div>
  );
};

export default Extensions;
