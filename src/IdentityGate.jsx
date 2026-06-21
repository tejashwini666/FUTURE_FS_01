import React, { useState, useRef, useEffect } from "react";
import "./IdentityGate.css";

export default function IdentityGate({ onUnlock }) {
    const correctName = "TEJASHWINIREDDY";
    const [currentIndex, setCurrentIndex] = useState(0);
    const [fadeOut, setFadeOut] = useState(false);
    const [focused, setFocused] = useState(false);
    const [shake, setShake] = useState(false);
    const containerRef = useRef(null);

    // Auto-focus on mount so user can start typing immediately
    useEffect(() => {
        containerRef.current?.focus();
    }, []);

    const handleKeyDown = (e) => {
        if (fadeOut) return;

        const key = e.key.toUpperCase();
        const expectedChar = correctName[currentIndex];

        if (key.length !== 1 || !/[A-Z]/.test(key)) return;

        if (key === expectedChar) {
            const nextIndex = currentIndex + 1;
            setCurrentIndex(nextIndex);

            if (nextIndex === correctName.length) {
                setFadeOut(true);
                setTimeout(() => {
                    onUnlock();
                }, 1200);
            }
        } else {
            setShake(true);
            setTimeout(() => setShake(false), 500);
        }
    };

    const handleClick = () => {
        containerRef.current?.focus();
    };

    return (
        <div
            ref={containerRef}
            className={`gate-container ${fadeOut ? "fade-out" : ""} ${focused ? "focused" : ""}`}
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onClick={handleClick}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
        >
            <div className={`dim-name ${shake ? "shake" : ""}`} onClick={handleClick}>
                {correctName.split("").map((letter, index) => {
                    const isActive = index < currentIndex;
                    return (
                        <span
                            key={index}
                            className={`letter ${isActive ? "active" : ""}`}
                            style={{ animationDelay: isActive ? `${index * 0.05}s` : "0s" }}
                        >
                            {letter}
                        </span>
                    );
                })}
            </div>

            <div className="subtitle">
                {focused
                    ? "TYPE THE NAME TO UNLOCK"
                    : "CLICK ON THE NAME TO BEGIN"}
            </div>

            <div className={`cursor-hint ${focused ? "typing" : ""}`}>
                <span className="cursor-bar">|</span>
            </div>
        </div>
    );
}
