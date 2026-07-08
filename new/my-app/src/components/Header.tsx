import React from "react";
import "./Header.css";

interface HeaderProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  searchQuery,
  setSearchQuery,
}) => {
  return (
    <header className="header-wrapper glass">
      <div className="container header-container">
        {/* Store Logo */}
        <div className="header-logo">
          ROSHINI
        </div>

        {/* Search Input */}
        <div className="header-search-container">
          <div className="header-search-icon">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
          </div>
          <input
            type="text"
            className="header-search-input"
            placeholder="Search premium products, brands, tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>


      </div>
    </header>
  );
};
