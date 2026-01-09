import React, { useState } from "react";


const DAYS = ["월", "화", "수", "목", "금"];
const TIMES = [9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
const COLORS = ["#FFD6D6", "#FFF4BD", "#D4F0F0", "#D6E4FF", "#E8D9FF", "#FFD9FA"];

export default function Timetable() {
  const [events, setEvents] = useState([
    { id: 1, name: "자료구조", day: "월", time: 9, duration: 2, place: "공학3관", color: COLORS[0] },
    { id: 2, name: "인공지능", day: "수", time: 13, duration: 3, place: "IT관", color: COLORS[3] },
  ]);

  const addClass = (dayIndex, time) => {
    const name = window.prompt(`${DAYS[dayIndex]}요일 ${time}시에 추가할 강의명을 입력하세요:`);
    if (!name) return;
    const place = window.prompt("강의실을 입력하세요 (선택):") || "";
    const duration = parseInt(window.prompt("강의 시간(시간 단위):", "1"), 10) || 1;
    const randomColor = COLORS[Math.floor(Math.random() * COLORS.length)];

    const newEvent = {
      id: Date.now(),
      name,
      day: DAYS[dayIndex],
      time,
      duration,
      place,
      color: randomColor,
    };
    setEvents([...events, newEvent]);
  };

  const removeClass = (id) => {
    if (window.confirm("이 강의를 삭제하시겠습니까?")) {
      setEvents(events.filter((evt) => evt.id !== id));
    }
  };

  return (
    <div className="timetable-container">
      <h2 className="timetable-title">2025년 1학기 시간표</h2>
      <p className="timetable-desc">
        * 빈 칸을 클릭하면 강의를 추가할 수 있습니다.
      </p>

      <div className="timetable-grid">
        {/* 1. 헤더 (왼쪽 위 빈칸 + 요일들) */}
        <div className="grid-corner"></div>
        {DAYS.map((day, i) => (
          <div key={day} className="grid-header" style={{ gridColumn: i + 2, gridRow: 1 }}>
            {day}
          </div>
        ))}

        {TIMES.map((time, timeIndex) => (
          <React.Fragment key={time}>
            <div className="grid-time" style={{ gridRow: timeIndex + 2 }}>
              {time}
            </div>

            {DAYS.map((day, dayIndex) => (
              <div
                key={`${day}-${time}`}
                className="grid-cell"
                onClick={() => addClass(dayIndex, time)}
                style={{
                  gridColumn: dayIndex + 2,
                  gridRow: timeIndex + 2,
                }}
              />
            ))}
          </React.Fragment>
        ))}

        {events.map((evt) => {
          const dayIndex = DAYS.indexOf(evt.day);
          return (
            <div
              key={evt.id}
              className="event-card"
              onClick={(e) => {
                e.stopPropagation();
                removeClass(evt.id);
              }}
              style={{
                gridColumn: dayIndex + 2,
                gridRow: `${evt.time - 9 + 2} / span ${evt.duration}`,
                backgroundColor: evt.color,
              }}
            >
              <span>{evt.name}</span>
              <span className="event-place">{evt.place}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}