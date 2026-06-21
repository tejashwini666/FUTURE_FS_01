import React, { useRef, useMemo } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import SceneSection from "./SceneSection";
import Bike from "./Bike";
import "./Journey.css";

/* ─── Random Stars Generator ─── */
function generateStars(count) {
    const stars = [];
    for (let i = 0; i < count; i++) {
        stars.push({
            id: i,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 60}%`,
            size: Math.random() * 2 + 1,
            delay: `${Math.random() * 5}s`,
            duration: `${Math.random() * 3 + 2}s`,
        });
    }
    return stars;
}

/* ─── Random Trees Generator ─── */
function generateTrees(count) {
    const trees = [];
    for (let i = 0; i < count; i++) {
        trees.push({
            id: i,
            left: `${Math.random() * 100}%`,
            height: Math.random() * 25 + 25,
        });
    }
    return trees;
}

export default function Journey() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ["start start", "end end"],
    });

    const stars = useMemo(() => generateStars(80), []);
    const trees = useMemo(() => generateTrees(15), []);

    // Sky gradient transitions: day → golden hour → sunset → night
    const sky = useTransform(
        scrollYProgress,
        [0, 0.2, 0.45, 0.7, 1],
        [
            "linear-gradient(180deg, #87CEEB 0%, #B0E0E6 50%, #E0F0FF 100%)",
            "linear-gradient(180deg, #F4A460 0%, #FF7E5F 50%, #FF6B6B 100%)",
            "linear-gradient(180deg, #FF4500 0%, #C71585 40%, #4B0082 100%)",
            "linear-gradient(180deg, #1a1a3e 0%, #0f1729 50%, #0a0a0a 100%)",
            "linear-gradient(180deg, #050510 0%, #0a0a15 50%, #000 100%)",
        ]
    );

    // Stars visibility (only appear at night)
    const starsOpacity = useTransform(scrollYProgress, [0.5, 0.7], [0, 1]);

    // Sun/Moon position
    const sunY = useTransform(scrollYProgress, [0, 0.5], [15, 60]);
    const sunOpacity = useTransform(scrollYProgress, [0.4, 0.55], [1, 0]);
    const moonY = useTransform(scrollYProgress, [0.55, 0.75], [60, 15]);
    const moonOpacity = useTransform(scrollYProgress, [0.55, 0.75], [0, 1]);

    // Hills parallax
    const hillsX = useTransform(scrollYProgress, [0, 1], [0, -300]);

    // Progress bar
    const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <motion.div
            ref={ref}
            className="journey-container journey-enter"
            style={{ background: sky }}
        >
            {/* Progress Bar */}
            <motion.div className="journey-progress" style={{ width: progressWidth }} />

            {/* Stars */}
            <motion.div className="stars-layer" style={{ opacity: starsOpacity }}>
                {stars.map((star) => (
                    <div
                        key={star.id}
                        className="star"
                        style={{
                            left: star.left,
                            top: star.top,
                            width: star.size,
                            height: star.size,
                            animationDelay: star.delay,
                            animationDuration: star.duration,
                        }}
                    />
                ))}
            </motion.div>

            {/* Sun */}
            <motion.div
                className="celestial-body"
                style={{
                    top: useTransform(sunY, (v) => `${v}%`),
                    right: "15%",
                    opacity: sunOpacity,
                }}
            >
                <div className="sun" />
            </motion.div>

            {/* Moon */}
            <motion.div
                className="celestial-body"
                style={{
                    top: useTransform(moonY, (v) => `${v}%`),
                    right: "20%",
                    opacity: moonOpacity,
                }}
            >
                <div className="moon" />
            </motion.div>

            {/* Parallax Hills */}
            <motion.div className="hills" style={{ x: hillsX }}>
                <div className="hill hill-1" />
                <div className="hill hill-2" />
                <div className="hill hill-3" />
                <div className="hill hill-4" />
            </motion.div>

            {/* Trees */}
            <div className="trees-layer">
                {trees.map((tree) => (
                    <div key={tree.id} className="tree" style={{ left: tree.left }}>
                        <div
                            className="tree-top"
                            style={{
                                borderBottomWidth: tree.height,
                                borderLeftWidth: tree.height * 0.4,
                                borderRightWidth: tree.height * 0.4,
                            }}
                        />
                        <div className="tree-trunk" style={{ height: tree.height * 0.4 }} />
                    </div>
                ))}
            </div>

            {/* Bike + Road */}
            <Bike scrollYProgress={scrollYProgress} />

            {/* Scroll hint (fades after scrolling) */}
            <motion.div
                className="scroll-indicator"
                style={{ opacity: useTransform(scrollYProgress, [0, 0.05], [1, 0]) }}
            >
                SCROLL TO RIDE ↓
            </motion.div>

            {/* ═══ SCENE 1 — INTRO ═══ */}
            <SceneSection
                title="TEJASHWINI REDDY"
                subtitle="B-Tech Student · Full Stack Developer · AI Enthusiast"
            />

            {/* ═══ SCENE 2 — JOURNEY ═══ */}
            <SceneSection
                title="My Journey"
                subtitle="From curiosity to creation — every line of code tells a story."
            >
                <div className="detail-grid">
                    <div className="detail-item">
                        <h4>The Beginning</h4>
                        <span>Self-taught web development</span>
                    </div>
                    <div className="detail-item">
                        <h4>The Growth</h4>
                        <span>Full stack mastery</span>
                    </div>
                    <div className="detail-item">
                        <h4>The Evolution</h4>
                        <span>AI & Machine Learning</span>
                    </div>
                    <div className="detail-item">
                        <h4>The Vision</h4>
                        <span>Building the future</span>
                    </div>
                </div>
            </SceneSection>

            {/* ═══ SCENE 3 — PROJECTS ═══ */}
            <SceneSection
                title="Projects"
                subtitle="Things I've built along the way."
            >
                <div className="detail-grid">
                    <div className="detail-item">
                        <h4>AI Book Reader</h4>
                        <span>React · Python</span>
                    </div>
                    <div className="detail-item">
                        <h4>Course Summarizer</h4>
                        <span>Whisper · LLM · Next.js</span>
                    </div>
                    <div className="detail-item">
                        <h4>StartupForge</h4>
                        <span>SaaS · AI</span>
                    </div>
                    <div className="detail-item">
                        <h4>Desktop Assistant</h4>
                        <span>Voice AI · Python · Automation</span>
                    </div>
                </div>
            </SceneSection>

            {/* ═══ SCENE 4 — SKILLS ═══ */}
            <SceneSection
                title="Skills"
                subtitle="Technologies I ride with."
            >
                <div className="tag-row">
                    <span className="scene-tag">React</span>
                    <span className="scene-tag">Next.js</span>
                    <span className="scene-tag">JavaScript</span>
                    <span className="scene-tag">Python</span>
                    <span className="scene-tag">Node.js</span>
                    <span className="scene-tag">MongoDB</span>
                    <span className="scene-tag">Machine Learning</span>
                    <span className="scene-tag">Three.js</span>
                </div>
            </SceneSection>

            {/* ═══ SCENE 5 — CERTIFICATIONS ═══ */}
            <SceneSection
                title="Certifications"
                subtitle="Milestones on the road."
            >
                <div className="detail-grid">
                    <div className="detail-item">
                        <h4>Machine Learning</h4>
                        <span>Stanford · Coursera</span>
                    </div>
                    <div className="detail-item">
                        <h4>Deep Learning</h4>
                        <span>DeepLearning.AI</span>
                    </div>
                    <div className="detail-item">
                        <h4>Full Stack Web Dev</h4>
                        <span>Meta · Coursera</span>
                    </div>
                    <div className="detail-item">
                        <h4>AI for Everyone</h4>
                        <span>Andrew Ng</span>
                    </div>
                </div>
            </SceneSection>

            {/* ═══ SCENE 6 — DESTINATION ═══ */}
            <SceneSection
                title="Destination"
                subtitle="The journey never ends. Let's build the future together."
            >
                <div className="tag-row" style={{ marginTop: "24px" }}>
                    <a
                        href="mailto:teja2007@gmail.com"
                        className="scene-tag"
                        style={{ textDecoration: "none" }}
                    >
                        ✉ Email
                    </a>
                    <a href="#" className="scene-tag" style={{ textDecoration: "none" }}>
                        GitHub
                    </a>
                    <a href="#" className="scene-tag" style={{ textDecoration: "none" }}>
                        LinkedIn
                    </a>
                </div>
            </SceneSection>
        </motion.div>
    );
}
