import React from 'react';
import { Calendar, ChevronRight } from 'lucide-react';

const ActiveTrips = () => {
  const trips = [
    {
      title: 'Tokyo Explorer',
      date: 'July 12 - 20, 2024',
      image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=400&q=80',
      status: 'upcoming'
    },
    {
      title: 'NYC Summer Vibes',
      date: 'August 05 - 12, 2024',
      image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=400&q=80',
      status: 'planning'
    }
  ];

  return (
    <div className="card mb-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-h3 flex items-center gap-2">
          <span style={{ color: 'var(--primary)' }}>•</span> Active Trips
        </h3>
        <a href="#" className="text-small flex items-center gap-1 hover:text-primary" style={{ color: 'var(--primary)', fontWeight: 500 }}>
          View all active <ChevronRight size={16} />
        </a>
      </div>

      <div className="flex flex-col gap-4">
        {trips.map((trip, index) => (
          <div key={index} style={{ 
            display: 'flex', 
            padding: '1rem', 
            border: '1px solid var(--border)', 
            borderRadius: 'var(--radius-md)',
            alignItems: 'center',
            gap: '1.5rem',
            transition: 'background-color 0.2s',
            cursor: 'pointer'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-main)'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <img 
              src={trip.image} 
              alt={trip.title} 
              style={{ width: '80px', height: '80px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }}
            />
            <div style={{ flex: 1 }}>
              <div className="flex justify-between items-center mb-1">
                <h4 style={{ fontWeight: 600, fontSize: '1.125rem' }}>{trip.title}</h4>
                <span className="badge" style={{ textTransform: 'capitalize' }}>{trip.status}</span>
              </div>
              <p className="text-small flex items-center gap-2 mt-2">
                <Calendar size={14} color="var(--text-muted)" />
                {trip.date}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ActiveTrips;
