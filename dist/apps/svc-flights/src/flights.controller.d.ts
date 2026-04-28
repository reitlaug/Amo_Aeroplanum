import { SearchFlightsRequest, FlightsResponse } from '../../../libs/shared-types/src/flights.pb';
import { Repository } from 'typeorm';
import { FlightEntity } from './flight.entity';
export declare class FlightsController {
    private flightsRepository;
    constructor(flightsRepository: Repository<FlightEntity>);
    searchFlights(data: SearchFlightsRequest): Promise<FlightsResponse>;
}
