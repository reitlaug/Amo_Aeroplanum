export default function ListItem({ prefix, title, subtitle, onClick }: any) {
  return (
    <div onClick={onClick} style={{ display: 'flex', alignItems: 'center', padding: '16px', backgroundColor: '#1E293B', marginBottom: '12px', borderRadius: '16px', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.05)' }}>
      {prefix && <div style={{ marginRight: '16px', fontSize: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', width: '48px', height: '48px', backgroundColor: '#334155', color: '#F3F4F6', borderRadius: '12px' }}>{prefix}</div>}
      
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 700, fontSize: '1.1rem', color: '#F8FAFC' }}>{title}</div>
        {subtitle && <div style={{ fontSize: '0.9rem', color: '#9CA3AF', marginTop: '4px', fontWeight: 500 }}>{subtitle}</div>}
      </div>
      
      <div style={{ color: '#64748B', display: 'flex', alignItems: 'center' }}>
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
      </div>
    </div>
  );
}