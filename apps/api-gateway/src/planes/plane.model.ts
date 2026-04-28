import { Field, Int, ObjectType } from '@nestjs/graphql';

@ObjectType()
export class Plane {
  @Field(() => Int)
  id: number;

  @Field()
  name: string;

  @Field({ nullable: true })
  description?: string;

  @Field({ nullable: true })
  category?: string;

  @Field(() => Int)
  likes: number;
}
