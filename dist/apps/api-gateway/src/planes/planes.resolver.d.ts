import { OnModuleInit } from '@nestjs/common';
import { ClientGrpc } from '@nestjs/microservices';
import { Plane } from './plane.model';
import { Observable } from 'rxjs';
export declare class PlanesResolver implements OnModuleInit {
    private client;
    private modelsService;
    constructor(client: ClientGrpc);
    onModuleInit(): void;
    findAll(): Observable<Plane[]>;
    likePlane(id: number): Observable<Plane>;
}
