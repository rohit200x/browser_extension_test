import React from "react";
import { Link } from "react-router-dom";
import "../styles/App.css"; // No 'from' or destructuring
const NotFound = () => {
  return (
    <div className={styles.notFound}>
      <h1>404 - Page Not Found</h1>
      <p>The page you're looking for doesn't exist.</p>
      <Link to="/">Go back to home</Link>
    </div>
  );
};

export default NotFound;
