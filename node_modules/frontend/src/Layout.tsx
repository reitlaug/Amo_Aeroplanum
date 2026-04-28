import type { ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';

interface LayoutProps {
  title?: string;
  children: ReactNode;
  showBack?: boolean;
  showPodium?: boolean;
}

export default function Layout({ title = "Amo Aeroplanum", children, showBack, showPodium }: LayoutProps) {
  const navigate = useNavigate();
  return (
    <div style={{ display: 'flex', flexDirection: 'column', backgroundColor: '#0F172A', color: '#F3F4F6', minHeight: '100vh', fontFamily: 'system-ui, -apple-system, sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'center', backgroundColor: 'rgba(30, 41, 59, 0.85)', backdropFilter: 'blur(12px)', WebkitBackdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.05)', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ width: '100%', maxWidth: '1200px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px' }}>
          {/* {showBack ? <button onClick={() => navigate(-1)} style={{ background: '#334155', border: '1px solid rgba(255,255,255,0.1)', color: '#F3F4F6', fontSize: '1.2rem', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '45px', height: '45px', borderRadius: '50%', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>⬅️</button> : <div style={{ width: '45px' }} />} */}
          {showBack ? (
  <button 
    onClick={() => navigate(-1)} 
    style={{ 
      background: '#334155', 
      border: '1px solid rgba(255,255,255,0.1)', 
      color: '#F3F4F6', 
      cursor: 'pointer', 
      padding: 0, 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center', 
      width: '45px', 
      height: '45px', 
      borderRadius: '50%', 
      boxShadow: '0 4px 12px rgba(0,0,0,0.2)' 
    }}
  >
    {/* Icône Chevron SVG moderne */}
    <svg 
      width="20" 
      height="20" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <polyline points="15 18 9 12 15 6"></polyline>
    </svg>
  </button>
) : (
  <div style={{ width: '45px' }} />
)}
          
          <h1 style={{ fontSize: '1.6rem', margin: 0, fontWeight: 800, color: '#F8FAFC', letterSpacing: '-0.5px' }}>{title}</h1>
          
          {showPodium ? <button onClick={() => navigate('/ranking')} style={{ background: '#334155', border: '1px solid rgba(255,255,255,0.1)', color: '#F3F4F6', fontSize: '1.2rem', cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', width: '45px', height: '45px', borderRadius: '50%', boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>🏆</button> : <div style={{ width: '45px' }} />}
        </div>
      </header>
      <main style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '40px 20px', width: '100%', maxWidth: '1200px', margin: '0 auto', boxSizing: 'border-box' }}>
        {children}
      </main>
    </div>
  );
}