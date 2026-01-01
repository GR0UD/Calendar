"use client";

import React from "react";

interface CalendarInfoProps {
  isDark: boolean;
}

const CalendarInfo: React.FC<CalendarInfoProps> = ({ isDark }) => {
  return (
    <div className={`calendar-info ${isDark ? "dark" : ""}`}>
      <div className="info-content">
        <header className="info-header">
          <h1>The Mathematical Calendar</h1>
          <p className="subtitle">A 13-month system aligned with nature</p>
        </header>

        <section className="intro">
          <p>Thirteen months. Twenty-eight days each. One day of peace.</p>
        </section>

        <section className="time-consistency">
          <h2>Time Consistency</h2>
          <p>
            We measure time with consistent units. 60 seconds in a minute. 60
            minutes in an hour. 24 hours in a day. 7 days in a week.
          </p>
          <p>
            Then we reach months and the pattern breaks. Some have 30 days, some
            31, one has 28 or 29. Why?
          </p>
        </section>

        <section className="the-problem">
          <h2>The Problem</h2>
          <div className="math-display">
            <p>12 months × 4 weeks = 48 weeks</p>
            <p>But a year has 52 weeks</p>
            <p className="emphasis">52 − 48 = 4 weeks = 1 month</p>
          </div>
          <p className="note">We have been missing a month all along.</p>
        </section>

        <section className="the-solution">
          <h2>The Solution</h2>
          <div className="solution-points">
            <div className="point">
              <span className="number">13</span>
              <span className="label">months</span>
            </div>
            <div className="point">
              <span className="number">28</span>
              <span className="label">days each</span>
            </div>
            <div className="point">
              <span className="number">364</span>
              <span className="label">+ 1 day of peace</span>
            </div>
          </div>
        </section>

        <section className="natural-rhythm">
          <h2>Natural Rhythm</h2>
          <p>
            The 28-day cycle is not arbitrary. It is written in the movement of
            the moon, the pull of the tides, and the rhythms of life itself.
          </p>
          <ul className="cycles">
            <li>Lunar cycle — the moon completes its phases in 29.5 days</li>
            <li>
              Tidal patterns — spring and neap tides follow 28-day rhythms
            </li>
            <li>Biological rhythms — many life processes sync to this cycle</li>
            <li>Agricultural cycles — ancient farmers planted by the moon</li>
            <li>Coral spawning — reefs synchronize to lunar phases</li>
            <li>
              Animal behavior — crabs, fish, insects follow 28-day patterns
            </li>
          </ul>
          <p className="note">
            When we use 28-day months, we are not inventing something new. We
            are returning to the natural rhythm that life has always followed.
          </p>
        </section>

        <section className="history">
          <h2>History</h2>
          <p>
            The Romans named months by number. September was the seventh month,
            October the eighth. Then emperors renamed months after themselves.
          </p>
          <ul className="cycles">
            <li>Quintilis — fifth month — became July (Julius Caesar)</li>
            <li>Sextilis — sixth month — became August (Augustus)</li>
            <li>September — seventh — now the ninth month</li>
            <li>October — eighth — now the tenth month</li>
            <li>November — ninth — now the eleventh month</li>
            <li>December — tenth — now the twelfth month</li>
          </ul>
          <p className="note">
            Mathematics gave way to ego. The names no longer match the numbers.
          </p>
        </section>

        <section className="zodiac">
          <h2>The Thirteenth Sign</h2>
          <p>
            This calendar includes Ophiuchus, the serpent bearer — the 13th
            constellation that astronomy has always recognized.
          </p>
          <p>
            The sun passes through Ophiuchus from November 30 to December 18.
            Traditional astrology ignored it. We do not.
          </p>
          <p className="note">
            Each month in this calendar aligns with the actual position of
            constellations as they appear in the sky. Astronomy, not astrology.
          </p>
        </section>

        <section className="benefits">
          <h2>Benefits</h2>
          <ul className="cycles">
            <li>Predictable — every month has exactly 28 days</li>
            <li>Balanced — perfect 4-week months, no confusion</li>
            <li>Logical — matches the pattern of other time units</li>
            <li>Astronomical — aligned with celestial observations</li>
            <li>Practical — easier planning and scheduling</li>
            <li>
              Universal — the same day of the month is always the same weekday
            </li>
          </ul>
        </section>

        <section className="day-of-peace">
          <h2>The Day of World Peace</h2>
          <p>
            13 months × 28 days = 364 days. The 365th day belongs to no month
            and no week. It is a day outside of time — the Day of World Peace.
          </p>
          <p>
            In leap years, there are two such days. Days for reflection,
            celebration, and unity across all cultures and nations.
          </p>
        </section>

        <section className="adoption">
          <h2>Historical Attempts</h2>
          <p>
            The 13-month calendar is not a new idea. The International Fixed
            Calendar was proposed by Moses B. Cotsworth in 1902 and nearly
            adopted by the League of Nations.
          </p>
          <p>
            Eastman Kodak used it internally for 61 years. The idea has been
            supported by economists, scientists, and reformers worldwide.
          </p>
        </section>

        <section className="ancient-calendars">
          <h2>Ancient Lunar Calendars</h2>
          <p>
            Long before modern reform proposals, ancient civilizations tracked
            time using 13 lunar cycles. The early Roman calendar and Mayan
            systems both recognized this natural rhythm.
          </p>
          <ul className="cycles">
            <li>
              Roman calendar — originally tracked 13 lunar cycles per year
            </li>
            <li>Mayan Tun-Uc — 13 periods of 28 days, linked to the moon</li>
            <li>
              Ethiopian calendar — 12 months of 30 days plus a 13th short month
            </li>
            <li>Coptic calendar — same structure, still used today</li>
          </ul>
          <p className="note">
            The 13-month year is not a modern invention. It is a return to how
            humanity once measured time.
          </p>
        </section>

        <section className="cotsworth">
          <h2>The Cotsworth Plan</h2>
          <p>
            In 1902, Moses B. Cotsworth proposed the International Fixed
            Calendar: 13 months of exactly 28 days, plus a single Year Day
            outside the weekly cycle.
          </p>
          <ul className="cycles">
            <li>13 × 28 = 364 days in regular months</li>
            <li>Year Day — December 29th, belongs to no week</li>
            <li>Leap Day — added in leap years, also outside the week</li>
            <li>
              Sol — the proposed name for the 13th month, placed between June
              and July
            </li>
          </ul>
          <p className="note">
            The plan was seriously considered by the League of Nations in the
            1920s but was never globally adopted due to religious and
            traditional resistance.
          </p>
        </section>
      </div>
    </div>
  );
};

export default CalendarInfo;
