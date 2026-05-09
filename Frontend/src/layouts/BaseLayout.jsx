import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar.jsx";

const BaseLayout = () => {
  return (
    <div className="client-layout">
      <Navbar />
      <main className="client-main">
        <Outlet />
      </main>
    </div>
  );
};

export default BaseLayout;
