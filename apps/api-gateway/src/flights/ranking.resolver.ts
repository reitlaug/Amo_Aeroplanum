import { Resolver, Query, ObjectType, Field, Int } from '@nestjs/graphql';
import { Inject, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { lastValueFrom, Observable } from 'rxjs';

@ObjectType()
export class PlaneScore {
  @Field(() => Int)
  planeId: number;

  @Field(() => String)
  name: string;

  @Field(() => Int)
  score: number;
}

interface RankingGrpcService {
  getTopPlanes(data: {}): Observable<{ planes: any[] }>;
}

@Resolver()
export class RankingResolver implements OnModuleInit {
  private rankingService: RankingGrpcService;

  constructor(@Inject('RANKING_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.rankingService = this.client.getService<RankingGrpcService>('RankingService');
  }

  @Query(() => [PlaneScore])
  async getTopPlanes(): Promise<PlaneScore[]> {
    console.log('🚀 API GATEWAY : Demande du classement via GraphQL');
    const response = await lastValueFrom(this.rankingService.getTopPlanes({}));
    // On s'assure de traiter le cas où la réponse gRPC omet le tableau car il est vide
    return (response.planes || []).map(p => ({
      ...p,
      planeId: p.planeId || p.plane_id,
    }));
  }
}