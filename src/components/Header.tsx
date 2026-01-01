"use client";

import React from "react";
import {
  HiOutlineSun,
  HiOutlineMoon,
  HiOutlineInformationCircle,
  HiOutlineCalendar,
} from "react-icons/hi";

interface HeaderProps {
  currentView: "calendar" | "info";
  currentYear: number;
  isDark: boolean;
  onViewChange: (view: "calendar" | "info") => void;
  onThemeToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({
  currentView,
  currentYear,
  isDark,
  onViewChange,
  onThemeToggle,
}) => {
  return (
    <div className="header">
      <div className="header-nav">
        <div className="nav-tabs">
          <button
            className={`nav-tab ${currentView === "calendar" ? "active" : ""}`}
            onClick={() => onViewChange("calendar")}
          >
            <HiOutlineCalendar />
            <span>Calendar</span>
          </button>
          <button
            className={`nav-tab info-tab ${
              currentView === "info" ? "active" : ""
            }`}
            onClick={() => onViewChange("info")}
          >
            <HiOutlineInformationCircle />
            <span>Info</span>
          </button>
        </div>
        <div className="nav-year">
          <span className="year-loader">
            {currentYear
              .toString()
              .split("")
              .map((digit, index) => (
                <span key={index} className="year-digit">
                  {digit}
                </span>
              ))}
          </span>
        </div>
        <div className="nav-theme">
          <button
            className="theme-toggle__button"
            onClick={onThemeToggle}
            aria-label="Toggle theme"
          >
            {isDark ? <HiOutlineSun /> : <HiOutlineMoon />}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Header;
