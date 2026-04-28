import { Resolver, Query, ObjectType, Field, Float } from '@nestjs/graphql';
import { Inject, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { lastValueFrom, Observable } from 'rxjs';

@ObjectType()
export class Flight {
  @Field(() => String)
  flightIata: string;

  @Field(() => String)
  airline: string;

  @Field(() => String)
  departureAirport: string;

  @Field(() => String)
  arrivalAirport: string;

  @Field(() => String)
  status: string;

  @Field(() => Float, { nullable: true })
  latitude?: number;

  @Field(() => Float, { nullable: true })
  longitude?: number;

  @Field(() => String, { nullable: true })
  aircraft?: string;
}

interface FlightsGrpcService {
  getFlights(data: {}): Observable<{ flights: any[] }>;
}

@Resolver()
export class FlightsResolver implements OnModuleInit {
  private flightsService: FlightsGrpcService;

  constructor(@Inject('FLIGHTS_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.flightsService = this.client.getService<FlightsGrpcService>('FlightsService');
  }

  @Query(() => [Flight])
  async getFlights(): Promise<Flight[]> {
    console.log('🚀 API GATEWAY : Demande des vols via GraphQL');
    const response = await lastValueFrom(this.flightsService.getFlights({}));
    return response.flights.map(f => ({
      ...f,
      flightIata: f.flightIata || f.flight_iata,
      departureAirport: f.departureAirport || f.departure_airport,
      arrivalAirport: f.arrivalAirport || f.arrival_airport,
    }));
  }
}