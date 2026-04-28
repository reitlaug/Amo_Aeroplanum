import { Module } from '@nestjs/common';
import { ClientsModule, Transport } from '@nestjs/microservices';
import { join } from 'path';
import { FlightsResolver } from './flights.resolver';

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'FLIGHTS_PACKAGE',
        transport: Transport.GRPC,
        options: {
          package: 'flights',
          protoPath: join(process.cwd(), 'libs/proto/flights.proto'),
          url: process.env.FLIGHTS_URL || 'localhost:50053',
        },
      },
    ]),
  ],
  providers: [FlightsResolver],
})
export class FlightsModule {}
