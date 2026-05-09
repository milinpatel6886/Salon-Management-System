import React, { useEffect } from "react";
import { RouterProvider } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import { AuthProvider } from "./context/AuthContext.jsx";
import { LoadingProvider, useLoading } from "./context/LoadingContext.jsx";
import LoadingSpinner from "./components/LoadingSpinner.jsx";
import router from "./routes";

function AppContent() {
  return (
    <>
      <LoadingSpinner />
      <ToastContainer
        position="top-right"
        autoClose={3000}
        toastStyle={{
          background: "#1c1915",
          color: "#f5f0e8",
          border: "1px solid rgba(201,169,110,0.2)",
        }}
      />
      <RouterProvider router={router} />
    </>
  );
}

function App() {
  return (
    <AuthProvider>
      <LoadingProvider>
        <AppContent />
      </LoadingProvider>
    </AuthProvider>
  );
}

export default App;
