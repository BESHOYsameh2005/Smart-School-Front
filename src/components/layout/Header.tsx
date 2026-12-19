import { Search } from "lucide-react";
import "./Header.css";

function BellIcon() {
  return (
    <svg
      width="28"
      height="28"
      viewBox="0 0 28 28"
      fill="none"
      stroke="#142F63"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 10.5a7 7 0 0 0-14 0c0 8.2-3.5 10.5-3.5 10.5h21S21 18.7 21 10.5Z" />
      <path d="M15.9 24.5a2.1 2.1 0 0 1-3.8 0" />
    </svg>
  );
}

function UserAvatar() {
  return (
    <svg width="41" height="41" viewBox="0 0 41 41" fill="none" aria-hidden="true">
      <circle cx="20.5" cy="20.5" r="20" fill="#DDE5F1" stroke="#E3ECF8" />
      <circle cx="20.5" cy="19.2" r="5.33" fill="#8C9BB5" />
      <path
        d="M20.5 27.2C16.94 27.2 9.83 28.99 9.83 32.53V35.2H31.17V32.53C31.17 28.99 24.06 27.2 20.5 27.2Z"
        fill="#8C9BB5"
      />
    </svg>
  );
}

function ChevronDown() {
  return (
    <svg width="12" height="8" viewBox="0 0 12 8" fill="none" aria-hidden="true">
      <path
        d="M1.2 1.5L6 6.3L10.8 1.5"
        stroke="#142F63"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Header() {
  return (
    <header className="header">
      <div className="header-search">
        <Search size={18} strokeWidth={2} color="#142F63" />

        <input
          type="text"
          placeholder="Search..."
          aria-label="Search"
        />
      </div>

      <div className="header-actions">
        <button
          type="button"
          className="notification-button"
          aria-label="Notifications"
        >
          <BellIcon />
        </button>

        <span className="header-divider" aria-hidden="true" />

        <div className="header-user">
          <UserAvatar />

          <span className="header-user-name">Teacher Name</span>

          <ChevronDown />
        </div>
      </div>
    </header>
  );
}

export default Header;