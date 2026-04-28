// import { useState } from 'react';
// import { useQuery, useMutation } from '@apollo/client/react';
// import { GET_PLANES, LIKE_PLANE, GET_RANKING } from './queries';
// import Layout from './Layout';

// interface Plane { id: number; name: string; description: string; imageUrl: string; }

// export default function Home() {
//   const { data, loading, error } = useQuery<{ getPlanes: Plane[] }>(GET_PLANES);
//   const [likePlane] = useMutation(LIKE_PLANE, { refetchQueries: [{ query: GET_RANKING }] });
//   const [currentIndex, setCurrentIndex] = useState(0);

//   if (loading) return <Layout showPodium><p style={{ textAlign: 'center' }}>Chargement des avions...</p></Layout>;
//   if (error) return <Layout showPodium><p style={{ textAlign: 'center' }}>Erreur: {error.message}</p></Layout>;

//   const planes = data?.getPlanes || [];

//   return (
//     <Layout showPodium>
//       {currentIndex >= planes.length ? (
//         <div style={{ textAlign: 'center', marginTop: '50px', padding: '60px 20px', backgroundColor: '#1E293B', borderRadius: '24px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', maxWidth: '400px', margin: '50px auto', border: '1px solid rgba(255,255,255,0.05)' }}>
//           <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🏁</div>
//           <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#F8FAFC', marginBottom: '10px' }}>C'est fini !</h2>
//           <p style={{ color: '#9CA3AF', lineHeight: 1.6 }}>Tu as vu tous les avions disponibles aujourd'hui. Reviens plus tard pour de nouveaux modèles !</p>
//         </div>
//       ) : (
//         <div style={{ position: 'relative', width: '100%', maxWidth: '400px', margin: '0 auto', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', backgroundColor: '#1E293B', border: '1px solid rgba(255,255,255,0.05)' }}>
//           <img src={planes[currentIndex].imageUrl} alt={planes[currentIndex].name} style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
          
//           <div style={{ padding: '24px', textAlign: 'center', minHeight: '180px', display: 'flex', flexDirection: 'column' }}>
//             <h3 style={{ margin: '0 0 8px 0', fontSize: '1.8rem', fontWeight: 800, color: '#F8FAFC' }}>{planes[currentIndex].name}</h3>
//             <p style={{ color: '#9CA3AF', fontSize: '0.95rem', lineHeight: 1.5, margin: '0 0 24px 0', flex: 1 }}>{planes[currentIndex].description}</p>
            
//             <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', width: '100%', paddingBottom: '20px' }}>
  
//   {/* Bouton Refuser (Passer) */}
//   <button 
//     onClick={() => setCurrentIndex(prev => prev + 1)} 
//     style={{ 
//       width: '65px', 
//       height: '65px', 
//       borderRadius: '50%', 
//       backgroundColor: '#1E293B', /* Change en '#ffffff' si ton fond est clair */
//       border: '2px solid #EF4444', 
//       display: 'flex', 
//       alignItems: 'center', 
//       justifyContent: 'center', 
//       cursor: 'pointer', 
//       boxShadow: '0 4px 20px rgba(239, 68, 68, 0.4)', 
//       transition: 'transform 0.2s',
//       padding: 0
//     }}
//   >
//     <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
//       <line x1="18" y1="6" x2="6" y2="18"></line>
//       <line x1="6" y1="6" x2="18" y2="18"></line>
//     </svg>
//   </button>

//   {/* Bouton Accepter (Liker) */}
//   <button 
//     onClick={() => { 
//       likePlane({ variables: { planeId: planes[currentIndex].id } }); 
//       setCurrentIndex(prev => prev + 1); 
//     }} 
//     style={{ 
//       width: '65px', 
//       height: '65px', 
//       borderRadius: '50%', 
//       backgroundColor: '#1E293B', /* Change en '#ffffff' si ton fond est clair */
//       border: '2px solid #10B981', 
//       display: 'flex', 
//       alignItems: 'center', 
//       justifyContent: 'center', 
//       cursor: 'pointer', 
//       boxShadow: '0 4px 20px rgba(16, 185, 129, 0.4)', 
//       transition: 'transform 0.2s',
//       padding: 0
//     }}
//   >
//     <svg width="28" height="28" viewBox="0 0 24 24" fill="#10B981" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
//       <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
//     </svg>
//   </button>

