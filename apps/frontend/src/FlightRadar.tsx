import { useQuery } from '@apollo/client/react';
import { GET_FLIGHTS } from './queries';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';

interface Flight {
  flightIata: string;
  airline: string;
  departureAirport: string;
  arrivalAirport: string;
  status: string;
}

interface GetFlightsData {
  getFlights: Flight[];
}

export default function FlightRadar() {
  const { data, loading, error } = useQuery<GetFlightsData>(GET_FLIGHTS);

  if (loading) return <p>Chargement du radar...</p>;
  if (error) return <p>Erreur de radar</p>;

  const flights = data?.getFlights || [];
  // Position par défaut sur l'Europe
  const position: [number, number] = [48.8566, 2.3522];

  return (
    <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '20px', borderRadius: '15px' }}>
      <h2>📡 Radar des Vols (Live)</h2>
      
      <div style={{ display: 'flex', gap: '20px' }}>
        <div style={{ flex: 2, height: '400px' }}>
          <MapContainer center={position} zoom={4} style={{ height: '100%', width: '100%', borderRadius: '10px' }}>
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            {/* Mock marker en attendant les vraies coordonnées d'Aviationstack */}
            <Marker position={position}>
              <Popup>Aéroport CDG - Trafic en cours</Popup>
            </Marker>
          </MapContainer>
        </div>
        
        <div style={{ flex: 1, overflowY: 'auto', maxHeight: '400px' }}>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {flights.map((f: Flight) => <li key={f.flightIata} style={{ borderBottom: '1px solid #eee', padding: '10px 0' }}>✈️ <strong>{f.flightIata}</strong> ({f.airline})<br/>{f.departureAirport} ➡️ {f.arrivalAirport}<br/><small>{f.status}</small></li>)}
          </ul>
        </div>
      </div>
    </div>
  );
}