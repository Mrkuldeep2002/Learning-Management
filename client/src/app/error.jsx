// src/app/error.jsx
"use client";
import React, { useEffect } from "react";
import Error500Page from "./error-500/page";

export default function ErrorBoundary({ error, reset }) {
  useEffect(() => {
    console.error("Application Crash Boundary:", error);
  }, [error]);

  return <Error500Page />;
}
