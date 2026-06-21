import React from "react";
import { motion, useTransform } from "framer-motion";

export default function Bike({ scrollYProgress }) {
    // Wheel rotation based on scroll
    const wheelRotate = useTransform(scrollYProgress, [0, 1], [0, 3600]);

    // Road dash offset for road animation
    const roadOffset = useTransform(scrollYProgress, [0, 1], [0, -2000]);

    return (
        <>
            {/* Road with moving dashes */}
            <div className="road">
                <div className="road-edge" />
                <div className="road-surface" />
                <motion.div className="road-line" style={{ x: roadOffset }}>
                    {Array.from({ length: 80 }).map((_, i) => (
                        <div className="road-dash" key={i} />
                    ))}
                </motion.div>
            </div>

            {/* Bike */}
            <div className="bike-wrapper">
                <svg
                    className="bike-svg"
                    viewBox="0 0 120 80"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    {/* Rear Wheel */}
                    <motion.g style={{ rotate: wheelRotate, originX: "30px", originY: "60px" }}>
                        <circle cx="30" cy="60" r="16" className="bike-wheel-stroke" />
                        <line x1="30" y1="44" x2="30" y2="76" className="bike-spoke" />
                        <line x1="14" y1="60" x2="46" y2="60" className="bike-spoke" />
                        <line x1="18.7" y1="48.7" x2="41.3" y2="71.3" className="bike-spoke" />
                        <line x1="41.3" y1="48.7" x2="18.7" y2="71.3" className="bike-spoke" />
                        <circle cx="30" cy="60" r="3" className="bike-hub" />
                    </motion.g>

                    {/* Front Wheel */}
                    <motion.g style={{ rotate: wheelRotate, originX: "90px", originY: "60px" }}>
                        <circle cx="90" cy="60" r="16" className="bike-wheel-stroke" />
                        <line x1="90" y1="44" x2="90" y2="76" className="bike-spoke" />
                        <line x1="74" y1="60" x2="106" y2="60" className="bike-spoke" />
                        <line x1="78.7" y1="48.7" x2="101.3" y2="71.3" className="bike-spoke" />
                        <line x1="101.3" y1="48.7" x2="78.7" y2="71.3" className="bike-spoke" />
                        <circle cx="90" cy="60" r="3" className="bike-hub" />
                    </motion.g>

                    {/* Frame */}
                    <polygon points="30,60 55,35 90,60" className="bike-body-fill" opacity="0.9" />
                    <line x1="55" y1="35" x2="90" y2="60" stroke="#555" strokeWidth="3" />
                    <line x1="55" y1="35" x2="30" y2="60" stroke="#555" strokeWidth="3" />
                    <line x1="55" y1="35" x2="55" y2="55" stroke="#555" strokeWidth="2" />

                    {/* Handlebar */}
                    <line x1="82" y1="35" x2="95" y2="42" stroke="#888" strokeWidth="2.5" strokeLinecap="round" />
                    <line x1="55" y1="35" x2="82" y2="35" stroke="#555" strokeWidth="2.5" />
                    <circle cx="82" cy="33" r="2" fill="#e63946" /> {/* headlight */}

                    {/* Seat */}
                    <ellipse cx="48" cy="33" rx="8" ry="3" fill="#444" />

                    {/* Engine block */}
                    <rect x="45" y="45" width="20" height="12" rx="3" className="bike-accent" opacity="0.8" />

                    {/* Exhaust */}
                    <line x1="30" y1="55" x2="18" y2="58" stroke="#666" strokeWidth="3" strokeLinecap="round" />
                    <line x1="18" y1="58" x2="12" y2="56" stroke="#555" strokeWidth="2.5" strokeLinecap="round" />

                    {/* Rider silhouette */}
                    <circle cx="52" cy="18" r="6" fill="#222" /> {/* head */}
                    <line x1="52" y1="24" x2="50" y2="35" stroke="#222" strokeWidth="3" strokeLinecap="round" /> {/* body */}
                    <line x1="50" y1="30" x2="82" y2="35" stroke="#222" strokeWidth="2" strokeLinecap="round" /> {/* arm */}
                    <line x1="50" y1="35" x2="55" y2="50" stroke="#222" strokeWidth="2.5" strokeLinecap="round" /> {/* leg */}
                </svg>
            </div>
        </>
    );
}
