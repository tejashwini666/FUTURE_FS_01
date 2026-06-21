import React, { useEffect, useRef, useState, useMemo } from "react";
import { createPortal } from "react-dom";
import useWeb3Forms from "@web3forms/react";
import { FaGithub, FaLinkedin, FaEnvelope, FaFileAlt } from "react-icons/fa";
import BlurText from "./BlurText";
import CardSwap, { Card } from "./CardSwap";
import "./Home.css";

/* ═══════════════════════════════════
   ARSENAL — WIREFRAME SPHERE DATA
   ═══════════════════════════════════ */
const SKILLS = [
    { name: "JavaScript", size: 160, color: "#f7df1e", x: 55, y: 8, speed: 25 },
    { name: "React", size: 130, color: "#61dafb", x: 22, y: 18, speed: 30 },
    { name: "Python", size: 120, color: "#3776ab", x: 75, y: 35, speed: 28 },
    { name: "Node.js", size: 100, color: "#68a063", x: 60, y: 55, speed: 22 },
    { name: "Next.js", size: 110, color: "#cccccc", x: 28, y: 52, speed: 32 },
    { name: "MongoDB", size: 85, color: "#4db33d", x: 68, y: 42, speed: 26 },
    { name: "Tailwind", size: 65, color: "#38bdf8", x: 45, y: 28, speed: 27 },
    { name: "ML/AI", size: 75, color: "#8b5cf6", x: 15, y: 40, speed: 35 },
    { name: "Three.js", size: 55, color: "#ff6633", x: 90, y: 15, speed: 22 },
    { name: "HTML/CSS", size: 80, color: "#e44d26", x: 10, y: 60, speed: 26 },
];

const PROJECTS = [
    { title: "AI Book Reader", desc: "AI-powered reading platform with summaries, insights, and conversational Q&A.", tags: ["React", "Python", "OpenAI"] },
    { title: "Course Summarizer", desc: "Processes lecture videos into concise summaries and auto-generated flashcards.", tags: ["Next.js", "Whisper", "LLM"] },
    { title: "StartupForge", desc: "Full-stack SaaS — AI business planning, pitch decks, and market analysis.", tags: ["Next.js", "AI", "Stripe"] },
    { title: "Desktop AI Assistant", desc: "Voice-controlled assistant for browser, VS Code, and workflow automation.", tags: ["Python", "Voice AI", "Automation"] },
];

const JOURNEY_CHAPTERS = [
    {
        chapter: "01",
        title: "THE SPARK",
        year: "2022",
        story: "It started with a single line of code. A curiosity that couldn't be contained. I wrote my first 'Hello World' and knew — this was my language.",
        accent: "#f7df1e",
    },
    {
        chapter: "02",
        title: "THE FOUNDATION",
        year: "2022 — 2023",
        story: "HTML, CSS, JavaScript — I absorbed everything. Late nights, broken layouts, stack overflow tabs. Every bug taught me something new. The web became my canvas.",
        accent: "#61dafb",
    },
    {
        chapter: "03",
        title: "THE BUILDING",
        year: "2023",
        story: "React changed everything. Components, state, hooks — I started thinking differently. Full-stack development opened new dimensions. Node.js, MongoDB, APIs.",
        accent: "#68a063",
    },
    {
        chapter: "04",
        title: "THE EVOLUTION",
        year: "2023 — 2024",
        story: "AI called to me. Python became my second language. Machine Learning, Deep Learning, neural networks — I began building things that could think, learn, and reason.",
        accent: "#8b5cf6",
    },
    {
        chapter: "05",
        title: "THE CREATION",
        year: "2024 — PRESENT",
        story: "Now I don't just learn — I build. AI Book Readers, Course Summarizers, SaaS platforms, Desktop Assistants. Every project is a new star in my universe.",
        accent: "#ec4899",
    },
];


/* ═══════════════════════════════════
   HOOKS
   ═══════════════════════════════════ */
function useInView(threshold = 0.15) {
    const ref = useRef(null);
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        const obs = new IntersectionObserver(
            ([e]) => { if (e.isIntersecting) { setVisible(true); obs.unobserve(el); } },
            { threshold }
        );
        obs.observe(el);
        return () => obs.disconnect();
    }, [threshold]);
    return [ref, visible];
}


