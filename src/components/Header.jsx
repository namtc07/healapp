import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";

const navItems = [
  { key: "record", label: "自分の記録", to: "/", Icon: RecordIcon },
  { key: "challenge", label: "チャレンジ", to: "/top-page", Icon: ChallengeIcon },
  { key: "notice", label: "お知らせ", to: "/columns", Icon: NoticeIcon, badge: "1" },
];

const drawerItems = [
  { label: "自分の記録", to: "/" },
  { label: "体重グラフ", to: "/#body-record" },
  { label: "目標", to: "/#my-exercise" },
  { label: "選択中のコース", to: "/top-page" },
  { label: "コラム一覧", to: "/columns" },
  { label: "設定", to: "/#" },
];

export default function Header() {
  const { pathname } = useLocation();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const dropdownRef = useRef(null);
  const closeDrawer = useCallback(() => setIsDrawerOpen(false), []);
  const toggleDrawer = useCallback(() => {
    setIsDrawerOpen((prev) => !prev);
  }, []);
  const { isAuthenticated, user, logout } = useAuth();
  const userInitials = useMemo(() => getInitials(user?.name), [user?.name]);

  const handleLogout = useCallback(() => {
    logout();
    closeDrawer();
  }, [closeDrawer, logout]);

  useEffect(() => {
    if (!isDrawerOpen) {
      return undefined;
    }
    const handleKeydown = (event) => {
      if (event.key === "Escape") {
        closeDrawer();
      }
    };
    document.addEventListener("keydown", handleKeydown);
    return () => {
      document.removeEventListener("keydown", handleKeydown);
    };
  }, [isDrawerOpen, closeDrawer]);

  useEffect(() => {
    if (!isDrawerOpen) {
      return undefined;
    }
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        closeDrawer();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isDrawerOpen, closeDrawer]);

  return (
    <header className="shadow-soft sticky top-0 z-40 bg-[#414141]">
      <div className="relative mx-auto flex flex-wrap items-center gap-4 p-4 md:max-w-6xl md:justify-between">
        <Link to="/" aria-label="Go to home" className="flex h-16 w-36 flex-shrink-0 items-center px-2">
          <span aria-hidden className="absolute h-16 w-36 bg-[#ff963c] opacity-[0.0001]" />
          <LogoIcon />
        </Link>

        <div className="flex w-full flex-wrap items-center justify-center gap-4 md:flex-nowrap md:w-auto md:justify-end md:gap-6">
          {isAuthenticated ? (
            <>
              {navItems.map(({ key, label, to, Icon, badge }) => {
                const isActive = key === "record" ? pathname === to : pathname.startsWith(to);
                return (
                  <Link
                    key={key}
                    to={to}
                    aria-current={isActive ? "page" : undefined}
                    className={`group relative flex h-12 w-full max-w-[10rem] items-center gap-3 rounded-md px-2 transition hover:text-[#ff963c] focus:outline-none focus-visible:ring-2 focus-visible:ring-white md:w-40 ${
                      isActive ? "text-[#ff963c]" : "text-white"
                    }`}
                  >
                    <span
                      aria-hidden
                      className="pointer-events-none absolute inset-0 rounded-md bg-[#ff963c] opacity-[0.0001]"
                    />
                    <div className="relative flex h-8 w-8 items-center justify-center">
                      <span
                        aria-hidden
                        className="pointer-events-none absolute h-8 w-8 rounded-full bg-[#ff963c] opacity-[0.0001]"
                      />
                      <Icon />
                      {badge ? (
                        <div className="absolute -top-1 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-[#EA6C00] font-inter text-[10px] leading-[12px] text-white">
                          {badge}
                        </div>
                      ) : null}
                    </div>
                    <span
                      className={`w-full text-center font-light leading-[1.4375rem] md:w-24 md:text-left ${
                        isActive ? "text-[#ff963c]" : "text-white"
                      }`}
                    >
                      {label}
                    </span>
                  </Link>
                );
              })}

              <div className="hidden items-center gap-3 md:flex">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-[#FFCC21] to-[#FF963C] text-sm font-semibold uppercase text-white">
                  {userInitials}
                </div>
                <div className="flex flex-col leading-tight text-white">
                  <span className="text-[10px] text-[#FFCC21]">ログイン中</span>
                  <span className="text-sm font-semibold">{user?.name}</span>
                </div>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-full border border-[#FFCC21] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#FFCC21] hover:text-[#2E2E2E]"
                >
                  ログアウト
                </button>
              </div>

              <button
                type="button"
                onClick={toggleDrawer}
                aria-expanded={isDrawerOpen}
                aria-controls="header-drawer-menu"
                className="flex justify-center md:ml-6 md:mr-2"
                aria-label="Toggle menu"
              >
                <svg width={32} height={32} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect opacity="0.01" width={32} height={32} fill="#FF963C" />
                  <path d="M3 8H29" stroke="#FF963C" strokeWidth={3} />
                  <path d="M3 16H29" stroke="#FF963C" strokeWidth={3} />
                  <path d="M3 24H29" stroke="#FF963C" strokeWidth={3} />
                </svg>
              </button>
              {isDrawerOpen ? (
                <aside
                  id="header-drawer-menu"
                  ref={dropdownRef}
                  role="menu"
                  className="absolute right-0 top-[calc(100%)] w-72 max-w-[90vw] bg-[#767676] text-white shadow-lg"
                >
                  <ul className="divide-y divide-[#8d8d8d]" role="none">
                    {drawerItems.map((item) => (
                      <li key={item.label} role="none">
                        <Link
                          role="menuitem"
                          to={item.to}
                          onClick={closeDrawer}
                          className="flex h-14 items-center px-6 text-base transition-colors hover:bg-[#8b8b8b]"
                        >
                          {item.label}
                        </Link>
                      </li>
                    ))}
                    <li role="none" className="md:hidden">
                      <button
                        type="button"
                        onClick={handleLogout}
                        className="flex h-14 w-full items-center px-6 text-base transition-colors hover:bg-[#8b8b8b]"
                      >
                        ログアウト
                      </button>
                    </li>
                  </ul>
                </aside>
              ) : null}
            </>
          ) : (
            <div className="flex w-full items-center justify-end gap-4 md:w-auto">
              <Link
                to="/columns"
                className="flex h-12 items-center gap-3 rounded-md px-4 text-white transition hover:text-[#ff963c] focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <NoticeIcon />
                <span className="text-sm font-light leading-[1.4375rem]">コラム一覧</span>
              </Link>
              <Link
                to="/login"
                className="rounded-full border border-[#FFCC21] px-6 py-2 text-sm font-medium text-white transition hover:bg-[#FFCC21] hover:text-[#2E2E2E]"
              >
                ログイン
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

function getInitials(name = "") {
  if (!name) return "";
  const trimmed = name.trim();
  if (!trimmed) return "";
  const parts = trimmed.split(/\s+/);
  const first = parts[0]?.[0] ?? "";
  const last = parts.length > 1 ? parts[parts.length - 1]?.[0] ?? "" : "";
  return `${first}${last}`.toUpperCase();
}

function LogoIcon() {
  return (
    <svg width={109} height={40} viewBox="0 0 109 40" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g clipPath="url(#clip0_4_130)">
        <path
          d="M15.8646 11.5165H25.3419V19.313H28.9509V0.0280151H25.3419V8.15522H15.8646V0.0280151H12.228V19.313H15.8646V11.5165Z"
          fill="#FF963C"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M37.6932 19.6436C39.7594 19.6436 42.1012 18.9273 43.5338 17.4395L41.3848 15.3182C40.6134 16.1173 38.988 16.5855 37.7483 16.5855C35.3789 16.5855 33.9188 15.3735 33.6984 13.6928H44.3052C44.8286 8.10019 41.991 5.29001 37.4452 5.29001C33.0372 5.29001 30.2271 8.26547 30.2271 12.3979C30.2271 16.7508 33.0096 19.6436 37.6932 19.6436ZM37.5553 8.26547C39.4839 8.26547 40.8615 9.14706 41.0817 10.9102H33.7536C34.2494 9.14707 35.7372 8.26547 37.5553 8.26547H37.5553Z"
          fill="#FF963C"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M52.8958 19.6983C54.411 19.6708 56.5324 18.8992 57.3038 17.3014L57.4691 19.2851H60.6373V5.70281H57.4139L57.3038 7.57622C56.5324 6.22624 54.7968 5.37224 52.9785 5.37224C49.0112 5.34465 45.8979 7.79668 45.8979 12.4801C45.8979 17.2461 48.8735 19.7259 52.8957 19.6983L52.8958 19.6983ZM53.2814 8.37518C58.5711 8.37518 58.5711 16.6125 53.2814 16.6125C51.0498 16.6125 49.2592 15.0699 49.2592 12.4802C49.2592 9.89044 51.0498 8.37518 53.2814 8.37518Z"
          fill="#FF963C"
        />
        <rect x="63.0323" y="0.0275879" width="3.33355" height="19.2575" fill="#FF963C" />
        <path
          d="M82.6182 12.3424C82.6182 10.3037 83.9955 8.62317 85.9791 8.62317C87.77 8.62317 89.0648 9.67017 89.0648 12.1495V19.285H92.426V12.1221C92.426 8.12733 90.7179 5.51014 86.8607 5.51014C85.318 5.51014 83.8303 5.9784 82.6182 7.54871V0H79.257V19.285H82.6182V12.3424Z"
          fill="#FF963C"
        />
        <path
          d="M70.8417 14.491C70.8417 17.8798 72.7702 19.5602 75.7179 19.4501C76.7374 19.4225 77.5363 19.2572 78.5006 18.8715L77.5638 16.0062C77.068 16.2543 76.4618 16.4196 75.9384 16.4196C74.8915 16.4196 74.1752 15.7859 74.1752 14.491V8.62283H77.9496V5.73013H74.2028V2.418H70.8417V5.73013H68.307V8.62283H70.8417L70.8417 14.491Z"
          fill="#FF963C"
        />
        <path
          d="M105.449 5.37201L101.771 13.6346L98.1082 5.37201H94.5596L99.9926 17.6288L92.3602 34.7745L79.0009 23.434L0 23.4407V26.5777L77.775 26.5792L93.5334 39.9999L109 5.37201H105.449Z"
          fill="#FF963C"
        />
      </g>
      <defs>
        <clipPath id="clip0_4_130">
          <rect width={109} height="39.9999" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

function RecordIcon() {
  return (
    <svg width={27} height={26} viewBox="0 0 27 26" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path
        d="M26.5491 7.66507L25.5569 6.67398C24.9562 6.07205 23.9812 6.07327 23.3793 6.67398L22.452 7.60245L25.6208 10.7712L26.5491 9.84378C27.1499 9.24197 27.1499 8.267 26.5491 7.66507H26.5491Z"
        fill="#FF963C"
      />
      <path d="M13.76 16.2868V19.4561H16.9294L24.7571 11.6284L21.5879 8.45898L13.76 16.2868Z" fill="#FF963C" />
      <rect x="6.34717" y="6.93436" width="8.9516" height="1.49193" fill="#FF963C" />
      <rect x="6.34717" y="12.3984" width="8.9516" height="1.49193" fill="#FF963C" />
      <rect x="6.36633" y="17.8626" width="5.47042" height="1.49193" fill="#FF963C" />
      <path
        d="M19.5858 23.5985C19.5858 23.826 19.4027 24.0117 19.1775 24.0129H2.36658C2.14148 24.0117 1.9596 23.826 1.95838 23.5985V2.40259C1.9596 2.17407 2.14149 1.98828 2.36658 1.98718H19.1775C19.4027 1.98828 19.5858 2.17407 19.5858 2.40259V8.38971L21.5441 6.40253V2.40259C21.543 1.07593 20.4861 0.0011 19.1775 0H2.36658C1.05933 0.0011 0.00147 1.07593 0 2.40259V23.5985C0.00146 24.9252 1.05933 25.9989 2.36658 26H19.1775C20.4861 25.9989 21.543 25.7748 21.5441 24.4482V16.9488L19.5858 18.9359V23.5985Z"
        fill="#FF963C"
      />
    </svg>
  );
}

function ChallengeIcon() {
  return (
    <svg width={23} height={30} viewBox="0 0 23 30" fill="none" xmlns="http://www.w3.org/2000/svg">
      <g clipPath="url(#clip0_4_44)">
        <path
          d="M6.7522 13.468L5.93994 14.0223C6.45923 14.7839 7.12182 15.4266 7.88086 15.9232L8.41895 15.0993C7.76661 14.6732 7.19825 14.1201 6.7522 13.468Z"
          fill="#FF963C"
        />
        <path
          d="M10.2858 4.71515C10.6978 4.62921 11.1062 4.58795 11.51 4.58795C11.8806 4.58795 12.2466 4.62213 12.6033 4.68915L12.7845 3.7229C12.3679 3.64532 11.9419 3.604 11.51 3.604C11.0403 3.604 10.5624 3.65228 10.0858 3.75116L10.067 3.75592L10.2695 4.71747L10.2858 4.71515Z"
          fill="#FF963C"
        />
        <path
          d="M8.31811 5.46692L7.76245 4.65601C7.0022 5.17615 6.35962 5.83887 5.86401 6.59803L6.68798 7.13587C7.11278 6.48377 7.66601 5.91297 8.31811 5.46692Z"
          fill="#FF963C"
        />
        <path
          d="M5.77393 10.2433C5.77393 9.87139 5.80909 9.50421 5.87622 9.1452L4.91016 8.96399C4.83106 9.38178 4.79004 9.80908 4.79004 10.2433C4.79004 10.7141 4.83814 11.1908 4.93823 11.6686L4.94067 11.6804L5.90332 11.4791L5.90088 11.4686C5.81494 11.0566 5.77393 10.647 5.77393 10.2433V10.2433Z"
          fill="#FF963C"
        />
        <path
          d="M12.7145 15.8912C12.3024 15.9772 11.8939 16.0183 11.4903 16.0183C11.1161 16.0183 10.7464 15.9831 10.3863 15.9147L10.204 16.881C10.6229 16.9599 11.0538 17.0011 11.4904 17.0011C11.9598 17.0011 12.4366 16.9528 12.9144 16.854L12.9203 16.8527L12.7201 15.89L12.7145 15.8912Z"
          fill="#FF963C"
        />
        <path
          d="M18.0614 8.83667L18.0568 8.81299L17.094 9.0166L17.0986 9.03784C17.1846 9.44861 17.2258 9.85815 17.2258 10.2618C17.2258 10.6385 17.1893 11.0093 17.121 11.3706L18.0874 11.5542C18.1674 11.1328 18.2085 10.7008 18.2085 10.2618C18.2085 9.79223 18.1616 9.31444 18.0614 8.83666V8.83667Z"
          fill="#FF963C"
        />
        <path
          d="M14.673 15.0415L15.2273 15.8536C15.9888 15.3346 16.6326 14.672 17.1292 13.9139L16.3065 13.375C15.8793 14.027 15.3262 14.5956 14.673 15.0415L14.673 15.0415Z"
          fill="#FF963C"
        />
        <path
          d="M16.2421 7.02493L17.0531 6.46933C16.5317 5.70902 15.8678 5.06638 15.1086 4.57199L14.572 5.3959C15.2252 5.82083 15.7949 6.37277 16.2421 7.02493Z"
          fill="#FF963C"
        />
        <path
          d="M14.8721 9.13995L12.5415 8.80145L11.4995 6.69L10.4575 8.80145L8.12695 9.13995L9.81323 10.7838L9.41528 13.1044L11.4995 12.0087L13.5837 13.1044L13.1858 10.7838L14.8721 9.13995Z"
          fill="#FF963C"
        />
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M21.6128 10.5726C21.6128 7.65613 20.479 5.00561 18.6521 3.09534C17.6625 2.06079 16.4657 1.23926 15.1339 0.70374C14.0046 0.2483 12.7798 0 11.501 0C10.2119 0 8.97461 0.25293 7.83875 0.71558C6.51709 1.2522 5.33167 2.06787 4.34888 3.09534C2.52173 5.00562 1.38794 7.65613 1.38794 10.5726C1.38794 13.4879 2.52173 16.1361 4.34888 18.0463C6.17603 19.9589 8.71118 21.144 11.501 21.144C14.2895 21.144 16.8248 19.9589 18.6521 18.0463C20.479 16.1361 21.6128 13.4879 21.6128 10.5726ZM11.501 19.1774C9.2246 19.1774 7.17346 18.217 5.67956 16.6575C4.18896 15.0957 3.26928 12.9524 3.26928 10.5726C3.26928 8.19287 4.18896 6.04602 5.67956 4.48767C6.65331 3.47192 7.8623 2.70935 9.21899 2.3009C9.94165 2.08557 10.7084 1.96789 11.501 1.96789C12.2811 1.96789 13.0365 2.07958 13.7513 2.29382C15.1193 2.69751 16.3406 3.46496 17.3213 4.48767C18.8119 6.04602 19.7316 8.19287 19.7316 10.5726C19.7316 12.9524 18.8119 15.0957 17.3213 16.6575C15.8273 18.217 13.7773 19.1774 11.501 19.1774H11.501Z"
          fill="#FF963C"
        />
        <path
          d="M4.23693 19.2418C4.0841 19.1181 3.92992 18.9957 3.78161 18.8639L3.78051 18.8675L3.76867 18.858L0.10461 26.7048L0 26.9861L0.13892 27.2061C0.23902 27.3592 0.40125 27.4499 0.58265 27.4499H0.66847L4.17006 26.3612L5.55519 29.6755C5.64125 29.8708 5.82704 30.0003 6.04262 30.0003C6.24733 30.0003 6.43337 29.8803 6.51918 29.6943L9.35341 23.6259L10.1901 21.8429L10.1867 21.8416L10.1925 21.8275C7.96107 21.5097 5.9225 20.587 4.23695 19.2418L4.23693 19.2418Z"
          fill="#FF963C"
        />
        <path
          d="M20.0542 20.6375L19.2314 18.8686L19.228 18.8709L19.2222 18.858C17.5745 20.3092 15.5334 21.3249 13.2903 21.7357C13.1323 21.764 12.9761 21.7958 12.8159 21.8169L12.8171 21.8204L12.803 21.824L16.4763 29.6943C16.562 29.8814 16.748 30.0003 16.9529 30.0003C17.1685 30.0003 17.3542 29.8708 17.4402 29.6755L18.8254 26.3612L22.2598 27.4262L22.3408 27.4499H22.4128C22.594 27.4499 22.7563 27.3592 22.8564 27.2062L23.0002 26.9391L20.0542 20.6375Z"
          fill="#FF963C"
        />
      </g>
      <defs>
        <clipPath id="clip0_4_44">
          <rect width="23.0002" height="30.0003" fill="white" />
        </clipPath>
      </defs>
    </svg>
  );
}

function NoticeIcon() {
  return (
    <svg width={32} height={32} viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect opacity="0.01" width={32} height={32} fill="#FF963C" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M28.5 25.2975H16.0722L8.07178 31V25.2975H3.5V3H28.5V25.2975H28.5ZM26.2142 5.27186H5.78577V23.0256H10.3576V26.5755L15.3374 23.0256H26.2142V5.27186ZM17.3634 13.391V19.9249H14.7335V13.391H17.3634ZM16.048 11.4314C16.9555 11.4314 17.6913 10.6998 17.6913 9.79798C17.6913 8.896 16.9555 8.16444 16.048 8.16444C15.1405 8.16444 14.4044 8.89601 14.4044 9.79798C14.4044 10.6998 15.1405 11.4314 16.048 11.4314Z"
        fill="#FF963C"
      />
    </svg>
  );
}
