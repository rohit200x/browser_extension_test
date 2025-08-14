import React from "react";
import styles from "../styles/pages/Dashboard.module.css";

const Dashboard = () => {
  return (
    <div className={styles.container}>
      <h1>Extension Monitor Dashboard</h1>
      <div className={styles.stats}>{/* Stats widgets would go here */}</div>
    </div>
  );
};

export default Dashboard;
