import React from "react";
import KeywordManager from "../components/KeywordManager";
import styles from "../styles/pages/Dashboard.module.css";

const Keywords = () => {
  return (
    <div className={styles.container}>
      <h1>Manage Keywords</h1>
      <KeywordManager />
    </div>
  );
};

export default Keywords;
