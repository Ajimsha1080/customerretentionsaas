import React, { useState } from 'react';
import { X, Send, Calendar, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NewCampaignModal = ({ isOpen, onClose }) => {
    const [name, setName] = useState('');
    const [type, setType] = useState('SMS');
    const [content, setContent] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        if (!name || !content) return;

        setLoading(true);
        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            const res = await fetch(`${import.meta.env.VITE_API_URL}/campaigns`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${userInfo.token}`,
                },
                body: JSON.stringify({ name, type, content }),
            });

            if (res.ok) {
                onClose();
                // Ideally reload campaigns here
                window.location.reload(); // Simple reload for now
            }
        } catch (error) {
            console.error('Error creating campaign:', error);
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <div style={{
                position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
                background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(5px)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                zIndex: 1000
            }}>
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="glass-panel"
                    style={{ width: '600px', background: 'var(--bg-card)', padding: '2rem', position: 'relative' }}
                >
                    <button onClick={onClose} style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'transparent', color: 'var(--text-muted)' }}>
                        <X size={24} />
                    </button>

                    <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '0.5rem' }}>Create New Campaign</h2>
                    <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Reach your customers with targeted offers.</p>

                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Campaign Name</label>
                        <input
                            type="text"
                            placeholder="e.g. Weekend Flash Sale"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            style={{
                                width: '100%', padding: '0.8rem', borderRadius: '0.5rem',
                                background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)',
                                color: 'white', outline: 'none'
                            }}
                        />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '2rem' }}>
                        <div
                            onClick={() => setType('SMS')}
                            style={{
                                padding: '1rem',
                                border: type === 'SMS' ? '1px solid var(--primary)' : '1px solid var(--glass-border)',
                                borderRadius: '0.5rem',
                                background: type === 'SMS' ? 'rgba(99, 102, 241, 0.1)' : 'rgba(255,255,255,0.05)',
                                cursor: 'pointer'
                            }}
                        >
                            <div style={{ marginBottom: '0.5rem', color: type === 'SMS' ? 'var(--primary)' : 'white' }}><Send size={24} /></div>
                            <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>SMS Blast</div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>High open rates, instant reach.</div>
                        </div>
                        <div
                            onClick={() => setType('WhatsApp')}
                            style={{
                                padding: '1rem',
                                border: type === 'WhatsApp' ? '1px solid var(--primary)' : '1px solid var(--glass-border)',
                                borderRadius: '0.5rem',
                                background: type === 'WhatsApp' ? 'rgba(99, 102, 241, 0.1)' : 'rgba(255,255,255,0.05)',
                                cursor: 'pointer'
                            }}
                        >
                            <div style={{ marginBottom: '0.5rem', color: type === 'WhatsApp' ? 'var(--primary)' : 'white' }}><ImageIcon size={24} /></div>
                            <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>WhatsApp</div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Rich media, interactive messages.</div>
                        </div>
                    </div>

                    <div style={{ marginBottom: '2rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Message Content</label>
                        <textarea
                            rows="4"
                            placeholder="Hey {Name}, get 20% off on your next visit! Show this code: SAVE20."
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            style={{
                                width: '100%', padding: '0.8rem', borderRadius: '0.5rem',
                                background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)',
                                color: 'white', outline: 'none', resize: 'none'
                            }}
                        />
                        <div style={{ textAlign: 'right', fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>{content.length}/160 characters</div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
                        <button onClick={onClose} className="btn-secondary">Cancel</button>
                        <button onClick={handleSubmit} className="btn-primary" disabled={loading}>
                            {loading ? 'Launching...' : 'Launch Campaign'}
                        </button>
                    </div>

                </motion.div>
            </div>
        </AnimatePresence>
    );
};

export default NewCampaignModal;
