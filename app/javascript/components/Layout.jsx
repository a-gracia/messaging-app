import React from "react";
import NavBar from "./NavBar";

export default ({ children }) => {
  return (
    <>
      <NavBar />
      <div className="container">{children}</div>
    </>
  );
};
