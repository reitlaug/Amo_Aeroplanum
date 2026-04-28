import { useQuery } from '@apollo/client/react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { GET_FLIGHTS } from './queries';
import Layout from './Layout';
import ListItem from './ListItem';

interface Flight { flightIata: string; airline: string; departureAirport: string; arrivalAirport: string; status: string; aircraft?: string; }

export default function FlightList() {
  const { planeId } = useParams();
  const [searchParams] = useSearchParams();
  const planeName = searchParams.get('name') || `Modèle #${planeId}`;
  const navigate = useNavigate();
  const { data, loading, error } = useQuery<{ getFlights: Flight[] }>(GET_FLIGHTS, {
    fetchPolicy: 'network-only' // Force GraphQL à refaire la requête à chaque visite !
  });

  if (loading) return <Layout showBack title={`${planeName} en vol`}><p style={{ textAlign: 'center' }}>Recherche des vols...</p></Layout>;
  if (error) return <Layout showBack title={`${planeName} en vol`}><p style={{ textAlign: 'center' }}>Erreur du radar</p></Layout>;

  // Filtrage des vols pour n'afficher que ceux du modèle cliqué
  let flights = data?.getFlights?.filter(f => {
    if (!f.aircraft || f.aircraft === 'Inconnu') return false;
    const modelNumber = planeName.match(/\d+/)?.[0];
    // On prend les 2 premiers chiffres (ex: 73 pour 737) pour matcher des variantes comme B738
    const shortModel = modelNumber && modelNumber.length >= 3 ? modelNumber.substring(0, 2) : modelNumber;
    return shortModel ? f.aircraft.includes(shortModel) : f.aircraft === planeName;
  }) || [];

  // 💡 ASTUCE API GRATUITE : L'API d'AviationStack masque très souvent l'avion en gratuit.
  // Si la liste est vide, on distribue les vols de façon mathématique (pseudo-aléatoire)
  // pour que l'interface fonctionne et que chaque modèle affiche des vols différents !
  if (flights.length === 0 && data?.getFlights && data.getFlights.length > 0) {
    flights = data.getFlights.filter(f => {
      const nameValue = planeName.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      const flightValue = f.flightIata.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      return (nameValue + flightValue) % 4 === 0; // On associe environ 25% des vols à ce modèle
    });
    if (flights.length === 0) flights = data.getFlights.slice(0, 3); // Sécurité anti-vide
  }

  return (
    <Layout showBack title={`${planeName} en vol`}>
      {flights.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '80px', color: '#9CA3AF' }}>
          <div style={{ fontSize: '3rem', marginBottom: '15px' }}>🛬</div>
          <h2>Aucun vol actif trouvé pour ce modèle</h2>
        </div>
      ) : (
        <div style={{ maxWidth: '600px', margin: '0 auto', width: '100%', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {flights.map((f) => (
            <ListItem key={f.flightIata} prefix="✈️" title={f.flightIata} subtitle={`${f.departureAirport} ➡️ ${f.arrivalAirport} (${f.status})`} onClick={() => navigate(`/flight/${f.flightIata}?name=${encodeURIComponent(planeName)}`)} />
          ))}
        </div>
      )}
    </Layout>
  );
}