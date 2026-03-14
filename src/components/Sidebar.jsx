import React from 'react';
import { LayoutDashboard, Map, Compass, Users, Wallet, Settings } from 'lucide-react';

const Sidebar = () => {
  const navItems = [
    { icon: <LayoutDashboard size={20} />, label: 'Dashboard', active: true },
    { icon: <Map size={20} />, label: 'My Trips', active: false },
    { icon: <Compass size={20} />, label: 'Explore', active: false },
    { icon: <Users size={20} />, label: 'Travel Groups', active: false },
    { icon: <Wallet size={20} />, label: 'Expenses', active: false },
    { icon: <Settings size={20} />, label: 'Settings', active: false },
  ];

  return (
    <aside style={{
      width: '280px',
      height: '100vh',
      position: 'fixed',
      left: 0,
      top: 0,
      backgroundColor: 'var(--bg-card)',
      borderRight: '1px solid var(--border)',
      padding: '2rem 1.5rem',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <div className="mb-8 pl-4">
        <h1 className="text-h2" style={{ color: 'var(--primary)', letterSpacing: '-0.5px' }}>
          Snap Track
        </h1>
        <p className="text-small mt-2" style={{ fontWeight: 500 }}>Group Travel Planner</p>
      </div>
      
      <nav className="flex-col gap-2" style={{ display: 'flex' }}>
        {navItems.map((item, index) => (
          <a
            key={index}
            href="#"
            style={{
              display: 'flex',
              alignItems: 'center',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-md)',
              color: item.active ? 'var(--primary)' : 'var(--text-muted)',
              backgroundColor: item.active ? 'var(--primary-light)' : 'transparent',
              fontWeight: item.active ? 600 : 500,
              transition: 'all 0.2s',
              gap: '12px'
            }}
            onMouseOver={(e) => {
              if (!item.active) {
                e.currentTarget.style.backgroundColor = 'var(--bg-main)';
                e.currentTarget.style.color = 'var(--text-main)';
              }
            }}
            onMouseOut={(e) => {
              if (!item.active) {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = 'var(--text-muted)';
              }
            }}
          >
            {item.icon}
            {item.label}
          </a>
        ))}
      </nav>

      <div style={{ marginTop: 'auto', padding: '1rem', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
          AR
        </div>
        <div>
          <p style={{ fontWeight: 600, fontSize: '0.875rem' }}>Alex Rivera</p>
          <p className="text-small" style={{ fontSize: '0.75rem' }}>Pro Member</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
