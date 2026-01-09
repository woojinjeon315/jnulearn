import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import "./App.css"; 


import Chat from "./pages/Chat";
import Timetable from "./pages/Timetable";

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <nav className="app-nav">
          <Link to="/" className="nav-link">
            📅 시간표
          </Link>
          <Link to="/chat" className="nav-link">
            🤖 챗봇
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={<Timetable />} />
          <Route path="/chat" element={<Chat />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}