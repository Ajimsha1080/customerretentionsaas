import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Send, Users, Zap, Settings as SettingsIcon, LogOut, Plus, Bell } from 'lucide-react';
import Overview from '../components/dashboard/Overview';
import Campaigns from '../components/dashboard/Campaigns';
import Customers from '../components/dashboard/Customers';
import Automations from '../components/dashboard/Automations';
import Settings from '../components/dashboard/Settings';
import NewCampaignModal from '../components/dashboard/NewCampaignModal';
import Skeleton from '../components/Skeleton';

const Dashboard = () => {
    const [activeTab, setActiveTab] = useState('Overview');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState([]);
    const [campaigns, setCampaigns] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const userInfo = JSON.parse(localStorage.getItem('userInfo'));
                if (!userInfo) {
                    navigate('/login');
                    return;
                }

                const [statsRes, campaignsRes] = await Promise.all([
                    fetch(`${import.meta.env.VITE_API_URL}/dashboard/stats`, {
                        headers: { Authorization: `Bearer ${userInfo.token}` }
                    }),
                    fetch(`${import.meta.env.VITE_API_URL}/campaigns`, {
                        headers: { Authorization: `Bearer ${userInfo.token}` }
                    })
                ]);

                const statsData = await statsRes.json();
                const campaignsData = await campaignsRes.json();

                setStats(statsData);
                setCampaigns(campaignsData);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching dashboard data:', error);
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, [navigate]);

    const handleLogout = () => {
        localStorage.removeItem('userInfo');
        navigate('/login');
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'Overview':
                return <Overview stats={stats} campaigns={campaigns} loading={loading} />;
            case 'Campaigns':
                return <Campaigns onCreate={() => setIsModalOpen(true)} />;
            case 'Customers':
                return <Customers />;
            case 'Automations':
                return <Automations />;
            case 'Settings':
                return <Settings />;
            default:
                return <Overview stats={stats} campaigns={campaigns} loading={loading} />;
        }
    };

    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            {/* Sidebar */}
            <aside style={{ width: '280px', background: 'rgba(0,0,0,0.3)', borderRight: '1px solid var(--glass-border)', padding: '2rem', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '3rem', paddingLeft: '0.5rem' }}>
                    <div style={{ width: '36px', height: '36px', borderRadius: '10px', background: 'var(--gradient-main)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Zap fill="white" size={20} />
                    </div>
                    <span style={{ fontSize: '1.25rem', fontWeight: '700' }}>Occur</span>
                </div>

                <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', flex: 1 }}>
                    {[
                        { id: 'Overview', icon: <LayoutDashboard size={20} />, label: 'Overview' },
                        { id: 'Campaigns', icon: <Send size={20} />, label: 'Campaigns' },
                        { id: 'Customers', icon: <Users size={20} />, label: 'Customers' },
                        { id: 'Automations', icon: <Zap size={20} />, label: 'Automations' },
                        { id: 'Settings', icon: <SettingsIcon size={20} />, label: 'Settings' },
                    ].map((item) => (
                        <button
                            key={item.id}
                            onClick={() => setActiveTab(item.id)}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.875rem 1rem',
                                background: activeTab === item.id ? 'rgba(255,255,255,0.05)' : 'transparent',
                                color: activeTab === item.id ? 'white' : 'var(--text-muted)',
                                borderRadius: '0.75rem', border: 'none', cursor: 'pointer',
                                transition: 'all 0.2s ease', textAlign: 'left', fontSize: '0.95rem', fontWeight: '500'
                            }}
                        >
                            {item.icon}
                            {item.label}
                        </button>
                    ))}
                </nav>

                <button
                    onClick={handleLogout}
                    style={{
                        display: 'flex', alignItems: 'center', gap: '0.75rem', padding: '0.875rem 1rem',
                        color: 'var(--text-muted)', background: 'transparent', border: 'none', cursor: 'pointer',
                        marginTop: 'auto'
                    }}
                >
                    <LogOut size={20} />
                    Logout
                </button>
            </aside>

            {/* Main Content */}
            <main style={{ flex: 1, padding: '2rem 3rem', overflowY: 'auto' }}>
                <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
                    <div>
                        <h1 style={{ fontSize: '1.75rem', fontWeight: '700', marginBottom: '0.5rem' }}>{activeTab}</h1>
                        <p style={{ color: 'var(--text-muted)' }}>Welcome back, here's what's happening today.</p>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <button style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)', padding: '0.6rem', borderRadius: '50%', color: 'var(--text-muted)', cursor: 'pointer' }}>
                            <Bell size={20} />
                        </button>
                        <button
                            className="btn-primary"
                            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.75rem 1.25rem' }}
                            onClick={() => setIsModalOpen(true)}
                        >
                            <Plus size={18} /> New Campaign
                        </button>
                    </div>
                </header>

                {renderContent()}

                <NewCampaignModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
            </main>
        </div>
    );
};

export default Dashboard;
