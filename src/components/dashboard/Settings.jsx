import React from 'react';
import { User, Bell, Shield, CreditCard } from 'lucide-react';

const Settings = () => {
    return (
        <div style={{ maxWidth: '800px' }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '600', marginBottom: '2rem' }}>Settings</h2>

            <div className="glass-panel" style={{ padding: '2rem', background: 'var(--bg-card)', marginBottom: '2rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                    <div style={{ width: '80px', height: '80px', borderRadius: '50%', background: 'var(--gradient-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontWeight: 'bold' }}>
                        JD
                    </div>
                    <div>
                        <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>John Doe</h3>
                        <p style={{ color: 'var(--text-muted)' }}>john.doe@example.com</p>
                    </div>
                    <button className="btn-secondary" style={{ marginLeft: 'auto' }}>Edit Profile</button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '0.5rem', background: 'rgba(255,255,255,0.03)', cursor: 'pointer' }}>
                        <User size={20} color="var(--primary)" />
                        <div>
                            <div style={{ fontWeight: '500' }}>Account Information</div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Update your personal details</div>
                        </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '0.5rem', background: 'rgba(255,255,255,0.03)', cursor: 'pointer' }}>
                        <Bell size={20} color="var(--primary)" />
                        <div>
                            <div style={{ fontWeight: '500' }}>Notifications</div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Manage your email preferences</div>
                        </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '0.5rem', background: 'rgba(255,255,255,0.03)', cursor: 'pointer' }}>
                        <Shield size={20} color="var(--primary)" />
                        <div>
                            <div style={{ fontWeight: '500' }}>Security</div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Change password and 2FA</div>
                        </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', borderRadius: '0.5rem', background: 'rgba(255,255,255,0.03)', cursor: 'pointer' }}>
                        <CreditCard size={20} color="var(--primary)" />
                        <div>
                            <div style={{ fontWeight: '500' }}>Billing</div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Manage subscription and payment methods</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
