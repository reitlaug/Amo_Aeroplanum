import { OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { Observable } from 'rxjs';
import { Flight } from './flight.model';
export declare class FlightsResolver implements OnModuleInit {
    private client;
    private flightsService;
    constructor(client: ClientGrpc);
    onModuleInit(): void;
    searchFlights(departure: string, arrival: string, date: string): Observable<Flight[]>;
}
