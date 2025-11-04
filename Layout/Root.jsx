import React from "react";
import { Outlet } from "react-router";
import Header from "../components/Header/Header";

const Root = () => {
  return (
    <div>
      <h2>This is a root page</h2>
      <Header />
      <Outlet />
    </div>
  );
};

export default Root;
