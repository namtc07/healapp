import React from "react";

const ComponentHex = ({ name, isCup, onClick }) => (
  <div
    className="relative h-[8.5rem] w-[8.5rem] flex-shrink-0 cursor-pointer transition-transform duration-150 hover:-translate-y-1 focus-within:-translate-y-1"
    role="button"
    tabIndex={0}
    aria-label={name}
    onClick={onClick}
    onKeyDown={(e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onClick?.();
      }
    }}
  >
    <svg
      className="absolute inset-0 w-full h-full"
      viewBox="0 0 116 134"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <path d="M0 33.5L58 0L116 33.5V100.5L58 134L0 100.5L0 33.5Z" fill="url(#paint0_linear_7_553)" />
      <defs>
        <linearGradient
          id="paint0_linear_7_553"
          x1="25.9565"
          y1="165.202"
          x2="147.019"
          y2="118.302"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#FFCC21" />
          <stop offset={1} stopColor="#FF963C" />
        </linearGradient>
      </defs>
    </svg>
    <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-[56%] flex-col items-center justify-center text-white">
      <div className="flex h-[2.8rem] w-[3.3rem] items-center justify-center">
        {!isCup ? (
          <svg
            width="53"
            height="45"
            viewBox="0 0 53 45"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="block"
          >
            <g clipPath="url(#clip0_7_558)">
              <path
                d="M9.0234 40.2288C7.93441 41.3159 7.93624 43.0845 9.02877 44.1787C10.123 45.2713 11.8917 45.273 12.9805 44.1843L21.6829 35.4821L17.7255 31.5249L9.0234 40.2288Z"
                fill="white"
              />
              <path
                d="M52.2807 7.37263L44.4311 15.2493L43.1201 13.9338L50.7092 5.79414L49.9738 5.05622L41.807 12.6162L40.494 11.3004L48.1175 3.19507L47.3244 2.39758L39.1828 9.98285L37.8698 8.6651L45.7191 0.78833L44.9351 0C44.9351 0 37.5451 5.81378 33.8966 8.81451C32.6176 9.86383 32.103 11.6404 32.2822 13.2911C32.528 15.523 32.7987 16.3888 31.895 17.2959L24.239 24.9764C14.4183 15.1179 3.66828 4.32897 2.56159 3.23455C1.91059 2.59014 0.977608 2.59014 0.393128 3.17699C-1.64435 5.22173 4.50775 17.4365 12.612 27.6746C14.3017 25.97 15.839 24.4364 15.839 24.4364L35.5219 44.1858C36.7396 45.4082 38.5119 45.1255 39.4466 44.1858H39.4483C40.5317 43.0988 40.5317 41.333 39.4483 40.2457C37.3655 38.156 33.0964 33.8683 28.1764 28.9273L35.8245 21.2522C36.7432 20.3307 37.5915 20.6134 39.8161 20.8742C41.4858 21.0705 43.3137 20.5666 44.3668 19.2544C47.3334 15.5481 53.0001 8.09276 53.0001 8.09276L52.2807 7.37263Z"
                fill="white"
              />
            </g>
            <defs>
              <clipPath id="clip0_7_558">
                <rect width="53.0001" height={45} fill="white" />
              </clipPath>
            </defs>
          </svg>
        ) : (
          <svg width={34} height={40} viewBox="0 0 34 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <g clipPath="url(#clip0_7_537)">
              <path
                fillRule="evenodd"
                clipRule="evenodd"
                d="M34 4.04639C31.7853 4.04639 29.9036 2.30713 29.9036 0H4.14856C4.14856 2.30396 2.21631 4.04639 0 4.04639V6.66712H34V4.04639ZM1.70044 9.99988L6.90674 40H27.2008L32.3013 9.99988H1.70044ZM28.2861 13.3264L27.1519 20H6.95397L5.81981 13.3264H28.2861ZM9.78723 36.6672L8.6532 30.0001H25.4528L24.3203 36.6672H9.78723Z"
                fill="white"
              />
            </g>
            <defs>
              <clipPath id="clip0_7_537">
                <rect width={34} height={40} fill="white" />
              </clipPath>
            </defs>
          </svg>
        )}
      </div>
      <div className="mt-1 select-none text-sm font-semibold uppercase tracking-[0.18em] leading-[1.4]">{name}</div>
    </div>
  </div>
);

export default ComponentHex;
