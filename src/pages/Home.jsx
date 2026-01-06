import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Footer from '../components/Footer';
import TrustedBy from '../components/TrustedBy';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';

const Home = () => {
    let mouseX = useMotionValue(0);
    let mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }) {
        let { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    return (
        <div
            className="group min-h-screen bg-black text-white relative overflow-hidden"
            onMouseMove={handleMouseMove}
        >
            <motion.div
                className="pointer-events-none fixed inset-0 z-30 transition duration-300 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
                        radial-gradient(
                        650px circle at ${mouseX}px ${mouseY}px,
                        rgba(99, 102, 241, 0.1),
                        transparent 80%
                        )
                    `,
                }}
            />

            <Navbar />
            <Hero />
            <TrustedBy />
            <Features />
            <Footer />
        </div>
    );
};

export default Home;
