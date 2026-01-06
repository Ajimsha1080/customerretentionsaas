import React, { useState, useEffect } from 'react';
import { Plus, Filter, Trash2 } from 'lucide-react';
import Skeleton from '../Skeleton';

const Campaigns = ({ onCreate }) => {
    const [campaigns, setCampaigns] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchCampaigns = async () => {
        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            const res = await fetch(`${import.meta.env.VITE_API_URL}/campaigns`, {
                headers: {
                    Authorization: `Bearer ${userInfo.token}`,
                },
            });
            const data = await res.json();
            setCampaigns(data);
            setLoading(false);
        } catch (error) {
            console.error('Error fetching campaigns:', error);
            setLoading(false);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure you want to delete this campaign?')) return;

        try {
            const userInfo = JSON.parse(localStorage.getItem('userInfo'));
            const res = await fetch(`${import.meta.env.VITE_API_URL}/campaigns/${id}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${userInfo.token}`,
                },
            });

            if (res.ok) {
                setCampaigns(campaigns.filter(c => c._id !== id));
            }
        } catch (error) {
            console.error('Error deleting campaign:', error);
        }
    };

    useEffect(() => {
        fetchCampaigns();
    }, []);

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>All Campaigns</h2>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1rem' }}>
                        <Filter size={18} /> Filter
                    </button>
                    <button
                        className="btn-primary"
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1rem' }}
                        onClick={onCreate}
                    >
                        <Plus size={18} /> Create Campaign
                    </button>
                </div>
            </div>

            <div className="glass-panel" style={{ background: 'var(--bg-card)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--glass-border)', textAlign: 'left' }}>
                            <th style={{ padding: '1.25rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.875rem' }}>Campaign Name</th>
                            <th style={{ padding: '1.25rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.875rem' }}>Status</th>
                            <th style={{ padding: '1.25rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.875rem' }}>Type</th>
                            <th style={{ padding: '1.25rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.875rem' }}>Sent</th>
                            <th style={{ padding: '1.25rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.875rem' }}>Open Rate</th>
                            <th style={{ padding: '1.25rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.875rem' }}>Clicks</th>
                            <th style={{ padding: '1.25rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.875rem' }}>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            Array(5).fill(0).map((_, i) => (
                                <tr key={i} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                    <td style={{ padding: '1.25rem' }}><Skeleton width="150px" height="1.2rem" /></td>
                                    <td style={{ padding: '1.25rem' }}><Skeleton width="80px" height="1.5rem" borderRadius="1rem" /></td>
                                    <td style={{ padding: '1.25rem' }}><Skeleton width="100px" height="1.2rem" /></td>
                                    <td style={{ padding: '1.25rem' }}><Skeleton width="60px" height="1.2rem" /></td>
                                    <td style={{ padding: '1.25rem' }}><Skeleton width="60px" height="1.2rem" /></td>
                                    <td style={{ padding: '1.25rem' }}><Skeleton width="60px" height="1.2rem" /></td>
                                    <td style={{ padding: '1.25rem' }}><Skeleton width="20px" height="1.2rem" /></td>
                                </tr>
                            ))
                        ) : (
                            campaigns.map((campaign, i) => (
                                <tr key={campaign._id} style={{ borderBottom: i !== campaigns.length - 1 ? '1px solid var(--glass-border)' : 'none' }}>
                                    <td style={{ padding: '1.25rem', fontWeight: '500' }}>{campaign.name}</td>
                                    <td style={{ padding: '1.25rem' }}>
                                        <span style={{
                                            padding: '0.25rem 0.75rem', borderRadius: '1rem', fontSize: '0.75rem',
                                            background: campaign.status === 'Active' ? 'rgba(74, 222, 128, 0.1)' :
                                                campaign.status === 'Completed' ? 'rgba(99, 102, 241, 0.1)' :
                                                    campaign.status === 'Paused' ? 'rgba(234, 179, 8, 0.1)' : 'rgba(255, 255, 255, 0.1)',
                                            color: campaign.status === 'Active' ? '#4ade80' :
                                                campaign.status === 'Completed' ? '#818cf8' :
                                                    campaign.status === 'Paused' ? '#facc15' : 'var(--text-muted)'
                                        }}>
                                            {campaign.status}
                                        </span>
                                    </td>
                                    <td style={{ padding: '1.25rem', color: 'var(--text-muted)' }}>{campaign.type}</td>
                                    <td style={{ padding: '1.25rem' }}>{campaign.sent}</td>
                                    <td style={{ padding: '1.25rem' }}>{campaign.openRate}</td>
                                    <td style={{ padding: '1.25rem' }}>{campaign.clicks}</td>
                                    <td style={{ padding: '1.25rem' }}>
                                        <button
                                            onClick={() => handleDelete(campaign._id)}
                                            style={{ background: 'transparent', color: '#ef4444', opacity: 0.8, cursor: 'pointer' }}
                                            className="hover:opacity-100"
                                        >
                                            <Trash2 size={18} />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Campaigns;
