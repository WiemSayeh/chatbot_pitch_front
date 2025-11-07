import React from "react";
import { BrowserRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import { CSSTransition, TransitionGroup } from "react-transition-group";
import VideoBackground from "./components/VideoBackground";
import Chatbot from "./components/Chatbot";
import NextStep from "./components/NextStep";
import "./App.css"; // ✅ pour les animations

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <TransitionGroup>
      <CSSTransition key={location.key} classNames="fade" timeout={600}>
        <Routes location={location}>
          <Route path="/" element={<Chatbot />} />
          <Route path="/next" element={<NextStep />} />
        </Routes>
      </CSSTransition>
    </TransitionGroup>
  );
}

export default function App() {
  return (
    <Router>
      <VideoBackground />
      <div className="overlay"></div>

      {/* ✅ Logo en haut à gauche */}
      <div
        style={{
          position: "absolute",
          top: "20px",
          left: "25px",
          zIndex: 10,
        }}
      >
        <img
          src="/LOGO PYFAC 11 without glow(2).png"
          alt="PYFAC - Pitch Yourself For A Career"
          style={{
            width: "400px",
            height: "auto",
            objectFit: "contain",
          }}
        />
      </div>

      {/* ✅ Contenu avec animation */}
      <AnimatedRoutes />
    </Router>
  );
}
