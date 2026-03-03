"use client";

import { useState, useEffect } from "react";

export function useSellerAuth() {
  const [loggedIn, setLoggedIn] = useState(false);

  useEffect(() => {
    setLoggedIn(localStorage.getItem("hereai_seller_auth") === "1");
  }, []);

  const login = () => {
    localStorage.setItem("hereai_seller_auth", "1");
    setLoggedIn(true);
  };

  const logout = () => {
    localStorage.removeItem("hereai_seller_auth");
    setLoggedIn(false);
  };

  return { loggedIn, login, logout };
}
