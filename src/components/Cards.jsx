import React from "react";
import Sidebar from "./Sidebar";
export default function Cards() {
  const user = { name: "Manisha", role: "Frontend Dev" };

  return (
    <div>
      <h2>Cards Component</h2>
      <Sidebar user={user} />
    </div>
  );
}
