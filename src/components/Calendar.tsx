"use client";

import { useState, useEffect } from "react";
import { GiOphiuchus } from "react-icons/gi";
import {
  TbZodiacAries,
  TbZodiacTaurus,
  TbZodiacGemini,
  TbZodiacCancer,
  TbZodiacLeo,
  TbZodiacVirgo,
  TbZodiacLibra,
  TbZodiacScorpio,
  TbZodiacSagittarius,
  TbZodiacCapricorn,
  TbZodiacAquarius,
  TbZodiacPisces,
} from "react-icons/tb";
import Header from "./Header";
import CalendarInfo from "./CalendarInfo";

const MONTHS = [
  "March",
  "April",
  "May",
  "June",
  "Quintilis",
  "Sextilis",
  "September",
  "October",
  "November",
  "December",
  "January",
  "February",
  "Undecimber",
];

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const WEEKDAYS_SHORT = ["S", "M", "T", "W", "T", "F", "S"];

const DAYS_PER_MONTH = 28;

const ZODIAC_ICONS = [
  TbZodiacPisces, // March (Pisces: Mar 11 - Apr 18)
  TbZodiacAries, // April (Aries: Apr 18 - May 13)
  TbZodiacTaurus, // May (Taurus: May 13 - Jun 21)
  TbZodiacGemini, // June (Gemini: Jun 21 - Jul 20)
  TbZodiacCancer, // Quintilis (Cancer: Jul 20 - Aug 10)
  TbZodiacLeo, // Sextilis (Leo: Aug 10 - Sep 16)
  TbZodiacVirgo, // September (Virgo: Sep 16 - Oct 30)
  TbZodiacLibra, // October (Libra: Oct 30 - Nov 23)
  TbZodiacScorpio, // November (Scorpius: Nov 23 - Nov 29)
  GiOphiuchus, // December (Ophiuchus: Nov 29 - Dec 17) - 13th sign!
  TbZodiacSagittarius, // January (Sagittarius: Dec 17 - Jan 20)
  TbZodiacCapricorn, // February (Capricornus: Jan 20 - Feb 16)
  TbZodiacAquarius, // Undecimber (Aquarius: Feb 16 - Mar 11)
];

const ZODIAC_CLASSES = [
  "zodiac--pisces",
  "zodiac--aries",
  "zodiac--taurus",
  "zodiac--gemini",
  "zodiac--cancer",
  "zodiac--leo",
  "zodiac--virgo",
  "zodiac--libra",
  "zodiac--scorpio",
  "zodiac--ophiuchus", // Updated for Ophiuchus
  "zodiac--sagittarius",
  "zodiac--capricorn",
  "zodiac--aquarius",
];

// Calculate what day it is in our 13-month calendar system
function getCurrentCalendarDate(): {
  month: number;
  day: number;
  year: number;
} {
  const now = new Date();
  const year = now.getFullYear();

  // Our calendar starts March 1st (month 0 = March)
  // Each month has exactly 28 days
  // Day 365 (or 366 in leap year) is Day of World Peace

  // Calculate day of year (1-365/366)
  const startOfYear = new Date(year, 0, 1);
  const diffTime = now.getTime() - startOfYear.getTime();
  const dayOfYear = Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;

  // Our calendar starts March 1 which is day 60 (or 61 in leap year)
  const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  const marchFirst = isLeapYear ? 61 : 60;

  // Adjust day to our calendar (March 1 = day 1 of month 0)
  let calendarDay: number;
  let calendarYear = year;

  if (dayOfYear >= marchFirst) {
    // We're in March or later of the same year
    calendarDay = dayOfYear - marchFirst + 1;
  } else {
    // We're in Jan/Feb, which is months 10-11 of the PREVIOUS calendar year
    calendarYear = year - 1;
    const prevYearLeap =
      (calendarYear % 4 === 0 && calendarYear % 100 !== 0) ||
      calendarYear % 400 === 0;
    const prevYearDays = prevYearLeap ? 366 : 365;
    const prevMarchFirst = prevYearLeap ? 61 : 60;
    calendarDay = prevYearDays - prevMarchFirst + 1 + dayOfYear;
  }

  // Day 365 is World Peace Day (not part of any month)
  if (calendarDay > 364) {
    return { month: -1, day: 365, year: calendarYear }; // Special day
  }

  // Calculate month (0-12) and day within month (1-28)
  const month = Math.floor((calendarDay - 1) / 28);
  const day = ((calendarDay - 1) % 28) + 1;

  return { month, day, year: calendarYear };
}

