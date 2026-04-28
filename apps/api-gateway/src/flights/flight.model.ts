// import { Field, ObjectType } from '@nestjs/graphql';

// @ObjectType()
// export class Flight {
//   @Field(() => String, { name: 'flight_number', nullable: true })
//   flightNumber: string;

//   @Field()
//   airline: string;

//   @Field({ name: 'departure_time' })
//   departureTime: string;

//   @Field({ name: 'arrival_time' })
//   arrivalTime: string;

//   @Field()
//   status: string;
// }
import { Field, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Flight {
  @Field(() => String, { name: 'flight_number', nullable: true })
  flightNumber?: string;

  @Field(() => String, { nullable: true })
  airline?: string;

  @Field(() => String, { name: 'departure_time', nullable: true })
  departureTime?: string;

  @Field(() => String, { name: 'arrival_time', nullable: true })
  arrivalTime?: string;

  @Field(() => String, { nullable: true })
  status?: string;
}