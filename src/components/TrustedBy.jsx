import React from 'react';
import { motion } from 'framer-motion';

const TrustedBy = () => {
    const brands = [
        "https://via.placeholder.com/150x50?text=Acme+Corp",
        "https://via.placeholder.com/150x50?text=Global+Tech",
        "https://via.placeholder.com/150x50?text=Nebula+Inc",
        "https://via.placeholder.com/150x50?text=Future+Works",
        "https://via.placeholder.com/150x50?text=Starlight",
        "https://via.placeholder.com/150x50?text=Orbit+Systems"
    ];

    // Duplicate to ensure seamless loop
    const duplicatedBrands = [...brands, ...brands];

    return (
        <section style={{
            padding: '2rem 0',
            overflow: 'hidden',
            background: 'linear-gradient(to right, transparent, rgba(255,255,255,0.02) 50%, transparent)',
            borderTop: '1px solid var(--glass-border)',
            borderBottom: '1px solid var(--glass-border)'
        }}>
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '1.5rem', fontSize: '0.9rem', letterSpacing: '1px', textTransform: 'uppercase' }}>
                Trusted by high-growth teams
            </p>
            <div style={{ display: 'flex', position: 'relative', width: '100%', overflow: 'hidden' }}>
                <motion.div
                    style={{
                        display: 'flex',
                        gap: '4rem',
                        whiteSpace: 'nowrap'
                    }}
                    animate={{ x: "-50%" }}
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 30
                    }}
                >
                    {duplicatedBrands.map((brand, index) => (
                        <div key={index} style={{
                            flexShrink: 0,
                            opacity: 0.9,
                            filter: 'grayscale(100%) brightness(1.2)',
                            transition: 'filter 0.3s'
                        }}
                            onMouseEnter={(e) => e.target.style.filter = 'grayscale(0%) brightness(1)'}
                            onMouseLeave={(e) => e.target.style.filter = 'grayscale(100%) brightness(1.2)'}
                        >
                            <img src={brand} alt="Brand Logo" style={{ height: '40px', objectFit: 'contain' }} />
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default TrustedBy;
