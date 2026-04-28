import { Resolver, Query, Mutation, Args, ObjectType, Field, Int } from '@nestjs/graphql';
import { Inject, OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { lastValueFrom, Observable } from 'rxjs';

// --- Types GraphQL ---
@ObjectType()
export class Plane {
  @Field(() => Int)
  id: number;

  @Field(() => String)
  name: string;

  @Field(() => String)
  description: string;

  @Field(() => String)
  imageUrl: string; // camelCase pour GraphQL
}

@ObjectType()
export class LikePlaneResponse {
  @Field(() => Boolean)
  success: boolean;

  @Field(() => String)
  message: string;
}

// --- Interface gRPC locale ---
interface ModelsGrpcService {
  getPlanes(data: {}): Observable<{ planes: any[] }>;
  likePlane(data: { plane_id: number; planeId: number }): Observable<{ success: boolean; message: string }>;
}

@Resolver()
export class ModelsResolver implements OnModuleInit {
  private modelsService: ModelsGrpcService;

  constructor(@Inject('MODELS_PACKAGE') private client: ClientGrpc) {}

  onModuleInit() {
    this.modelsService = this.client.getService<ModelsGrpcService>('ModelsService');
  }

  @Query(() => [Plane])
  async getPlanes(): Promise<Plane[]> {
    console.log('🚀 API GATEWAY : Demande des avions via GraphQL');
    const response = await lastValueFrom(this.modelsService.getPlanes({}));
    
    // Mapping gRPC (image_url) -> GraphQL (imageUrl)
    return response.planes.map(plane => ({ ...plane, imageUrl: plane.imageUrl || plane.image_url }));
  }

  @Mutation(() => LikePlaneResponse)
  async likePlane(@Args('planeId', { type: () => Int }) planeId: number): Promise<LikePlaneResponse> {
    console.log(`🚀 API GATEWAY : Envoi du like pour l'avion ID ${planeId}`);
    // Mapping GraphQL (planeId) -> gRPC (plane_id)
    const response = await lastValueFrom(this.modelsService.likePlane({ plane_id: planeId, planeId: planeId }));
    return response;
  }
}