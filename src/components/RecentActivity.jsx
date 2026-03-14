import React from 'react';
import { Activity, MapPin, Receipt, Compass } from 'lucide-react';

const AIAssistCard = () => (
  <div style={{ 
    padding: '1.5rem', 
    background: 'linear-gradient(135deg, var(--primary-light) 0%, #e0d4fc 100%)', 
    borderRadius: 'var(--radius-md)', 
    border: '1px solid #d4c1f9',
    marginTop: '2rem',
    position: 'relative',
    overflow: 'hidden'
  }}>
    <div style={{ position: 'relative', zIndex: 1 }}>
      <div className="flex items-center gap-2 mb-3">
        <Compass size={20} color="var(--primary)" />
        <h4 style={{ fontWeight: 700, color: 'var(--primary)' }}>AI Trip Assist</h4>
      </div>
      <p style={{ color: '#4a10bd', fontSize: '0.9rem', lineHeight: 1.5, marginBottom: '1rem', maxWidth: '85%' }}>
        Let our AI suggest the best optimized route for your Tokyo trip.
      </p>
      <button className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
        Optimize Route
      </button>
    </div>
    <div style={{
      position: 'absolute',
      right: '-10px',
      bottom: '-20px',
      opacity: 0.1,
      transform: 'rotate(-15deg)'
    }}>
      <Compass size={120} color="var(--primary)" />
    </div>
  </div>
);

const RecentActivity = () => {
  const activities = [
    {
      user: 'Sarah',
      action: 'added 4 new spots to',
      target: 'Tokyo Explorer',
      time: '10 minutes ago',
      icon: <MapPin size={16} color="#10b981" />,
      bgColor: '#d1fae5'
    },
    {
      user: 'Mark',
      action: 'settled a shared expense: $45.00 for',
      target: 'Dinner',
      time: '2 hours ago',
      icon: <Receipt size={16} color="var(--primary)" />,
      bgColor: 'var(--primary-light)'
    },
    {
      user: 'Jessica',
      action: 'updated the packing list for',
      target: 'NYC',
      time: 'Yesterday',
      icon: <Activity size={16} color="#f59e0b" />,
      bgColor: '#fef3c7'
    }
  ];

  return (
    <div className="card h-full">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-h3">Recent Activity</h3>
      </div>

      <div className="flex flex-col gap-6 relative">
        <div style={{ 
          position: 'absolute', 
          left: '19px', 
          top: '24px', 
          bottom: '24px', 
          width: '2px', 
          backgroundColor: 'var(--border)',
          zIndex: 0
        }} />
        
        {activities.map((activity, index) => (
          <div key={index} className="flex gap-4" style={{ position: 'relative', zIndex: 1, padding: '0.5rem 0' }}>
            <div style={{ 
              width: '40px', 
              height: '40px', 
              borderRadius: '50%', 
              backgroundColor: activity.bgColor, 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              flexShrink: 0,
              border: '4px solid var(--bg-card)'
            }}>
              {activity.icon}
            </div>
            <div style={{ paddingTop: '0.25rem' }}>
              <p style={{ fontSize: '0.9rem', lineHeight: 1.4, color: 'var(--text-main)' }}>
                <span style={{ fontWeight: 600 }}>{activity.user}</span> {activity.action} <span style={{ fontWeight: 600 }}>{activity.target}</span>
              </p>
              <p className="text-small mt-1">{activity.time}</p>
            </div>
          </div>
        ))}
      </div>

      <AIAssistCard />
    </div>
  );
};

export default RecentActivity;
