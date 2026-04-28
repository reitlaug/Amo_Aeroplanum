import { useState } from 'react';
import { useQuery, useMutation } from '@apollo/client/react';
import { GET_PLANES, LIKE_PLANE, GET_RANKING } from './queries';

interface Plane {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
}

interface GetPlanesData {
  getPlanes: Plane[];
}

export default function PlaneSwipe() {
  const { data, loading, error } = useQuery<GetPlanesData>(GET_PLANES);
  const [likePlane] = useMutation(LIKE_PLANE, {
    // Met à jour le classement automatiquement après un like !
    refetchQueries: [{ query: GET_RANKING }] 
  });
  const [currentIndex, setCurrentIndex] = useState(0);

  if (loading) return <p>Chargement des avions...</p>;
  if (error) return <p>Erreur: {error.message}</p>;

  const planes = data?.getPlanes || [];
  
  if (currentIndex >= planes.length) {
    return (
      <div className="card">
        <h2>C'est fini !</h2>
        <p>Tu as vu tous les avions disponibles aujourd'hui.</p>
      </div>
    );
  }

  const plane = planes[currentIndex];

  const handleSwipe = (liked: boolean) => {
    if (liked) {
      likePlane({ variables: { planeId: plane.id } });
    }
    setCurrentIndex(prev => prev + 1);
  };

  return (
    <div className="card" style={{ textAlign: 'center', border: '1px solid #ccc', padding: '20px', borderRadius: '15px' }}>
      <h2>Swipe tes avions favoris !</h2>
      <img src={plane.imageUrl} alt={plane.name} style={{ width: '100%', height: '250px', objectFit: 'cover', borderRadius: '10px' }} />
      <h3>{plane.name}</h3>
      <p>{plane.description}</p>
      <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: '20px' }}>
        <button onClick={() => handleSwipe(false)} style={{ backgroundColor: '#ff4d4d', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Passer ❌</button>
        <button onClick={() => handleSwipe(true)} style={{ backgroundColor: '#4caf50', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Liker ❤️</button>
      </div>
    </div>
  );
}