import React, { useState, useEffect } from "react";
import IdentityGate from "./IdentityGate";
import Home from "./Home";
import "./App.css";

/* ═══════════════════════════════════
   LOADING SCREEN
   ═══════════════════════════════════ */
function LoadingScreen({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setFadeOut(true);
          setTimeout(() => onDone(), 800);
          return 100;
        }
        return prev + Math.random() * 12 + 3;
      });
    }, 120);
    return () => clearInterval(timer);
  }, [onDone]);

  return (
    <div className={`loading-screen ${fadeOut ? "loading-fade-out" : ""}`}>
      <div className="loading-content">
        <div className="loading-logo">TR</div>
        <div className="loading-bar-track">
          <div
            className="loading-bar-fill"
            style={{ width: `${Math.min(progress, 100)}%` }}
          />
        </div>
        <div className="loading-text">
          {progress < 30
            ? "INITIALIZING COSMOS..."
            : progress < 60
              ? "LOADING STAR MAPS..."
              : progress < 90
                ? "CALIBRATING TRAJECTORY..."
                : "LAUNCH READY"}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════
   APP
   ═══════════════════════════════════ */
function App() {
  const [loaded, setLoaded] = useState(false);
  const [unlocked, setUnlocked] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [showHome, setShowHome] = useState(false);

  const handleUnlock = () => {
    setTransitioning(true);
    setTimeout(() => {
      setUnlocked(true);
      // Small delay before showing home with its own entrance
      setTimeout(() => setShowHome(true), 100);
    }, 1400);
  };

  if (!loaded) {
    return <LoadingScreen onDone={() => setLoaded(true)} />;
  }

  return (
    <>
      {!unlocked ? (
        <div className={transitioning ? "gate-warp-out" : ""}>
          <IdentityGate onUnlock={handleUnlock} />
        </div>
      ) : (
        <div className={`home-warp-in ${showHome ? "home-visible" : ""}`}>
          <Home />
        </div>
      )}
    </>
  );
}

export default App;
