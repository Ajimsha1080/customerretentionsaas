import React, { useState, useEffect } from 'react';
import { Gift, Calendar, UserPlus, Star } from 'lucide-react';
import Skeleton from '../Skeleton';

const Automations = () => {
    const [automations, setAutomations] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAutomations = async () => {
            try {
                const userInfo = JSON.parse(localStorage.getItem('userInfo'));
                const res = await fetch(`${import.meta.env.VITE_API_URL}/automations`, {
                    headers: {
                        Authorization: `Bearer ${userInfo.token}`,
                    },
                });
                const data = await res.json();
                setAutomations(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching automations:', error);
                setLoading(false);
            }
        };

        fetchAutomations();
    }, []);

    const getIcon = (type) => {
        switch (type) {
            case 'Birthday': return <Gift size={24} color="#ec4899" />;
            case 'WinBack': return <Calendar size={24} color="#eab308" />;
            case 'Welcome': return <UserPlus size={24} color="#6366f1" />;
            case 'Loyalty': return <Star size={24} color="#f97316" />;
            default: return <Gift size={24} color="#ec4899" />;
        }
    };

    return (
        <div>
            <div style={{ marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '0.5rem' }}>Automations</h2>
                <p style={{ color: 'var(--text-muted)' }}>Set up "set-and-forget" campaigns to engage customers automatically.</p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
                {loading ? (
                    Array(4).fill(0).map((_, i) => (
                        <div key={i} className="glass-panel" style={{ padding: '1.5rem', background: 'var(--bg-card)', height: '200px' }}>
                            <Skeleton width="40px" height="40px" borderRadius="0.75rem" style={{ marginBottom: '1rem' }} />
                            <Skeleton width="60%" height="1.5rem" style={{ marginBottom: '0.5rem' }} />
                            <Skeleton width="90%" height="1rem" />
                        </div>
                    ))
                ) : (
                    automations.map((auto) => (
                        <div key={auto._id} className="glass-panel" style={{ padding: '1.5rem', background: 'var(--bg-card)', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.75rem' }}>
                                    {getIcon(auto.type)}
                                </div>
                                <div style={{
                                    padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.75rem', fontWeight: '500',
                                    background: auto.status === 'Active' ? 'rgba(74, 222, 128, 0.1)' : 'rgba(255, 255, 255, 0.1)',
                                    color: auto.status === 'Active' ? '#4ade80' : 'var(--text-muted)'
                                }}>
                                    {auto.status}
                                </div>
                            </div>

                            <div>
                                <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '0.5rem' }}>{auto.title}</h3>
                                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.5' }}>{auto.desc}</p>
                            </div>

                            <button className="btn-secondary" style={{ marginTop: 'auto', width: '100%', padding: '0.6rem' }}>
                                Edit Automation
                            </button>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default Automations;