/* ═══════════════════════════════════
   STARFIELD & PARALLAX BACKGROUND
   ═══════════════════════════════════ */
function Starfield() {
    const stars = useMemo(() => {
        const arr = [];
        for (let i = 0; i < 200; i++) {
            const size = Math.random();
            arr.push({
                id: i,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                cls: size < 0.6 ? "star--sm" : size < 0.9 ? "star--md" : "star--lg",
                delay: `${Math.random() * 6}s`,
            });
        }
        return arr;
    }, []);

    return (
        <div className="starfield">
            {stars.map((s) => (
                <div key={s.id} className={`star ${s.cls}`}
                    style={{ left: s.left, top: s.top, animationDelay: s.delay }} />
            ))}
            <div className="shooting-star" style={{ top: "15%", left: "80%" }} />
            <div className="shooting-star" style={{ top: "40%", left: "50%" }} />
            <div className="shooting-star" style={{ top: "70%", left: "20%" }} />
            <div className="nebula nebula-1" />
            <div className="nebula nebula-2" />
            <div className="nebula nebula-3" />
        </div>
    );
}

/* ═══════════════════════════════════
   NAV
   ═══════════════════════════════════ */
function SpaceNav() {
    const [scrolled, setScrolled] = useState(false);
    useEffect(() => {
        const fn = () => setScrolled(window.scrollY > 80);
        window.addEventListener("scroll", fn);
        return () => window.removeEventListener("scroll", fn);
    }, []);
    const go = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

    return (
        <nav className={`space-nav ${scrolled ? "scrolled" : ""}`}>
            <div className="nav-logo">TR</div>
            <div className="nav-links">
                <button className="nav-btn" onClick={() => go("journey")}>Journey</button>
                <button className="nav-btn" onClick={() => go("planets")}>Skills</button>
                <button className="nav-btn" onClick={() => go("projects")}>Projects</button>
                <button className="nav-btn" onClick={() => go("contact")}>Contact</button>
            </div>
        </nav>
    );
}


/* ═══════════════════════════════════
   HERO
   ═══════════════════════════════════ */
function Hero() {
    return (
        <section className="space-section" style={{ minHeight: "100vh" }}>
            <div className="hero-content">
                <BlurText
                    text="WELCOME TO THE UNIVERSE OF"
                    delay={100}
                    animateBy="words"
                    direction="top"
                    className="hero-label"
                />

                <BlurText
                    text="TEJASHWINI REDDY"
                    delay={150}
                    animateBy="letters"
                    direction="bottom"
                    className="hero-name"
                />

                <BlurText
                    text="FULL STACK DEVELOPER · AI EXPLORER"
                    delay={80}
                    animateBy="words"
                    direction="top"
                    className="hero-title"
                />

                <div className="hero-divider" />
                <div className="hero-scroll">
                    <span>BEGIN JOURNEY</span>
                    <div className="scroll-line" />
                </div>
            </div>
        </section>
    );
}


/* ═══════════════════════════════════
   JOURNEY CHAPTER
   ═══════════════════════════════════ */
function JourneyChapter({ data }) {
    const [ref, visible] = useInView(0.3);

    return (
        <div ref={ref} className={`journey-chapter stagger-item ${visible ? "stagger-visible" : "stagger-hidden"}`}>
            <div className="chapter-marker" style={{ borderColor: data.accent }}>
                <div className="chapter-dot" style={{ background: data.accent, boxShadow: `0 0 20px ${data.accent}` }} />
            </div>
            <div className="chapter-content">
                <div className="chapter-meta">
                    <span className="chapter-num" style={{ color: data.accent }}>CHAPTER {data.chapter}</span>
                    <span className="chapter-year">{data.year}</span>
                </div>
                <h3 className="chapter-title">{data.title}</h3>
                <p className="chapter-story">{data.story}</p>
            </div>
        </div>
    );
}

/* ═══════════════════════════════════
   JOURNEY SECTION
   ═══════════════════════════════════ */
