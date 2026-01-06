import React from 'react';
import { MessageSquare, Repeat, BarChart3, Users, Zap, Shield } from 'lucide-react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

const TiltCard = ({ children, className, style }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["10deg", "-10deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-10deg", "10deg"]);

    function onMouseMove({ currentTarget, clientX, clientY }) {
        const { left, top, width, height } = currentTarget.getBoundingClientRect();
        x.set((clientX - left) / width - 0.5);
        y.set((clientY - top) / height - 0.5);
    }

    function onMouseLeave() {
        x.set(0);
        y.set(0);
    }

    return (
        <motion.div
            className={className}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
            style={{
                ...style,
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
                perspective: 1000
            }}
        >
            <div style={{ transform: "translateZ(30px)", transformStyle: "preserve-3d" }}>
                {children}
            </div>
        </motion.div>
    );
};

const Features = () => {
    const features = [
        {
            icon: <MessageSquare size={28} color="#ec4899" />,
            title: "Smart Messaging",
            desc: "Send personalized SMS and WhatsApp campaigns that get read, not ignored."
        },
        {
            icon: <Repeat size={28} color="#8b5cf6" />,
            title: "Automated Flows",
            desc: "Set up win-back flows, birthday wishes, and loyalty rewards on autopilot."
        },
        {
            icon: <BarChart3 size={28} color="#3b82f6" />,
            title: "Actionable Insights",
            desc: "Track ROI, open rates, and customer lifetime value in real-time."
        },
        {
            icon: <Users size={28} color="#f59e0b" />,
            title: "Audience Segmentation",
            desc: "Target the right people with rigorous dynamic segmentation logic."
        },
        {
            icon: <Zap size={28} color="#10b981" />,
            title: "Instant Activations",
            desc: "Launch campaigns in seconds with high-converting pre-built templates."
        },
        {
            icon: <Shield size={28} color="#6366f1" />,
            title: "Enterprise Security",
            desc: "Bank-grade data encryption and GDPR compliance out of the box."
        }
    ];

    const container = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const item = {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0 }
    };

    return (
        <section className="container" style={{ padding: '4rem 2rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                <h2 style={{ fontSize: '2.5rem', fontWeight: '700', marginBottom: '1rem' }}>Everything you need to scale.</h2>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Powerful tools designed for modern growth teams.</p>
            </div>

            <motion.div
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true }}
                style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}
            >
                {features.map((feature, i) => (
                    <motion.div key={i} variants={item}>
                        <TiltCard
                            className="glass-panel"
                            style={{ padding: '2.5rem', position: 'relative', overflow: 'hidden', height: '100%' }}
                        >
                            <div style={{
                                position: 'absolute', top: 0, right: 0, width: '100px', height: '100px',
                                background: 'radial-gradient(circle at top right, rgba(255,255,255,0.05), transparent 70%)',
                                pointerEvents: 'none',
                                transform: "translateZ(0)"
                            }} />

                            <div style={{
                                marginBottom: '1.5rem', padding: '1rem',
                                background: 'rgba(255,255,255,0.03)',
                                border: '1px solid rgba(255,255,255,0.05)',
                                borderRadius: '1rem', width: 'fit-content'
                            }}>
                                {feature.icon}
                            </div>
                            <h3 style={{ fontSize: '1.25rem', fontWeight: '600', marginBottom: '0.75rem' }}>{feature.title}</h3>
                            <p style={{ color: 'var(--text-muted)', lineHeight: '1.6' }}>{feature.desc}</p>
                        </TiltCard>
                    </motion.div>
                ))}
            </motion.div>
        </section>
    );
};

export default Features;
