import React, { useState, useEffect } from 'react';
import { Search, Download, Plus } from 'lucide-react';
import Skeleton from '../Skeleton';
import NewCustomerModal from './NewCustomerModal';

const Customers = () => {
    const [customers, setCustomers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        const fetchCustomers = async () => {
            try {
                const userInfo = JSON.parse(localStorage.getItem('userInfo'));
                const res = await fetch(`${import.meta.env.VITE_API_URL}/customers`, {
                    headers: {
                        Authorization: `Bearer ${userInfo.token}`,
                    },
                });
                const data = await res.json();
                setCustomers(data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching customers:', error);
                setLoading(false);
            }
        };

        fetchCustomers();
    }, []);

    const handleCustomerAdded = (newCustomer) => {
        setCustomers([newCustomer, ...customers]);
    };

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>Customer Database</h2>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <div className="glass-panel" style={{ display: 'flex', alignItems: 'center', padding: '0.5rem 1rem', gap: '0.5rem', background: 'rgba(255,255,255,0.05)' }}>
                        <Search size={18} color="var(--text-muted)" />
                        <input
                            type="text"
                            placeholder="Search customers..."
                            style={{ background: 'transparent', border: 'none', color: 'white', outline: 'none' }}
                        />
                    </div>
                    <button
                        className="btn-primary"
                        style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1rem' }}
                        onClick={() => setIsModalOpen(true)}
                    >
                        <Plus size={18} /> Add Customer
                    </button>
                    <button className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', padding: '0.6rem 1rem' }}>
                        <Download size={18} /> Export
                    </button>
                </div>
            </div>

            <NewCustomerModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                onCustomerAdded={handleCustomerAdded}
            />

            <div className="glass-panel" style={{ background: 'var(--bg-card)', overflow: 'hidden' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--glass-border)', textAlign: 'left' }}>
                            <th style={{ padding: '1.25rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.875rem' }}>Name</th>
                            <th style={{ padding: '1.25rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.875rem' }}>Email</th>
                            <th style={{ padding: '1.25rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.875rem' }}>Total Visits</th>
                            <th style={{ padding: '1.25rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.875rem' }}>Total Spent</th>
                            <th style={{ padding: '1.25rem', color: 'var(--text-muted)', fontWeight: '500', fontSize: '0.875rem' }}>Last Visit</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            Array(5).fill(0).map((_, i) => (
                                <tr key={i} style={{ borderBottom: '1px solid var(--glass-border)' }}>
                                    <td style={{ padding: '1.25rem' }}><Skeleton width="150px" height="1.2rem" /></td>
                                    <td style={{ padding: '1.25rem' }}><Skeleton width="200px" height="1.2rem" /></td>
                                    <td style={{ padding: '1.25rem' }}><Skeleton width="50px" height="1.2rem" /></td>
                                    <td style={{ padding: '1.25rem' }}><Skeleton width="80px" height="1.2rem" /></td>
                                    <td style={{ padding: '1.25rem' }}><Skeleton width="100px" height="1.2rem" /></td>
                                </tr>
                            ))
                        ) : (
                            customers.map((customer, i) => (
                                <tr key={customer._id} style={{ borderBottom: i !== customers.length - 1 ? '1px solid var(--glass-border)' : 'none' }}>
                                    <td style={{ padding: '1.25rem', fontWeight: '500' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                                            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'var(--gradient-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.8rem', fontWeight: 'bold' }}>
                                                {customer.name.charAt(0)}
                                            </div>
                                            {customer.name}
                                        </div>
                                    </td>
                                    <td style={{ padding: '1.25rem', color: 'var(--text-muted)' }}>{customer.email}</td>
                                    <td style={{ padding: '1.25rem' }}>{customer.visits}</td>
                                    <td style={{ padding: '1.25rem' }}>₹{customer.spent}</td>
                                    <td style={{ padding: '1.25rem', color: 'var(--text-muted)' }}>{new Date(customer.lastVisit).toLocaleDateString()}</td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default Customers;
