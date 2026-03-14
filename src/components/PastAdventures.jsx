import React from 'react';
import { History, ChevronRight } from 'lucide-react';

const PastAdventures = () => {
  const adventures = [
    {
      title: 'Kyoto Serenity',
      date: 'March 2024',
      duration: '8 days',
      image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=400&q=80'
    },
    {
      title: 'Swiss Alpine Trek',
      date: 'January 2024',
      duration: '5 days',
      image: 'https://images.unsplash.com/photo-1549880338-65ddcdfd017b?auto=format&fit=crop&w=400&q=80'
    },
    {
      title: 'Greek Islands Hopping',
      date: 'August 2023',
      duration: '14 days',
      image: 'https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=400&q=80'
    }
  ];

  return (
    <div className="card mb-8">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-h3 flex items-center gap-2">
          <History size={18} color="var(--primary)" /> Past Adventures
        </h3>
        <a href="#" className="text-small flex items-center gap-1 hover:text-primary" style={{ color: 'var(--primary)', fontWeight: 500 }}>
          View archive <ChevronRight size={16} />
        </a>
      </div>

      <div className="flex flex-col gap-4">
        {adventures.map((adv, index) => (
          <div key={index} style={{ 
            display: 'flex', 
            padding: '0.75rem', 
            borderRadius: 'var(--radius-md)',
            alignItems: 'center',
            gap: '1.25rem',
            transition: 'background-color 0.2s',
            cursor: 'pointer'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-main)'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <img 
              src={adv.image} 
              alt={adv.title} 
              style={{ width: '48px', height: '48px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }}
            />
            <div style={{ flex: 1 }}>
              <h4 style={{ fontWeight: 600, fontSize: '0.9rem', marginBottom: '0.25rem' }}>{adv.title}</h4>
              <p className="text-small flex items-center gap-2">
                <span>{adv.date}</span>
                <span style={{color: 'var(--border)'}}>•</span>
                <span>{adv.duration}</span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PastAdventures;
