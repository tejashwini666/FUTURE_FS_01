import React from "react";
import { motion } from "framer-motion";

export default function SceneSection({ title, subtitle, children }) {
    return (
        <section className="scene">
            <motion.div
                initial={{ opacity: 0, y: 80, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.9, ease: "easeOut" }}
                viewport={{ once: true, margin: "-100px" }}
                className="content-box"
            >
                <h1>{title}</h1>
                <p>{subtitle}</p>
                {children}
            </motion.div>
        </section>
    );
}
