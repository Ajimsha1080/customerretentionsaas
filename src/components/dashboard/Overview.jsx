import React from 'react';
import { TrendingUp, Users, MessageCircle, MousePointer } from 'lucide-react';
import Skeleton from '../Skeleton';

const Overview = ({ stats, campaigns, loading }) => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                {loading ? (
                    Array(4).fill(0).map((_, i) => (
                        <div key={i} className="glass-panel" style={{ padding: '1.5rem', background: 'var(--bg-card)' }}>
                            <Skeleton width="40px" height="40px" borderRadius="0.5rem" style={{ marginBottom: '1rem' }} />
                            <Skeleton width="60%" height="2rem" style={{ marginBottom: '0.5rem' }} />
                            <Skeleton width="40%" height="1rem" />
                        </div>
                    ))
                ) : (
                    stats.map((stat, i) => (
                        <div key={i} className="glass-panel" style={{ padding: '1.5rem', background: 'var(--bg-card)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <div style={{ padding: '0.75rem', background: 'rgba(255,255,255,0.05)', borderRadius: '0.75rem' }}>
                                    {stat.icon}
                                </div>
                                <span style={{ color: '#4ade80', fontSize: '0.875rem', fontWeight: '500' }}>{stat.change}</span>
                            </div>
                            <div style={{ fontSize: '2rem', fontWeight: '700', marginTop: '0.5rem' }}>{stat.value}</div>
                            <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{stat.label}</div>
                        </div>
                    ))
                )}
            </div>

            {/* Recent Campaigns */}
            <div className="glass-panel" style={{ padding: '2rem', background: 'var(--bg-card)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: '600' }}>Recent Campaigns</h3>
                    <button className="btn-secondary" style={{ fontSize: '0.875rem', padding: '0.5rem 1rem' }}>View All</button>
                </div>
                <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                        <thead>
                            <tr style={{ borderBottom: '1px solid var(--glass-border)', textAlign: 'left' }}>
                                <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500' }}>Campaign</th>
                                <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500' }}>Status</th>
                                <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500' }}>Sent</th>
                                <th style={{ padding: '1rem', color: 'var(--text-muted)', fontWeight: '500' }}>Open Rate</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                Array(3).fill(0).map((_, i) => (
                                    <tr key={i} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                        <td style={{ padding: '1rem' }}><Skeleton width="120px" height="1rem" /></td>
                                        <td style={{ padding: '1rem' }}><Skeleton width="60px" height="1.5rem" borderRadius="1rem" /></td>
                                        <td style={{ padding: '1rem' }}><Skeleton width="40px" height="1rem" /></td>
                                        <td style={{ padding: '1rem' }}><Skeleton width="40px" height="1rem" /></td>
                                    </tr>
                                ))
                            ) : (
                                campaigns.slice(0, 5).map((campaign, i) => (
                                    <tr key={i} style={{ borderBottom: i !== campaigns.length - 1 ? '1px solid var(--glass-border)' : 'none' }}>
                                        <td style={{ padding: '1rem', fontWeight: '500' }}>{campaign.name}</td>
                                        <td style={{ padding: '1rem' }}>
                                            <span style={{
                                                padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.75rem',
                                                background: campaign.status === 'Active' ? 'rgba(74, 222, 128, 0.1)' : 'rgba(255, 255, 255, 0.1)',
                                                color: campaign.status === 'Active' ? '#4ade80' : 'var(--text-muted)'
                                            }}>
                                                {campaign.status}
                                            </span>
                                        </td>
                                        <td style={{ padding: '1rem' }}>{campaign.sent}</td>
                                        <td style={{ padding: '1rem' }}>{campaign.openRate}</td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default Overview;
