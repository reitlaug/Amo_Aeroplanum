import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { Inject, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { Plane } from './plane.model';
import { ModelsService, PlanesResponse } from '../../../../libs/shared-types/src/models.pb';
import { Observable, map } from 'rxjs';

@Resolver(() => Plane)
export class PlanesResolver implements OnModuleInit {
  private modelsService: ModelsService;

  constructor(@Inject('MODELS_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.modelsService = this.client.getService<ModelsService>('ModelsService');
  }

  @Query(() => [Plane], { name: 'planes' })
  findAll(): Observable<Plane[]> {
    return this.modelsService.FindAll({ page: 1, limit: 100 }).pipe(
      map((response: PlanesResponse) => response.planes)
    );
  }

  @Mutation(() => Plane)
  likePlane(@Args('id', { type: () => Int }) id: number): Observable<Plane> {
    console.log(`📡 Gateway: Mutation Like reçue pour avion #${id}`);
    return this.modelsService.LikePlane({ id });
  }
}
