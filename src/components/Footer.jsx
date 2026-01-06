import React from 'react';
import { Twitter, Linkedin, Github } from 'lucide-react';

const Footer = () => {
    return (
        <footer style={{
            padding: '4rem 2rem',
            borderTop: '1px solid var(--glass-border)',
            marginTop: 'auto',
            background: 'rgba(0,0,0,0.3)'
        }}>
            <div className="container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.5rem' }}>
                <div style={{ display: 'flex', gap: '1.5rem' }}>
                    {[Twitter, Linkedin, Github].map((Icon, i) => (
                        <a key={i} href="#" style={{
                            color: 'var(--text-muted)',
                            transition: 'color 0.2s',
                            padding: '0.5rem',
                            borderRadius: '50%',
                            background: 'rgba(255,255,255,0.05)'
                        }}
                            onMouseEnter={(e) => e.currentTarget.style.color = 'white'}
                            onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text-muted)'}
                        >
                            <Icon size={20} />
                        </a>
                    ))}
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                    &copy; {new Date().getFullYear()} Occur. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
