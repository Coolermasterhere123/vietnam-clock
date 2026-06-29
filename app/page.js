'use client';
import { useState, useEffect } from 'react';

function getTime(timezone) {
  return new Date().toLocaleTimeString('en-US', {
    timeZone: timezone,
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  });
}

function getDate(timezone) {
  return new Date().toLocaleDateString('en-US', {
    timeZone: timezone,
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  });
}

function getDayOffset() {
  const ict = new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' });
  const pdt = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Vancouver' });
  const diff = (new Date(ict) - new Date(pdt)) / (1000 * 60 * 60 * 24);
  if (diff > 0) return '+1 day';
  if (diff < 0) return '-1 day';
  return 'same day';
}

export default function Home() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 1000);
    return () => clearInterval(id);
  }, []);

  const ictTime = getTime('Asia/Ho_Chi_Minh');
  const pdtTime = getTime('America/Vancouver');
  const ictDate = getDate('Asia/Ho_Chi_Minh');
  const pdtDate = getDate('America/Vancouver');
  const dayOffset = getDayOffset();

  return (
    <main className="container">
      <div className="header">
        <span className="title-icon">🏮</span>
        <h1 className="title">World Clock</h1>
        <span className="title-icon">🌏</span>
      </div>

      <div className="clocks">
        {/* Vietnam */}
        <div className="clock-card vietnam">
          <div className="flag">🇻🇳</div>
          <div className="zone-label">Vietnam</div>
          <div className="zone-abbr">ICT · UTC+7</div>
          <div className="time">{ictTime}</div>
          <div className="date">{ictDate}</div>
        </div>

        {/* Divider */}
        <div className="divider">
          <div className="divider-line" />
          <div className="offset-badge">
            <span className="offset-icon">✈️</span>
            <span className="offset-text">{dayOffset} · 15h ahead</span>
          </div>
          <div className="divider-line" />
        </div>

        {/* Home */}
        <div className="clock-card home">
          <div className="flag">🇨🇦</div>
          <div className="zone-label">Home</div>
          <div className="zone-abbr">PDT · UTC−7</div>
          <div className="time">{pdtTime}</div>
          <div className="date">{pdtDate}</div>
        </div>
      </div>

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Mono:wght@400;700&family=Inter:wght@300;400;500&display=swap');

        :global(body) {
          margin: 0;
          background: #0f0d0a;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .container {
          width: 100%;
          max-width: 420px;
          padding: 32px 20px;
          box-sizing: border-box;
        }

        .header {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          margin-bottom: 40px;
        }

        .title {
          font-family: 'Inter', sans-serif;
          font-weight: 300;
          font-size: 1.1rem;
          color: #8a7a6a;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          margin: 0;
        }

        .title-icon {
          font-size: 1.1rem;
        }

        .clocks {
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        .clock-card {
          background: #1a1612;
          border-radius: 16px;
          padding: 28px 24px;
          position: relative;
          overflow: hidden;
        }

        .clock-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
        }

        .vietnam::before {
          background: linear-gradient(90deg, #c8363a, #e8a020, #c8363a);
        }

        .home::before {
          background: linear-gradient(90deg, #1a4f9c, #e8403a, #1a4f9c);
        }

        .flag {
          font-size: 1.8rem;
          margin-bottom: 6px;
        }

        .zone-label {
          font-family: 'Inter', sans-serif;
          font-weight: 500;
          font-size: 0.85rem;
          color: #c8a870;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          margin-bottom: 2px;
        }

        .zone-abbr {
          font-family: 'Inter', sans-serif;
          font-size: 0.72rem;
          color: #5a4e3e;
          letter-spacing: 0.1em;
          margin-bottom: 16px;
        }

        .time {
          font-family: 'Space Mono', monospace;
          font-size: 3.2rem;
          font-weight: 700;
          color: #f0e8d8;
          letter-spacing: -0.02em;
          line-height: 1;
          margin-bottom: 10px;
        }

        .date {
          font-family: 'Inter', sans-serif;
          font-size: 0.8rem;
          color: #6a5e4e;
          font-weight: 400;
        }

        .divider {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 16px 0;
        }

        .divider-line {
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, transparent, #3a3020, transparent);
        }

        .offset-badge {
          display: flex;
          align-items: center;
          gap: 6px;
          background: #1a1612;
          border: 1px solid #2a2418;
          border-radius: 20px;
          padding: 5px 12px;
          white-space: nowrap;
        }

        .offset-icon {
          font-size: 0.8rem;
        }

        .offset-text {
          font-family: 'Inter', sans-serif;
          font-size: 0.7rem;
          color: #6a5e4e;
          letter-spacing: 0.05em;
        }
      `}</style>
    </main>
  );
}
