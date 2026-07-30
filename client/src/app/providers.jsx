"use client";

import React from "react";
import StoreProvider from "@/state/redux";

const Providers = ({ children }) => {
  return <StoreProvider>{children}</StoreProvider>;
};

export default Providers;