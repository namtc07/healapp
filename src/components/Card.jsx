import React from "react";

export default function Card({ children, className = "", unstyled = false }) {
  const baseClasses = unstyled ? "" : "bg-white rounded-2xl p-4 shadow-soft";
  const combinedClasses = [baseClasses, className].filter(Boolean).join(" ");

  return <div className={combinedClasses}>{children}</div>;
}
