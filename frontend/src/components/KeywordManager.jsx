import React, { useState, useEffect } from "react";
import { getKeywords, createKeyword, deleteKeyword } from "../services/api";
import styles from "../styles/components/KeywordManager.module.css";

const KeywordManager = () => {
  const [keywords, setKeywords] = useState([]);
  const [newKeyword, setNewKeyword] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchKeywords();
  }, []);

  const fetchKeywords = async () => {
    try {
      setLoading(true);
      const data = await getKeywords();
      setKeywords(data);
      setLoading(false);
    } catch (err) {
      setError(err.message);
      setLoading(false);
    }
  };

  const handleAddKeyword = async () => {
    if (!newKeyword.trim()) return;

    try {
      await createKeyword(newKeyword);
      setNewKeyword("");
      await fetchKeywords();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDeleteKeyword = async (id) => {
    try {
      await deleteKeyword(id);
      await fetchKeywords();
    } catch (err) {
      setError(err.message);
    }
  };

  if (loading) return <div>Loading keywords...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className={styles.container}>
      <h2>Manage Keywords</h2>
      <div className={styles.addKeyword}>
        <input
          type="text"
          value={newKeyword}
          onChange={(e) => setNewKeyword(e.target.value)}
          placeholder="Enter new keyword"
        />
        <button onClick={handleAddKeyword}>Add</button>
      </div>

      <div className={styles.keywordList}>
        {keywords.map((keyword) => (
          <div key={keyword._id} className={styles.keywordItem}>
            <span>{keyword.term}</span>
            <button
              onClick={() => handleDeleteKeyword(keyword._id)}
              className={styles.deleteButton}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KeywordManager;
