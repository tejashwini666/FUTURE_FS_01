import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

const TextCursor = ({
    text = '⚛️',
    spacing = 80,
    followMouseDirection = true,
    randomFloat = true,
    exitDuration = 0.3,
    removalInterval = 20,
    maxPoints = 10
}) => {
    const [trail, setTrail] = useState([]);
    const lastMoveTimeRef = useRef(Date.now());
    const idCounter = useRef(0);

    const handleMouseMove = (e) => {
        const mouseX = e.clientX;
        const mouseY = e.clientY;

        setTrail(prev => {
            let newTrail = [...prev];
            if (newTrail.length === 0) {
                newTrail.push({
                    id: idCounter.current++,
                    x: mouseX,
                    y: mouseY,
                    angle: 0,
                    ...(randomFloat && {
                        randomX: Math.random() * 10 - 5,
                        randomY: Math.random() * 10 - 5,
                        randomRotate: Math.random() * 10 - 5
                    })
                });
            } else {
                const last = newTrail[newTrail.length - 1];
                const dx = mouseX - last.x;
                const dy = mouseY - last.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                if (distance >= spacing) {
                    let rawAngle = (Math.atan2(dy, dx) * 180) / Math.PI;

                    rawAngle = ((rawAngle + 180) % 360) - 180;

                    const computedAngle = followMouseDirection ? rawAngle : 0;
                    const steps = Math.floor(distance / spacing);
                    for (let i = 1; i <= steps; i++) {
                        const t = (spacing * i) / distance;
                        const newX = last.x + dx * t;
                        const newY = last.y + dy * t;
                        newTrail.push({
                            id: idCounter.current++,
                            x: newX,
                            y: newY,
                            angle: computedAngle,
                            ...(randomFloat && {
                                randomX: Math.random() * 10 - 5,
                                randomY: Math.random() * 10 - 5,
                                randomRotate: Math.random() * 10 - 5
                            })
                        });
                    }
                }
            }
            if (newTrail.length > maxPoints) {
                newTrail = newTrail.slice(newTrail.length - maxPoints);
            }
            return newTrail;
        });
        lastMoveTimeRef.current = Date.now();
    };

    useEffect(() => {
        window.addEventListener('mousemove', handleMouseMove);
        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    useEffect(() => {
        const interval = setInterval(() => {
            if (Date.now() - lastMoveTimeRef.current > 100) {
                setTrail(prev => (prev.length > 0 ? prev.slice(1) : prev));
            }
        }, removalInterval);
        return () => clearInterval(interval);
    }, [removalInterval]);

    return (
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9999 }}>
            <AnimatePresence>
                {trail.map(item => (
                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, scale: 1, rotate: item.angle }}
                        animate={{
                            opacity: 1,
                            scale: 1,
                            x: randomFloat ? [0, item.randomX || 0, 0] : 0,
                            y: randomFloat ? [0, item.randomY || 0, 0] : 0,
                            rotate: randomFloat ? [item.angle, item.angle + (item.randomRotate || 0), item.angle] : item.angle
                        }}
                        exit={{ opacity: 0, scale: 0 }}
                        transition={{
                            opacity: { duration: exitDuration, ease: 'easeOut' },
                            ...(randomFloat && {
                                x: {
                                    duration: 2,
                                    ease: 'easeInOut',
                                    repeat: Infinity,
                                    repeatType: 'mirror'
                                },
                                y: {
                                    duration: 2,
                                    ease: 'easeInOut',
                                    repeat: Infinity,
                                    repeatType: 'mirror'
                                },
                                rotate: {
                                    duration: 2,
                                    ease: 'easeInOut',
                                    repeat: Infinity,
                                    repeatType: 'mirror'
                                }
                            })
                        }}
                        style={{
                            position: 'absolute',
                            userSelect: 'none',
                            whiteSpace: 'nowrap',
                            fontSize: '1.875rem',
                            left: item.x,
                            top: item.y,
                            transform: 'translate(-50%, -50%)',
                            textShadow: '0 0 10px rgba(255,255,255,0.3)'
                        }}
                    >
                        {text}
                    </motion.div>
                ))}
            </AnimatePresence>
        </div>
    );
};

export default TextCursor;
