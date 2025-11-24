import React from "react";
import Dashboard from "./Dashboard";

function Sidebar({ user }) {
  return (
    <div>
      <h2>Sidebar Component</h2>
      <Dashboard user={user} />
    </div>
  );
}
export default Sidebar;
