import { useQuery, useSubscription } from '@apollo/client/react';
import { useNavigate } from 'react-router-dom';
import { GET_RANKING, GET_ANALYTICS, ANALYTICS_SUBSCRIPTION, RANKING_SUBSCRIPTION } from './queries';
import Layout from './Layout';
import ListItem from './ListItem';

interface PlaneScore {
  planeId: number;
  name: string;
  score: number;
}

interface GetTopPlanesData {
  getTopPlanes: PlaneScore[];
}

interface AnalyticsData {
  getAnalytics: {
    totalLikes: number;
    lastLikedPlane: string;
    uniquePlanesLiked: number;
  };
}

export default function Ranking() {
  const { data, loading, error } = useQuery<GetTopPlanesData>(GET_RANKING, {
    fetchPolicy: 'network-only', // Force à récupérer le dernier classement
  });
  
  // Récupération initiale
  const { data: initialAnalytics } = useQuery<AnalyticsData>(GET_ANALYTICS, {
    fetchPolicy: 'network-only', // Contourne le cache pour avoir les dernières stats
  });
  // Écoute en temps réel (WebSocket)
  const { data: subData } = useSubscription<{ analyticsUpdated: AnalyticsData['getAnalytics'] }>(ANALYTICS_SUBSCRIPTION);
  
  // Écoute en temps réel pour le classement
  const { data: rankingSubData } = useSubscription<{ rankingUpdated: PlaneScore[] }>(RANKING_SUBSCRIPTION);
  
  const navigate = useNavigate();

  if (loading) return <Layout showBack title="Classement"><p style={{ textAlign: 'center' }}>Chargement du classement...</p></Layout>;
  if (error) return <Layout showBack title="Classement"><p style={{ textAlign: 'center' }}>Erreur de classement</p></Layout>;

  const planes = rankingSubData?.rankingUpdated || data?.getTopPlanes || [];
  const stats = subData?.analyticsUpdated || initialAnalytics?.getAnalytics;

  const getPrefix = (index: number) => {
    if (index === 0) return '🥇';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return <span style={{ fontSize: '1.2rem', color: '#7f8c8d' }}>{index + 1}</span>;
  };

  return (
    <Layout showBack title="Classement Live">
      
      {/* --- DASHBOARD ANALYTICS --- */}
      {stats && (
      <div style={{ display: 'flex', gap: '15px', marginBottom: '30px', justifyContent: 'center', flexWrap: 'wrap' }}>
          
  {/* Carte 1 : Total des Likes */}
  <div style={{ background: '#1E293B', border: '1px solid rgba(255,255,255,0.05)', padding: '15px', borderRadius: '12px', minWidth: '150px', textAlign: 'center', flex: 1, boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
    <div style={{ fontSize: '2rem' }}>❤️</div>
    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#F8FAFC', marginTop: '5px' }}>{stats.totalLikes}</div>
    <div style={{ color: '#9CA3AF', fontSize: '0.9rem', marginTop: '2px' }}>Total des Likes</div>
  </div>

  {/* Carte 2 : Modèles différents */}
  <div style={{ background: '#1E293B', border: '1px solid rgba(255,255,255,0.05)', padding: '15px', borderRadius: '12px', minWidth: '150px', textAlign: 'center', flex: 1, boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
    <div style={{ fontSize: '2rem' }}>✈️</div>
    <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#F8FAFC', marginTop: '5px' }}>{stats.uniquePlanesLiked}</div>
    <div style={{ color: '#9CA3AF', fontSize: '0.9rem', marginTop: '2px' }}>Modèles différents likés</div>
  </div>

  {/* Carte 3 : Dernier avion */}
  <div style={{ background: '#1E293B', border: '1px solid rgba(255,255,255,0.05)', padding: '15px', borderRadius: '12px', minWidth: '150px', textAlign: 'center', flex: 1, boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}>
    <div style={{ fontSize: '2rem' }}>🔥</div>
    <div style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#F8FAFC', marginTop: '5px' }}>{stats.lastLikedPlane}</div>
    <div style={{ color: '#9CA3AF', fontSize: '0.9rem', marginTop: '5px' }}>Dernier avion liké</div>
  </div>

</div>
      )}
      {/* --------------------------- */}

      {planes.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '80px', color: '#9CA3AF' }}>
          <div style={{ fontSize: '3rem', marginBottom: '15px' }}>🏆</div>
          <p style={{ fontSize: '1.2rem' }}>Aucun vote pour le moment.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', maxWidth: '600px', margin: '0 auto', width: '100%' }}>
          {planes.map((p: PlaneScore, index: number) => (
            <ListItem 
              key={p.planeId} 
              prefix={getPrefix(index)} 
              title={p.name} 
              subtitle={`${p.score} like${p.score > 1 ? 's' : ''}`} 
              onClick={() => navigate(`/flights/${p.planeId}?name=${encodeURIComponent(p.name)}`)} 
            />
          ))}
        </div>
      )}
    </Layout>
  );
}