function JourneySection() {
    const [headerRef, headerVisible] = useInView(0.2);

    return (
        <section id="journey" className="space-section" style={{ flexDirection: "column", minHeight: "auto", paddingBottom: 0 }}>
            <div>
                <div ref={headerRef} className={`planets-header stagger-item ${headerVisible ? "stagger-visible" : "stagger-hidden"}`}>
                    <div className="section-label">FLIGHT LOG — MY STORY</div>
                    <h2 className="section-heading">The Journey So Far</h2>
                </div>
                <div className="journey-timeline">
                    <div className="timeline-line" />
                    {JOURNEY_CHAPTERS.map((ch) => (
                        <JourneyChapter key={ch.chapter} data={ch} />
                    ))}
                </div>
            </div>
        </section>
    );
}


/* ═══════════════════════════════════
   WIREFRAME SPHERE (SVG) — REALISTIC
   ═══════════════════════════════════ */
function WireframeSphere({ size, color, name, speed, floatDelay }) {
    const r = size / 2;
    const pad = 10;
    const viewBox = size + pad * 2;
    const cx = viewBox / 2;
    const cy = viewBox / 2;

    // Generate geodesic-style triangulated paths
    const latitudes = 7;
    const longitudes = 8;

    const getPoint = (lat, lon) => {
        const theta = (lat / latitudes) * Math.PI;
        const phi = (lon / longitudes) * 2 * Math.PI;
        const x = cx + r * Math.sin(theta) * Math.cos(phi);
        const y = cy + r * Math.cos(theta);
        return { x, y };
    };

    const triangles = [];
    for (let i = 0; i < latitudes; i++) {
        for (let j = 0; j < longitudes; j++) {
            const p1 = getPoint(i, j);
            const p2 = getPoint(i + 1, j);
            const p3 = getPoint(i + 1, j + 1);
            const p4 = getPoint(i, j + 1);
            triangles.push(`M${p1.x},${p1.y} L${p2.x},${p2.y} L${p3.x},${p3.y} Z`);
            triangles.push(`M${p1.x},${p1.y} L${p3.x},${p3.y} L${p4.x},${p4.y} Z`);
        }
    }

    return (
        <div
            className="sphere-wrapper"
            style={{
                width: viewBox,
                height: viewBox + 40,
                "--float-delay": `${floatDelay}s`,
                "--float-duration": `${4 + Math.random() * 3}s`,
            }}
        >
            {/* Pulsing glow aura */}
            <div className="sphere-glow" style={{
                width: size * 1.6,
                height: size * 1.6,
                background: `radial-gradient(circle, ${color}30 0%, ${color}10 35%, transparent 65%)`,
                top: `${pad - size * 0.3}px`,
                left: `${pad - size * 0.3}px`,
                "--glow-color": color,
            }} />

            {/* Sparkle particles */}
            {[...Array(5)].map((_, i) => (
                <div key={i} className="sphere-sparkle" style={{
                    top: `${15 + Math.random() * 70}%`,
                    left: `${10 + Math.random() * 80}%`,
                    animationDelay: `${Math.random() * 4}s`,
                    animationDuration: `${2 + Math.random() * 3}s`,
                    background: color,
                }} />
            ))}

            <svg
                width={viewBox}
                height={viewBox}
                viewBox={`0 0 ${viewBox} ${viewBox}`}
                className="sphere-svg"
                style={{ animationDuration: `${speed}s` }}
            >
                <defs>
                    <radialGradient id={`glow-${name}`} cx="30%" cy="30%">
                        <stop offset="0%" stopColor={color} stopOpacity="0.08" />
                        <stop offset="100%" stopColor={color} stopOpacity="0" />
                    </radialGradient>
                </defs>

                {/* Inner ambient glow */}
                <circle cx={cx} cy={cy} r={r * 0.95} fill={`url(#glow-${name})`} />

                {/* Outer rim */}
                <circle cx={cx} cy={cy} r={r} fill="none" stroke={color} strokeWidth="1" opacity="0.5" />

                {/* Geodesic triangulated faces */}
                {triangles.map((d, i) => (
                    <path key={i} d={d} fill="none" stroke={color}
                        strokeWidth={0.4 + Math.random() * 0.3}
                        opacity={0.15 + Math.random() * 0.25}
                    />
                ))}

                {/* Longitude lines (vertical ellipses) */}
                {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5].map((angle, i) => (
                    <ellipse key={`v${i}`} cx={cx} cy={cy}
                        rx={r * 0.3} ry={r}
                        fill="none" stroke={color} strokeWidth="0.6" opacity="0.2"
                        transform={`rotate(${angle}, ${cx}, ${cy})`}
                    />
                ))}

                {/* Latitude lines (horizontal ellipses) */}
                {[-0.7, -0.4, -0.1, 0.1, 0.4, 0.7].map((ratio, i) => (
                    <ellipse key={`h${i}`} cx={cx} cy={cy + ratio * r * 0.3}
                        rx={r * Math.sqrt(1 - ratio * ratio)} ry={r * 0.06 + Math.abs(ratio) * r * 0.08}
                        fill="none" stroke={color} strokeWidth="0.5" opacity="0.18"
                    />
                ))}

                {/* Highlight arc (top-left light) */}
                <ellipse cx={cx - r * 0.2} cy={cy - r * 0.2}
                    rx={r * 0.45} ry={r * 0.6}
                    fill="none" stroke={color} strokeWidth="0.8" opacity="0.08"
                    transform={`rotate(-30, ${cx - r * 0.2}, ${cy - r * 0.2})`}
                />
            </svg>

            <div className="sphere-label" style={{ color }}>{name}</div>
        </div>
    );
}


