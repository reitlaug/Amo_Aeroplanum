import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('flights')
export class FlightEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  flightNumber: string;

  @Column()
  airline: string;

  @Column()
  departureTime: string;

  @Column()
  arrivalTime: string;

  @Column()
  status: string;
}
