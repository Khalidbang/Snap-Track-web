import React from 'react';
import { Route, Navigation, Users } from 'lucide-react';

const StatsOverview = () => {
  const stats = [
    {
      title: 'Total Distance',
      value: '12,480 km',
      icon: <Route size={24} color="var(--primary)" />,
      change: '+12% this year'
    },
    {
      title: 'Shared Budget',
      value: '$4,250.00',
      icon: <Wallet size={24} color="var(--primary)" />, // Note: Using Wallet icon from lucide directly for simplicity instead of bringing down custom icons
      change: 'On track'
    },
    {
      title: 'Shared Moments',
      value: '1,240',
      icon: <Users size={24} color="var(--primary)" />,
      change: 'Across 4 trips'
    }
  ];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem', marginBottom: '2.5rem' }}>
      {stats.map((stat, index) => (
        <div key={index} className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="flex justify-between items-center mb-4">
            <div style={{ padding: '0.75rem', backgroundColor: 'var(--primary-light)', borderRadius: 'var(--radius-md)', display: 'inline-flex' }}>
              {stat.icon}
            </div>
          </div>
          <p className="text-muted text-small mb-1">{stat.title}</p>
          <h2 className="text-h2" style={{ marginBottom: '0.5rem' }}>{stat.value}</h2>
          <p className="text-small" style={{ color: stat.change.startsWith('+') ? '#10b981' : 'var(--text-muted)' }}>
            {stat.change}
          </p>
        </div>
      ))}
    </div>
  );
};

// Quick fix mapping missing icon in this scope
const Wallet = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={props.size} height={props.size} viewBox="0 0 24 24" fill="none" stroke={props.color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12V7H5a2 2 0 0 1 0-4h14v4" />
    <path d="M3 5v14a2 2 0 0 0 2 2h16v-5" />
    <path d="M18 12a2 2 0 0 0 0 4h4v-4Z" />
  </svg>
);

export default StatsOverview;
