import { Controller } from '@nestjs/common';
import { GrpcMethod } from '@nestjs/microservices';

@Controller()
export class FlightsController {
  // Configuration de la clé API avec variable d'environnement (fallback pour le développement)
  private readonly AVIATIONSTACK_API_KEY = process.env.AVIATIONSTACK_API_KEY || '64e309bea84a4fc4575b78b4f7dcdd35';
  
  // Cache en mémoire pour optimiser la consommation de l'API externe
  private cachedFlights: any[] | null = null;
  private lastFetchTime: number = 0;

  @GrpcMethod('FlightsService', 'GetFlights')
  async getFlights(data: any) {
    console.log('[SVC-FLIGHTS] Interrogation de l\'API externe AviationStack...');
    
    // Vérification du cache (TTL: 10 minutes)
    if (this.cachedFlights && (Date.now() - this.lastFetchTime < 10 * 60 * 1000)) {
      console.log('[SVC-FLIGHTS] Restitution des données de vol depuis le cache en mémoire.');
      return { flights: this.cachedFlights };
    }

    try {
      const response = await fetch(
        `http://api.aviationstack.com/v1/flights?access_key=${this.AVIATIONSTACK_API_KEY}&limit=20&flight_status=active`
      );
      
     if (!response.ok) {
        const errorDetails = await response.text(); 
        console.error('[SVC-FLIGHTS] Échec de la requête vers AviationStack:', errorDetails);
        throw new Error(`Erreur HTTP API Aviationstack: ${response.status}`);
      }

      const result = await response.json();

      if (!result || !result.data) {
        console.warn("[SVC-FLIGHTS] Aucune donnée renvoyée par l'API.");
        return { flights: [] };
      }

      // Normalisation des données vers le contrat gRPC
      const flights = result.data
        .filter((flight: any) => flight.flight?.iata || flight.flight?.icao)
        .map((flight: any) => ({
          flightIata: flight.flight?.iata || flight.flight?.icao || 'Inconnu',
          airline: flight.airline?.name || 'Inconnue',
          departureAirport: flight.departure?.airport || flight.departure?.timezone || 'Inconnu',
          arrivalAirport: flight.arrival?.airport || flight.arrival?.timezone || 'Inconnu',
          status: flight.flight_status || 'scheduled',
          // Génération de coordonnées de secours si la télémétrie en direct est indisponible
          latitude: flight.live?.latitude || (48.8566 + (Math.random() * 20 - 10)),
          longitude: flight.live?.longitude || (2.3522 + (Math.random() * 20 - 10)),
        }));

      console.log(`[SVC-FLIGHTS] ${flights.length} vols récupérés avec succès.`);
      
      // Mise à jour du cache
      this.cachedFlights = flights;
      this.lastFetchTime = Date.now();
      
      return { flights };
      
    } catch (error) {
      console.error('[SVC-FLIGHTS] Erreur de communication avec le fournisseur externe :', error);
      
      // Mécanisme de Fallback : Création d'un jeu de données mockées pour assurer le service
      const mockFlights = Array.from({ length: 50 }).map((_, i) => ({
        flightIata: `MOCK-${1000 + i}`,
        airline: ['Air France', 'Lufthansa', 'British Airways', 'EasyJet', 'Ryanair'][Math.floor(Math.random() * 5)] + ' (Mock)',
        departureAirport: 'Aéroport ' + ['CDG', 'LHR', 'FRA', 'MAD', 'FCO'][Math.floor(Math.random() * 5)],
        arrivalAirport: 'Aéroport ' + ['JFK', 'DXB', 'HND', 'SYD', 'LAX'][Math.floor(Math.random() * 5)],
        status: 'active',
        latitude: 48.8566 + (Math.random() * 20 - 10),
        longitude: 2.3522 + (Math.random() * 20 - 10),
        aircraft: 'Boeing 737'
      }));

      // Mise en cache des données mockées pour conserver la persistance spatiale (UI)
      this.cachedFlights = mockFlights;
      this.lastFetchTime = Date.now();

      console.log('[SVC-FLIGHTS] Mode Fallback activé : renvoi de 50 vols générés localement.');
      return { flights: this.cachedFlights };
    }
  }
}