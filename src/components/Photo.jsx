import React from "react";

const ComponentPhoto = ({ image, name }) => (
  <figure className="relative h-[14.625rem] w-[14.625rem] cursor-pointer overflow-hidden rounded-sm shadow-sm transition-transform duration-200 hover:-translate-y-1">
    <img src={image} alt={name} className="h-full w-full object-cover" loading="lazy" decoding="async" width="234" height="234" />
    <figcaption className="absolute bottom-0 left-0 flex h-9 w-full items-center bg-[#FFCC21]/90 px-3">
      <span className="font-['Inter'] text-sm font-medium uppercase tracking-wide text-white">{name}</span>
    </figcaption>
  </figure>
);

export default ComponentPhoto;
