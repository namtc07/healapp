import React from "react";
import { Link } from "react-router-dom";

const baseClasses =
  "flex h-14 w-[18.5rem] items-center justify-center rounded-md bg-gradient-to-r from-[#FFCC21] to-[#FF963C] text-center font-['Inter'] text-lg text-white transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#FFCC21]";

export default function ComponentBtn({ label, to, type = "button", onClick }) {
  if (to) {
    return (
      <Link to={to} className={baseClasses} role="button" aria-label={label}>
        {label}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={baseClasses} aria-label={label}>
    {label}
  </button>
);
}