export default function Calendar() {
  const todayDate = getCurrentCalendarDate();
  const [currentMonth, setCurrentMonth] = useState(
    todayDate.month >= 0 ? todayDate.month : 0
  );
  const [currentYear, setCurrentYear] = useState(todayDate.year);
  const [isDark, setIsDark] = useState(false);
  const [currentView, setCurrentView] = useState<"calendar" | "info">(
    "calendar"
  );

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-theme",
      isDark ? "dark" : "light"
    );
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(12);
      setCurrentYear(currentYear - 1);
    } else {
      setCurrentMonth(currentMonth - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 12) {
      setCurrentMonth(0);
      setCurrentYear(currentYear + 1);
    } else {
      setCurrentMonth(currentMonth + 1);
    }
  };

  const ZodiacIcon = ZODIAC_ICONS[currentMonth];
  const zodiacClass = ZODIAC_CLASSES[currentMonth];

  const days = Array.from({ length: DAYS_PER_MONTH }, (_, i) => i + 1);

  return (
    <>
      <Header
        currentView={currentView}
        currentYear={currentYear}
        isDark={isDark}
        onViewChange={setCurrentView}
        onThemeToggle={toggleTheme}
      />

      {currentView === "calendar" ? (
        <div className={`calendar ${zodiacClass}`}>
          <div className={`calendar__container ${zodiacClass}`}>
            <header className="calendar__header">
              <span className="calendar__title">{MONTHS[currentMonth]}</span>
              <span className={`calendar__zodiac ${zodiacClass}`}>
                <ZodiacIcon />
              </span>
            </header>

            <div className="calendar__weekdays">
              {WEEKDAYS.map((day) => (
                <div key={day} className="calendar__weekday">
                  {day}
                </div>
              ))}
            </div>

            <div className="calendar__days">
              {days.map((day) => {
                const isToday =
                  currentMonth === todayDate.month &&
                  currentYear === todayDate.year &&
                  day === todayDate.day;
                return (
                  <div
                    key={day}
                    className={`calendar__day ${zodiacClass} ${
                      isToday ? "calendar__day--today" : ""
                    }`}
                  >
                    {day}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mini-calendars">
            <h2 className="mini-calendars__title">All Months</h2>
            <div className="mini-calendars__grid">
              {MONTHS.map((month, index) => {
                const MiniZodiacIcon = ZODIAC_ICONS[index];
                const miniZodiacClass = ZODIAC_CLASSES[index];
                const isActive = index === currentMonth;

                return (
                  <div
                    key={month}
                    className={`mini-calendar ${miniZodiacClass} ${
                      isActive ? "mini-calendar--active" : ""
                    }`}
                    onClick={() => setCurrentMonth(index)}
                  >
                    <div className="mini-calendar__header">
                      <span className="mini-calendar__title">{month}</span>
                      <span
                        className={`mini-calendar__zodiac ${miniZodiacClass}`}
                      >
                        <MiniZodiacIcon />
                      </span>
                    </div>
                    <div className="mini-calendar__weekdays">
                      {WEEKDAYS_SHORT.map((day, i) => (
                        <div key={i} className="mini-calendar__weekday">
                          {day}
                        </div>
                      ))}
                    </div>
                    <div className="mini-calendar__days">
                      {days.map((day) => {
                        const isToday =
                          index === todayDate.month &&
                          currentYear === todayDate.year &&
                          day === todayDate.day;
                        return (
                          <div
                            key={day}
                            className={`mini-calendar__day ${
                              isToday
                                ? `mini-calendar__day--today ${miniZodiacClass}`
                                : ""
                            }`}
                          >
                            {day}
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      ) : (
        <CalendarInfo isDark={isDark} />
      )}
    </>
  );
}
