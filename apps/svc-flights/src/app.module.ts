import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FlightsController } from './flights.controller';
import { FlightEntity } from './flight.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.POSTGRES_HOST || 'localhost',
      port: 5432,
      username: 'admin',
      password: 'password123',
      database: 'amo_flights_db',
      entities: [FlightEntity],
      synchronize: true, // Attention: uniquement pour le dev (crée les tables auto)
    }),
    TypeOrmModule.forFeature([FlightEntity]),
  ],
  controllers: [FlightsController],
})
export class AppModule {}
