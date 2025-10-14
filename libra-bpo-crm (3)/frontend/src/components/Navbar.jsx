import React from "react";

const Navbar = () => {
  return (
    <nav className="p-4 bg-blue-600 text-white flex justify-between items-center">
      <h1 className="text-xl font-bold">Libra BPO CRM</h1>
      <div className="flex gap-4">
        <a href="/">Home</a>
        <a href="/dashboard">Dashboard</a>
        <a href="/login">Login</a>
      </div>
    </nav>
  );
};

export default Navbar;