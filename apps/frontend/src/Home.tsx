import { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client/react';
import { GET_PLANES, LIKE_PLANE, GET_RANKING } from './queries';
import Layout from './Layout';
import fakePubImage from './assets/fakepub_avion.png';
import fakePubImage2 from './assets/fakepub_avion2.jpg';

interface Plane { id: number; name: string; description: string; imageUrl: string; }

export default function Home() {
  const { data, loading, error } = useQuery<{ getPlanes: Plane[] }>(GET_PLANES);
  const [likePlane] = useMutation(LIKE_PLANE, { refetchQueries: [{ query: GET_RANKING }] });
  const [currentIndex, setCurrentIndex] = useState(0);

  if (loading) return <Layout showPodium><p style={{ textAlign: 'center' }}>Chargement des avions...</p></Layout>;
  if (error) return <Layout showPodium><p style={{ textAlign: 'center' }}>Erreur: {error.message}</p></Layout>;

  const planes = data?.getPlanes || [];

  // Style de l'image de pub
  const adImageStyle: React.CSSProperties = {
    width: '300px',
    height: '500px',
    borderRadius: '12px',
    display: 'block', // Évite un léger espace blanc sous l'image lié au comportement des liens
    boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
  };

  return (
    <Layout showPodium>
      {/* Conteneur principal Flexbox pour aligner Pub - Carte Avion - Pub */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        gap: '40px', // Espace équilibré entre les panneaux
        width: '100%', 
        maxWidth: '1300px', // Un peu plus large pour loger la carte centrale élargie
        margin: '0 auto', // Centrage global de l'interface
        padding: '20px',
        flexWrap: 'wrap' // Permet aux pubs de passer en dessous sur petit écran
      }}>
        
        {/* Zone de pub GAUCHE (Lien cliquable) */}
        <a 
          href="https://wwws.airfrance.fr/" 
          target="_blank" 
          rel="noopener noreferrer" 
          style={{ flexShrink: 0, textDecoration: 'none', cursor: 'pointer' }}
          className="ad-container"
        >
          <img src={fakePubImage} alt="Publicité Aeroflirt gauche" style={adImageStyle} />
        </a>

        {/* CONTENU CENTRAL (Carte d'Avion ou Écran de Fin) */}
        <div style={{ width: '100%', maxWidth: '400px', display: 'flex', justifyContent: 'stretch', flexGrow: 1 }}>
          {currentIndex >= planes.length ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: '#1E293B', borderRadius: '24px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.05)', width: '100%' }}>
              <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🏁</div>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#F8FAFC', marginBottom: '10px' }}>C'est fini !</h2>
              <p style={{ color: '#9CA3AF', lineHeight: 1.6 }}>Tu as vu tous les avions disponibles aujourd'hui. Reviens plus tard pour de nouveaux modèles !</p>
            </div>
          ) : (
            <div style={{ position: 'relative', width: '100%', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', backgroundColor: '#1E293B', border: '1px solid rgba(255,255,255,0.05)', display: 'flex', flexDirection: 'column' }}>
              
              <img src={planes[currentIndex].imageUrl} alt={planes[currentIndex].name} style={{ width: '100%', height: 'auto', maxHeight: '400px', objectFit: 'cover' }} />
              
              <div style={{ padding: '24px', textAlign: 'center', minHeight: '180px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
                <h3 style={{ margin: '0 0 8px 0', fontSize: '1.8rem', fontWeight: 800, color: '#F8FAFC' }}>{planes[currentIndex].name}</h3>
                <p style={{ color: '#9CA3AF', fontSize: '0.95rem', lineHeight: 1.5, margin: '0 0 24px 0', flex: 1 }}>{planes[currentIndex].description}</p>
                
                <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', width: '100%', paddingBottom: '20px', marginTop: 'auto' }}>
      
                  {/* Bouton Refuser (Passer - X rouge) */}
                  <button 
                    onClick={() => setCurrentIndex(prev => prev + 1)} 
                    style={{ 
                      width: '65px', 
                      height: '65px', 
                      borderRadius: '50%', 
                      backgroundColor: '#1E293B',
                      border: '2px solid #EF4444', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      cursor: 'pointer', 
                      boxShadow: '0 4px 20px rgba(239, 68, 68, 0.4)', 
                      transition: 'transform 0.2s',
                      padding: 0
                    }}
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>

                  {/* Bouton Accepter (Liker - Cœur vert) */}
                  <button 
                    onClick={() => { 
                      likePlane({ variables: { planeId: planes[currentIndex].id } }); 
                      setCurrentIndex(prev => prev + 1); 
                    }} 
                    style={{ 
                      width: '65px', 
                      height: '65px', 
                      borderRadius: '50%', 
                      backgroundColor: '#1E293B',
                      border: '2px solid #10B981', 
                      display: 'flex', 
                      alignItems: 'center', 
                      justifyContent: 'center', 
                      cursor: 'pointer', 
                      boxShadow: '0 4px 20px rgba(16, 185, 129, 0.4)', 
                      transition: 'transform 0.2s',
                      padding: 0
                    }}
                  >
                    <svg width="28" height="28" viewBox="0 0 24 24" fill="#10B981" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                    </svg>
                  </button>

                </div>
              </div>
            </div>
          )}
        </div>

        {/* Zone de pub DROITE (Lien cliquable) */}
        <a 
          href="https://wwws.airfrance.fr/" 
          target="_blank" 
          rel="noopener noreferrer" 
          style={{ flexShrink: 0, textDecoration: 'none', cursor: 'pointer' }}
          className="ad-container"
        >
          <img src={fakePubImage2} alt="Publicité Aeroflirt droite" style={adImageStyle} />
        </a>

      </div>
    </Layout>
  );
}