import React from "react";
import { useLoading } from "../context/LoadingContext.jsx";

const LoadingSpinner = () => {
  const { isLoading } = useLoading();

  if (!isLoading) return null;

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
      }}
    >
      <div style={{ textAlign: "center" }}>
        {/* Spinner */}
        <div
          style={{
            border: "4px solid #f3f3f3",
            borderTop: "4px solid #c9a96e",
            borderRadius: "50%",
            width: "50px",
            height: "50px",
            animation: "spin 1s linear infinite",
            margin: "0 auto 1rem",
          }}
        />
        {/* Loading text */}
        <p
          style={{
            color: "#fff",
            fontSize: "1.1rem",
            fontWeight: "500",
            margin: 0,
          }}
        >
          Loading...
        </p>
      </div>

      {/* Add CSS animation */}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default LoadingSpinner;
