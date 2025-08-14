import React from "react";
import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Extensions from "./pages/Extensions";
import Keywords from "./pages/Keywords";
import NotFound from "./pages/NotFound";
import "./styles/App.css";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/extensions" element={<Extensions />} />
        <Route path="/keywords" element={<Keywords />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}

export default App;
