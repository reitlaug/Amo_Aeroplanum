import { ClientProxy } from '@nestjs/microservices';
import { Plane, PlanesResponse, FindOneRequest, FindAllRequest, LikePlaneRequest } from '../../../libs/shared-types/src/models.pb';
export declare class ModelsController {
    private redisClient;
    constructor(redisClient: ClientProxy);
    private planes;
    findAll(data: FindAllRequest): PlanesResponse;
    findOne(data: FindOneRequest): Plane;
    likePlane(data: LikePlaneRequest): Plane;
}
