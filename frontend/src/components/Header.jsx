import React from "react";
import { Link } from "react-router-dom";
import styles from "../styles/components/Header.module.css";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Link to="/">Extension Monitor</Link>
      </div>
      <nav className={styles.nav}>
        <Link to="/extensions">Extensions</Link>
        <Link to="/keywords">Keywords</Link>
      </nav>
    </header>
  );
};

export default Header;