/* ═══════════════════════════════════
   ARSENAL SECTION — WITH MOUSE PARALLAX
   ═══════════════════════════════════ */
function ArsenalSection() {
    const [ref, visible] = useInView(0.1);

    // Distribute skills across 4 orbits
    const orbits = [
        { radius: 140, duration: 35, direction: 1, skills: SKILLS.slice(0, 2) },
        { radius: 220, duration: 50, direction: -1, skills: SKILLS.slice(2, 5) },
        { radius: 300, duration: 70, direction: 1, skills: SKILLS.slice(5, 7) },
        { radius: 380, duration: 90, direction: -1, skills: SKILLS.slice(7, 10) },
    ];

    return (
        <section id="planets" className="arsenal-section">
            <div ref={ref} className={`fade-in ${visible ? "visible" : ""}`}>
                <div className="arsenal-header">
                    <h2 className="arsenal-title">ARSENAL</h2>
                    <p className="arsenal-sub">SKILLS IN ORBIT</p>
                </div>
                <div className="solar-system-container">
                    <div className="solar-system">
                        {/* The Sun — your name */}
                        <div className="solar-sun">
                            <div className="solar-sun-glow"></div>
                            <span className="solar-sun-text">TEJASHWINI</span>
                        </div>

                        {/* Orbit rings + orbiting skill planets */}
                        {orbits.map((orbit, oi) => (
                            <div key={oi} className="orbit-ring" style={{
                                width: orbit.radius * 2,
                                height: orbit.radius * 2,
                            }}>
                                <div className="orbit-track" style={{
                                    width: orbit.radius * 2,
                                    height: orbit.radius * 2,
                                    animationDuration: `${orbit.duration}s`,
                                    animationDirection: orbit.direction === -1 ? 'reverse' : 'normal',
                                }}>
                                    {orbit.skills.map((skill, si) => {
                                        const angle = (360 / orbit.skills.length) * si;
                                        const planetSize = Math.max(skill.size * 0.35, 30);
                                        return (
                                            <div
                                                key={skill.name}
                                                className="orbit-planet"
                                                style={{
                                                    transform: `rotate(${angle}deg) translateX(${orbit.radius}px) rotate(-${angle}deg)`,
                                                    '--counter-duration': `${orbit.duration}s`,
                                                    '--counter-direction': orbit.direction === -1 ? 'normal' : 'reverse',
                                                    '--init-angle': `${angle}deg`,
                                                }}
                                            >
                                                <div className="orbit-planet-inner" style={{
                                                    animationDuration: `${orbit.duration}s`,
                                                    animationDirection: orbit.direction === -1 ? 'normal' : 'reverse',
                                                }}>
                                                    <WireframeSphere
                                                        size={planetSize}
                                                        color={skill.color}
                                                        name={skill.name}
                                                        speed={skill.speed}
                                                        floatDelay={0}
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}


/* ═══════════════════════════════════
   PROJECTS — CARD SWAP
   ═══════════════════════════════════ */
function ProjectsSection() {
    const [ref, visible] = useInView();

    return (
        <section id="projects" className="space-section projects-swap-section">
            <div ref={ref} className={`fade-in ${visible ? "visible" : ""} projects-swap-content`}>
                <div className="projects-swap-text">
                    <div className="section-label">STAR CHART — PROJECTS</div>
                    <h2 className="section-heading" style={{ textAlign: "left" }}>Constellations I've Built</h2>
                    <p style={{ color: "#888", maxWidth: "400px", marginTop: "20px" }}>
                        These are the interactive systems, full-stack applications, and AI integrations I've developed. Explore the cards to interact with my latest work.
                    </p>
                </div>

                <div className="projects-swap-wrapper">
                    <CardSwap
                        cardDistance={40}
                        verticalDistance={50}
                        delay={2000}
                        pauseOnHover={true}
                    >
                        {PROJECTS.map((p, i) => (
                            <Card key={p.title}>
                                <div className="card-idx">{String(i + 1).padStart(2, "0")}</div>
                                <h3>{p.title}</h3>
                                <p>{p.desc}</p>
                                <div className="card-tags">
                                    {p.tags.map((t) => <span className="card-tag" key={t}>{t}</span>)}
                                </div>
                            </Card>
                        ))}
                    </CardSwap>
                </div>
            </div>
        </section>
    );
}


/* ═══════════════════════════════════
   CONTACT — STAGGERED
   ═══════════════════════════════════ */
function Contact({ onOpenModal }) {
    const [ref, visible] = useInView();
    const [revealed, setRevealed] = useState([]);
    const contactItems = ["label", "heading", "tagline", "email", "links"];

    useEffect(() => {
        if (!visible) return;
        contactItems.forEach((_, i) => {
            setTimeout(() => setRevealed((prev) => [...prev, i]), i * 150);
        });
    }, [visible]);

    const vis = (idx) => `stagger-item ${revealed.includes(idx) ? "stagger-visible" : "stagger-hidden"}`;

    return (
        <section id="contact" className="space-section signal-section">
            <div ref={ref}>
                <div className={vis(0)}><div className="section-label">TRANSMIT — CONTACT</div></div>
                <div className={vis(1)}><h2 className="section-heading">Send a Signal</h2></div>
                <div className={vis(2)}><p className="signal-tagline">Have a project in mind? Let's create something extraordinary together.</p></div>
                <div className={vis(3)}>
                    <div style={{ marginBottom: "40px" }}>
                        <a href="mailto:teja2007@gmail.com" className="signal-email">
                            teja2007@gmail.com
                        </a>
                    </div>
                    <button onClick={onOpenModal} className="collab-btn">
                        <span>Start Collaboration</span>
                        <div className="btn-glow"></div>
                    </button>
                </div>
                <div className={vis(4)}>
                    <div className="signal-links">
                        <a href="https://github.com/tejashwini666" target="_blank" rel="noopener noreferrer" className="glass-icon-btn">
                            <FaGithub className="glass-icon" />
                            <span>GitHub</span>
                        </a>
                        <a href="https://www.linkedin.com/in/tejashwini-reddy/" target="_blank" rel="noopener noreferrer" className="glass-icon-btn">
                            <FaLinkedin className="glass-icon" />
                            <span>LinkedIn</span>
                        </a>
                        <a href="mailto:teja2007@gmail.com" className="glass-icon-btn">
                            <FaEnvelope className="glass-icon" />
                            <span>Gmail</span>
                        </a>
                        <a href="#" className="glass-icon-btn">
                            <FaFileAlt className="glass-icon" />
                            <span>Resume</span>
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}


/* ═══════════════════════════════════
   CONTACT MODAL
   ═══════════════════════════════════ */
function ContactModal({ isOpen, onClose }) {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const { submit } = useWeb3Forms({
        access_key: "de2e2a35-cf0f-4e82-a3b0-62b2206f2d2d",
        settings: {
            from_name: "StartupForge Contact Form",
            subject: "New Direct Message Received",
        },
        onSuccess: (msg, data) => {
            setIsSuccess(true);
            setIsSubmitting(false);
            setFormData({ name: "", email: "", message: "" });
            setTimeout(() => {
                onClose();
                setTimeout(() => setIsSuccess(false), 500);
            }, 3000);
        },
        onError: (msg, data) => {
            setIsSubmitting(false);
            alert("Transmission failed. Please try again later.");
        },
    });

    const handleChange = (e) => {
        setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        try {
            const response = await fetch('http://localhost:5000/api/leads', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                    source: 'Portfolio Website'
                })
            });

            if (!response.ok) {
                throw new Error('Local CRM submission returned error status.');
            }

            // If successful, simulate same success state as Web3Forms
            setIsSuccess(true);
            setIsSubmitting(false);
            setFormData({ name: "", email: "", message: "" });
            setTimeout(() => {
                onClose();
                setTimeout(() => setIsSuccess(false), 500);
            }, 3000);
        } catch (error) {
            console.log('CRM API unavailable, falling back to Web3Forms:', error);
            // Fallback submission to Web3Forms
            submit(formData);
        }
    };

    if (!isOpen) return null;

    return createPortal(
        <div className="contact-modal-overlay" onClick={onClose}>
            <div className="contact-modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="contact-modal-close" onClick={onClose}>
                    CLOSE ✕
                </button>

                <h2 className="contact-modal-title">Initialize Contact</h2>
                <p className="contact-modal-subtitle">
                    {isSuccess ? <span style={{ color: "#4ade80" }}>✓ TRANSMISSION SUCCESSFUL</span> : "PROTOCOL: DIRECT MESSAGE"}
                </p>

                <form className="contact-modal-form" onSubmit={handleSubmit}>
                    <div className="contact-modal-row">
                        <div className="contact-modal-group">
                            <label>NAME / ALIAS</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Enter your name"
                                required
                                disabled={isSubmitting || isSuccess}
                            />
                        </div>
                        <div className="contact-modal-group">
                            <label>EMAIL COORDINATES</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="email@example.com"
                                required
                                disabled={isSubmitting || isSuccess}
                            />
                        </div>
                    </div>

                    <div className="contact-modal-group">
                        <label>MISSION BRIEF</label>
                        <textarea
                            name="message"
                            value={formData.message}
                            onChange={handleChange}
                            placeholder="Briefly describe the opportunity, role, or project you'd like to discuss..."
                            required
                            disabled={isSubmitting || isSuccess}
                        ></textarea>
                    </div>

                    <div className="contact-modal-footer">
                        <span className="contact-modal-secure">SECURE TRANSMISSION ENCRYPTED</span>
                        <button type="submit" className="contact-modal-submit" disabled={isSubmitting || isSuccess}>
                            {isSubmitting ? "TRANSMITTING..." : isSuccess ? "SENT ✓" : "SEND MESSAGE ➔"}
                        </button>
                    </div>
                </form>
            </div>
        </div>,
        document.body
    );
}


/* ═══════════════════════════════════
   MAIN — HOME
   ═══════════════════════════════════ */
export default function Home() {
    const [isContactModalOpen, setIsContactModalOpen] = useState(false);

    return (
        <div className="space">
            <Starfield />
            <Hero />

            {/* ─── Journey Timeline ─── */}
            <JourneySection />

            {/* ─── Arsenal (Skills) ─── */}
            <ArsenalSection />

            <ProjectsSection />
            <Contact onOpenModal={() => setIsContactModalOpen(true)} />

            <footer className="space-footer">
                <p>© 2026 TEJASHWINI REDDY — EXPLORING THE DIGITAL COSMOS</p>
            </footer>

            <ContactModal isOpen={isContactModalOpen} onClose={() => setIsContactModalOpen(false)} />
        </div>
    );
}
