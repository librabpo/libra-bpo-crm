import React from "react";

const Footer = () => {
  return (
    <footer className="mt-10 p-4 bg-gray-200 text-center text-sm text-gray-600">
      © {new Date().getFullYear()} Libra BPO CRM. All rights reserved.
    </footer>
  );
};

export default Footer;