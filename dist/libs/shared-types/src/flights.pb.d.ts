import { Observable } from 'rxjs';
export interface SearchFlightsRequest {
    departure_iata: string;
    arrival_iata: string;
    date: string;
}
export interface Flight {
    flight_number: string;
    airline: string;
    departure_time: string;
    arrival_time: string;
    status: string;
}
export interface FlightsResponse {
    flights: Flight[];
}
export interface FlightsService {
    SearchFlights(data: SearchFlightsRequest): Observable<FlightsResponse>;
}
