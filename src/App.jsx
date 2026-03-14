import React from 'react';
import Sidebar from './components/Sidebar';
import StatsOverview from './components/StatsOverview';
import ActiveTrips from './components/ActiveTrips';
import PastAdventures from './components/PastAdventures';
import RecentActivity from './components/RecentActivity';
import { Bell, Search } from 'lucide-react';

function App() {
  return (
    <div className="app-container">
      <Sidebar />
      
      <main className="dashboard-main">
        {/* Header Section */}
        <header className="flex justify-between items-center mb-8 pb-4" style={{ borderBottom: '1px solid var(--border)' }}>
          <div>
            <h1 className="text-h1" style={{ letterSpacing: '-0.5px' }}>Adventure awaits, Alex!</h1>
            <p className="text-body mt-2">You have 2 active trips and 1 upcoming journey this month.</p>
          </div>
          
          <div className="flex items-center gap-4">
            <div style={{ position: 'relative' }}>
              <Search size={20} color="var(--text-muted)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              <input 
                type="text" 
                placeholder="Search trips, places..." 
                style={{ 
                  padding: '0.6rem 1rem 0.6rem 2.5rem', 
                  borderRadius: 'var(--radius-full)', 
                  border: '1px solid var(--border)',
                  backgroundColor: 'var(--bg-main)',
                  outline: 'none',
                  fontSize: '0.9rem',
                  fontFamily: 'inherit',
                  width: '240px'
                }} 
              />
            </div>
            
            <button style={{ 
              width: '40px', height: '40px', borderRadius: '50%', 
              backgroundColor: 'var(--bg-card)', border: '1px solid var(--border)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative'
            }}>
              <Bell size={20} color="var(--text-main)" />
              <span style={{ 
                position: 'absolute', top: '8px', right: '10px', 
                width: '8px', height: '8px', backgroundColor: '#ef4444', borderRadius: '50%' 
              }}></span>
            </button>
            <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>+</span> New Plan
            </button>
          </div>
        </header>

        {/* Top Level Stats */}
        <StatsOverview />

        {/* Dashboard Grid Content */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
          <div>
            {/* Left Column Area */}
            <ActiveTrips />
            <PastAdventures />
          </div>
          
          <div>
            {/* Right Column / Sidebar Area within Dashboard */}
            <RecentActivity />
          </div>
        </div>

      </main>
    </div>
  );
}

export default App;
