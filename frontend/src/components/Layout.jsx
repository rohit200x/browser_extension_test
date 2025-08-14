import React from "react";
import Header from "./Header";
import Toast from "./Toast";
import styles from "../styles/components/Layout.module.css";

const Layout = ({ children }) => {
  return (
    <div className={styles.container}>
      <Header />
      <main className={styles.main}>{children}</main>
      <Toast />
    </div>
  );
};

export default Layout;
