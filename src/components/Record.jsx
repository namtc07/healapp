import React from "react";

const Record = ({ image, buttonLabel = "", name = "", onClick }) => (
  <div className="relative flex h-72 w-72 cursor-pointer flex-col items-center justify-center bg-[#FFCC21] p-6 text-center text-white">
    <div
      className="absolute inset-4 bg-cover bg-center"
      style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${image})` }}
    />
    <div className="relative z-10 flex h-full w-full flex-col items-center justify-center gap-4" onClick={onClick}>
      <div className="font-['Inter'] text-[1.5rem] font-semibold tracking-[0.2em] text-[#FFCC21]">{name}</div>
      <button
        type="button"
        className="rounded-sm bg-[#FF963C] px-6 py-2 text-sm font-medium text-white shadow transition hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
      >
        {buttonLabel}
      </button>
    </div>
  </div>
);
export default Record;
