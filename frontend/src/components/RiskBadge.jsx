import React from "react";
import styles from "../styles/components/RiskBadge.module.css";

const RiskBadge = ({ level }) => {
  const getClass = () => {
    switch (level) {
      case "low":
        return styles.low;
      case "medium":
        return styles.medium;
      case "high":
        return styles.high;
      default:
        return "";
    }
  };

  return <span className={`${styles.badge} ${getClass()}`}>{level}</span>;
};

export default RiskBadge;