// </div>
//           </div>
//         </div>
//       )}
//     </Layout>
//   );
// }
import { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client/react';
import { GET_PLANES, LIKE_PLANE, GET_RANKING } from './queries';
import Layout from './Layout';

interface Plane { id: number; name: string; description: string; imageUrl: string; }

export default function Home() {
  const { data, loading, error } = useQuery<{ getPlanes: Plane[] }>(GET_PLANES);
  const [likePlane] = useMutation(LIKE_PLANE, { refetchQueries: [{ query: GET_RANKING }] });
  const [currentIndex, setCurrentIndex] = useState(0);

  if (loading) return <Layout showPodium><p style={{ textAlign: 'center' }}>Chargement des avions...</p></Layout>;
  if (error) return <Layout showPodium><p style={{ textAlign: 'center' }}>Erreur: {error.message}</p></Layout>;

  const planes = data?.getPlanes || [];

  // Style partagé pour les zones de pub
  const adStyle: React.CSSProperties = {
    width: '250px',
    height: '600px', // Hauteur standard pour des bannières pub verticales
    backgroundColor: '#ffffff',
    color: '#000000',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '2rem',
    fontWeight: 'bold',
    borderRadius: '12px',
    flexShrink: 0 // Empêche la pub de s'écraser si l'écran est trop petit
  };

  return (
    <Layout showPodium>
      {/* Conteneur principal Flexbox pour aligner Pub - Carte - Pub */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        gap: '40px', // Espace entre les pubs et la carte
        width: '100%', 
        padding: '20px',
        flexWrap: 'wrap' // Permet aux pubs de passer en dessous sur petit écran
      }}>
        
        {/* Zone de pub GAUCHE */}
        <div style={adStyle} className="ad-container">
          PUB
        </div>

        {/* CONTENU CENTRAL (Carte ou Fin) */}
        <div style={{ width: '100%', maxWidth: '400px' }}>
          {currentIndex >= planes.length ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: '#1E293B', borderRadius: '24px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.05)' }}>
              <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🏁</div>
              <h2 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#F8FAFC', marginBottom: '10px' }}>C'est fini !</h2>
              <p style={{ color: '#9CA3AF', lineHeight: 1.6 }}>Tu as vu tous les avions disponibles aujourd'hui. Reviens plus tard pour de nouveaux modèles !</p>
            </div>
          ) : (
            <div style={{ position: 'relative', width: '100%', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.5)', backgroundColor: '#1E293B', border: '1px solid rgba(255,255,255,0.05)' }}>
              <img src={planes[currentIndex].imageUrl} alt={planes[currentIndex].name} style={{ width: '100%', height: '300px', objectFit: 'cover' }} />
              
              <div style={{ padding: '24px', textAlign: 'center', minHeight: '180px', display: 'flex', flexDirection: 'column' }}>
                <h3 style={{ margin: '0 0 8px 0', fontSize: '1.8rem', fontWeight: 800, color: '#F8FAFC' }}>{planes[currentIndex].name}</h3>
                <p style={{ color: '#9CA3AF', fontSize: '0.95rem', lineHeight: 1.5, margin: '0 0 24px 0', flex: 1 }}>{planes[currentIndex].description}</p>
                
                <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', width: '100%', paddingBottom: '20px' }}>
      
                  {/* Bouton Refuser (Passer) */}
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

                  {/* Bouton Accepter (Liker) */}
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

        {/* Zone de pub DROITE */}
        <div style={adStyle} className="ad-container">
          PUB
        </div>

      </div>
    </Layout>
  );
}